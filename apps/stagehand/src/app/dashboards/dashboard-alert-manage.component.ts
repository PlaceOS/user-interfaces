import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Dialog } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
    AsyncHandler,
    getInvalidSignalFields,
    i18n,
    notifyError,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    alerts,
    type TriggerConditionsComparison as TriggerComparison,
    TriggerConditions,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { AlertConditionModalComponent } from './alert-conditions-modal.component';
import { DashboardsService } from './dashboards.service';
import { SystemSearchFieldComponent } from './system-search-field.component';

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type AlertType = 'threshold' | 'status' | 'custom';

@Component({
    selector: `stagehand-dashboard-alert-manage`,
    template: `
        <!--
            Covers the page. Focus stays in the editor and returns on close.
            No aria-modal: the select panels render outside the editor.
            The view transition name slides it in and out (see styles.css)
        -->
        <div
            role="dialog"
            aria-labelledby="alert-editor-title"
            cdkTrapFocus
            cdkTrapFocusAutoCapture
            class="bg-base-200 fixed inset-0 overflow-auto [view-transition-name:stagehand-editor]"
        >
            <div
                class="border-base-300 bg-base-100 mx-auto min-h-full w-160 max-w-full border-x p-2"
            >
                <header
                    class="bg-base-200 sticky top-0 z-30 mx-auto flex h-14 w-full max-w-156 items-center justify-between rounded-sm border-none px-4 py-2"
                >
                    <h2
                        id="alert-editor-title"
                        class="text-xl font-medium capitalize"
                    >
                        {{
                            (model().id
                                ? 'APP.STAGEHAND.DASHBOARD_ALERTS_EDIT'
                                : 'APP.STAGEHAND.DASHBOARD_ALERTS_NEW'
                            ) | translate
                        }}
                    </h2>
                    <a
                        icon
                        ripple
                        aria-label="Close alert editor"
                        [routerLink]="
                            dashboard()
                                ? ['/dashboards', dashboard().id, 'alerts']
                                : ['/dashboards']
                        "
                    >
                        <icon>close</icon>
                    </a>
                </header>
                <div class="p-2">
                    <form class="flex flex-col">
                        <label for="name"
                            >{{ 'FORM.NAME' | translate
                            }}<span required aria-hidden="true">*</span></label
                        >
                        <app-form-field>
                            <input
                                id="name"
                                cdkFocusInitial
                                placeholder="Alert Name"
                                [formField]="form.name"
                            />
                            <div error>Name is required</div>
                        </app-form-field>
                        <label for="description">{{
                            'COMMON.DESCRIPTION' | translate
                        }}</label>
                        <app-form-field>
                            <textarea
                                id="description"
                                placeholder="Description of the alert"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                        <div class="mb-4 flex flex-col gap-2 sm:flex-row">
                            <settings-toggle
                                class="flex-1"
                                [formField]="form.enabled"
                                >{{
                                    'COMMON.ENABLED' | translate
                                }}</settings-toggle
                            >
                            <settings-toggle
                                class="flex-1"
                                [formField]="form.any_match"
                                >{{
                                    'APP.STAGEHAND.ALERT_MATCH_ANY' | translate
                                }}</settings-toggle
                            >
                        </div>
                        <div class="flex space-x-4">
                            <div class="flex flex-1 flex-col">
                                <label id="alert-severity-label">{{
                                    'APP.STAGEHAND.ALERT_FIELD_SEVERITY'
                                        | translate
                                }}</label>
                                <app-form-field>
                                    <app-select
                                        aria-labelledby="alert-severity-label"
                                        [formField]="form.severity"
                                        [placeholder]="
                                            'APP.STAGEHAND.ALERT_FIELD_SEVERITY'
                                                | translate
                                        "
                                    >
                                        @for (
                                            option of severity_options;
                                            track option
                                        ) {
                                            <app-option [value]="option">{{
                                                'APP.STAGEHAND.ALERT_SEVERITY_' +
                                                    option
                                                    | uppercase
                                                    | translate
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                            <div class="flex flex-1 flex-col">
                                <label id="alert-type-label">{{
                                    'APP.STAGEHAND.ALERT_FIELD_TYPE' | translate
                                }}</label>
                                <app-form-field>
                                    <app-select
                                        aria-labelledby="alert-type-label"
                                        [formField]="form.alert_type"
                                        [placeholder]="
                                            'APP.STAGEHAND.ALERT_FIELD_TYPE'
                                                | translate
                                        "
                                    >
                                        @for (
                                            option of type_options;
                                            track option
                                        ) {
                                            <app-option [value]="option">{{
                                                'APP.STAGEHAND.ALERT_TYPE_' +
                                                    option
                                                    | uppercase
                                                    | translate
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        </div>
                        <label id="alert-conditions-label">{{
                            'APP.STAGEHAND.ALERT_CONDITIONS' | translate
                        }}</label>
                        <div class="mb-4 flex space-x-2">
                            <system-search-field
                                [placeholder]="
                                    'APP.STAGEHAND.ALERT_SYSTEM_SEARCH'
                                        | translate
                                "
                                [name]="'system'"
                                class="w-1/2 flex-1"
                                [(ngModel)]="template_system"
                                [ngModelOptions]="{ standalone: true }"
                            ></system-search-field>
                            <button
                                btn
                                ripple
                                type="button"
                                [disabled]="!template_system()"
                                (click)="editCondition()"
                            >
                                Add Condition
                            </button>
                        </div>
                        <section aria-labelledby="alert-conditions-label">
                            <!-- The frame holds the table, and wide conditions scroll here -->
                            <div
                                class="border-base-200 mb-4 overflow-x-auto rounded-lg border"
                            >
                                <simple-table
                                    class="text-sm"
                                    [bordered]="false"
                                    [data]="
                                        model().conditions?.comparisons || []
                                    "
                                    [columns]="[
                                        {
                                            key: 'operator',
                                            value: comparison_text,
                                            name:
                                                'TRIGGERS.FIELD_VAR_COMPARE'
                                                | translate,
                                            content: comparison_template,
                                            size: 'minmax(16rem, auto)',
                                            sticky: 'start',
                                        },
                                        {
                                            key: 'actions',
                                            name: ' ',
                                            size: '5.5rem',
                                            sortable: false,
                                            content: actions_template,
                                            sticky: 'end',
                                        },
                                    ]"
                                    [sortable]="true"
                                    [empty_message]="
                                        'TRIGGERS.CONDITION_COMPARE_EMPTY'
                                            | translate
                                    "
                                ></simple-table>
                            </div>
                            <!-- Left value, operator and right value on one line. The full text shows on hover. -->
                            <ng-template
                                #comparison_template
                                let-row="row"
                                let-text="data"
                            >
                                @let left = row.left | json;
                                @let right = row.right | json;
                                <div
                                    class="mono flex min-w-0 items-center gap-2 px-3 text-xs"
                                    [title]="text"
                                >
                                    <span class="min-w-0 truncate">{{
                                        left
                                    }}</span>
                                    <code
                                        class="bg-success text-success-content shrink-0"
                                    >
                                        {{ row.operator }}
                                    </code>
                                    <span class="min-w-0 truncate">{{
                                        right
                                    }}</span>
                                </div>
                            </ng-template>
                            <ng-template #actions_template let-row="row">
                                <div row-actions>
                                    <button
                                        icon
                                        default
                                        type="button"
                                        ripple
                                        class="text-[0.8rem]"
                                        [disabled]="!template_system()"
                                        [attr.aria-label]="
                                            'Edit condition ' + row.operator
                                        "
                                        appTooltip="Edit Condition"
                                        (click)="editCondition(row)"
                                    >
                                        <icon class="text-[1.5em]">edit</icon>
                                    </button>
                                    <button
                                        icon
                                        default
                                        error
                                        type="button"
                                        ripple
                                        class="text-[0.8rem]"
                                        [attr.aria-label]="
                                            'Remove condition ' + row.operator
                                        "
                                        appTooltip="Remove Condition"
                                        (click)="removeCondition(row)"
                                    >
                                        <icon class="text-[1.5em]">delete</icon>
                                    </button>
                                </div>
                            </ng-template>
                        </section>
                    </form>
                    <div class="h-20 w-full"></div>
                </div>
                <footer
                    class="bg-base-200 fixed bottom-2 z-30 flex w-156 max-w-[calc(100%-1rem)] justify-end rounded-sm p-2"
                >
                    <button
                        btn
                        type="button"
                        ripple
                        class="min-w-32"
                        [disabled]="!!loading()"
                        (click)="save()"
                    >
                        {{ 'COMMON.SAVE' | translate }}
                    </button>
                </footer>
            </div>
        </div>
    `,
    styles: [],
    imports: [
        CdkTrapFocus,
        CommonModule,
        TranslatePipe,
        IconComponent,
        RouterModule,
        FormsModule,
        FormFieldComponent,
        SettingsToggleComponent,
        SelectComponent,
        OptionComponent,
        SimpleTableComponent,
        SystemSearchFieldComponent,
        TooltipDirective,
        FormField,
    ],
})
export class DashboardAlertManageComponent
    extends AsyncHandler
    implements OnInit
{
    private _service = inject(DashboardsService);
    private readonly _destroy_ref = inject(DestroyRef);
    private _dialog = inject(Dialog);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);

    public readonly severity_options = ['medium', 'high', 'critical'];
    public readonly type_options = ['threshold', 'status', 'custom'];
    public readonly comparison_text = ({
        left,
        operator,
        right,
    }: TriggerComparison) =>
        `${JSON.stringify(left)} ${operator} ${JSON.stringify(right)}`;

    public readonly loading = signal('');
    public readonly template_system = signal(null);
    public readonly alert = this._service.alert;
    public readonly dashboard = this._service.dashboard;
    public readonly model = signal({
        id: '',
        alert_dashboard_id: '',
        authority_id: '',
        name: '',
        description: '',
        enabled: true,
        conditions: {
            comparisons: [],
            time_dependents: [],
        } as TriggerConditions,
        any_match: false,
        severity: 'medium' as AlertSeverity,
        alert_type: 'threshold' as AlertType,
        debounce_period: 0,
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
    });

    public async ngOnInit() {
        const id = this._route.snapshot.paramMap.get('id');
        const alert_id = this._route.snapshot.paramMap.get('alert_id');
        if (alert_id) this.setAlert(alert_id);
        if (id) {
            this.model.update((m) => ({ ...m, alert_dashboard_id: id }));
            await this._service.setDashboard(id);
        }
        // The user can leave while the dashboard loads
        if (this._destroy_ref.destroyed) return;
        if (!id || this.dashboard()?.id !== id) {
            this._router.navigate(['/dashboards']);
        }
    }

    /** Set when the alert did not load, so save cannot change another one */
    private readonly _load_failed = signal(false);

    public async setAlert(id: string) {
        const loaded = await this._service.setAlert(id);
        this._load_failed.set(!loaded);
        const dash = this._service.alert();
        if (loaded && dash) this.model.update((m) => ({ ...m, ...dash }));
    }

    public removeCondition(condition: TriggerComparison = null) {
        const old_conditions = this.model().conditions;
        // Keep time dependents that saved alerts can still have
        const new_conditions: TriggerConditions = {
            ...old_conditions,
            comparisons: old_conditions.comparisons.filter(
                (_) => _ !== condition,
            ),
        };
        this.model.update((m) => ({ ...m, conditions: new_conditions }));
    }

    public async editCondition(condition: TriggerComparison = null) {
        const system = this.template_system();
        if (!system) return;
        const ref = this._dialog.open<TriggerConditions>(
            AlertConditionModalComponent,
            {
                data: {
                    alert: this.model(),
                    condition: condition
                        ? structuredClone(condition)
                        : undefined,
                    system: system,
                },
            },
        );
        const result: TriggerConditions | null = await new Promise(
            (resolve) => {
                const sub = ref.closed.subscribe((value) => {
                    sub.unsubscribe();
                    resolve(value);
                });
            },
        );
        if (!result) return;
        // The modal returns the full condition list, with the edit applied
        this.model.update((m) => ({ ...m, conditions: result }));
    }

    public async save() {
        if (this.loading()) return;
        if (this._load_failed()) {
            return notifyError('The alert did not load. Reload the page.');
        }
        this.form().markAsTouched();
        if (!this.form().valid()) {
            return notifyError(
                i18n('FORM.INVALID_FIELDS', {
                    field_list: getInvalidSignalFields(this.form, this.model),
                }),
            );
        }
        const dashboard = this._service.dashboard();
        if (!dashboard) return;
        this.loading.set(i18n('COMMON.SAVING'));
        // The model holds the loaded alert, so a new alert takes nothing
        // from one opened before it
        const new_alert = {
            ...this.model(),
            alert_dashboard_id: dashboard.id,
        };
        const method = new_alert.id
            ? alerts.update({ id: new_alert.id, body: new_alert }).then(orThrow)
            : alerts.create({ body: new_alert }).then(orThrow);
        const result = await method.catch((_) => null);
        this.loading.set('');
        if (!result?.id) {
            return notifyError('Failed to save the alert. Try again.');
        }
        this._service.setDashboard(dashboard.id);
        this._router.navigate(['/dashboards', dashboard.id, 'alerts']);
    }
}
