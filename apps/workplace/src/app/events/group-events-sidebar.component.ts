import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsyncHandler, SettingsService } from '@placeos/common';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { DateCalendarComponent } from '@placeos/form-fields';
import {
    addDays,
    addMonths,
    endOfDay,
    format,
    startOfMonth,
    startOfWeek,
} from 'date-fns';
import { GroupEventsStateService } from './group-events-state.service';

@Component({
    selector: `group-events-sidebar`,
    template: `
        <div class="bg-base-100 flex flex-col sm:h-full sm:w-[18rem]">
            <div class="flex items-center space-x-2 p-2">
                <button
                    btn
                    ripple
                    class="flex-1"
                    [class.inverse]="period() !== 'week'"
                    (click)="setPeriodType('week')"
                >
                    {{ 'COMMON.WEEK' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="flex-1"
                    [class.inverse]="period() !== 'month'"
                    (click)="setPeriodType('month')"
                >
                    {{ 'COMMON.MONTH' | translate }}
                </button>
            </div>
            <div class="flex flex-col items-center space-y-2 px-2 pb-2">
                <app-form-field class="no-subscript w-full">
                    <app-select
                        [(ngModel)]="selected_range"
                        (ngModelChange)="setPeriod($event)"
                        [placeholder]="
                            'APP.WORKPLACE.EVENTS_SELECT_PERIOD' | translate
                        "
                    >
                        @for (range of period_list(); track range) {
                            <app-option [value]="range.id">
                                {{ range.display }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            <hr
                class="border-base-200 mx-auto hidden w-[calc(100%-1rem)] sm:block"
            />
            <!-- Small screens show only the tags, in a row that wraps -->
            <div class="flex flex-col overflow-auto sm:flex-1">
                <div class="hidden sm:block">
                    <date-calendar
                        [ngModel]="options().date"
                        (ngModelChange)="setPeriodFromDate($event)"
                    ></date-calendar>
                    <hr class="border-base-200 mx-auto w-[calc(100%-1rem)]" />
                </div>
                <div class="flex flex-col overflow-auto sm:flex-1">
                    <h2 class="hidden p-4 text-lg font-medium sm:block">
                        {{ 'COMMON.FILTERS' | translate }}
                    </h2>
                    @if (tags().length) {
                        <div
                            class="flex flex-wrap items-center gap-x-4 px-4 pb-2 sm:flex-col sm:items-stretch sm:space-y-2 sm:gap-x-0 sm:pb-0"
                        >
                            <h3>{{ 'COMMON.TAGS' | translate }}</h3>
                            @for (tag of tags(); track tag) {
                                <button
                                    ripple
                                    class="flex items-center gap-3 rounded-sm p-2 text-left sm:w-full"
                                    [attr.aria-pressed]="
                                        !!filters().tags?.includes(tag)
                                    "
                                    (click)="toggleTag(tag)"
                                >
                                    <!-- Only shows the state. The button toggles the tag -->
                                    <input
                                        type="checkbox"
                                        class="pointer-events-none"
                                        tabindex="-1"
                                        aria-hidden="true"
                                        [checked]="
                                            !!filters().tags?.includes(tag)
                                        "
                                    />
                                    {{ tag }}
                                </button>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        FormsModule,
        DateCalendarComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
    ],
})
export class GroupEventsSidebarComponent
    extends AsyncHandler
    implements OnInit
{
    private _settings = inject(SettingsService);
    private _state = inject(GroupEventsStateService);

    public period = signal<'week' | 'month'>('week');
    public period_list = signal<any[]>([]);
    public selected_range = signal<number>(undefined);
    public readonly options = this._state.options;
    public readonly filters = this._state.filters;
    public readonly tags = this._state.tags;

    public ngOnInit(): void {
        this._generatePeriods();
        if (this.period_list().length) {
            this.setPeriod(this.period_list()[0].id);
            this.selected_range.set(this.period_list()[0].id);
        }
    }

    public toggleTag(tag: string) {
        const tags = this.filters().tags || [];
        if (tags.includes(tag)) {
            this._state.setFilters({ tags: tags.filter((_) => _ !== tag) });
        } else {
            this._state.setFilters({ tags: [...tags, tag] });
        }
    }

    public setPeriodType(period: 'week' | 'month') {
        this.period.set(period);
        this._generatePeriods();
        if (this.period_list().length) {
            this.setPeriod(this.period_list()[0].id);
            this.selected_range.set(this.period_list()[0].id);
        }
    }

    public setPeriodFromDate(date: number) {
        for (const period of this.period_list()) {
            if (date >= period.start && date <= period.end) {
                this.selected_range.set(period.id);
                this.setPeriod(period.id);
                return;
            }
        }
    }

    public setPeriod(id: string) {
        const { start, end } = this.period_list().find((_) => _.id === id);
        this._state.setOptions({ date: start, end });
    }

    private _generatePeriods() {
        const periods = [];
        const period_type = this.period();
        let date = Date.now();
        const end_date = addDays(date, 12 * 30).valueOf();
        const week_offset = this._settings.get('app.week_start') || 0;
        if (period_type === 'month') {
            date = startOfMonth(date).valueOf();
        } else if (period_type === 'week') {
            date = startOfWeek(date, { weekStartsOn: week_offset }).valueOf();
        }
        while (date < end_date) {
            if (period_type === 'week') {
                const end = endOfDay(addDays(date, 6)).valueOf();
                periods.push({
                    id: date,
                    start: date,
                    end,
                    display: `${format(
                        Math.max(Date.now(), date),
                        'EEE, do MMM',
                    )} – ${format(end, 'do MMM')}`,
                });
                date = addDays(date, 7).valueOf();
            } else if (period_type === 'month') {
                const end = endOfDay(addDays(addMonths(date, 1), -1)).valueOf();
                periods.push({
                    id: date,
                    start: date,
                    end,
                    display: `${format(date, 'MMMM yyyy')}`,
                });
                date = addMonths(date, 1).valueOf();
            } else break;
        }
        this.period_list.set(periods);
    }
}
