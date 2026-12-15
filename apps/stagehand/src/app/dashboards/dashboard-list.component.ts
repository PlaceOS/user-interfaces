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
            <!-- The table fills the page and scrolls itself, so the header and
                 pinned columns stick. Columns fold into the row details until
                 the rest fit, so it does not scroll sideways. -->
            <simple-table
                class="bg-base-100 min-h-0 flex-1 text-sm"
                [fill]="true"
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
                        priority: 2,
                    },
                    {
                        key: 'enabled',
                        name: 'Enabled',
                        content: status_template,
                        size: '6rem',
                        priority: 1,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: actions_template,
                        sortable: false,
                        size: below_sm() ? '3rem' : '7.75rem',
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
            <!-- Alerts of a dashboard. The left padding skips the row expander,
                 so the columns line up with the dashboard columns. The alert
                 columns fold like the dashboard columns. Then the alert rows
                 have their own expander in place of the padding. The alert
                 columns are not pinned, as pinned cells hide the tint. -->
            <ng-template #child_template let-dash="row">
                @let rows = alert_map()?.[dash.id] || [];
                <div
                    animate.enter="stagehand-fade-in"
                    class="bg-info-light absolute inset-0 z-0 opacity-30"
                ></div>
                <simple-table
                    #alerts
                    animate.enter="stagehand-drop-in"
                    class="block"
                    [class.pl-8]="!alerts.expandable()"
                    [bordered]="false"
                    [data]="rows"
                    [loading]="alerts_loading().includes(dash.id)"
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
                            priority: 2,
                        },
                        {
                            key: 'enabled',
                            name: 'Enabled',
                            content: status_template,
                            size: '6rem',
                            priority: 1,
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            content: alert_actions_template,
                            sortable: false,
                            size: below_sm() ? '5.5rem' : '7.75rem',
                        },
                    ]"
                    [show_header]="rows.length > 1"
                    [sortable]="true"
                    empty_message="No alerts have been created"
                />
                <ng-template #alert_actions_template let-alert="row">
                    <div row-actions>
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
                <div row-actions>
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
    /** Phones put the dashboard actions in a menu */
    public readonly below_sm = widthBelow('sm');
    public readonly dashboards = this._service.dashboard_list;
    public readonly alert_map = this._service.dashboard_alert_map;
    public readonly search_term = signal('');
    public readonly show_children = signal<Record<string, boolean>>({});
    /** IDs of the dashboards whose alerts are loading, once per load */
    public readonly alerts_loading = signal<string[]>([]);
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

    /** Handles the table's row expander: finds the row it toggled */
    public onExpand(shown: Record<string, boolean>) {
        const open = this.show_children();
        const id = Object.keys(shown).find(
            (key) => !!shown[key] !== !!open[key],
        );
        const dashboard = this.dashboards().find((_) => _.id === id);
        if (dashboard) this.toggleChildren(dashboard);
    }

    /**
     * Shows the alerts of one dashboard, and hides the others. The row opens
     * at once, so its folded columns show while the alerts load.
     */
    public async toggleChildren(dashboard: AlertDashboard) {
        const id = dashboard.id;
        const state = this.show_children()[id];
        this.show_children.set({ [id]: !state });
        if (state) return;
        this.alerts_loading.update((list) => [...list, id]);
        try {
            await this._service.loadDashboardAlerts(id);
        } finally {
            // Remove only this load, as a reopened row can load the same ID again
            this.alerts_loading.update((list) => {
                const index = list.indexOf(id);
                return list.filter((_, i) => i !== index);
            });
        }
    }
}
