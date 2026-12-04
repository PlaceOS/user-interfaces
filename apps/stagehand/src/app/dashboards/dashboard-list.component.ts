import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, OnInit, signal } from '@angular/core';

import { Router, RouterModule } from '@angular/router';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { type AlertDashboard } from '@placeos/ts-client';
import { widthBelow } from '../ui/screen-width';
import { DashboardsService } from './dashboards.service';

@Component({
    selector: `stagehand-dashboard-list`,
    template: `
        <div class="flex h-full min-w-0 flex-col p-4">
            <!-- Hidden bar keeps its space, so hide it from assistive technology too -->
            <app-progress-bar
                class="w-full"
                aria-label="Loading dashboards"
                [class.opacity-0]="loading().length <= 0"
                [attr.aria-hidden]="loading().length <= 0 ? 'true' : null"
            />
            <!-- One scroll container for both axes, so the table header and pinned columns stick -->
            <div class="min-h-0 flex-1 overflow-auto">
                <simple-table
                    class="bg-base-100 text-sm"
                    [data]="dashboards()"
                    [filter]="search_term()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'Name',
                            size: 'minmax(10rem, 1fr)',
                            sticky: 'start',
                        },
                        {
                            key: 'description',
                            name: 'COMMON.DESCRIPTION' | translate,
                            size: 'minmax(12rem, 2fr)',
                            show: !below_md(),
                        },
                        {
                            key: 'enabled',
                            name: 'Enabled',
                            content: status_template,
                            size: '6rem',
                            show: !below_sm(),
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            content: actions_template,
                            sortable: false,
                            size: below_sm() ? '2.75rem' : '6.5rem',
                            sticky: 'end',
                        },
                    ]"
                    [show_children]="show_children()"
                    (show_childrenChange)="onExpand($event)"
                    [expand_children]="true"
                    [child_template]="child_template"
                    [sortable]="true"
                    empty_message="No dashboards have been created"
                />
            </div>
            <!-- Alerts of a dashboard. The left padding skips the row expander,
                 so the columns line up with the dashboard columns. -->
            <ng-template #child_template let-dash="row">
                <div
                    animate.enter="stagehand-fade-in"
                    class="bg-info-light absolute inset-0 z-0 opacity-30"
                ></div>
                <simple-table
                    animate.enter="stagehand-drop-in"
                    class="block pl-8"
                    [bordered]="false"
                    [data]="alert_map()?.[dash.id] || []"
                    [filter]="search_term()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'Name',
                            size: 'minmax(10rem, 1fr)',
                        },
                        {
                            key: 'description',
                            name: 'COMMON.DESCRIPTION' | translate,
                            size: 'minmax(12rem, 2fr)',
                            show: !below_md(),
                        },
                        {
                            key: 'enabled',
                            name: 'Enabled',
                            content: status_template,
                            size: '6rem',
                            show: !below_sm(),
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            content: alert_actions_template,
                            sortable: false,
                            size: below_sm() ? '4.5rem' : '6.5rem',
                        },
                    ]"
                    [show_header]="false"
                    [sortable]="true"
                    empty_message="No alerts have been created"
                />
                <ng-template #alert_actions_template let-alert="row">
                    <div
                        row-actions
                        class="flex w-full items-center justify-end pr-1"
                    >
                        <a
                            icon
                            default
                            ripple
                            class="text-[0.8rem]"
                            [routerLink]="[
                                '/dashboards',
                                dash.id,
                                'alerts',
                                'manage',
                                alert.id,
                            ]"
                            [attr.aria-label]="'Edit alert ' + alert.name"
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_ALERTS_EDIT'
                                    | translate
                            "
                        >
                            <icon class="text-[1.5em]">edit</icon>
                        </a>
                        <button
                            icon
                            default
                            error
                            type="button"
                            ripple
                            class="text-[0.8rem]"
                            (click)="removeAlert(alert)"
                            [attr.aria-label]="'Remove alert ' + alert.name"
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE'
                                    | translate
                            "
                        >
                            <icon class="text-[1.5em]">delete</icon>
                        </button>
                    </div>
                </ng-template>
            </ng-template>
            <ng-template #status_template let-enabled="data">
                <span class="min-w-0 px-3">
                    <span
                        status-chip
                        [style.--chip]="
                            enabled ? 'var(--success)' : 'var(--base-content)'
                        "
                    >
                        <span dot aria-hidden="true"></span>
                        {{ (enabled ? 'COMMON.YES' : 'COMMON.NO') | translate }}
                    </span>
                </span>
            </ng-template>
            <ng-template #actions_template let-dashboard="row">
                <div
                    row-actions
                    class="flex w-full items-center justify-end pr-1"
                >
                    <!-- Phones keep room for the name: the actions go in a menu -->
                    @if (below_sm()) {
                        <button
                            icon
                            default
                            type="button"
                            ripple
                            class="text-[0.8rem]"
                            [attr.aria-label]="
                                'Open actions for dashboard ' + dashboard.name
                            "
                            [cdkMenuTriggerFor]="dashboard_menu"
                        >
                            <icon class="text-[1.5em]">more_vert</icon>
                        </button>
                        <ng-template #dashboard_menu
                            ><div cdkMenu>
                                <!-- A button: the menu opens the page on Enter and Space -->
                                <button
                                    cdkMenuItem
                                    (cdkMenuItemTriggered)="
                                        navigate([
                                            '/dashboards',
                                            dashboard.id,
                                            'alerts',
                                            'manage',
                                        ])
                                    "
                                >
                                    <div
                                        class="flex items-center space-x-2 pr-4"
                                    >
                                        <icon class="text-xl">add_alert</icon>
                                        <div>
                                            {{
                                                'APP.STAGEHAND.DASHBOARD_ALERTS_ADD'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button
                                    cdkMenuItem
                                    (cdkMenuItemTriggered)="
                                        navigate([
                                            '/dashboards',
                                            'manage',
                                            dashboard.id,
                                        ])
                                    "
                                >
                                    <div
                                        class="flex items-center space-x-2 pr-4"
                                    >
                                        <icon class="text-xl">edit</icon>
                                        <div>
                                            {{
                                                'APP.STAGEHAND.DASHBOARD_EDIT'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <button cdkMenuItem (click)="remove(dashboard)">
                                    <div
                                        class="flex items-center space-x-2 pr-4"
                                    >
                                        <icon class="text-error text-xl"
                                            >delete</icon
                                        >
                                        <div>
                                            {{
                                                'APP.STAGEHAND.DASHBOARD_REMOVE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            </div></ng-template
                        >
                    } @else {
                        <a
                            icon
                            default
                            ripple
                            class="text-[0.8rem]"
                            [routerLink]="[
                                '/dashboards',
                                dashboard.id,
                                'alerts',
                                'manage',
                            ]"
                            [attr.aria-label]="
                                'Add alert to dashboard ' + dashboard.name
                            "
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_ALERTS_ADD' | translate
                            "
                        >
                            <icon class="text-[1.5em]">add_alert</icon>
                        </a>
                        <a
                            icon
                            default
                            ripple
                            class="text-[0.8rem]"
                            [routerLink]="[
                                '/dashboards',
                                'manage',
                                dashboard.id,
                            ]"
                            [attr.aria-label]="
                                'Edit dashboard ' + dashboard.name
                            "
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_EDIT' | translate
                            "
                        >
                            <icon class="text-[1.5em]">edit</icon>
                        </a>
                        <button
                            icon
                            default
                            error
                            type="button"
                            ripple
                            class="text-[0.8rem]"
                            (click)="remove(dashboard)"
                            [attr.aria-label]="
                                'Remove dashboard ' + dashboard.name
                            "
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_REMOVE' | translate
                            "
                        >
                            <icon class="text-[1.5em]">delete</icon>
                        </button>
                    }
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
            }
        `,
    ],
    imports: [
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        ProgressBarComponent,
        RouterModule,
        TooltipDirective,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
    ],
})
export class DashboardListComponent implements OnInit {
    private _service = inject(DashboardsService);
    private _router = inject(Router);
    /** Narrow screens hide the description and enabled columns, and phones put the actions in a menu */
    public readonly below_sm = widthBelow('sm');
    public readonly below_md = widthBelow('md');
    public readonly dashboards = this._service.dashboard_list;
    public readonly alert_map = this._service.dashboard_alert_map;
    public readonly search_term = signal('');
    public readonly show_children = signal<Record<string, boolean>>({});
    public readonly loading = this._service.loading;

    public readonly remove = (d) => this._service.removeDashboard(d);
    public readonly removeAlert = (a) => this._service.removeDashboardAlert(a);

    public ngOnInit() {
        this._service.loadDashboards();
    }

    /** Opens a page from the phone actions menu */
    public navigate(route: string[]) {
        this._router.navigate(route);
    }

    /**
     * Handles the table's row expander. The table opens the row at once, so
     * put the state back and let `toggleChildren` open it after the alerts load.
     */
    public onExpand(shown: Record<string, boolean>) {
        const open = this.show_children();
        const id = Object.keys(shown).find(
            (key) => !!shown[key] !== !!open[key],
        );
        this.show_children.set({ ...open });
        const dashboard = this.dashboards().find((_) => _.id === id);
        if (dashboard) this.toggleChildren(dashboard);
    }

    /** Shows the alerts of one dashboard, and hides the others */
    public async toggleChildren(dashboard: AlertDashboard) {
        const state = this.show_children()[dashboard.id];
        if (!state) await this._service.loadDashboardAlerts(dashboard.id);
        this.show_children.set({ [dashboard.id]: !state });
    }
}
