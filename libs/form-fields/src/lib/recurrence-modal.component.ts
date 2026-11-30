import { DIALOG_DATA } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    inject,
    Injector,
    OnInit,
    signal,
} from '@angular/core';
import { disabled, form, FormField } from '@angular/forms/signals';
import {
    AsyncHandler,
    DayIndex,
    i18n,
    MonthlyType,
    onFieldChange,
    Recurrence,
    recurrenceEndDate,
    RecurrEndType,
    RecurrType,
} from '@placeos/common';
import { addDays, endOfDay, startOfWeek } from 'date-fns';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { CounterComponent } from './counter.component';
import { DateFieldComponent } from './date-field.component';

/**
 * Translated label for a week of the month, as used in monthly recurrence.
 * @param week 1 to 4, or -1 for the last week. 0 (not set yet) gives ''.
 */
export function weekOfMonthLabel(week: number) {
    if (!week) return '';
    return i18n(
        week === -1
            ? 'FORM.RECURRENCE_INSTANCE_LAST'
            : `FORM.RECURRENCE_INSTANCE_${week}`,
    );
}

@Component({
    selector: 'recurrence-modal',
    template: `
        <header
            class="bg-base-200 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none px-4 py-2"
        >
            <h3 class="text-xl font-medium">
                {{ 'FORM.RECURRENCE_CUSTOM_HEADER' | translate }}
            </h3>
        </header>
        <main class="flex min-w-[24rem] flex-col space-y-2 px-4">
            <label class="w-auto">{{
                'FORM.RECURRENCE_REPEAT_EVERY' | translate
            }}</label>
            <div class="mt-2 flex items-center space-x-4 pb-4">
                <a-counter
                    [compact]="true"
                    [formField]="form.interval"
                    [min]="1"
                    [max]="model().type === 'daily' ? 7 : 12"
                    [step]="1"
                ></a-counter>
                <app-form-field class="no-subscript flex-1">
                    <app-select [formField]="form.type">
                        <app-option value="daily">{{
                            (model().interval === 1
                                ? 'FORM.RECURRENCE_DAY'
                                : 'FORM.RECURRENCE_DAYS'
                            ) | translate
                        }}</app-option>
                        @if (available_days >= 14) {
                            <app-option value="weekly">{{
                                (model().interval === 1
                                    ? 'FORM.RECURRENCE_WEEK'
                                    : 'FORM.RECURRENCE_WEEKS'
                                ) | translate
                            }}</app-option>
                        }
                        @if (available_days >= 28) {
                            <app-option value="monthly">{{
                                (model().interval === 1
                                    ? 'FORM.RECURRENCE_MONTH'
                                    : 'FORM.RECURRENCE_MONTHS'
                                ) | translate
                            }}</app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            @if (model().type === 'weekly') {
                <label class="w-auto">{{
                    'FORM.RECURRENCE_REPEAT_ON' | translate
                }}</label>
                <div class="flex items-center space-x-2 pb-4">
                    @for (day of weekdays; track day[1]) {
                        @let has_date = hasDate(day[1]);
                        <button
                            icon
                            ripple
                            type="button"
                            class="border-secondary h-12 w-12 rounded-sm border"
                            [attr.aria-label]="day[0] | date: 'EEEE'"
                            [attr.aria-pressed]="has_date"
                            [class.bg-secondary]="has_date"
                            [class.text-secondary]="!has_date"
                            [class.text-base-200]="has_date"
                            (click)="toggleDate(day[1])"
                        >
                            {{ day[0] | date: 'EEEEE' }}
                        </button>
                    }
                </div>
            }
            @if (model().type === 'monthly') {
                <app-form-field>
                    <app-select [formField]="form.monthly_type">
                        <app-option value="day_of_week">{{
                            'FORM.RECURRENCE_MONTH_INSTANCE'
                                | translate
                                    : {
                                          index: month_instance(),
                                          day: date | date: 'EEEE',
                                      }
                        }}</app-option>
                    </app-select>
                </app-form-field>
            }
            <label class="w-auto">{{
                'FORM.RECURRENCE_ENDS' | translate
            }}</label>
            <div class="pb-4">
                <div
                    role="radiogroup"
                    [attr.aria-label]="'FORM.RECURRENCE_ENDS' | translate"
                >
                    <div class="flex items-center">
                        <label class="flex w-32 items-center gap-2">
                            <input
                                type="radio"
                                value="never"
                                [formField]="form.end_type"
                            />
                            {{ 'FORM.RECURRENCE_ENDS_NEVER' | translate }}
                        </label>
                    </div>
                    <div class="mt-2 flex items-center">
                        <label class="flex w-32 items-center gap-2">
                            <input
                                type="radio"
                                value="date"
                                [formField]="form.end_type"
                            />
                            {{ 'FORM.RECURRENCE_ENDS_ON' | translate }}
                        </label>
                        <a-date-field
                            [formField]="form.end_date"
                            [from]="date"
                            [to]="end_date"
                        ></a-date-field>
                    </div>
                    <div class="mt-2 flex items-center">
                        <label class="flex w-32 items-center gap-2">
                            <input
                                type="radio"
                                value="instances"
                                [formField]="form.end_type"
                            />
                            {{ 'FORM.RECURRENCE_ENDS_AFTER' | translate }}
                        </label>
                        <a-counter
                            [compact]="true"
                            class="flex-1"
                            [formField]="form.end_instances"
                            [render_fn]="instance_fn"
                            [min]="1"
                            [max]="maxInstances()"
                        ></a-counter>
                    </div>
                </div>
            </div>
        </main>
        <footer
            class="border-base-200 flex items-center justify-end space-x-2 border-t px-4 py-2"
        >
            <button btn ripple class="inverse w-32" appDialogClose>
                {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button
                btn
                ripple
                class="w-32"
                [disabled]="no_weekdays()"
                [appDialogClose]="confirm_value()"
            >
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `,
    styles: [
        `
            a-date-field {
                height: 3.25rem;
            }
        `,
    ],
    imports: [
        CommonModule,
        FormField,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        DialogCloseDirective,
        CounterComponent,
        DateFieldComponent,
        TranslatePipe,
    ],
})
export class RecurrenceModalComponent extends AsyncHandler implements OnInit {
    private _data = inject<{
        value: Recurrence;
        iom: number;
        date: number;
        available_days: number;
    }>(DIALOG_DATA);

