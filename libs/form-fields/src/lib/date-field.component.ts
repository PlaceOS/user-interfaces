import { CommonModule, DatePipe } from '@angular/common';
import {
    Component,
    computed,
    inject,
    Injector,
    input,
    LOCALE_ID,
    model,
    OnInit,
    signal,
    viewChild,
} from '@angular/core';
import { ControlValueAccessor, FormsModule, NgControl } from '@angular/forms';
import {
    endOfDayInTimezone,
    getTimeInTimezone,
    getTimezoneOffsetString,
    markUserDateChange,
    setTimeInTimezone,
    startOfDayInTimezone,
} from '@placeos/common';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import { addYears, endOfDay, set, startOfDay, startOfMinute } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { AsyncHandler } from 'libs/common/src/lib/async-handler.class';
import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { DateCalendarComponent } from './date-calendar.component';

export enum TimezoneDiffRange {
    Both,
    Start,
    End,
}

@Component({
    selector: 'a-date-field,date-field',
    template: `
        <div class="flex items-center gap-1">
            <button
                type="button"
                class="border-neutral flex h-12 w-full flex-1 items-center justify-between rounded-sm border"
                customTooltip
                [content]="calendar_picker"
                yPosition="top"
                [disabled]="disabled()"
                [class.opacity-30]="disabled()"
                ripple
            >
                <div
                    class="flex w-1/2 flex-1 flex-col truncate px-4 py-2 text-left leading-tight"
                >
                    <div class="text-base font-normal">
                        @if (date() !== null && date() !== undefined) {
                            {{ calendar_date() | date: date_format() }}
                        } @else {
                            <span class="opacity-30">{{
                                'FORM.DATE_EMPTY' | translate
                            }}</span>
                        }
                    </div>
                    @if (
                        timezone() &&
                        tz() &&
                        date() !== null &&
                        date() !== undefined
                    ) {
                        <div class="truncate text-xs opacity-30">
                            @if (range() !== 2) {
                                <span>{{ start_of_day() }}</span>
                            }
                            @if (range() === 0) {
                                <span> - </span>
                            }
                            @if (range() !== 1) {
                                <span>{{ end_of_day() }}</span>
                            }
                        </div>
                    }
                </div>
                <div
                    class="flex h-10 w-10 items-center justify-center text-2xl"
                >
                    <icon>today</icon>
                </div>
            </button>
            @if (clear()) {
                <button
                    type="button"
                    icon
                    ripple
                    class="border-error text-error flex h-12 w-12 items-center justify-center rounded-sm border"
                    (click)="clearValue($event)"
                    [attr.aria-label]="'FORM.DATE_CLEAR' | translate"
                    [disabled]="
                        date() === null || date() === undefined || disabled()
                    "
                >
                    <icon>close</icon>
                </button>
            }
        </div>
        <div class="error text-error h-5 p-1 text-xs">
            @if (has_error) {
                <span><ng-content></ng-content></span>
            }
        </div>
        <ng-template #calendar_picker>
            <div class="bg-base-100 relative w-[18rem] rounded-sm px-2 py-4">
                <date-calendar
                    [ngModel]="calendar_date()"
                    [from]="calendar_from()"
                    [to]="calendar_until()"
                    [offset_weekday]="week_start()"
                    (ngModelChange)="setValue($event)"
                ></date-calendar>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host.no-subscript > .error {
                display: none;
            }
        `,
    ],
    providers: [provideValueAccessor(() => DateFieldComponent)],
    imports: [
        CommonModule,
        FormsModule,
        DateCalendarComponent,
        IconComponent,
        CustomTooltipComponent,
        TranslatePipe,
    ],
})
export class DateFieldComponent
    extends AsyncHandler
    implements OnInit, ControlValueAccessor
{
    private _injector = inject(Injector);

    /** Earliest date available the user is allowed to pick */
    public readonly from_date = input<number>(undefined, { alias: 'from' });
    /** Latest date available the user is allowed to pick */
    public readonly to_date = input<number>(undefined, { alias: 'to' });
    /** Index of the day to start the week on when displaying the calendar */
    public readonly week_start = input<number>(0);
    public readonly use_24hr = input(false);
    /** Whether form control is disabled */
    public readonly disabled = model<boolean>(undefined);
    public readonly short = input(false);
    public readonly timezone = input<string>('');
    public readonly range = input<TimezoneDiffRange>(TimezoneDiffRange.Both);
    public readonly clear = input<boolean>(false);
    /** Currently selected date */
    public readonly date = signal<number | null>(null);

    public readonly now = Date.now();

    /** The picker works in local calendar days, even for a zoned booking. */
    public readonly calendar_date = computed(() => {
        const date = this.date() ?? this.now;
        return this.timezone()
            ? toZonedTime(date, this.timezone()).valueOf()
            : date;
    });

    /** Form control on change handler */
    private _onChange: (_: number | null) => void;
    /** Form control on touch handler */
    private _onTouch: (_: number | null) => void;
    private _control?: NgControl;

    public readonly date_format = computed(() =>
        this.short() ? 'MMM d, yyyy' : 'MMMM d, yyyy',
    );

    public readonly time_format = computed(() =>
        this.use_24hr() ? 'HH : mm' : 'h : mm a',
    );

    private _date_pipe = new DatePipe(inject(LOCALE_ID));

    public readonly start_of_day = computed(() => {
        const start = startOfDayInTimezone(
            this.date() ?? this.now,
            this.timezone(),
        );
        const format = `MMM d, ${this.time_format()}${this.range() === 1 ? ' (z)' : ''}`;
        return this._date_pipe.transform(start, format);
    });

    public readonly end_of_day = computed(() => {
        const end = endOfDayInTimezone(
            this.date() ?? this.now,
            this.timezone(),
        );
        const format = `MMM d, ${this.time_format()}${this.range() === 1 ? ' (z)' : ''}`;
        return this._date_pipe.transform(end, format);
    });

    public get has_error(): boolean {
        return this._control?.invalid && this._control?.touched;
    }

    public readonly tz = computed(() => {
        const tz = this.timezone();
        if (!tz) return '';
        const date = new Date(this.date() ?? this.now);
        const tz_offset = getTimezoneOffsetString(tz, date);
        const local = getTimezoneOffsetString(
            Intl.DateTimeFormat().resolvedOptions().timeZone,
            date,
        );
        return tz_offset === local ? '' : tz_offset;
    });

    private readonly _tooltip = viewChild(CustomTooltipComponent);

    constructor() {
        super();
    }

    /** First allowed date on the calendar */
    public readonly from = computed((): Date => {
        return this.from_date()
            ? new Date(this.from_date())
            : new Date(startOfDayInTimezone(this.now, this.timezone()));
    });
    /** Current date value */
    public readonly until = computed((): Date => {
        return this.to_date()
            ? new Date(this.to_date())
            : addYears(endOfDay(new Date()), 1);
    });

    // Calendar cells represent whole days. Keep exact bounds for time validation.
    public readonly calendar_from = computed(() =>
        this._calendarDay(this.from()),
    );
    public readonly calendar_until = computed(() =>
        this._calendarDay(this.until()),
    );

    private _calendarDay(date: Date) {
        const zone = this.timezone();
        return startOfDay(zone ? toZonedTime(date, zone) : date).valueOf();
    }

    public ngOnInit() {
        this._control = this._injector.get(NgControl);
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: number) {
        // Preserve the selected calendar day and existing wall-clock time in the selected timezone.
        const timezone = this.timezone() || undefined;
        const { hours, minutes } = getTimeInTimezone(
            this.date() || Date.now(),
            timezone,
        );
        let new_date = setTimeInTimezone(new_value, hours, minutes, timezone);
        if (timezone) {
            const selected_date = new Date(new_value);
            const zoned_date = toZonedTime(this.date() || Date.now(), timezone);
            new_date = startOfMinute(
                fromZonedTime(
                    set(zoned_date, {
                        year: selected_date.getFullYear(),
                        month: selected_date.getMonth(),
                        date: selected_date.getDate(),
                        hours,
                        minutes,
                        seconds: 0,
                        milliseconds: 0,
                    }),
                    timezone,
                ),
            ).valueOf();
        }
        // The boundary days can contain times outside the allowed range.
        new_date = Math.max(new_date, this.from().valueOf());
        const to = this.to_date();
        if (to != null) new_date = Math.min(new_date, to);
        this.date.set(new_date);
        markUserDateChange();
        if (this._onChange) this._onChange(new_date);
        this._tooltip()?.close();
    }

    public clearValue(event?: Event) {
        event?.stopPropagation();
        this.date.set(null);
        markUserDateChange();
        if (this._onTouch) this._onTouch(null);
        if (this._onChange) this._onChange(null);
    }

    /* istanbul ignore next */
    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: number | null) {
        this.date.set(value ?? null);
        this._tooltip()?.close();
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function that is called when the control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange(fn: (_: number | null) => void): void {
        this._onChange = fn;
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function is called by the forms API on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched(fn: (_: number | null) => void): void {
        this._onTouch = fn;
    }

    public setDisabledState(disabled: boolean) {
        this.disabled.set(disabled);
    }
}
