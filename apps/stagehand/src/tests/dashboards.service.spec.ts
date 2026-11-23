import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import {
    clearNativeDomain,
    clearToasts,
    OrganisationService,
    setNativeDomain,
    toasts,
} from '@placeos/common';
import { mockData } from '@placeos/common/tests';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

import * as ts_client from '@placeos/ts-client';
import {
    mockPage,
    mockReply,
    TriggerConditionOperator,
} from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import { DashboardsService } from '../app/dashboards/dashboards.service';
import { AlertNotificationService } from '../app/push-notification.service';
import { GroupScope, groupScope } from '../app/support-groups';
import { SupportGroupsService } from '../app/support-groups.service';

const { mock_mqtt_connect } = vi.hoisted(() => {
    const client = {
        options: {} as Record<string, unknown>,
        on: vi.fn(),
        subscribe: vi.fn(),
        unsubscribe: vi.fn(),
        reconnect: vi.fn(),
        end: vi.fn(),
    };
    return {
        mock_mqtt_connect: vi.fn(() => client),
    };
});

vi.mock('mqtt', () => ({
    default: { connect: mock_mqtt_connect },
}));

vi.mock('@placeos/ts-client', { spy: true });

const flush = async () => {
    for (let i = 0; i < 6; i++) await Promise.resolve();
};

const zone = (id: string, parent_id = '', tags: string[] = []) =>
    ({ id, parent_id, tags, name: id }) as any;

/** Raised for a module that is not connected */
const disconnected = {
    id: 'alert-1',
    name: 'Disconnected',
    severity: 'high',
    conditions: {
        comparisons: [
            {
                left: 'connected',
                operator: TriggerConditionOperator.EQ,
                right: false,
            },
        ],
    },
} as any;