    public readonly instance_fn = (v) =>
        i18n('FORM.RECURRENCE_INSTANCES', { count: v ?? 13 });
    public readonly date = this._data.date || Date.now();
    public readonly week = this._data.iom ?? 1;
    public readonly available_days = this._data.available_days;
    public readonly end_date = endOfDay(
        addDays(Date.now(), this.available_days),
    ).valueOf();
    /** Week of the month label. Computed, so it updates when translations load */
    public readonly month_instance = computed(() =>
        weekOfMonthLabel(this.week),
    );
    public readonly weekdays: [number, DayIndex][] = new Array(7)
        .fill(0)
        .map((_, idx) => {
            const date = addDays(startOfWeek(Date.now()), idx);
            return [date.valueOf(), date.getDay() as DayIndex];
        });

    private _injector = inject(Injector);

    public readonly model = signal({
        _custom: true,
        type: 'daily' as RecurrType,
        interval: 1,
        weekdays: new Set<DayIndex>([new Date(this.date).getDay() as DayIndex]),
        week: 0,
        monthly_type: 'day_of_week' as MonthlyType,
        end_type: 'never' as RecurrEndType,
        end_date: this._defaultEndDate(),
        end_instances: 13,
    });

    public readonly form = form(this.model, (p) => {
        disabled(p.end_date, {
            when: () => this.model().end_type !== 'date',
        });
        disabled(p.end_instances, {
            when: () => this.model().end_type !== 'instances',
        });
        disabled(p.type, { when: () => this.available_days < 14 });
    });

