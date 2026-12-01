import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DashboardsService } from './dashboards.service';

@Component({
    selector: `stagehand-dashboard-alert-list`,
    template: `
        <div class="p-4">
            <!-- Hidden bar keeps its space, so hide it from assistive technology too -->
            <app-progress-bar
                class="w-full"
                aria-label="Loading alerts"
                [class.opacity-0]="loading().length <= 0"
                [attr.aria-hidden]="loading().length <= 0 ? 'true' : null"
            />
            <simple-table
                class="bg-base-100 block min-w-3xl"
                [data]="alert_list()"
                [filter]="search_term()"
                [columns]="[
                    {
                        key: 'name',
                        name: 'Name',
                        size: '12rem',
                    },
                    {
                        key: 'description',
                        name: 'COMMON.DESCRIPTION' | translate,
                        content: description_template,
                    },
                    {
                        key: 'conditions',
                        name: 'Conditions',
                        content: conditions_template,
                        size: '9rem',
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
                        size: '3.5rem',
                    },
                ]"
                [sortable]="true"
                empty_message="No alerts have been created"
            />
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
            <ng-template #conditions_template let-list="data">
                <div class="flex w-full space-x-2 p-2">
                    <div
                        class="border-base-200 flex flex-1 space-x-1 rounded-sm border p-2"
                        appTooltip="Comparison Conditions"
                    >
                        <div class="flex-1">
                            {{ list?.comparisons?.length }}
                            <span class="sr-only">comparison conditions</span>
                        </div>
                        <icon class="text-lg">compare_arrows</icon>
                    </div>
                    <div
                        class="border-base-200 flex flex-1 space-x-1 rounded-sm border p-2"
                        appTooltip="Time Dependent Conditions"
                    >
                        <div class="flex-1">
                            {{ list?.time_dependents?.length }}
                            <span class="sr-only"
                                >time dependent conditions</span
                            >
                        </div>
                        <icon class="text-lg">avg_time</icon>
                    </div>
                </div>
            </ng-template>
            <ng-template #actions_template let-alert="row">
                <div class="p-2">
                    <button
                        icon
                        type="button"
                        ripple
                        class="rounded-sm"
                        [attr.aria-label]="
                            'Open actions for alert ' + alert.name
                        "
                        [cdkMenuTriggerFor]="menu"
                    >
                        <icon>more_vert</icon>
                    </button>
                    <ng-template #menu
                        ><div cdkMenu>
                            <a
                                cdkMenuItem
                                [routerLink]="[
                                    '/dashboards',
                                    dashboard()?.id,
                                    'alerts',
                                    'manage',
                                    alert.id,
                                ]"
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
                            </a>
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
    styles: [],
    imports: [
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        ProgressBarComponent,
        RouterModule,
        TooltipDirective,
    ],
})
export class DashboardAlertListComponent
    extends AsyncHandler
    implements OnInit
{
    private _service = inject(DashboardsService);
    private _route = inject(ActivatedRoute);

    public readonly dashboard = this._service.dashboard;
    public readonly alert_list = this._service.alerts_list;
    public readonly search_term = signal('');
    public readonly loading = this._service.loading;

    public readonly remove = (d) => this._service.removeDashboardAlert(d);

    public ngOnInit() {
        const id = this._route.snapshot.paramMap.get('id');
        if (id) this._service.setDashboard(id);
    }
}