describe('DashboardsService', () => {
    let spectator: SpectatorService<DashboardsService>;
    let place: TestPlaceClient;
    /** Make the next token request wait. Call the result with the token */
    const pendingToken = () => {
        let renew: (token: string) => void = () => undefined;
        place.authorize.mockReturnValue(
            new Promise((resolve) => {
                renew = (token) => {
                    place.setToken(token);
                    resolve({ ok: true, value: { kind: 'bearer', token } });
                };
            }),
        );
        return (token: string) => renew(token);
    };
    const group_id = signal('');
    const scope = signal<GroupScope | null>(null);
    const scope_ready = signal(true);
    const groups = { group_id, scope, scope_ready } as any;
    let org: unknown;
    let active_region: ReturnType<typeof signal<unknown>>;
    let dialog_close: ReturnType<typeof vi.fn>;
    let confirm_reason: string;
    let dialog: unknown;

    const createService = createServiceFactory({
        service: DashboardsService,
        providers: [
            MockProvider(Dialog, { open: vi.fn() }),
            MockProvider(AlertNotificationService, {
                notifyAlert: vi.fn(),
            }),
            MockProvider(OrganisationService),
            MockProvider(SupportGroupsService, groups),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        location.hash = '';
        clearToasts();

        // Passthrough spies (spy: true) call the real ts-client otherwise, so
        // stub each function the service touches with a safe default.
        vi.mocked(ts_client.alerts.show).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.alert_dashboards.show).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.alert_dashboards.query).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        vi.mocked(ts_client.alert_dashboards.alerts).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        vi.mocked(ts_client.systems.show).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.alert_dashboards.destroy).mockResolvedValue(
            mockReply(undefined),
        );
        vi.mocked(ts_client.alerts.destroy).mockResolvedValue(
            mockReply(undefined),
        );
        place = startTestPlaceClient();
        place.setToken('jwt-token');
        const broker = mock_mqtt_connect() as any;
        broker.options = {};
        mock_mqtt_connect.mockClear();

        confirm_reason = 'close';
        dialog_close = vi.fn();
        dialog = {
            open: vi.fn(() => ({
                componentInstance: { event: NEVER, loading: { set: vi.fn() } },
                closed: of({ reason: confirm_reason }),
                close: dialog_close,
            })),
        };

        group_id.set('');
        scope.set(null);
        scope_ready.set(true);
        active_region = signal<unknown>(undefined);
        org = {
            waitUntilInitialised: vi.fn(() => Promise.resolve()),
            active_region,
            region: undefined,
            organisation: { id: 'org-1' },
        };
        spectator = createService({
            providers: [
                MockProvider(OrganisationService, org),
                MockProvider(AlertNotificationService, {
                    notifyAlert: vi.fn(),
                }),
                MockProvider(Dialog, dialog),
                MockProvider(SupportGroupsService, groups),
            ],
        });
    });

    afterEach(() => {
        spectator.service.ngOnDestroy?.();
    });

    describe('setRegionFromParams', () => {
        it('should set region and building signals from params', () => {
            spectator.service.setRegionFromParams('region-1', 'building-2');
            expect(spectator.service.region_id()).toBe('region-1');
            expect(spectator.service.building_id()).toBe('building-2');
        });

        it('should leave building untouched when omitted', () => {
            spectator.service.building_id.set('existing');
            spectator.service.setRegionFromParams('region-9');
            expect(spectator.service.region_id()).toBe('region-9');
            expect(spectator.service.building_id()).toBe('existing');
        });

        it('should keep the params region even after org initialisation resolves', async () => {
            spectator.service.setRegionFromParams('region-fixed', 'bld-fixed');
            await flush();
            // Constructor's post-init sync should not overwrite params region
            expect(spectator.service.region_id()).toBe('region-fixed');
            expect(spectator.service.building_id()).toBe('bld-fixed');
        });
    });

    describe('applyLocationParams', () => {
        it('should select every region for "all"', () => {
            spectator.service.region_id.set('region-1');
            spectator.service.building_id.set('building-1');
            spectator.service.applyLocationParams({ region: 'all' });
            expect(spectator.service.region_id()).toBe('');
            expect(spectator.service.building_id()).toBe('');
        });

        it('should apply a known region and building to the org', () => {
            const region = { id: 'region-1' };
            const building = { id: 'building-1' };
            const injected: any = spectator.inject(OrganisationService);
            injected.regions = [region];
            injected.buildings = [building];
            spectator.service.applyLocationParams({
                region: 'region-1',
                building: 'building-1',
            });
            expect(injected.region).toBe(region);
            expect(injected.building).toBe(building);
            expect(spectator.service.region_id()).toBe('region-1');
            expect(spectator.service.building_id()).toBe('building-1');
        });

        it('should ignore an unknown region', () => {
            const injected: any = spectator.inject(OrganisationService);
            injected.regions = [];
            spectator.service.applyLocationParams({ region: 'region-x' });
            expect(spectator.service.region_id()).toBe('');
        });
    });

    describe('location_query_params', () => {
        it('should write "all" for no region and keep building unset', () => {
            expect(spectator.service.location_query_params()).toEqual({
                region: 'all',
                building: undefined,
            });
        });

        it('should write "all" buildings for a region with no building', () => {
            spectator.service.region_id.set('region-1');
            expect(spectator.service.location_query_params()).toEqual({
                region: 'region-1',
                building: 'all',
            });
            spectator.service.building_id.set('building-1');
            expect(spectator.service.location_query_params().building).toBe(
                'building-1',
            );
        });
    });

    // The service picks its first region as it is created, so each test
    // creates another one once the org and URL are set
    describe('initial location', () => {
        type OrgStub = {
            region?: { id: string };
            regions: { id: string }[];
            buildings: { id: string }[];
        };
        let created: DashboardsService[];
        const org_stub = () =>
            spectator.inject(OrganisationService) as unknown as OrgStub;
        const create = async () => {
            const service = TestBed.runInInjectionContext(
                () => new DashboardsService(),
            );
            created.push(service);
            await flush();
            return service;
        };

        beforeEach(() => (created = []));
        afterEach(() => {
            created.forEach((service) => service.ngOnDestroy());
            location.hash = '';
        });

        it('starts on the org region and every building', async () => {
            org_stub().region = { id: 'rgn-1' };
            const service = await create();
            expect(service.region_id()).toBe('rgn-1');
            expect(service.building_id()).toBe('');
        });

        it('starts on the region and building in the URL', async () => {
            const stub = org_stub();
            stub.region = { id: 'rgn-1' };
            stub.regions = [{ id: 'rgn-2' }];
            stub.buildings = [{ id: 'bld-2' }];
            location.hash = '#/alerts?region=rgn-2&building=bld-2';
            const service = await create();
            expect(service.region_id()).toBe('rgn-2');
            expect(service.building_id()).toBe('bld-2');

            // the org region changing does not override the URL
            active_region.set({ id: 'rgn-3' });
            TestBed.tick();
            expect(service.region_id()).toBe('rgn-2');
        });

        it('follows the org region, picking every building', async () => {
            const service = await create();
            service.building_id.set('bld-1');
            active_region.set({ id: 'rgn-2' });
            TestBed.tick();
            expect(service.region_id()).toBe('rgn-2');
            expect(service.building_id()).toBe('');
        });
    });

    describe('setAlert', () => {
        it('should load the alert and clear the loading flag', async () => {
            const alert = { id: 'alert-1', name: 'Alert One' };
            vi.mocked(ts_client.alerts.show).mockResolvedValue(
                mockReply(alert as any),
            );

            await spectator.service.setAlert('alert-1');

            expect(ts_client.alerts.show).toHaveBeenCalledWith({
                id: 'alert-1',
            });
            expect(spectator.service.alert()).toBe(alert);
            expect(spectator.service.loading()).not.toContain('ALERT');
        });
    });

    describe('setDashboard', () => {
        it('should clear dashboard state when no id provided', async () => {
            spectator.service.alerts_list.set([{ id: 'x' } as any]);

            await spectator.service.setDashboard('');

            expect(spectator.service.dashboard()).toBeNull();
            expect(spectator.service.alerts_list()).toEqual([]);
            expect(ts_client.alert_dashboards.show).not.toHaveBeenCalled();
        });

        it('should load the dashboard and its alerts', async () => {
            const dashboard = { id: 'dash-1', name: 'Dash' };
            vi.mocked(ts_client.alert_dashboards.show).mockResolvedValue(
                mockReply(dashboard as any),
            );
            vi.mocked(ts_client.alert_dashboards.alerts).mockResolvedValue(
                mockPage({
                    data: [{ id: 'a1' }],
                } as any),
            );

            await spectator.service.setDashboard('dash-1');
            await flush();

            expect(ts_client.alert_dashboards.show).toHaveBeenCalledWith({
                id: 'dash-1',
            });
            expect(spectator.service.dashboard()).toBe(dashboard);
            expect(ts_client.alert_dashboards.alerts).toHaveBeenCalledWith({
                id: 'dash-1',
            });
            expect(spectator.service.alerts_list()).toEqual([{ id: 'a1' }]);
        });

        it('should clear the loading flag and report a failed load', async () => {
            vi.mocked(ts_client.alert_dashboards.show).mockRejectedValue(
                new Error('offline'),
            );

            await spectator.service.setDashboard('dash-1');

            expect(spectator.service.loading()).not.toContain('DASHBOARD');
            expect(toasts().length).toBeGreaterThan(0);
        });
    });

    describe('loadDashboards', () => {
        it('should query dashboards and populate the list', async () => {
            vi.mocked(ts_client.alert_dashboards.query).mockResolvedValue(
                mockPage({
                    data: [{ id: 'd1' }, { id: 'd2' }],
                } as any),
            );

            await spectator.service.loadDashboards();

            expect(ts_client.alert_dashboards.query).toHaveBeenCalledWith({
                limit: 100,
            });
            expect(spectator.service.dashboard_list()).toEqual([
                { id: 'd1' },
                { id: 'd2' },
            ]);
            expect(spectator.service.loading()).not.toContain('DASHBOARD_LIST');
        });
    });

    describe('removeDashboard', () => {
        it('should do nothing when the confirmation is dismissed', async () => {
            confirm_reason = 'close';

            await spectator.service.removeDashboard({
                id: 'dash-1',
                name: 'Dash',
            } as any);

            expect(ts_client.alert_dashboards.destroy).not.toHaveBeenCalled();
            expect(toasts()).toHaveLength(0);
        });

        it('should remove the dashboard and reload when confirmed', async () => {
            confirm_reason = 'done';

            await spectator.service.removeDashboard({
                id: 'dash-1',
                name: 'Dash',
            } as any);
            await flush();

            expect(ts_client.alert_dashboards.destroy).toHaveBeenCalledWith({
                id: 'dash-1',
            });
            expect(dialog_close).toHaveBeenCalled();
            expect(toasts().length).toBeGreaterThan(0);
            expect(ts_client.alert_dashboards.query).toHaveBeenCalled();
        });

        it('should close the confirmation and report a failed removal', async () => {
            confirm_reason = 'done';
            vi.mocked(ts_client.alert_dashboards.destroy).mockRejectedValue(
                new Error('offline'),
            );

            await spectator.service.removeDashboard({
                id: 'dash-1',
                name: 'Dash',
            } as any);
            await flush();

            expect(dialog_close).toHaveBeenCalled();
            expect(toasts().length).toBeGreaterThan(0);
            expect(ts_client.alert_dashboards.query).not.toHaveBeenCalled();
        });
    });

    describe('removeDashboardAlert', () => {
        it('should do nothing when the confirmation is dismissed', async () => {
            confirm_reason = 'close';

            await spectator.service.removeDashboardAlert({
                id: 'alert-1',
                name: 'Alert',
            } as any);

            expect(ts_client.alerts.destroy).not.toHaveBeenCalled();
            expect(toasts()).toHaveLength(0);
        });

        it('should remove the alert and reload dashboard alerts when confirmed', async () => {
            spectator.service.dashboard.set({ id: 'dash-1' } as any);
            confirm_reason = 'done';

            await spectator.service.removeDashboardAlert({
                id: 'alert-1',
                name: 'Alert',
            } as any);
            await flush();

            expect(ts_client.alerts.destroy).toHaveBeenCalledWith({
                id: 'alert-1',
            });
            expect(dialog_close).toHaveBeenCalled();
            expect(toasts().length).toBeGreaterThan(0);
            expect(ts_client.alert_dashboards.alerts).toHaveBeenCalledWith({
                id: 'dash-1',
            });
        });

        it("should refresh the alert's dashboard row in the dashboard list", async () => {
            confirm_reason = 'done';
            spectator.service.dashboard_alert_map.set({
                'dash-2': [{ id: 'alert-1' }] as any,
            });

            await spectator.service.removeDashboardAlert({
                id: 'alert-1',
                name: 'Alert',
                alert_dashboard_id: 'dash-2',
            } as any);
            await flush();

            expect(ts_client.alert_dashboards.alerts).toHaveBeenCalledWith({
                id: 'dash-2',
            });
            expect(spectator.service.dashboard_alert_map()['dash-2']).toEqual(
                [],
            );
        });
    });

    describe('loadDashboardAlerts', () => {
        it('should not query when there is no dashboard and no id', async () => {
            await spectator.service.loadDashboardAlerts();
            expect(ts_client.alert_dashboards.alerts).not.toHaveBeenCalled();
        });

        it('should populate alerts_list for the active dashboard', async () => {
            spectator.service.dashboard.set({ id: 'dash-1' } as any);
            vi.mocked(ts_client.alert_dashboards.alerts).mockResolvedValue(
                mockPage({
                    data: [{ id: 'alert-a' }],
                } as any),
            );

            await spectator.service.loadDashboardAlerts();

            expect(ts_client.alert_dashboards.alerts).toHaveBeenCalledWith({
                id: 'dash-1',
            });
            expect(spectator.service.alerts_list()).toEqual([
                { id: 'alert-a' },
            ]);
        });

        it('should populate the dashboard alert map when an id is provided', async () => {
            vi.mocked(ts_client.alert_dashboards.alerts).mockResolvedValue(
                mockPage({
                    data: [{ id: 'alert-b' }],
                } as any),
            );

            await spectator.service.loadDashboardAlerts('dash-2');

            expect(ts_client.alert_dashboards.alerts).toHaveBeenCalledWith({
                id: 'dash-2',
            });
            expect(spectator.service.dashboard_alert_map()['dash-2']).toEqual([
                { id: 'alert-b' },
            ]);
            // alerts_list for the active dashboard should stay untouched
            expect(spectator.service.alerts_list()).toEqual([]);
        });
    });

    describe('listenForDashboardAlerts', () => {
        it('should not connect to the broker when there is no dashboard', async () => {
            await spectator.service.listenForDashboardAlerts();
            expect(mock_mqtt_connect).not.toHaveBeenCalled();
        });

        it('should connect to the broker of the PlaceOS server in the native app', async () => {
            const native_window = window as typeof window & {
                Capacitor?: { isNativePlatform: () => boolean };
            };
            native_window.Capacitor = { isNativePlatform: () => true };
            setNativeDomain('org.place.tech');
            try {
                await spectator.service.listenForDashboardAlerts(true);
                await flush();
                expect(mock_mqtt_connect).toHaveBeenCalledWith(
                    'wss://org.place.tech/api/mqtt/',
                    expect.anything(),
                );
            } finally {
                delete native_window.Capacitor;
                clearNativeDomain();
            }
        });

        it('should connect to the broker when forced', async () => {
            await spectator.service.listenForDashboardAlerts(true);
            await flush();

            expect(mock_mqtt_connect).toHaveBeenCalledTimes(1);
            const [, options] = mock_mqtt_connect.mock.calls[0] as any;
            // connections are opened by the service, never by the client
            expect(options).toEqual(
                expect.objectContaining({
                    manualConnect: true,
                    reconnectPeriod: 0,
                    reconnectOnConnackError: true,
                    connectTimeout: 2 ** 31 - 1,
                }),
            );
            const broker = (mock_mqtt_connect as any)();
            expect(broker.options).toEqual(
                expect.objectContaining({
                    username: 'jwt-token',
                    password: 'jwt-token',
                }),
            );
            expect(broker.reconnect).toHaveBeenCalledTimes(1);
        });
    });

    // The broker checks the token only as a connection opens, so each
    // reconnection needs one that is current, not the one first connected with
    describe('broker reconnection', () => {
        const broker = () => (mock_mqtt_connect as any)();
        const handler = (event: string) =>
            broker().on.mock.calls.find(([name]) => name === event)[1];

        beforeEach(async () => {
            vi.useFakeTimers();
            await spectator.service.listenForDashboardAlerts(true);
            await flush();
            handler('connect')();
            broker().reconnect.mockClear();
        });

        afterEach(() => {
            (spectator.service as any).destroy();
            vi.clearAllTimers();
            vi.useRealTimers();
        });

        it('reports the connection down only after the first wait', async () => {
            expect(spectator.service.broker_down()).toBe(false);
            handler('close')();
            // still in the first wait for a connection
            expect(spectator.service.broker_down()).toBe(false);
            await vi.advanceTimersByTimeAsync(15_000);
            expect(spectator.service.broker_down()).toBe(true);
            handler('connect')();
            expect(spectator.service.broker_down()).toBe(false);
        });

        it('reconnects with a renewed token once the connection drops', async () => {
            place.setToken('fresh-token');

            handler('close')();
            await vi.advanceTimersByTimeAsync(1000);

            expect(place.authorize).toHaveBeenCalled();
            expect(broker().options.username).toBe('fresh-token');
            expect(broker().options.password).toBe('fresh-token');
            expect(broker().reconnect).toHaveBeenCalledTimes(1);
        });

        it('does not reconnect before a token is available', async () => {
            const renew = pendingToken();

            handler('close')();
            await vi.advanceTimersByTimeAsync(5000);
            expect(broker().reconnect).not.toHaveBeenCalled();

            renew('fresh-token');
            await flush();
            expect(broker().options.username).toBe('fresh-token');
            expect(broker().reconnect).toHaveBeenCalledTimes(1);
        });

        it('tries again, backing off, when the token cannot be renewed', async () => {
            place.setToken('fresh-token');
            place.authorize.mockRejectedValueOnce('Failed to generate token');

            handler('close')();
            await vi.advanceTimersByTimeAsync(1000);
            expect(broker().reconnect).not.toHaveBeenCalled();

            await vi.advanceTimersByTimeAsync(2000);
            expect(broker().options.username).toBe('fresh-token');
            expect(broker().reconnect).toHaveBeenCalledTimes(1);
        });

        // the client opens a new socket for each attempt without closing one
        // still being established, so an attempt must fail before the next
        it('waits for a slow connection to fail before opening another', async () => {
            handler('close')();
            await vi.advanceTimersByTimeAsync(1000);
            expect(broker().reconnect).toHaveBeenCalledTimes(1);

            await (spectator.service as any)._connectBroker();
            await vi.advanceTimersByTimeAsync(60_000);
            expect(broker().reconnect).toHaveBeenCalledTimes(1);

            handler('close')();
            await vi.advanceTimersByTimeAsync(2000);
            expect(broker().reconnect).toHaveBeenCalledTimes(2);
        });

        it('does not open another connection while authorising one', async () => {
            const renew = pendingToken();

            handler('close')();
            await vi.advanceTimersByTimeAsync(1000);
            const requests = place.authorize.mock.calls.length;
            await (spectator.service as any)._connectBroker();
            await vi.advanceTimersByTimeAsync(0);
            expect(place.authorize).toHaveBeenCalledTimes(requests);

            renew('fresh-token');
            await flush();
            expect(broker().reconnect).toHaveBeenCalledTimes(1);
        });

        it('does not open another connection while connected', async () => {
            await (spectator.service as any)._connectBroker();
            await flush();
            expect(broker().reconnect).not.toHaveBeenCalled();
        });

        it('backs off to at most 3 minutes between attempts', async () => {
            place.authorize.mockRejectedValue('offline');
            handler('close')();
            // 1s, 2s, 4s ... 128s, then capped at 180s
            await vi.advanceTimersByTimeAsync(255_000);
            const attempts = place.authorize.mock.calls.length;

            await vi.advanceTimersByTimeAsync(179_000);
            expect(place.authorize).toHaveBeenCalledTimes(attempts);
            await vi.advanceTimersByTimeAsync(1000);
            expect(place.authorize).toHaveBeenCalledTimes(attempts + 1);
        });

        it('stops reconnecting once destroyed', async () => {
            (spectator.service as any).destroy();
            expect(broker().end).toHaveBeenCalledWith(true);

            handler('close')();
            await vi.advanceTimersByTimeAsync(60_000);
            expect(broker().reconnect).not.toHaveBeenCalled();
        });

        it('subscribes again on each new connection', async () => {
            await vi.advanceTimersByTimeAsync(1000);
            broker().subscribe.mockClear();

            handler('close')();
            await vi.advanceTimersByTimeAsync(1000);
            handler('connect')();
            await vi.advanceTimersByTimeAsync(1000);

            expect(broker().subscribe).toHaveBeenCalled();
        });
    });

    // The broker is the source of truth: each topic's latest value raises or
    // clears an alert, and nothing is checked again over REST
    describe('broker messages', () => {
        const HOUR = 60 * 60_000;
        const topic = (system: string, device: string, index = 1) =>
            `placeos/org-1/state/_/bld/lvl/_/${system}/driver-1/${device}/${index}/connected/false`;
        const send = (
            t: string,
            payload: unknown,
            time = 1,
            retained = false,
        ) =>
            (spectator.service as any)._handleBrokerMessage(
                t,
                Buffer.from(
                    payload === ''
                        ? ''
                        : JSON.stringify({ time, value: payload }),
                ),
                retained,
            );

        beforeEach(() => {
            vi.useFakeTimers();
            // Run the effect that listens again when the group scope changes
            // now, as it does when the app starts. Left to the scheduler, its
            // first run can land mid-test and drop the values sent so far.
            TestBed.tick();
        });
        afterEach(() => vi.useRealTimers());

        it('raises an alert from the latest value only', () => {
            spectator.service.alerts_list.set([disconnected]);
            send(topic('sys-1', 'Display'), false);
            send(topic('sys-2', 'Display'), false);
            vi.advanceTimersByTime(100);
            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-1', 'sys-2']);
            expect(ts_client.systems.show).not.toHaveBeenCalled();

            // Source removes the false topic when the module reconnects
            send(topic('sys-1', 'Display'), '');
            vi.advanceTimersByTime(100);
            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-2']);
        });

        it('updates the alerts while messages keep arriving', () => {
            spectator.service.alerts_list.set([disconnected]);
            send(topic('sys-1', 'Display'), false);
            // a message every 20ms, faster than the update waits for
            for (let i = 0; i < 5; i++) {
                vi.advanceTimersByTime(20);
                send(topic('sys-2', 'Display'), true);
            }
            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-1']);
        });

        // switching tabs sets the dashboard again, replacing the alert list,
        // while the connection and its subscriptions carry on
        it('raises disconnected devices without a dashboard, after it is set again', async () => {
            await spectator.service.listenForDashboardAlerts(true);
            await vi.advanceTimersByTimeAsync(0);
            (mock_mqtt_connect as any)().on.mock.calls.find(
                ([name]) => name === 'connect',
            )[1]();
            // subscribed, so resubscribing does not drop what is sent next
            await vi.advanceTimersByTimeAsync(1000);
            // the default is not kept in the dashboard's list
            expect(spectator.service.alerts_list()).toEqual([]);

            await spectator.service.setDashboard('');
            await spectator.service.listenForDashboardAlerts(true);
            send(topic('sys-1', 'Display'), false);
            await vi.advanceTimersByTimeAsync(100);

            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-1']);
            (spectator.service as any).destroy();
        });

        it('uses the configured severity for each offline module in system order', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            vi.mocked(ts_client.systems.show).mockResolvedValue(
                mockReply(
                    mockData(ts_client.System, {
                        modules: ['mod-a', 'mod-b', 'mod-c', 'mod-d'],
                        module_data: [
                            {
                                id: 'mod-d',
                                name: 'Display',
                                custom_name: 'Projector',
                                alert_level: 'low',
                            },
                            {
                                id: 'mod-b',
                                name: 'Display',
                                alert_level: 'critical',
                            },
                            { id: 'mod-a', name: 'Display', alert_level: null },
                            {
                                id: 'mod-c',
                                name: 'Display',
                                alert_level: 'high',
                            },
                        ],
                    }),
                ),
            );
            send(topic('sys-1', 'Display'), false);
            send(topic('sys-1', 'Display', 2), false);
            send(topic('sys-1', 'Display', 3), false);
            send(topic('sys-1', 'Projector'), false);
            await vi.advanceTimersByTimeAsync(100);

            expect(ts_client.systems.show).toHaveBeenCalledExactlyOnceWith({
                sys_id: 'sys-1',
                complete: true,
            });
            expect(
                spectator.service
                    .dashboard_alerts()
                    .map(({ device, severity }) => [device, severity]),
            ).toEqual([
                ['Display_1', 'medium'],
                ['Display_2', 'critical'],
                ['Display_3', 'high'],
                ['Projector_1', 'low'],
            ]);
            expect(notifyAlert).toHaveBeenCalledTimes(4);
            expect(notifyAlert).toHaveBeenCalledWith(
                expect.objectContaining({
                    device: 'Display_2',
                    severity: 'critical',
                }),
            );
        });

        it('keeps offline alerts at medium when system details cannot be loaded', async () => {
            vi.mocked(ts_client.systems.show).mockRejectedValue(
                new Error('Unavailable'),
            );
            send(topic('sys-1', 'Display'), false);
            await vi.advanceTimersByTimeAsync(100);

            expect(spectator.service.dashboard_alerts()).toEqual([
                expect.objectContaining({
                    device: 'Display_1',
                    severity: 'medium',
                }),
            ]);
        });

        it('drops the alert of a topic the broker removes', () => {
            spectator.service.alerts_list.set([disconnected]);
            send(topic('sys-1', 'Display', 2), false);
            vi.advanceTimersByTime(100);
            expect(spectator.service.dashboard_alerts()).toHaveLength(1);

            // source empties a retained topic when its module is deleted
            send(topic('sys-1', 'Display', 2), '');
            vi.advanceTimersByTime(100);
            expect(spectator.service.dashboard_alerts()).toEqual([]);
        });

        it('ignores a message it cannot read', () => {
            spectator.service.alerts_list.set([disconnected]);
            send(topic('sys-1', 'Display'), false);
            vi.advanceTimersByTime(100);
            (spectator.service as any)._handleBrokerMessage(
                topic('sys-1', 'Display'),
                Buffer.from('not json'),
            );
            vi.advanceTimersByTime(100);
            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-1']);
        });

        it('notifies an alert once while raised, and again when it returns', () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            spectator.service.alerts_list.set([disconnected]);
            send(topic('sys-1', 'Display'), false);
            vi.advanceTimersByTime(100);
            send(topic('sys-2', 'Display'), true);
            vi.advanceTimersByTime(100);
            expect(notifyAlert).toHaveBeenCalledTimes(1);
            expect(notifyAlert).toHaveBeenCalledWith(
                expect.objectContaining({
                    location: 'sys-1',
                    device: 'Display_1',
                }),
            );

            send(topic('sys-1', 'Display'), '');
            vi.advanceTimersByTime(100);
            send(topic('sys-1', 'Display'), false);
            vi.advanceTimersByTime(100);
            expect(notifyAlert).toHaveBeenCalledTimes(2);
        });

        it.each([
            { online_ms: HOUR - 1, notifications: 1 },
            { online_ms: HOUR, notifications: 1 },
            { online_ms: HOUR + 1, notifications: 2 },
        ])(
            'uses the offline report time after $online_ms ms online',
            async ({ online_ms, notifications }) => {
                const { notifyAlert } = spectator.inject(
                    AlertNotificationService,
                );
                const device = topic('sys-1', 'Display');
                send(device, false);
                await vi.advanceTimersByTimeAsync(100);
                expect(notifyAlert).toHaveBeenCalledTimes(1);

                send(device, '');
                await vi.advanceTimersByTimeAsync(100);
                expect(spectator.service.dashboard_alerts()).toEqual([]);

                await vi.advanceTimersByTimeAsync(online_ms - 100);
                send(device, false);
                await vi.advanceTimersByTimeAsync(100);
                expect(spectator.service.dashboard_alerts()).toHaveLength(1);
                expect(notifyAlert).toHaveBeenCalledTimes(notifications);
            },
        );

        it('starts a new recovery window each time a flapping device comes back online', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            const device = topic('sys-1', 'Display');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);
            send(device, '');
            send(device, false);
            await vi.advanceTimersByTimeAsync(HOUR + 100);
            expect(notifyAlert).toHaveBeenCalledTimes(1);

            send(device, '');
            await vi.advanceTimersByTimeAsync(1000);
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);
            expect(notifyAlert).toHaveBeenCalledTimes(1);
        });

        it('does not notify again when the same outage returns in retained state', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            const device = topic('sys-1', 'Display');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);

            (spectator.service as any)._clearBrokerValues();
            send(device, false, 1, true);
            await vi.advanceTimersByTimeAsync(100);
            expect(spectator.service.dashboard_alerts()).toHaveLength(1);
            expect(notifyAlert).toHaveBeenCalledTimes(1);
        });

        it('uses the original start time of a retained outage after recovery', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            const device = topic('sys-1', 'Display');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);
            send(device, '');
            const offline_at = Math.floor((Date.now() + 1000) / 1000);

            (spectator.service as any)._clearBrokerValues();
            await vi.advanceTimersByTimeAsync(HOUR + 1000);
            send(device, false, offline_at, true);
            await vi.advanceTimersByTimeAsync(100);

            expect(spectator.service.dashboard_alerts()).toHaveLength(1);
            expect(notifyAlert).toHaveBeenCalledTimes(1);
        });

        it('keeps the cooldown when module details are temporarily unavailable', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            vi.mocked(ts_client.systems.show)
                .mockResolvedValueOnce(
                    mockReply(
                        mockData(ts_client.System, {
                            modules: ['mod-1'],
                            module_data: [{ id: 'mod-1', name: 'Display' }],
                        }),
                    ),
                )
                .mockRejectedValueOnce(new Error('Unavailable'));
            const device = topic('sys-1', 'Display');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);
            send(device, '');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);

            expect(notifyAlert).toHaveBeenCalledTimes(1);
        });

        it('allows a new module at the same topic to notify immediately', async () => {
            const { notifyAlert } = spectator.inject(AlertNotificationService);
            const system = (id: string) =>
                mockReply(
                    mockData(ts_client.System, {
                        modules: [id],
                        module_data: [
                            { id, name: 'Display', alert_level: 'critical' },
                        ],
                    }),
                );
            vi.mocked(ts_client.systems.show)
                .mockResolvedValueOnce(system('mod-1'))
                .mockResolvedValueOnce(system('mod-2'));

            const device = topic('sys-1', 'Display');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);
            send(device, '');
            send(device, false);
            await vi.advanceTimersByTimeAsync(100);

            expect(notifyAlert).toHaveBeenCalledTimes(2);
        });
    });

    // "All groups" sees everything, so only the picked zone limits it
    describe('zones listened on for all groups', () => {
        const subscribed = () => {
            const service = spectator.service as any;
            service._mqtt_broker = mock_mqtt_connect();
            service._connected.set(true);
            spectator.service.alerts_list.set([disconnected]);
            service._listenToAlertTopics();
            return (mock_mqtt_connect() as any).subscribe.mock.calls.map(
                ([t]) => t,
            );
        };

        it('listens org wide with nothing picked', () => {
            expect(subscribed()).toEqual([
                'placeos/org-1/+/+/+/+/+/+/+/+/+/connected/false',
            ]);
        });

        it('listens on the picked region', () => {
            spectator.service.setRegionFromParams('rgn-1', '');
            expect(subscribed()).toEqual([
                'placeos/org-1/+/rgn-1/+/+/+/+/+/+/+/connected/false',
            ]);
        });

        it('listens on the picked building, not its whole region', () => {
            spectator.service.setRegionFromParams('rgn-1', 'bld-1');
            expect(subscribed()).toEqual([
                'placeos/org-1/+/+/bld-1/+/+/+/+/+/+/connected/false',
            ]);
        });
    });

    // A support group limits the hot list to the zones it can see
    describe('support groups', () => {
        const region = zone('rgn-1', 'org-1', ['region']);
        const building = zone('bld-1', 'rgn-1', ['building']);
        const level = zone('lvl-1', 'bld-1', ['level']);
        const denied = zone('lvl-2', 'bld-1', ['level']);
        const other_building = zone('bld-2', 'rgn-1', ['building']);
        const other_level = zone('lvl-9', 'bld-2', ['level']);
        const client = () => (mock_mqtt_connect as any)();
        const subscribed = () =>
            client()
                .subscribe.mock.calls.map(([topic]) => topic)
                .sort();
        const listen = () => {
            const service = spectator.service as any;
            service._mqtt_broker = client();
            service._connected.set(true);
            spectator.service.alerts_list.set([disconnected]);
            service._listenToAlertTopics();
        };

        beforeEach(() => {
            group_id.set('group-1');
            // granted building 1 (less its second level) and a level of
            // building 2
            scope.set(
                groupScope(
                    [building, level, other_level],
                    [building, denied, other_level],
                    [region, other_building],
                ),
            );
        });

        it('listens on the zones the group was granted, not org wide', () => {
            listen();
            expect(subscribed()).toEqual([
                'placeos/org-1/+/+/+/lvl-9/+/+/+/+/+/connected/false',
                'placeos/org-1/+/+/bld-1/+/+/+/+/+/+/connected/false',
            ]);
        });

        it('narrows a picked building above a granted zone to that zone', () => {
            spectator.service.building_id.set('bld-2');
            listen();
            expect(subscribed()).toEqual([
                'placeos/org-1/+/+/+/lvl-9/+/+/+/+/+/connected/false',
            ]);
        });

        it('listens on a picked building the group can see as a whole', () => {
            spectator.service.building_id.set('bld-1');
            listen();
            expect(subscribed()).toEqual([
                'placeos/org-1/+/+/bld-1/+/+/+/+/+/+/connected/false',
            ]);
        });

        it('listens on nothing while the group loads', () => {
            scope.set(groupScope([], []));
            listen();
            expect(client().subscribe).not.toHaveBeenCalled();
        });

        it('ignores values from zones the group is denied or cannot see', () => {
            vi.useFakeTimers();
            const send = (zones: string, system: string) =>
                (spectator.service as any)._handleBrokerMessage(
                    `placeos/org-1/state/rgn-1/${zones}/_/${system}/drv/Display/1/connected/false`,
                    Buffer.from(JSON.stringify({ time: 1, value: false })),
                );
            spectator.service.alerts_list.set([disconnected]);
            send('bld-1/lvl-1', 'sys-in');
            send('bld-1/lvl-2', 'sys-denied');
            send('bld-2/lvl-3', 'sys-other');
            send('bld-2/lvl-9', 'sys-level');
            vi.advanceTimersByTime(100);
            expect(
                spectator.service.dashboard_alerts().map((a) => a.location),
            ).toEqual(['sys-in', 'sys-level']);
            vi.useRealTimers();
        });

        it('resets a region the group cannot see to every region', () => {
            spectator.service.setRegionFromParams('rgn-elsewhere', 'bld-x');
            TestBed.tick();
            expect(spectator.service.region_id()).toBe('');
            expect(spectator.service.building_id()).toBe('');
        });

        it('keeps a region the group can see, resetting only the building', () => {
            spectator.service.setRegionFromParams('rgn-1', 'bld-x');
            TestBed.tick();
            expect(spectator.service.region_id()).toBe('rgn-1');
            expect(spectator.service.building_id()).toBe('');
        });

        it('waits for the group scope to settle before resetting', () => {
            scope_ready.set(false);
            spectator.service.setRegionFromParams('rgn-elsewhere', 'bld-x');
            TestBed.tick();
            expect(spectator.service.region_id()).toBe('rgn-elsewhere');

            scope_ready.set(true);
            TestBed.tick();
            expect(spectator.service.region_id()).toBe('');
        });

        it('listens again when the group changes', async () => {
            await spectator.service.listenForDashboardAlerts(true);
            await flush();
            const service = spectator.service as any;
            service._connected.set(true);
            TestBed.tick();
            client().subscribe.mockClear();

            group_id.set('group-2');
            scope.set(
                groupScope([other_level], [other_level], [other_building]),
            );
            TestBed.tick();
            await vi.waitFor(() =>
                expect(subscribed()).toEqual([
                    'placeos/org-1/+/+/+/lvl-9/+/+/+/+/+/connected/false',
                ]),
            );
        });
    });
});