    constructor() {
        super();
        onFieldChange(
            this.model,
            (m) => m.type,
            (type) => this._onTypeChange(type),
            this._injector,
        );
        onFieldChange(
            this.model,
            (m) => m,
            () => this._clampEndInstances(),
            this._injector,
        );
    }

    public ngOnInit() {
        this.model.update((m) => ({
            ...m,
            ...this._data.value,
            _custom: true,
        }));
        if (!this.model().type || (this.model().type as string) === 'none') {
            this.model.update((m) => ({ ...m, type: 'daily' }));
        }
        // Restore defaults when end_date / end_instances are missing
        const default_end_date = this._defaultEndDate();
        if (!this.model().end_date) {
            this.model.update((m) => ({ ...m, end_date: default_end_date }));
        }
        if (!this.model().end_instances) {
            this.model.update((m) => ({ ...m, end_instances: 13 }));
        }
        // Clamp end_date to valid range after loading the saved value
        if (this.model().end_date < this.date) {
            this.model.update((m) => ({ ...m, end_date: this.date }));
        } else if (this.model().end_date > this.end_date) {
            this.model.update((m) => ({ ...m, end_date: this.end_date }));
        }
        if (this.model().type === 'monthly') {
            this._setMonthlyWeekday();
        }
        this._clampEndInstances();
    }

    public hasDate(idx: DayIndex) {
        return this.model().weekdays.has(idx);
    }

    public toggleDate(idx: DayIndex) {
        this.model.update((m) => {
            const set = new Set(m.weekdays);
            set.has(idx) ? set.delete(idx) : set.add(idx);
            return { ...m, weekdays: set };
        });
    }

    /** Value the save button returns. Computed, so it is not rebuilt on every check */
    public readonly confirm_value = computed(() => this.confirmValue());
    /** Whether a weekly recurrence has no days selected, which cannot be saved */
    public readonly no_weekdays = computed(
        () => this.model().type === 'weekly' && !this.model().weekdays.size,
    );

    public confirmValue(): Recurrence {
        const value = { ...this.model() } as Recurrence;
        value.end_date = value.end_date || this._defaultEndDate();

        if (value.end_type === 'instances' && value.end_instances) {
            value.end_date = recurrenceEndDate(value, this.date);
            while (value.end_instances > 1 && value.end_date > this.end_date) {
                value.end_instances--;
                value.end_date = recurrenceEndDate(value, this.date);
            }
            value.end_date = Math.min(value.end_date, this.end_date);
        }

        if (value.end_type !== 'instances') {
            value.end_instances = undefined;
        }

        if (value.end_type !== 'date') {
            value.end_date =
                value.end_type === 'instances' ? value.end_date : undefined;
        }

        return value;
    }

    /** Most instances that end inside the allowed booking window */
    public readonly maxInstances = computed((): number => {
        const value = this.model() as Recurrence;
        let max_instances = 1;
        for (let count = 1; count <= 53; count++) {
            const end_date = recurrenceEndDate(
                { ...value, end_instances: count },
                this.date,
            );
            if (end_date > this.end_date) break;
            max_instances = count;
        }
        return max_instances;
    });

    private _onTypeChange(type: RecurrType) {
        if (type === 'monthly') this._setMonthlyWeekday();
    }

    private _setMonthlyWeekday() {
        const set = new Set<DayIndex>();
        set.add(new Date(this.date).getDay() as DayIndex);
        this.model.update((m) => ({
            ...m,
            monthly_type: 'day_of_week',
            week: this.week,
            weekdays: set,
        }));
    }

    private _clampEndInstances() {
        if (this.model().end_type !== 'instances') return;
        const max_instances = this.maxInstances();
        if (this.model().end_instances <= max_instances) return;
        this.model.update((m) => ({ ...m, end_instances: max_instances }));
    }

    private _defaultEndDate() {
        return this.end_date;
    }
}
