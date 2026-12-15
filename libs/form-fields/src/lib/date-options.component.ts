import { CommonModule, PlatformLocation } from '@angular/common';
import {
    Component,
    OnInit,
    computed,
    inject,
    input,
    linkedSignal,
    output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import {
    addDays,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    isSameWeek,
    isSameYear,
    isValid,
    parse,
    startOfMinute,
    startOfWeek,
    subDays,
} from 'date-fns';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { filter, startWith } from 'rxjs';
import { DateCalendarComponent } from './date-calendar.component';

type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

@Component({
    selector: 'date-options',
    template: `
        @if (is_new()) {
            <button
                icon
                ripple
                class="relative rounded-sm"
                customTooltip
                [content]="calendar_picker"
                yPosition="top"
                [disabled]="disabled()"
                [class.opacity-30]="disabled()"
                [attr.aria-label]="'COMMON.SELECT_DATE' | translate"
            >
                <icon>today</icon>
            </button>
        }
        <button
            icon
            ripple
            class="hover:bg-base-200 rounded-sm"
            data-shortcut="previous"
            [disabled]="disabled()"
            [attr.aria-label]="'COMMON.PREVIOUS' | translate"
            (click)="previousDay()"
        >
            <icon>keyboard_arrow_left</icon>
        </button>
        @if (!is_new()) {
            <button
                icon
                ripple
                class="hover:bg-base-200 rounded-sm"
                data-shortcut="next"
                [disabled]="disabled()"
                [attr.aria-label]="'COMMON.NEXT' | translate"
                (click)="nextDay()"
            >
                <icon>keyboard_arrow_right</icon>
            </button>
        }
        <button
            ripple
            data-shortcut="today"
            [disabled]="disabled()"
            (click)="setDate()"
            class="display hover:bg-base-200 relative mx-2 flex h-12 items-center justify-center rounded-sm leading-none"
            [class.w-36]="display_mode() === 'day'"
            [class.w-48]="display_mode() === 'week'"
        >
            @if (is_today() || this_week()) {
                <div
                    class="text-info absolute top-1 left-1/2 -translate-x-1/2 text-xs"
                >
                    {{
                        (this_week() ? 'COMMON.WEEK_THIS' : 'COMMON.TODAY')
                            | translate
                    }}
                </div>
            }
            <div
                class="relative px-1"
                [class.top-2]="is_today() || this_week()"
            >
                @if (display_mode() === 'day') {
                    {{ display_date() | date: 'E, MMM d, y' }}
                } @else {
                    @let start = display_period().start;
                    @let end = display_period().end;
                    @if (is_same_year()) {
                        @if (is_same_month()) {
                            {{ start | date: 'MMM d' }} -
                            {{ end | date: 'd, y' }}
                        } @else {
                            {{ start | date: 'MMM d' }} -
                            {{ end | date: 'MMM d, y' }}
                        }
                    } @else {
                        {{ start | date: 'mediumDate' }} -
                        {{ end | date: 'mediumDate' }}
                    }
                }
            </div>
        </button>
        @if (is_new()) {
            <button
                icon
                ripple
                class="hover:bg-base-200 rounded-sm"
                data-shortcut="next"
                [disabled]="disabled()"
                [attr.aria-label]="'COMMON.NEXT' | translate"
                (click)="nextDay()"
            >
                <icon>keyboard_arrow_right</icon>
            </button>
        }
        @if (!is_new()) {
            <div [appTooltip]="'COMMON.SELECT_DATE' | translate">
                <button
                    icon
                    default
                    ripple
                    customTooltip
                    [content]="calendar_picker"
                    yPosition="top"
                    [disabled]="disabled()"
                    [class.opacity-30]="disabled()"
                    [attr.aria-label]="'COMMON.SELECT_DATE' | translate"
                >
                    <icon>today</icon>
                </button>
            </div>
        }
        <ng-template #calendar_picker>
            <div class="bg-base-100 relative w-76 rounded-sm px-2 py-4">
                <date-calendar
                    [ngModel]="date()"
                    [offset_weekday]="week_start()"
                    (ngModelChange)="setDate($event)"
                ></date-calendar>
            </div>
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                align-items: center;
            }

            input {
                opacity: 0;
                width: 100%;
            }
        `,
    ],
    imports: [
        CommonModule,
        FormsModule,
        TranslatePipe,
        CustomTooltipComponent,
        DateCalendarComponent,
        IconComponent,
        TooltipDirective,
    ],
})
export class DateOptionsComponent extends AsyncHandler implements OnInit {
    private _router = inject(Router);
    private readonly _location = inject(PlatformLocation);
    private _route = inject(ActivatedRoute);

