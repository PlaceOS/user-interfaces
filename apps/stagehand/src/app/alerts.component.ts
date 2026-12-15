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
    TranslatePipe,
} from '@placeos/components';
import { systems } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import type { Alert } from './dashboards/broker-alerts';
import { DashboardsService } from './dashboards/dashboards.service';
import { afterPageTransition } from './page-transitions';
import { LinkRoom, RoomLinksService } from './room-links.service';
import { ALERT_SEVERITY_DISPLAY } from './ui/alert-severity';
import { PulseOnChangeDirective } from './ui/pulse-on-change.directive';
import { widthBelow } from './ui/screen-width';
import { StagehandPageComponent } from './ui/stagehand-page.component';

/** Status chip colour of each alert severity */
const SEVERITY_CHIP: Record<string, string> = {
    critical: 'var(--error)',
    high: 'var(--warn)',
    medium: 'var(--info)',
    low: 'var(--info)',
};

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
            <!-- The table fills the height under the counts and filters.
                 Short screens keep a smallest table height, so the page scrolls. -->
            <div class="flex h-full flex-col">
                <div
                    class="grid w-full grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3"
                >
                    <div
                        class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border px-4 py-2 shadow-sm"
                    >
                        <icon
                            class="text-error mb-5 text-3xl"
                            className="outlined"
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
                        <icon
                            class="text-info mb-5 text-3xl"
                            className="outlined"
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
                            <app-form-field
                                class="no-subscript bg-base-100 w-full"
                            >
                                <app-select
                                    id="alerts-severity"
                                    aria-label="Severity"
                                    placeholder="All Severities"
                                    [ngModel]="severity()"
                                    (ngModelChange)="severity.set($event)"
                                >
                                    <app-option value=""
                                        >All Severities</app-option
                                    >
                                    <app-option value="critical"
                                        >Critical</app-option
                                    >
                                    <app-option value="high"
                                        >Warning</app-option
                                    >
                                    <app-option value="medium">Info</app-option>
                                </app-select>
                            </app-form-field>
                        </div>
                        <div class="min-w-0 flex-1">
                            <app-form-field
                                class="no-subscript bg-base-100 w-full"
                            >
                                <app-select
                                    id="alerts-device-type"
                                    aria-label="Device type"
                                    placeholder="All Device Types"
                                    [ngModel]="device_type()"
                                    (ngModelChange)="device_type.set($event)"
                                >
                                    <app-option value=""
                                        >All Devices</app-option
                                    >
                                    <app-option value="display"
                                        >Display</app-option
                                    >
                                    <app-option value="audio">Audio</app-option>
                                    <app-option value="video">Video</app-option>
                                    <app-option value="network"
                                        >Network</app-option
                                    >
                                    <app-option value="control"
                                        >Control System</app-option
                                    >
                                </app-select>
                            </app-form-field>
                        </div>
                    </div>
                </div>
                <!-- Not a scroller: the page margin. The table scrolls itself, so
                 its header and pinned columns stay in view. -->
                <div class="flex min-h-80 flex-1 flex-col p-4">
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
                        <div
                            class="flex h-48 w-full items-center justify-center"
                        >
                            <app-spinner
                                label="Loading alerts"
                                [diameter]="36"
                            />
                        </div>
                    } @else {
                        <!-- Columns fold into the row details until the rest fit,
                         so the table does not scroll sideways -->
                        <simple-table
                            animate.enter="stagehand-fade-in"
                            class="bg-base-100 min-h-0 flex-1 rounded-lg text-sm"
                            [fill]="true"
                            [data]="filtered_alerts()"
                            [filter]="search()"
                            [columns]="[
                                {
                                    key: 'severity',
                                    name: 'Severity',
                                    value: severity_rank,
                                    content: severity_template,
                                    size: '7rem',
                                    show: !below_sm(),
                                    priority: 1,
                                },
                                {
                                    key: 'subject',
                                    name: 'Issue',
                                    content: issue_template,
                                    size: 'minmax(14rem, 2fr)',
                                    sticky: 'start',
                                },
                                {
                                    key: 'device',
                                    name: 'Device',
                                    content: device_template,
                                    size: 'minmax(10rem, 1fr)',
                                    priority: 3,
                                },
                                {
                                    key: 'location',
                                    name: 'Location',
                                    value: location_label,
                                    content: location_template,
                                    size: 'minmax(10rem, 1.2fr)',
                                    show: !below_sm(),
                                    priority: 2,
                                },
                                {
                                    key: 'status',
                                    name: 'Status',
                                    content: status_template,
                                    show: false,
                                    size: '7.5rem',
                                    priority: 4,
                                },
                                {
                                    key: 'actions',
                                    name: ' ',
                                    content: actions_template,
                                    sortable: false,
                                    size: '5.5rem',
                                    sticky: 'end',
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
                    <!-- Subject, then the muted body. Narrow screens hide the
                     severity and location columns, so they show here. -->
                    <ng-template #issue_template let-row="row">
                        <div
                            class="flex min-w-0 flex-1 items-center gap-2 px-3"
                        >
                            @if (below_sm()) {
                                @let severity = severity_types[row.severity];
                                <icon
                                    className="material-symbols-outlined"
                                    class="shrink-0 text-base"
                                    [class]="severity?.class"
                                    [label]="severity?.text || ''"
                                    >{{ severity?.icon }}</icon
                                >
                            }
                            <span
                                class="min-w-0 truncate font-medium"
                                [title]="row.subject"
                            >
                                {{ row.subject }}
                            </span>
                            @if (below_sm()) {
                                <span
                                    class="flex min-w-0 items-center gap-0.5 text-xs opacity-60"
                                >
                                    <icon class="text-sm">location_on</icon>
                                    <span class="truncate">{{
                                        locationName(row.location) ||
                                            row.location
                                    }}</span>
                                </span>
                            }
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                                [title]="row.body"
                            >
                                {{ row.body }}
                            </span>
                        </div>
                    </ng-template>
                    <ng-template #severity_template let-row="row">
                        @let data = row.severity;
                        <div class="px-2">
                            <span
                                status-chip
                                [style.--chip]="
                                    severity_chip[data] || 'var(--base-content)'
                                "
                            >
                                <span dot aria-hidden="true"></span>
                                {{ severity_types[data]?.text || data }}
                            </span>
                        </div>
                    </ng-template>
                    <!-- The device comes first, in its own box: the e2e hot list
                     reads it as the first line of the cell -->
                    <ng-template #device_template let-alert="row">
                        <div
                            class="flex min-w-0 flex-1 items-center gap-2 px-3"
                        >
                            @if (alert.device) {
                                <span
                                    class="min-w-0 truncate font-mono text-xs"
                                >
                                    {{ alert.device }}
                                </span>
                            } @else {
                                <span class="opacity-50">
                                    <span aria-hidden="true">&mdash;</span>
                                    <span class="sr-only">
                                        {{ 'COMMON.EMPTY' | translate }}
                                    </span>
                                </span>
                            }
                            <span
                                class="flex shrink-0 items-center gap-1 text-xs opacity-60"
                            >
                                <icon
                                    class="text-base"
                                    className="material-symbols-outlined"
                                    >{{ device_types[alert.type]?.icon }}</icon
                                >
                                <span>{{
                                    device_types[alert.type]?.text
                                }}</span>
                            </span>
                        </div>
                    </ng-template>
                    <!-- System name, then its muted id -->
                    <ng-template
                        #location_template
                        let-row="row"
                        let-label="data"
                    >
                        @let data = row.location;
                        <div
                            class="flex min-w-0 flex-1 items-baseline gap-2 px-3"
                        >
                            <span class="truncate">{{ label }}</span>
                            @if (label !== data) {
                                <span
                                    class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                                    [title]="data"
                                >
                                    {{ data }}
                                </span>
                            }
                        </div>
                    </ng-template>
                    <ng-template #status_template let-data="data">
                        <div class="px-2">
                            <span
                                status-chip
                                class="capitalize"
                                [style.--chip]="statusChip(data)"
                            >
                                <span dot aria-hidden="true"></span>
                                {{ data }}
                            </span>
                        </div>
                    </ng-template>
                    <ng-template #actions_template let-row="row">
                        <div row-actions>
                            <a
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [attr.aria-label]="
                                    'Manage room ' + row.location
                                "
                                [href]="
                                    links.manageUrl(alertRoom(row.location))
                                "
                                target="_blank"
                                rel="noopener noreferrer"
                                (click)="
                                    links.openLink(
                                        $event,
                                        links.manageUrl(
                                            alertRoom(row.location)
                                        ),
                                        'Manage ' +
                                            (locationName(row.location) ||
                                                row.location)
                                    )
                                "
                                appTooltip="Manage Room"
                            >
                                <icon class="text-[1.5em]">build</icon>
                            </a>
                            <a
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [attr.aria-label]="
                                    'Control room ' + row.location
                                "
                                [href]="
                                    links.controlUrl(alertRoom(row.location))
                                "
                                target="_blank"
                                rel="noopener noreferrer"
                                (click)="
                                    links.openLink(
                                        $event,
                                        links.controlUrl(
                                            alertRoom(row.location)
                                        ),
                                        locationName(row.location) ||
                                            row.location
                                    )
                                "
                                appTooltip="Control Room"
                            >
                                <icon class="text-[1.5em]">devices</icon>
                            </a>
                        </div>
                    </ng-template>
                </div>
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
        TranslatePipe,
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
    /**
     * Phones hide the severity and location columns, and the issue cell
     * shows them. Other columns fold into the row details.
     */
    public readonly below_sm = widthBelow('sm');
    public readonly severity_types = ALERT_SEVERITY_DISPLAY;
    public readonly severity_rank = (alert: Alert) =>
        this.severity_types[alert.severity]?.rank;
    public readonly location_label = (alert: Alert) =>
        this.locationName(alert.location) || alert.location;
    public readonly severity_chip = SEVERITY_CHIP;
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

    /** Status chip colour of an alert status */
    public statusChip(status: string) {
        if (status === 'resolved' || status === 'closed')
            return 'var(--success)';
        if (status === 'open') return 'var(--error)';
        if (status === 'in progress') return 'var(--warn)';
        return 'var(--base-content)';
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
