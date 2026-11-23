import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import {
    AsyncHandler,
    authorise,
    i18n,
    log,
    notifyError,
    notifySuccess,
    OrganisationService,
    serverUrl,
} from '@placeos/common';
import {
    alert_dashboards,
    type AlertDashboard,
    alerts as alerts_v7,
    type Alert as AlertV7,
    systems,
} from '@placeos/ts-client';
import {
    orThrow,
    orThrowPage,
    TriggerConditionOperator,
} from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { openConfirmModal } from '@placeos/components';
import mqtt from 'mqtt';
import { AlertNotificationService } from '../push-notification.service';
import {
    inGroupScope,
    scopeZoneFilters,
    topicZoneIds,
    ZoneFilter,
} from '../support-groups';
import { SupportGroupsService } from '../support-groups.service';
import {
    Alert,
    BrokerValue,
    coerceValue,
    compareAsTopic,
    parseBrokerMessage,
    raisedAlerts,
} from './broker-alerts';

/**
 * The client has no way to turn its connect timeout off (0 fires at once), so
 * it is set to the longest a timer can wait. An attempt is never abandoned:
 * closing a slow socket early leaves its request pending in the browser beside
 * the next attempt. The browser ends it with an error or close, and only then
 * is it retried
 */
const NO_CONNECT_TIMEOUT = 2 ** 31 - 1;
/**
 * The longest wait between attempts. A browser can give up on a socket (and
 * tell the page so) while its request stays pending until the server ends
 * it, which can take minutes. Waiting about that long keeps the requests of
 * failed attempts from piling up while the broker cannot be reached
 */
const MAX_RECONNECT_DELAY = 3 * 60_000;
/** Time for the first connection before the live alerts count as down */
const CONNECT_WAIT_MS = 15 * 1000;
const OFFLINE_NOTIFICATION_RECOVERY_PERIOD = 60 * 60_000;

/** Raised when there is no dashboard, or its alerts are not loaded */
const DISCONNECTED_ALERT: AlertV7 = {
    id: null,
    name: 'Disconnected Device',
    description: null,
    enabled: null,
    any_match: null,
    severity: 'medium',
    alert_type: null,
    debounce_period: null,
    alert_dashboard_id: null,
    alert_dashboard_details: null,
    created_at: null,
    updated_at: null,
    conditions: {
        comparisons: [
            {
                left: 'connected',
                operator: TriggerConditionOperator.EQ,
                right: false,
            },
        ],
        time_dependents: null,
    },
};

interface OfflineModuleLookup {
    modules?: Map<string, { id: string; severity: Alert['severity'] }>;
}

interface OfflineEpisode {
    started_at: number;
    device?: OfflineDevice;
}

interface OfflineDevice {
    module_id?: string;
    recovered_at: number | null;
}