    public readonly is_new = input(false);
    public readonly disabled = input(false);
    /** Index of the day to start the week on when displaying the calendar */
    public readonly week_start = input<number>(0);
    /** Currently selected date */
    public readonly dateInput = input<number>(Date.now(), { alias: 'date' });
    public readonly date = linkedSignal(this.dateInput);
    /** How the selected date should be represented in the label */
    public readonly display_mode = input<'day' | 'week'>('day');
    public readonly step = input(1);
    public readonly hide_today = input(false);
    /** Emitter for changes to the date */
    public readonly dateChange = output<number | string>();
    /** Change date to the previous date */
    public readonly previousDay = () =>
        this.setDate(subDays(this.date(), this.step()).valueOf());
    /** Change date to the next date */
    public readonly nextDay = () =>
        this.setDate(addDays(this.date(), this.step()).valueOf());

    public readonly is_today = computed(
        () =>
            this.display_mode() === 'day' &&
            isSameDay(this.date(), Date.now()) &&
            !this.hide_today(),
    );
    public readonly this_week = computed(
        () =>
            this.display_mode() === 'week' &&
            !this.hide_today() &&
            isSameWeek(this.date(), Date.now(), {
                weekStartsOn: this._week_start,
            }),
    );
    public readonly display_date = computed(() => this._validDate(this.date()));
    public readonly display_period = computed(() => {
        const date = this.display_date();
        const start = startOfWeek(date, {
            weekStartsOn: this._week_start,
        });
        const end = endOfWeek(date, {
            weekStartsOn: this._week_start,
        });
        return { start, end };
    });
    public readonly is_same_month = computed(() => {
        const { start, end } = this.display_period();
        return isSameMonth(start, end);
    });
    public readonly is_same_year = computed(() => {
        const { start, end } = this.display_period();
        return isSameYear(start, end);
    });

    public ngOnInit() {
        // List and Map can reuse this control with identical query parameters.
        this.subscription(
            'route.date',
            this._router.events
                .pipe(
                    filter((event) => event instanceof NavigationEnd),
                    startWith(null),
                )
                .subscribe(() => {
                    const value =
                        this._route.snapshot.queryParamMap.get('date');
                    const date = value
                        ? parse(value, 'yyyy-MM-dd', new Date()).valueOf()
                        : this._undatedEntry();
                    // Keep the selected time when our own navigation comes back.
                    if (!isValid(date) || isSameDay(date, this.date())) return;
                    this.date.set(date);
                    this.dateChange.emit(date);
                }),
        );
    }

    public setDate(date: number = Date.now()) {
        date = startOfMinute(this._validDate(date)).valueOf();
        this.date.set(date);
        this._router.navigate([], {
            relativeTo: this._route,
            queryParams: { date: format(date, 'yyyy-MM-dd') },
            queryParamsHandling: 'merge',
        });
        this.dateChange.emit(date);
    }

    /** Keep the original day with the URL even if the picker is recreated. */
    private _undatedEntry(): number {
        const state = this._location.getState() as {
            dateOptionsDay?: number;
        } | null;
        const saved = state?.dateOptionsDay;
        if (typeof saved === 'number' && isValid(saved)) return saved;
        const date = this._validDate(this.date());
        this._location.replaceState(
            { ...state, dateOptionsDay: date },
            '',
            this._location.href,
        );
        return date;
    }

    private get _week_start() {
        return (this.week_start() || 0) as DayOfWeek;
    }

    private _validDate(date: number, fallback = Date.now()) {
        if (isValid(date)) return date;
        if (isValid(fallback)) return fallback;
        return Date.now();
    }
}
