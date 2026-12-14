import { CommonModule } from '@angular/common';
import {
    AfterViewInit,
    Component,
    ElementRef,
    OnInit,
    computed,
    effect,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import {
    AsyncHandler,
    CalendarEvent,
    OrganisationService,
    SettingsService,
    getTimezoneOffsetString,
} from '@placeos/common';
import {
    IconComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { isSameDay, startOfMinute } from 'date-fns';
import { EventsStateService } from './events-state.service';
import {
    timelineEvents,
    timelineHourLabel,
    timelineHours,
    timelineLayout,
    timelineLength,
    timelineOffset,
    timelineRange,
    timelineTime,
    timelineTooltip,
    timelineWindow,
} from './room-timeline.utilities';

@Component({
    selector: 'room-bookings-inverted-timeline',
    template: `
        @if (timezone && tz) {
            <div
                class="bg-info text-info-content mx-2 mt-2 w-[calc(100%-1rem)] rounded-lg p-2 text-center text-xs"
            >
                {{ 'APP.CONCIERGE.TIMEZONE_DIFF' | translate }}
            </div>
        }

        <div
            #timeline_el
            timeline
            class="z-0 grid h-1/2 w-full flex-1 overflow-auto"
        >
            <div
                timezone
                class="bg-base-100 sticky top-0 left-0 z-30 flex h-10 items-center justify-center"
            >
                <button
                    icon
                    (click)="zoom(-1)"
                    [disabled]="block_width <= 6"
                    [attr.aria-label]="'EXPLORE.ZOOM_OUT' | translate"
                >
                    <icon>remove</icon>
                </button>
                <div class="flex-1 text-center text-xs opacity-70">
                    {{ date() | date: 'zzzz' : tz }}
                </div>
                <button
                    icon
                    (click)="zoom(1)"
                    [disabled]="block_width >= 18"
                    [attr.aria-label]="'EXPLORE.ZOOM_IN' | translate"
                >
                    <icon>add</icon>
                </button>
                <div
                    class="bg-base-300 absolute right-0 bottom-0 h-2 w-px"
                ></div>
                <div
                    class="bg-base-300 absolute right-0 bottom-0 h-px w-2"
                ></div>
            </div>
            <div
                time-headers
                class="border-base-300 bg-base-100 sticky top-0 z-20 flex h-10 items-center border-b"
                [style.width]="block_range * block_width + 'rem'"
            >
                @for (hour of hours(); track hour; let i = $index) {
                    <div
                        class="relative flex h-full min-w-0 items-center pl-2"
                        [style.width.rem]="
                            block_width * ($last ? block_range - i : 1)
                        "
                    >
                        <div class="text-xs opacity-70">
                            {{ formatHour(hour) }}
                        </div>
                        @if (i !== 0) {
                            <div
                                class="bg-base-300 absolute top-0 left-0 h-2 w-px"
                            ></div>
                        }
                    </div>
                }
            </div>
            <div
                room-headers
                class="border-base-300 bg-base-100 sticky left-0 z-20 overflow-visible border-r"
                [style.height]="layout().size * row_height + 'rem'"
            >
                @for (
                    row of layout().rooms;
                    track row.space.id;
                    let i = $index
                ) {
                    @let space = row.space;
                    <div
                        class="border-base-200 flex w-full items-center border-b px-2 transition-colors duration-150"
                        [style.height]="row.count * row_height + 'rem'"
                        [class.row-highlight]="hovered_row() === i"
                        (mouseenter)="hovered_row.set(i)"
                        (mouseleave)="clearHoveredRow(i)"
                    >
                        <div class="truncate pr-2 text-xs">
                            {{ space.display_name || space.name }}
                        </div>
                        <div
                            class="bg-base-200 text-base-content ml-auto rounded-full px-2 py-0.5 text-[10px] font-medium"
                        >
                            {{ row.items.length }}
                        </div>
                    </div>
                }
            </div>
            <div
                timeline-grid
                class="relative z-0 overflow-hidden"
                [style.width]="block_range * block_width + 'rem'"
                [style.height]="layout().size * row_height + 'rem'"
            >
                @for (hour of hours(); track hour; let i = $index) {
                    <div
                        class="bg-base-200 absolute top-0 h-full w-px"
                        [style.left]="i * block_width + 'rem'"
                    ></div>
                }
                @for (
                    row of layout().rooms;
                    track row.space.id;
                    let i = $index
                ) {
                    @let space = row.space;
                    <div
                        class="absolute left-0 w-full rounded-sm transition-colors duration-150"
                        [style.top]="row.offset * row_height + 'rem'"
                        [style.height]="row.count * row_height + 'rem'"
                        [class.row-highlight]="hovered_row() === i"
                        (mouseenter)="hovered_row.set(i)"
                        (mouseleave)="clearHoveredRow(i)"
                    ></div>
                    <div
                        class="border-base-200 absolute left-0 w-full border-b"
                        [style.top]="
                            (row.offset + row.count) * row_height + 'rem'
                        "
                    ></div>
                    @for (item of row.items; track item.event) {
                        @let event = item.event;
                        @if (
                            !event.is_system_event || ui_options().show_overflow
                        ) {
                            <button
                                event
                                ripple
                                class="absolute z-10 text-left hover:z-20"
                                [style.left]="timeToOffset(item.start) + '%'"
                                [style.top]="
                                    item.track * row_height + 0.15 + 'rem'
                                "
                                [style.width]="endToOffset(item.duration) + '%'"
                                [style.height]="row_height - 0.3 + 'rem'"
                                (click)="viewEvent(event, space.id)"
                                [appTooltip]="eventTooltip(event)"
                                (mouseenter)="hovered_row.set(i)"
                                (mouseleave)="clearHoveredRow(i)"
                            >
                                <div
                                    class="border-base-300 bg-base-100 hover:bg-base-200 relative h-full w-full overflow-hidden rounded-md border px-2 py-0.5 text-xs shadow-md ring-1 ring-black/5 transition-all duration-150 hover:shadow-lg"
                                    [class.opacity-60]="event.state === 'done'"
                                    [class.rounded-none!]="
                                        event.is_system_event
                                    "
                                    [class.border-secondary!]="
                                        event.is_system_event
                                    "
                                >
                                    @if (event.is_system_event) {
                                        <div
                                            class="bg-secondary absolute -inset-px opacity-30"
                                        ></div>
                                    }
                                    @if (!event.is_system_event) {
                                        <div
                                            class="absolute inset-y-0 left-0 w-1"
                                            [class.bg-secondary]="
                                                event.status !== 'tentative'
                                            "
                                            [class.bg-warning]="
                                                event.status === 'tentative'
                                            "
                                        ></div>
                                        <p class="truncate font-medium">
                                            {{
                                                event.title ||
                                                    event.organiser?.name ||
                                                    event.host
                                            }}
                                        </p>
                                        <p class="truncate opacity-80">
                                            @if (event.status === 'tentative') {
                                                {{
                                                    'APP.CONCIERGE.BOOKING_STATUS_PENDING'
                                                        | translate
                                                }}
                                                ·
                                            }
                                            {{
                                                event.all_day
                                                    ? ('COMMON.ALL_DAY'
                                                      | translate)
                                                    : timelineTime(
                                                          event.date,
                                                          time_format,
                                                          timezone
                                                      )
                                            }}
                                            ·
                                            {{
                                                event.organiser?.name ||
                                                    event.host
                                            }}
                                        </p>
                                    }
                                </div>
                            </button>
                        }
                    }
                }
                @if (show_time()) {
                    <div
                        class="bg-secondary absolute inset-y-0 w-0.5"
                        [style.left]="timeToOffset(now) + '%'"
                    ></div>
                }
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                max-width: 100%;
            }

            [timeline] {
                grid-template-columns: 13rem auto;
                grid-template-rows: 2.5rem auto;
            }

            .row-highlight {
                background-color: var(--info-light);
            }
        `,
    ],
    imports: [CommonModule, IconComponent, TranslatePipe, TooltipDirective],
})
export class RoomBookingsInvertedTimelineComponent
    extends AsyncHandler
    implements OnInit, AfterViewInit
{
    private _state = inject(EventsStateService);
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);
    private _timeline_el = viewChild<ElementRef<HTMLElement>>('timeline_el');
    private _building = this._org.active_building;
    private _filtered = this._state.filtered;
    private _did_auto_scroll = false;
    public readonly hovered_row = signal(-1);

    public block_width = 9;

    /** Keep the same time at the centre of the visible grid. */
    public zoom(direction: -1 | 1) {
        const el = this._timeline_el().nativeElement;
        const middle =
            (el.clientWidth - el.querySelector('[room-headers]').clientWidth) /
            2;
        const centre = (el.scrollLeft + middle) / this.block_width;
        this.block_width = Math.max(
            6,
            Math.min(18, this.block_width + 3 * direction),
        );
        requestAnimationFrame(() => {
            el.scrollLeft = centre * this.block_width - middle;
        });
    }
    public row_height = 2.75;
    public readonly ui_options = this._state.options;
    public readonly spaces = this._state.spaces;
    public readonly date = this._state.date;

    constructor() {
        super();
        // Auto-scroll to the current time once the spaces for the day load.
        effect(() => {
            const spaces = this.spaces();
            const date = this.date();
            if (this._did_auto_scroll || !spaces.length) return;
            this.timeout(
                'auto_scroll',
                () => this._autoScrollToCurrentTime(date),
                100,
            );
        });
    }
    public readonly is_today = computed(() =>
        isSameDay(this.date(), Date.now()),
    );
    public readonly show_time = computed(() => {
        this._building();
        const now = Date.now();
        const { start, end } = timelineWindow(
            now,
            this.block_start,
            this.block_end,
            this.timezone,
        );
        return isSameDay(this.date(), now) && now >= start && now <= end;
    });
    private readonly _window = computed(() =>
        timelineWindow(
            this.date(),
            this.block_start,
            this.block_end,
            this.timezone,
        ),
    );
    public readonly events = computed(() =>
        timelineEvents(this.spaces(), this._filtered(), this._window()),
    );
    public readonly layout = computed(() =>
        timelineLayout(this.spaces(), this.events(), this._window()),
    );

    public readonly hours = computed(() => timelineHours(this._window()));

    public get now() {
        return startOfMinute(Date.now()).valueOf();
    }

    private _local_tz = getTimezoneOffsetString(
        Intl.DateTimeFormat().resolvedOptions().timeZone,
    );

    public get timezone() {
        return this._settings.get('app.events.use_building_timezone')
            ? this._org.building.timezone
            : '';
    }

    public get tz() {
        const tz = this.timezone;
        if (!tz) return '';
        const tz_offset = getTimezoneOffsetString(tz);
        return tz_offset === this._local_tz ? '' : tz_offset;
    }

    public get block_start() {
        return +this._settings.get('app.events.block_start') || 0;
    }

    public get block_end() {
        return +this._settings.get('app.events.block_end') || 24;
    }

    public get block_range() {
        return timelineRange(this._window());
    }

    public get time_format() {
        return this._settings.time_format;
    }

    public formatHour(hour: number) {
        return timelineHourLabel(
            hour,
            !!this._settings.get('app.use_24_hour_time'),
            this.timezone,
        );
    }

    public readonly timelineTime = timelineTime;

    public eventTooltip(event: CalendarEvent) {
        return timelineTooltip(event, this.time_format, this.timezone);
    }

    public ngOnInit() {
        this.subscription('poll', this._state.startPolling());
    }

    public ngAfterViewInit() {
        const date = this._state.getDate();
        requestAnimationFrame(() => this._autoScrollToCurrentTime(date));
    }

    public clearHoveredRow(index: number) {
        if (this.hovered_row() === index) this.hovered_row.set(-1);
    }

    public timeToOffset(date: number) {
        return timelineOffset(date, this._window());
    }

    public endToOffset(duration: number) {
        return timelineLength(duration, this.block_range);
    }

    /** Open the details of a booking shown in the column of `space_id` */
    public viewEvent(event: CalendarEvent, space_id: string) {
        this._state.viewEvent(event, space_id);
    }

    private _autoScrollToCurrentTime(date: number) {
        if (this._did_auto_scroll || !isSameDay(date, Date.now())) return;
        const timeline_el = this._timeline_el()?.nativeElement;
        if (!timeline_el) return;
        const percent = this.timeToOffset(this.now) / 100;
        const target =
            timeline_el.scrollWidth * percent - timeline_el.clientWidth / 2;
        timeline_el.scrollLeft = Math.max(0, target);
        this._did_auto_scroll = true;
    }
}