@Injectable({
    providedIn: 'root',
})
export class DashboardsService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _push = inject(AlertNotificationService);
    private _groups = inject(SupportGroupsService);

    private _mqtt_broker: mqtt.MqttClient;
    private readonly _connected = signal(false);
    /** Set once, when the first connection has had time to open */
    private readonly _connect_wait_over = signal(false);
    /**
     * Whether the live alert connection is down, after the first wait. Kept
     * here, as the alerts page is rebuilt on each change of dashboard route
     */
    public readonly broker_down = computed(
        () => this._connect_wait_over() && !this._connected(),
    );
    /** A connection is being authorised or established and has not yet failed */
    private _connecting = false;
    private _reconnect_attempts = 0;
    private _destroyed = false;
    /** The latest value of each topic the broker holds, by topic */
    private _values = new Map<string, BrokerValue>();
    /** One lookup per system with disconnected devices */
    private _offline_modules = new Map<string, OfflineModuleLookup>();
    private _offline_episodes = new Map<string, OfflineEpisode>();
    /** Indexed by module ID and by topic for when module details are unavailable */
    private _offline_devices = new Map<string, OfflineDevice>();
    private _initialising = signal(false);
    private _region_set_from_params = false;
    /** Capture original URL query string at construction time before effects can modify it */
    private _initial_query_string = (() => {
        const hash = location.hash;
        const idx = hash.indexOf('?');
        return idx >= 0 ? hash.substring(idx + 1) : '';
    })();
    /** Track alert IDs that have already been notified to prevent duplicates */
    private _notified_alert_ids = new Set<string>();
    /** Track current alert subscription scope to avoid unnecessary resets */
    private _alert_scope = '';
    /** Changes each time the selected group's scope does */
    private _group_scope_version = 0;
    /** Whether anything has asked for the alerts yet */
    private _listening = false;

    public readonly loading = signal<string[]>([]);
    public readonly region_id = signal<string>('');
    public readonly building_id = signal<string>('');
    public readonly dashboard = signal<AlertDashboard>(undefined);
    public readonly alert = signal<AlertV7>(undefined);
    public readonly dashboard_list = signal<AlertDashboard[]>([]);
    public readonly alerts_list = signal<AlertV7[]>([]);
    public readonly dashboard_alert_map = signal<Record<string, AlertV7[]>>({});
    public readonly dashboard_alerts = signal<Alert[]>([]);

    /**
     * Region and building query params that keep the URL in step with the
     * selection. 'all' stands for every region, or every building of the
     * selected region.
     */
    public readonly location_query_params = computed(() => {
        const region = this.region_id();
        return {
            region: region || 'all',
            building: region ? this.building_id() || 'all' : undefined,
        };
    });

    constructor() {
        super();

        this._org.waitUntilInitialised().then(() => {
            // Check for region/building in URL query params immediately
            this._initFromQueryParams();

            // If not set from params, sync with the org service region and
            // default to all buildings.
            if (!this._region_set_from_params) {
                this.region_id.set(this._org.region?.id || '');
                this.building_id.set('');
            }
        });
        effect(() => {
            const region = this._org.active_region();
            if (this._region_set_from_params) return;
            const region_id = region?.id || '';
            if (this.region_id() === region_id) return;
            this.region_id.set(region_id);
            this.building_id.set('');
        });
        // A region or building the selected group cannot see falls back to
        // all of them
        effect(() => {
            const scope = this._groups.scope();
            if (!scope || !this._groups.scope_ready()) return;
            untracked(() => {
                const building = this.building_id();
                const region = this.region_id();
                if (building && !scope.zones.has(building)) {
                    this.building_id.set('');
                }
                if (region && !scope.zones.has(region)) {
                    this.region_id.set('');
                    this.building_id.set('');
                }
            });
        });
        // Listen again whenever the group, or what it can see, changes
        effect(() => {
            this._groups.scope();
            untracked(() => {
                this._group_scope_version++;
                if (this._listening) this.listenForDashboardAlerts(true);
            });
        });
    }

    /**
     * Zones the hot list listens on: the region or building picked, within
     * what the selected group can see
     */
    private _zoneFilters(): ZoneFilter[] {
        const building = this.building_id();
        const region = this.region_id();
        const scope = this._groups.scope();
        if (scope) return scopeZoneFilters(scope, building || region);
        if (building) return [{ building }];
        return [region ? { region } : {}];
    }

    /** Initialize region/building from URL query params */
    private _initFromQueryParams() {
        // Use query string captured at construction time to avoid reading
        // params the pages write back to the URL
        const params = new URLSearchParams(this._initial_query_string);
        this.applyLocationParams(Object.fromEntries(params));
    }

    /** Set region from query params, preventing constructor from overwriting */
    public setRegionFromParams(region_id: string, building_id?: string) {
        this._region_set_from_params = true;
        this.region_id.set(region_id);
        if (building_id !== undefined) {
            this.building_id.set(building_id);
        }
    }

    /**
     * Applies the `region` and `building` URL query params. 'all' selects
     * every region, or every building of the region. A region id applies only
     * when it is a known region; it then also becomes the org region, and a
     * known building id the org building. With no region param nothing
     * changes, so the org selection stays the default.
     */
    public applyLocationParams(params: { region?: string; building?: string }) {
        const { region: region_param, building: building_param } = params;
        if (!region_param) return;
        if (region_param === 'all') return this.setRegionFromParams('', '');
        const region = this._org.regions.find((r) => r.id === region_param);
        if (!region) return;
        this._org.region = region;
        const building_id =
            building_param === 'all' ? '' : building_param || '';
        this.setRegionFromParams(region.id, building_id);
        if (!building_id) return;
        const building = this._org.buildings.find((b) => b.id === building_id);
        if (building) this._org.building = building;
    }

    /**
     * Shows `key` in `loading` while `task` runs. A failed task is logged
     * and reported, and the key is always removed.
     * Resolves true when the task succeeded.
     */
    private async _whileLoading(
        key: string,
        error: string,
        task: () => Promise<void>,
    ): Promise<boolean> {
        this.loading.update((l) => [...l, key]);
        try {
            await task();
            return true;
        } catch (e) {
            log('ALERTS', error, e, 'warn');
            notifyError(error);
            return false;
        } finally {
            this.loading.update((l) => l.filter((i) => i !== key));
        }
    }

    /** Load the alert. Resolves true when it loaded. */
    public async setAlert(id: string) {
        return this._whileLoading(
            'ALERT',
            'Failed to load the alert.',
            async () =>
                this.alert.set(await alerts_v7.show({ id }).then(orThrow)),
        );
    }

    /** Load the dashboard. Resolves true when it loaded or was cleared. */
    public async setDashboard(id: string) {
        if (!id) {
            this.dashboard.set(null);
            this.alerts_list.set([]);
            return true;
        }
        return this._whileLoading(
            'DASHBOARD',
            'Failed to load the dashboard.',
            async () => {
                this.dashboard.set(
                    await alert_dashboards.show({ id }).then(orThrow),
                );
                this.loadDashboardAlerts();
            },
        );
    }

    public async loadDashboards() {
        await this._whileLoading(
            'DASHBOARD_LIST',
            'Failed to load the dashboards.',
            async () => {
                const alerts = await alert_dashboards
                    .query({ limit: 100 })
                    .then(orThrowPage);
                this.dashboard_list.set([...alerts.data]);
            },
        );
    }

    public async removeDashboard(dashboard: AlertDashboard) {
        const result = await openConfirmModal(
            {
                title: i18n('APP.STAGEHAND.DASHBOARD_REMOVE_HEADER'),
                content: i18n('APP.STAGEHAND.DASHBOARD_REMOVE_CONTENT', {
                    name: dashboard.name,
                }),
                icon: { content: 'delete' },
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.loading('Removing dashboard...');
        const removed = await alert_dashboards
            .destroy({ id: dashboard.id })
            .then(orThrow)
            .then(
                () => true,
                () => false,
            );
        result.close();
        if (!removed) {
            return notifyError('Failed to remove the dashboard. Try again.');
        }
        notifySuccess(i18n('APP.STAGEHAND.DASHBOARD_REMOVE_SUCCESS'));
        this.loadDashboards();
    }

    public async removeDashboardAlert(alert: AlertV7) {
        const result = await openConfirmModal(
            {
                title: i18n('APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE_HEADER'),
                content: i18n('APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE_CONTENT', {
                    name: alert.name,
                }),
                icon: { content: 'delete' },
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.loading('Removing dashboard alert...');
        const removed = await alerts_v7
            .destroy({ id: alert.id })
            .then(orThrow)
            .then(
                () => true,
                () => false,
            );
        result.close();
        if (!removed) {
            return notifyError('Failed to remove the alert. Try again.');
        }
        notifySuccess(i18n('APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE_SUCCESS'));
        this.loadDashboardAlerts();
        // Also refresh the dashboard's row in the dashboard list
        if (alert.alert_dashboard_id) {
            this.loadDashboardAlerts(alert.alert_dashboard_id);
        }
    }

    async loadDashboardAlerts(id = '') {
        const dashboard = this.dashboard();
        if (!dashboard && !id) return;
        await this._whileLoading(
            'ALERT_LIST',
            'Failed to load the dashboard alerts.',
            async () => {
                const alerts = await alert_dashboards
                    .alerts({ id: id || dashboard.id })
                    .then(orThrowPage);
                if (!id) this.alerts_list.set([...alerts.data]);
                else {
                    this.dashboard_alert_map.update((m) => ({
                        ...m,
                        [id]: [...alerts.data],
                    }));
                }
            },
        );
    }

    public async listenForDashboardAlerts(force = false) {
        const dashboard = this.dashboard();
        if (!dashboard && !force) return;
        this._listening = true;
        const alert_scope = [
            dashboard?.id || 'disconnected',
            this.region_id() || '',
            this.building_id() || '',
            this._groups.group_id(),
            this._group_scope_version,
        ].join('|');
        const scope_changed = this._alert_scope !== alert_scope;
        if (!scope_changed && this._mqtt_broker && this._connected()) return;

        if (scope_changed) {
            this.dashboard_alerts.set([]);
            this._clearBrokerValues();
        }
        this._alert_scope = alert_scope;
        if (!this._mqtt_broker) await this._initialiseBroker();
        this.timeout('listen_to_topics', () => this._listenToAlertTopics());
    }

    protected override destroy() {
        // nothing may connect again: reconnecting and listening run on after
        // the timers are cleared, from promises that settle later
        this._destroyed = true;
        this._clearBrokerValues();
        super.destroy();
        const client = this._mqtt_broker;
        delete this._mqtt_broker;
        this._connected.set(false);
        this._connecting = false;
        client?.end(true);
    }

    private async _initialiseBroker() {
        if (this._initialising() || this._destroyed) return;
        this._initialising.set(true);
        try {
            await this._org.waitUntilInitialised();
            if (this._destroyed) return;
            this.unsubWith('alert:');
            if (!this._connect_wait_over()) {
                this.timeout(
                    'connect_wait',
                    () => this._connect_wait_over.set(true),
                    CONNECT_WAIT_MS,
                );
            }
            // The native app runs from a local origin, so the broker address
            // comes from the PlaceOS server
            const url = serverUrl('/api/mqtt/').replace(/^http/, 'ws');
            // The broker checks the token only as a connection opens, and the
            // client's own reconnect reuses the credentials it was created
            // with, long after that token has expired. Connections are opened
            // here instead, each with a current token
            this._mqtt_broker = mqtt.connect(url, {
                keepalive: 30,
                manualConnect: true,
                reconnectPeriod: 0,
                // a refused connection is closed, so it fails and is
                // retried rather than left waiting
                reconnectOnConnackError: true,
                connectTimeout: NO_CONNECT_TIMEOUT,
            });
            this._mqtt_broker.on('connect', () => {
                this._connecting = false;
                this._reconnect_attempts = 0;
                // each connection starts a clean session and is handed every
                // retained value as it subscribes; a topic removed while it
                // was away sends nothing, so start from what it is handed
                this._clearBrokerValues();
                this._connected.set(true);
                if (this._listening) {
                    this.timeout('listen_to_topics', () =>
                        this._listenToAlertTopics(),
                    );
                }
            });
            this._mqtt_broker.on('close', () => {
                this._connecting = false;
                this._connected.set(false);
                this._scheduleReconnect();
            });
            this._mqtt_broker.on('error', (e) =>
                log('ALERTS', 'Broker connection error:', e),
            );
            this._mqtt_broker.on('message', (t, b, packet) =>
                this._handleBrokerMessage(t, b, packet?.retain),
            );
            await this._connectBroker();
        } catch (e) {
            this.timeout('init_finish', () => this._initialising.set(false));
            throw e;
        }
        this.timeout('init_finish', () => this._initialising.set(false));
    }

    /** Opens the broker connection with a current token, renewed if expired */
    private async _connectBroker() {
        const client = this._mqtt_broker;
        // One attempt at a time. The client opens a new socket for each
        // attempt without closing one still being established, so a slow
        // connection is left to connect or fail before another is opened
        if (!client || this._connecting || this._connected()) return;
        this._connecting = true;
        try {
            const jwt = await authorise();
            if (client !== this._mqtt_broker) return;
            client.options.username = jwt;
            client.options.password = jwt;
            client.reconnect();
        } catch (e) {
            this._connecting = false;
            log('ALERTS', 'Failed to authorise the broker connection:', e);
            this._scheduleReconnect();
        }
    }

    private _scheduleReconnect() {
        if (!this._mqtt_broker) return;
        const delay = Math.min(
            MAX_RECONNECT_DELAY,
            1000 * 2 ** this._reconnect_attempts,
        );
        this._reconnect_attempts += 1;
        this.timeout('broker_reconnect', () => this._connectBroker(), delay);
    }

    private _listenToAlertTopics() {
        if (!this._mqtt_broker) return;
        // under the same name as a request to listen, so a newer request
        // replaces a wait rather than running beside it
        if (!this._connected()) {
            return this.timeout('listen_to_topics', () =>
                this._listenToAlertTopics(),
            );
        }
        this.unsubWith('alert:');
        // resubscribing hands back every retained value, so drop what came
        // from the old subscriptions rather than keep values nothing updates
        this._clearBrokerValues();
        const dashboard = this.dashboard();
        const alert_list = this._alertDefinitions();
        const zone_filters = this._zoneFilters();
        const topics = new Set<string>();
        for (const alert of alert_list) {
            for (const item of alert.conditions.comparisons) {
                for (const zones of zone_filters) {
                    const topic = compareAsTopic(
                        item,
                        zones,
                        this._org.organisation.id,
                    );
                    if (topic) topics.add(topic);
                }
            }
        }
        for (const topic of topics) {
            log('ALERTS', 'Listening to topic:', topic);
            this._mqtt_broker.subscribe(topic);
            this.subscription(
                `alert:${dashboard?.id || 'disconnected'}|${topic}`,
                () => {
                    log('ALERTS', 'Dropped topic:', topic);
                    this._mqtt_broker?.unsubscribe(topic);
                },
            );
        }
    }

    /**
     * The alerts raised from broker values: the dashboard's, or disconnected
     * devices when it has none. The default is never stored in `alerts_list`,
     * which is replaced whenever the dashboard is set again
     */
    private _alertDefinitions(): AlertV7[] {
        const list = this.alerts_list();
        return list.length ? list : [DISCONNECTED_ALERT];
    }

    private _clearBrokerValues() {
        this._values.clear();
        this._offline_modules.clear();
        this._offline_episodes.clear();
    }

    private _handleBrokerMessage(
        t: string,
        msg_buffer: Buffer,
        retained = false,
    ) {
        let entry: BrokerValue | null;
        try {
            entry = parseBrokerMessage(t, msg_buffer.toString());
        } catch (e) {
            log('ALERTS', `Ignoring unreadable message on ${t}:`, e);
            return;
        }
        // a listened zone can hold zones the group is denied
        if (!inGroupScope(topicZoneIds(t), this._groups.scope())) return;
        const previous = this._values.get(t);
        // keep only the latest value of each topic, and forget removed ones
        if (entry) this._values.set(t, entry);
        else this._values.delete(t);
        const topic = (entry || previous)?.topic;
        // A new or removed offline topic can also mean that module indexes moved.
        if (
            topic?.state_key === 'connected' &&
            (entry?.value !== previous?.value || entry?.time !== previous?.time)
        ) {
            this._offline_modules.delete(topic.system_id);
        }
        if (t.endsWith('/connected/false')) {
            this._trackOfflineEpisode(t, entry, retained);
        }
        this._updateDashboardAlertList();
    }

    private _trackOfflineEpisode(
        topic: string,
        entry: BrokerValue | null,
        retained: boolean,
    ) {
        const episode = this._offline_episodes.get(topic);
        if (coerceValue(entry?.value) === false) {
            if (!episode) {
                // Retained state can describe an outage that started before we subscribed.
                const now = Date.now();
                const started_at =
                    retained && Number.isFinite(entry.time)
                        ? Math.min(now, entry.time * 1000)
                        : now;
                this._offline_episodes.set(topic, { started_at });
            }
        } else if (episode) {
            if (episode.device) episode.device.recovered_at = Date.now();
            this._offline_episodes.delete(topic);
        }
    }

    private async _loadOfflineModules(system_id: string) {
        const lookup: OfflineModuleLookup = {};
        this._offline_modules.set(system_id, lookup);
        const devices: OfflineModuleLookup['modules'] = new Map();
        try {
            const system = await systems
                .show({ sys_id: system_id, complete: true })
                .then(orThrow);
            const modules = new Map(
                (system.module_data ?? []).map((mod) => [mod.id, mod]),
            );
            const counts = new Map<string, number>();
            // Source numbers modules by resolved name in the system's module order.
            for (const id of system.modules ?? []) {
                const mod = modules.get(id);
                if (!mod?.id) continue;
                const name = mod.custom_name || mod.name || '';
                const index = (counts.get(name) || 0) + 1;
                counts.set(name, index);
                devices.set(`${name}_${index}`, {
                    id: mod.id,
                    severity: mod.alert_level ?? 'medium',
                });
            }
        } catch (error) {
            log(
                'ALERTS',
                `Failed to load module severity for ${system_id}:`,
                error,
            );
        }
        if (this._offline_modules.get(system_id) !== lookup) return;
        lookup.modules = devices;
        this._updateDashboardAlertList();
    }

    private _updateDashboardAlertList() {
        // a subscription is handed every retained topic at once, so gather
        // messages for a moment before working the alerts out. A pending
        // update is not pushed back, so steady traffic can't hold it off.
        if (this._timers['update_alerts']) return;
        this.timeout(
            'update_alerts',
            () => {
                const definitions = this._alertDefinitions();
                const alerts = raisedAlerts(definitions, this._values.values());
                const disconnected = definitions[0] === DISCONNECTED_ALERT;
                if (disconnected) {
                    for (const alert of alerts) {
                        const lookup = this._offline_modules.get(
                            alert.location,
                        );
                        if (!lookup)
                            void this._loadOfflineModules(alert.location);
                        alert.severity =
                            lookup?.modules?.get(alert.device)?.severity ??
                            alert.severity;
                    }
                }
                this._sendPushNotifications(alerts, disconnected);
                this.dashboard_alerts.set(alerts);
            },
            50,
        );
    }

    private _shouldNotifyOffline(alert: Alert): boolean {
        if (!alert.offline_topic) return false;
        const modules = this._offline_modules.get(alert.location)?.modules;
        const episode = this._offline_episodes.get(alert.offline_topic);
        if (!modules || !episode) return false;

        const module_id = modules.get(alert.device)?.id;
        const by_topic = this._offline_devices.get(alert.offline_topic);
        // A known module ID different from the topic's last device is a replacement.
        const previous =
            this._offline_devices.get(module_id) ??
            (!module_id || !by_topic?.module_id ? by_topic : undefined);
        const device = previous ?? { recovered_at: null };
        if (module_id && device.module_id !== module_id) {
            device.module_id = module_id;
            this._offline_devices.set(module_id, device);
        }
        if (episode.device === device) return false;

        const recovered_at = previous?.recovered_at;
        device.recovered_at = null;
        this._offline_devices.set(alert.offline_topic, device);
        episode.device = device;
        return (
            recovered_at === undefined ||
            (recovered_at !== null &&
                episode.started_at - recovered_at >
                    OFFLINE_NOTIFICATION_RECOVERY_PERIOD)
        );
    }

    /** Send push notifications for new alerts that haven't been notified yet */
    private _sendPushNotifications(
        alerts: Alert[],
        disconnected: boolean,
    ): void {
        log(
            'ALERTS',
            `_sendPushNotifications called with ${alerts.length} alerts`,
        );
        for (const alert of alerts) {
            if (
                disconnected
                    ? !this._shouldNotifyOffline(alert)
                    : this._notified_alert_ids.has(alert.id)
            ) {
                continue;
            }

            log(
                'ALERTS',
                `Sending notification for new alert: ${alert.id}, severity: ${alert.severity}`,
            );
            // Mark as notified before sending to prevent duplicates
            if (!disconnected) this._notified_alert_ids.add(alert.id);

            // Send push notification
            this._push.notifyAlert({
                subject: alert.subject,
                body: alert.body,
                severity: alert.severity,
                location: alert.location,
                device: alert.device,
            });
        }

        // Clean up old notified IDs that are no longer in the current alert list
        const current_ids = new Set(
            disconnected ? [] : alerts.map((a) => a.id),
        );
        for (const id of this._notified_alert_ids) {
            if (!current_ids.has(id)) {
                this._notified_alert_ids.delete(id);
            }
        }
    }
}
