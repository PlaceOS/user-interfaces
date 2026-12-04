import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { widthBelow } from '../ui/screen-width';
import { DashboardsService } from './dashboards.service';

@Component({
    selector: `stagehand-dashboard-alert-list`,
    template: `
        <div class="flex h-full min-w-0 flex-col p-4">
            <!-- Hidden bar keeps its space, so hide it from assistive technology too -->
            <app-progress-bar
                class="w-full"
                aria-label="Loading alerts"
                [class.opacity-0]="loading().length <= 0"
                [attr.aria-hidden]="loading().length <= 0 ? 'true' : null"
            />
            <!-- One scroll container for both axes, so the table header and pinned columns stick -->
            <div class="min-h-0 flex-1 overflow-auto">
                <simple-table
                    class="bg-base-100 text-sm"
                    [data]="alert_list()"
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
                            key: 'conditions',
                            name: 'Conditions',
                            content: conditions_template,
                            size: '7.5rem',
                            show: !below_sm(),
                        },
                        {
                            key: 'enabled',
                            name: 'Enabled',
                            content: status_template,
                            size: '6rem',
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            content: actions_template,
                            sortable: false,
                            size: '2.75rem',
                            sticky: 'end',
                        },
                    ]"
                    [sortable]="true"
                    empty_message="No alerts have been created"
                />
            </div>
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
            <!-- Counts of the comparison and time dependent conditions -->
            <ng-template #conditions_template let-list="data">
                <div class="flex min-w-0 items-center gap-3 px-3 tabular-nums">
                    <span
                        class="flex items-center gap-1"
                        appTooltip="Comparison Conditions"
                    >
                        <icon class="text-base opacity-60">compare_arrows</icon>
                        {{ list?.comparisons?.length || 0 }}
                        <span class="sr-only">comparison conditions</span>
                    </span>
                    <span
                        class="flex items-center gap-1"
                        appTooltip="Time Dependent Conditions"
                    >
                        <icon class="text-base opacity-60">avg_time</icon>
                        {{ list?.time_dependents?.length || 0 }}
                        <span class="sr-only">time dependent conditions</span>
                    </span>
                </div>
            </ng-template>
            <ng-template #actions_template let-alert="row">
                <div
                    row-actions
                    class="flex w-full items-center justify-end pr-1"
                >
                    <button
                        icon
                        default
                        type="button"
                        ripple
                        class="text-[0.8rem]"
                        [attr.aria-label]="
                            'Open actions for alert ' + alert.name
                        "
                        [cdkMenuTriggerFor]="menu"
                    >
                        <icon class="text-[1.5em]">more_vert</icon>
                    </button>
                    <ng-template #menu
                        ><div cdkMenu>
                            <!-- A button: the menu opens the page on Enter and Space -->
                            <button
                                cdkMenuItem
                                (cdkMenuItemTriggered)="
                                    navigate([
                                        '/dashboards',
                                        dashboard()?.id,
                                        'alerts',
                                        'manage',
                                        alert.id,
                                    ])
                                "
                            >
                                <div class="flex items-center space-x-2 pr-4">
                                    <icon class="text-xl">edit</icon>
                                    <div>
                                        {{
                                            'APP.STAGEHAND.DASHBOARD_ALERTS_EDIT'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                            <button cdkMenuItem (click)="remove(alert)">
                                <div class="flex items-center space-x-2 pr-4">
                                    <icon class="text-error text-xl"
                                        >delete</icon
                                    >
                                    <div>
                                        {{
                                            'APP.STAGEHAND.DASHBOARD_ALERTS_REMOVE'
                                                | translate
                                        }}
                                    </div>
                                </div>
                            </button>
                        </div></ng-template
                    >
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
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        ProgressBarComponent,
        TooltipDirective,
    ],
})
export class DashboardAlertListComponent
    extends AsyncHandler
    implements OnInit
{
    private _service = inject(DashboardsService);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    /** Narrow screens hide the description and conditions columns */
    public readonly below_sm = widthBelow('sm');
    public readonly below_md = widthBelow('md');

    public readonly dashboard = this._service.dashboard;
    public readonly alert_list = this._service.alerts_list;
    public readonly search_term = signal('');
    public readonly loading = this._service.loading;

    public readonly remove = (d) => this._service.removeDashboardAlert(d);

    /** Opens a page from an alert's actions menu */
    public navigate(route: string[]) {
        this._router.navigate(route);
    }

    public ngOnInit() {
        const id = this._route.snapshot.paramMap.get('id');
        if (id) this._service.setDashboard(id);
    }
}
