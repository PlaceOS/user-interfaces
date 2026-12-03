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
import { PlaceAlertDashboard } from '@placeos/ts-client';
import { widthBelow } from '../ui/screen-width';
import { DashboardsService } from './dashboards.service';

@Component({
    selector: `stagehand-dashboard-list`,
    template: `
        <div class="p-4">
            <!-- Hidden bar keeps its space, so hide it from assistive technology too -->
            <app-progress-bar
                class="w-full"
                aria-label="Loading dashboards"
                [class.opacity-0]="loading().length <= 0"
                [attr.aria-hidden]="loading().length <= 0 ? 'true' : null"
            />
            <simple-table
                class="bg-base-100 block lg:min-w-3xl"
                [data]="dashboards()"
                [filter]="search_term()"
                [columns]="[
                    {
                        key: 'name',
                        name: 'Name',
                        size: below_md() ? undefined : '12rem',
                    },
                    {
                        key: 'description',
                        name: 'COMMON.DESCRIPTION' | translate,
                        content: description_template,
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
                        size: below_sm() ? '6.5rem' : '11.75rem',
                    },
                ]"
                [child_template]="child_template"
                [show_children]="show_children()"
                [sortable]="true"
                empty_message="No dashboards have been created"
            />
            <ng-template #child_template let-dash="row">
                <div
                    animate.enter="stagehand-fade-in"
                    class="bg-info-light absolute inset-0 z-0 opacity-30"
                ></div>
                <simple-table
                    animate.enter="stagehand-drop-in"
                    class="block lg:min-w-3xl"
                    [data]="alert_map()?.[dash.id] || []"
                    [filter]="search_term()"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'Name',
                            size: below_md() ? undefined : '12rem',
                        },
                        {
                            key: 'description',
                            name: 'COMMON.DESCRIPTION' | translate,
                            content: description_template,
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
                            size: below_sm() ? '6.5rem' : '11.625rem',
                        },
                    ]"
                    [show_header]="false"
                    [sortable]="true"
                    empty_message="No alerts have been created"
                />
                <ng-template #alert_actions_template let-alert="row">
                    <div class="flex justify-end space-x-2 p-2">
                        <a
                            icon
                            default
                            ripple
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
                            <icon>edit</icon>
                        </a>
                        <button
                            icon
                            default
                            error
                            type="button"
                            ripple
                            (click)="removeAlert(alert)"
                            [attr.aria-label]="'Remove alert ' + alert.name"
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE'
                                    | translate
                            "
                        >
                            <icon>delete</icon>
                        </button>
                    </div>
                </ng-template>
            </ng-template>
            <ng-template #status_template let-enabled="data">
                @if (enabled) {
                    <div
                        class="bg-success text-success-content mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl"
                    >
                        <icon [label]="'COMMON.YES' | translate">done</icon>
                    </div>
                }
            </ng-template>
            <ng-template #description_template let-desc="data">
                <div class="px-4 py-2 text-xs">{{ desc }}</div>
            </ng-template>
            <ng-template #actions_template let-dashboard="row">
                <div class="flex justify-end space-x-2 p-2">
                    <!-- Phones keep room for the name: the actions go in a menu -->
                    @if (below_sm()) {
                        <button
                            icon
                            default
                            type="button"
                            ripple
                            [attr.aria-label]="
                                'Open actions for dashboard ' + dashboard.name
                            "
                            [cdkMenuTriggerFor]="dashboard_menu"
                        >
                            <icon>more_vert</icon>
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
                            <icon>add_alert</icon>
                        </a>
                        <a
                            icon
                            default
                            ripple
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
                            <icon>edit</icon>
                        </a>
                        <button
                            icon
                            default
                            error
                            type="button"
                            ripple
                            (click)="remove(dashboard)"
                            [attr.aria-label]="
                                'Remove dashboard ' + dashboard.name
                            "
                            [appTooltip]="
                                'APP.STAGEHAND.DASHBOARD_REMOVE' | translate
                            "
                        >
                            <icon>delete</icon>
                        </button>
                    }
                    <button
                        icon
                        default
                        type="button"
                        ripple
                        (click)="toggleChildren(dashboard)"
                        [attr.aria-expanded]="!!show_children()?.[dashboard.id]"
                        [attr.aria-label]="
                            (show_children()?.[dashboard.id]
                                ? 'Hide'
                                : 'Show') +
                            ' alerts for dashboard ' +
                            dashboard.name
                        "
                        [appTooltip]="
                            (show_children()?.[dashboard.id]
                                ? 'APP.STAGEHAND.DASHBOARD_ALERTS_CLOSE'
                                : 'APP.STAGEHAND.DASHBOARD_ALERTS_OPEN'
                            ) | translate
                        "
                    >
                        <icon>{{
                            show_children()?.[dashboard.id]
                                ? 'keyboard_arrow_up'
                                : 'keyboard_arrow_down'
                        }}</icon>
                    </button>
                </div>
            </ng-template>
        </div>
    `,
    styles: [],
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

    public async toggleChildren(dashboard: PlaceAlertDashboard) {
        const state = this.show_children()[dashboard.id];
        if (!state) await this._service.loadDashboardAlerts(dashboard.id);
        this.show_children.set({ [dashboard.id]: !state });
    }
}
