import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    InlineNoteComponent,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    SpinnerComponent,
    TooltipDirective,
} from '@placeos/components';
import { systems } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { DashboardsService } from './dashboards/dashboards.service';
import { afterPageTransition } from './page-transitions';
import { LinkRoom, RoomLinksService } from './room-links.service';
import { ALERT_SEVERITY_DISPLAY } from './ui/alert-severity';
import { PulseOnChangeDirective } from './ui/pulse-on-change.directive';
import { widthBelow } from './ui/screen-width';
import { StagehandPageComponent } from './ui/stagehand-page.component';

@Component({
    selector: 'stagehand-alerts',
    template: `
        <stagehand-page heading="AV Systems Alerts">
            <div page-header class="flex-1"></div>
            @if (dashboard()) {
                <a
                    page-header
                    icon
                    ripple
                    class="hover:bg-base-200 rounded-xl"
                    aria-label="Manage selected dashboard"
                    [routerLink]="['/dashboards', dashboard(), 'alerts']"
                    appTooltip="Manage Dashboard"
                >
                    <icon>settings</icon>
                </a>
            }
            <div page-header class="w-full sm:w-auto sm:min-w-64">
                <app-form-field class="no-subscript w-full">
                    <app-select
                        id="alerts-dashboard"
                        [(ngModel)]="dashboard"
                        (ngModelChange)="setDashboard($event)"
                        aria-label="Dashboard"
                        placeholder="Select dashboard"
                    >
                        <app-option [value]="''"
                            >Disconnected Devices</app-option
                        >
                        @for (item of dashboards(); track item.id) {
                            <app-option [value]="item.id">{{
                                item.name
                            }}</app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            <div
                class="grid w-full flex-1 grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3"
            >
                <div
                    class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border px-4 py-2 shadow-sm"
                >
                    <icon class="text-error mb-5 text-3xl" className="outlined"
                        >warning</icon
                    >
                    <div class="flex-1">
                        <h2 class="text-xl font-medium">Critical</h2>
                        <div class="stagehand-muted text-sm">
                            Attention required
                        </div>
                    </div>
                    <div class="px-2 text-4xl font-bold">
                        <span
                            class="inline-block"
                            [pulseOnChange]="critical_alerts()"
                            >{{ critical_alerts() || '0' }}</span
                        >
                    </div>
                </div>
                <div
                    class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border px-4 py-2 shadow-sm"
                >
                    <icon
                        class="text-warning mb-5 text-3xl"
                        className="outlined"
                        >error</icon
                    >
                    <div class="flex-1">
                        <h2 class="text-xl font-medium">Warnings</h2>
                        <div class="stagehand-muted text-sm">
                            May require attention
                        </div>
                    </div>
                    <div class="px-2 text-4xl font-bold">
                        <span
                            class="inline-block"
                            [pulseOnChange]="warning_alerts()"
                            >{{ warning_alerts() || '0' }}</span
                        >
                    </div>
                </div>
                <div
                    class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border px-4 py-2 shadow-sm"
                >
                    <icon class="text-info mb-5 text-3xl" className="outlined"
                        >schedule</icon
                    >
                    <div class="flex-1">
                        <h2 class="text-xl font-medium">Open</h2>
                        <div class="stagehand-muted text-sm">
                            Pending resolution
                        </div>
                    </div>
                    <div class="px-2 text-4xl font-bold">
                        <span
                            class="inline-block"
                            [pulseOnChange]="open_alerts()"
                            >{{ open_alerts() || '0' }}</span
                        >
                    </div>
                </div>
            </div>
            <div
                class="flex flex-col items-center space-y-2 px-4 lg:flex-row lg:space-y-0 lg:space-x-2"
            >
                <div class="w-full max-w-full flex-1 lg:max-w-1/2">
                    <app-form-field class="no-subscript bg-base-100 w-full">
                        <icon prefix class="relative -left-2 text-2xl"
                            >search</icon
                        >
                        <input
                            id="alerts-search"
                            aria-label="Search alerts"
                            [ngModel]="search()"
                            (ngModelChange)="search.set($event)"
                            placeholder="Search for alert or location..."
                        />
                    </app-form-field>
                </div>
                <div
                    class="flex w-full max-w-full flex-1 flex-col gap-2 sm:flex-row sm:items-center lg:max-w-1/2"
                >
                    <div class="min-w-0 flex-1">
                        <app-form-field class="no-subscript bg-base-100 w-full">
                            <app-select
                                id="alerts-severity"
                                aria-label="Severity"
                                placeholder="All Severities"
                                [ngModel]="severity()"
                                (ngModelChange)="severity.set($event)"
                            >
                                <app-option value="">All Severities</app-option>
                                <app-option value="critical"
                                    >Critical</app-option
                                >
                                <app-option value="high">Warning</app-option>
                                <app-option value="medium">Info</app-option>
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="min-w-0 flex-1">
                        <app-form-field class="no-subscript bg-base-100 w-full">
                            <app-select
                                id="alerts-device-type"
                                aria-label="Device type"
                                placeholder="All Device Types"
                                [ngModel]="device_type()"
                                (ngModelChange)="device_type.set($event)"
                            >
                                <app-option value="">All Devices</app-option>
                                <app-option value="display">Display</app-option>
                                <app-option value="audio">Audio</app-option>
                                <app-option value="video">Video</app-option>
                                <app-option value="network">Network</app-option>
                                <app-option value="control"
                                    >Control System</app-option
                                >
                            </app-select>
                        </app-form-field>
                    </div>
                </div>
            </div>
            <div class="overflow-auto p-4">
                <!-- Present before its text, so screen readers announce the change -->
                <div role="status">
                    @if (show_connection_warning()) {
                        <app-inline-note
                            class="mb-4"
                            type="warning"
                            icon="cloud_off"
                        >
                            Live alerts are not connected. Trying again…
                        </app-inline-note>
                    }
                </div>
                @if (show_alert_list_loading()) {
                    <div class="flex h-48 w-full items-center justify-center">
                        <app-spinner label="Loading alerts" [diameter]="36" />
                    </div>
                } @else {
                    <simple-table
                        animate.enter="stagehand-fade-in"
                        class="bg-base-100 block w-full overflow-hidden text-sm lg:min-w-4xl"
                        [data]="filtered_alerts()"
                        [filter]="search()"
                        [columns]="[
                            {
                                key: 'actions',
                                name: ' ',
                                content: actions_template,
                                sortable: false,
                                size: '6rem',
                            },
                            {
                                key: 'severity',
                                name: 'Severity',
                                content: severity_template,
                                size: '8rem',
                                show: !below_sm(),
                            },
                            {
                                key: 'issue',
                                name: 'Issue',
                                content: issue_template,
                            },
                            {
                                key: 'type',
                                name: 'Device',
                                content: device_template,
                                show: !below_lg(),
                            },
                            {
                                key: 'location',
                                name: 'Location',
                                content: location_template,
                                show: !below_sm(),
                            },
                            {
                                key: 'status',
                                name: 'Status',
                                content: status_template,
                                show: false,
                                size: '9rem',
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="
                            alert_list().length
                                ? 'No alerts match the current filters'
                                : 'No active alerts'
                        "
                    ></simple-table>
                }
                <ng-template #issue_template let-row="row">
                    <div class="p-4 text-sm">
                        <div class="flex items-center gap-1">
                            <!-- The severity column is hidden on narrow screens -->
                            @if (below_sm()) {
                                @let severity = severity_types[row.severity];
                                <icon
                                    className="material-symbols-outlined"
                                    class="shrink-0 text-lg"
                                    [class]="severity?.class"
                                    [label]="severity?.text || ''"
                                    >{{ severity?.icon }}</icon
                                >
                            }
                            <div class="min-w-0 truncate font-medium">
                                {{ row.subject }}
                            </div>
                        </div>
                        <div class="stagehand-subtle max-w-48">
                            {{ row.body }}
                        </div>
                        <!-- The location column is hidden on narrow screens -->
                        @if (below_sm()) {
                            <div class="mt-1 flex items-center gap-1 text-xs">
                                <icon class="text-base">location_on</icon>
                                <span>{{
                                    locationName(row.location) || row.location
                                }}</span>
                            </div>
                        }
                    </div>
                </ng-template>
                <ng-template #severity_template let-data="data">
                    <div
                        [class]="
                            'flex items-center space-x-2 p-4 ' +
                            severity_types[data]?.class
                        "
                    >
                        <icon
                            class="text-xl"
                            className="material-symbols-outlined"
                            >{{ severity_types[data]?.icon }}</icon
                        >
                        <div>{{ severity_types[data]?.text }}</div>
                    </div>
                </ng-template>
                <ng-template #device_template let-alert="row">
                    <div
                        class="flex items-center space-x-2 p-4 font-mono text-xs"
                    >
                        {{ alert.device }}
                        <icon
                            class="text-xl"
                            className="material-symbols-outlined"
                            >{{ device_types[alert.type]?.icon }}</icon
                        >
                        <div>
                            {{ device_types[alert.type]?.text }}
                        </div>
                    </div>
                </ng-template>
                <ng-template #location_template let-data="data">
                    <div class="px-4 py-2">
                        @let name = locationName(data);
                        <div>{{ name || data }}</div>
                        @if (name) {
                            <div class="stagehand-subtle text-xs">
                                {{ data }}
                            </div>
                        }
                    </div>
                </ng-template>
                <ng-template #status_template let-data="data">
                    <!-- Black text: the status colours are too light on their pale backgrounds -->
                    <div
                        class="mx-4 rounded-full px-4 py-2 text-sm capitalize"
                        [class.bg-success-light]="
                            data === 'resolved' || data === 'closed'
                        "
                        [class.bg-error-light]="data === 'open'"
                        [class.bg-warning-light]="data === 'in progress'"
                        [class.text-black]="
                            [
                                'resolved',
                                'closed',
                                'open',
                                'in progress',
                            ].includes(data)
                        "
                    >
                        {{ data }}
                    </div>
                </ng-template>
                <ng-template #actions_template let-row="row">
                    <div class="flex space-x-2 p-2">
                        <a
                            icon
                            default
                            ripple
                            [attr.aria-label]="'Manage room ' + row.location"
                            [href]="links.manageUrl(alertRoom(row.location))"
                            target="_blank"
                            rel="noopener noreferrer"
                            (click)="
                                links.openLink(
                                    $event,
                                    links.manageUrl(alertRoom(row.location)),
                                    'Manage ' +
                                        (locationName(row.location) ||
                                            row.location)
                                )
                            "
                            appTooltip="Manage Room"
                        >
                            <icon>build</icon>
                        </a>
                        <a
                            icon
                            default
                            ripple
                            [attr.aria-label]="'Control room ' + row.location"
                            [href]="links.controlUrl(alertRoom(row.location))"
                            target="_blank"
                            rel="noopener noreferrer"
                            (click)="
                                links.openLink(
                                    $event,
                                    links.controlUrl(alertRoom(row.location)),
                                    locationName(row.location) || row.location
                                )
                            "
                            appTooltip="Control Room"
                        >
                            <icon>devices</icon>
                        </a>
                    </div>
                </ng-template>
            </div>
        </stagehand-page>
    `,
    styles: [``],
    imports: [
        CommonModule,
        SimpleTableComponent,
        IconComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        StagehandPageComponent,
        PulseOnChangeDirective,
        FormsModule,
        TooltipDirective,
        SpinnerComponent,
        RouterLink,
        InlineNoteComponent,
    ],
})
export class AlertsComponent extends AsyncHandler implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _destroy_ref = inject(DestroyRef);
    private _dashboards = inject(DashboardsService);
    private _initialized = signal(false);
    private _waiting_for_first_alert = signal(true);
    private _location_names = signal<Record<string, string>>({});
    /** Control page address of each location that has its own */
    private _support_urls = signal<Record<string, string>>({});
    /** Locations whose name was asked for, so each is asked for once */
    private _requested_locations = new Set<string>();
    private _first_alert_watch = effect(() => {
        if (this.alert_list().length > 0) {
            this._waiting_for_first_alert.set(false);
        }
    });
    private _location_name_sync = effect(() => {
        for (const { location } of this.alert_list()) {
            if (!location || this._requested_locations.has(location)) continue;
            this._requested_locations.add(location);
            this._loadLocationName(location);
        }
    });

    public readonly search = signal('');
    /** Narrow screens hide the device and location columns */
    public readonly below_sm = widthBelow('sm');
    public readonly below_lg = widthBelow('lg');
    public readonly severity_types = ALERT_SEVERITY_DISPLAY;
    public readonly device_types = {
        display: { icon: 'devices', text: 'Display' },
        audio: { icon: 'mic', text: 'Audio' },
        video: { icon: 'videocam', text: 'Video' },
        network: { icon: 'lan', text: 'Network' },
        control: { icon: 'tv_remote', text: 'Control System' },
    };
    public readonly severity = signal('');
    public readonly device_type = signal('');
    public readonly status = signal('');

    private _query_sync = effect(() => {
        const search = this.search();
        const severity = this.severity();
        const device_type = this.device_type();
        const status = this.status();
        const location_params = this._dashboards.location_query_params();
        const initialized = this._initialized();

        // Skip until after we've loaded from query params
        if (!initialized) {
            return;
        }

        const query_params: Record<string, string | undefined> = {
            search: search || undefined,
            severity: severity || undefined,
            device_type: device_type || undefined,
            status: status || undefined,
            ...location_params,
        };

        // A navigation now would stop the transition to this page
        afterPageTransition(this._destroy_ref, () =>
            this._router.navigate([], {
                relativeTo: this._route,
                queryParams: query_params,
                replaceUrl: true,
            }),
        );
    });
    public readonly alert_list = this._dashboards.dashboard_alerts;
    public readonly dashboard = signal(null);
    public readonly dashboards = this._dashboards.dashboard_list.asReadonly();

    public readonly critical_alerts = computed(
        () => this.alert_list().filter((a) => a.severity === 'critical').length,
    );
    public readonly warning_alerts = computed(
        () => this.alert_list().filter((a) => a.severity === 'high').length,
    );
    public readonly open_alerts = computed(
        () => this.alert_list().filter((a) => a.status === 'open').length,
    );

    public readonly filtered_alerts = computed(() => {
        let list = this.alert_list();
        if (this.severity())
            list = list.filter((a) => a.severity === this.severity());
        if (this.device_type())
            list = list.filter((a) => a.type === this.device_type());
        if (this.status())
            list = list.filter((a) => a.status === this.status());
        return list;
    });
    public readonly show_alert_list_loading = computed(
        () => this._waiting_for_first_alert() && this.alert_list().length < 1,
    );
    /** The alerts shown are not live while the connection is down */
    public readonly show_connection_warning = this._dashboards.broker_down;

    public readonly links = inject(RoomLinksService);

    public ngOnInit() {
        // Load filters from query parameters
        const query_params = this._route.snapshot.queryParams;
        if (query_params['search']) {
            this.search.set(query_params['search']);
        }
        if (query_params['severity']) {
            this.severity.set(query_params['severity']);
        }
        if (query_params['device_type']) {
            this.device_type.set(query_params['device_type']);
        }
        if (query_params['status']) {
            this.status.set(query_params['status']);
        }
        this._dashboards.applyLocationParams(query_params);

        // Enable effect after loading from query params
        this._initialized.set(true);

        this._dashboards.loadDashboards();
        this.timeout('apply_dash', () => this._applyDashboard(''));
        const id = this._route.snapshot.paramMap.get('id');
        if (id) this.timeout('apply_dash', () => this._applyDashboard(id));
    }

    public async setDashboard(dash_id: string) {
        this.timeout(
            'route_dash',
            () => {
                // keep the filters in the URL
                this._router.navigate(['/alerts', dash_id], {
                    queryParamsHandling: 'preserve',
                });
                this.timeout('apply_dash', () => this._applyDashboard(dash_id));
            },
            100,
        );
    }

    private async _applyDashboard(id: string) {
        this._startAlertListLoadingWindow();
        await this._dashboards.setDashboard(id);
        this.dashboard.set(id);
        this._dashboards.listenForDashboardAlerts(true);
    }

    public locationName(location: string) {
        return this._location_names()[location] || '';
    }

    /** The room of an alert location, for its links */
    public alertRoom(location: string): LinkRoom {
        return { id: location, support_url: this._support_urls()[location] };
    }

    private async _loadLocationName(location: string) {
        const system = await systems
            .show({ sys_id: location })
            .then(orThrow)
            .catch(() => null);
        this._location_names.update((names) => ({
            ...names,
            [location]: system?.display_name || system?.name || '',
        }));
        if (system?.support_url) {
            this._support_urls.update((urls) => ({
                ...urls,
                [location]: system.support_url,
            }));
        }
    }

    private _startAlertListLoadingWindow() {
        this._waiting_for_first_alert.set(true);
        this.timeout(
            'alert_list_loading_timeout',
            () => this._waiting_for_first_alert.set(false),
            15000,
        );
    }
}
