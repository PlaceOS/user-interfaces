import { CommonModule } from '@angular/common';
import {
    afterRenderEffect,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    OnInit,
    output,
    signal,
    viewChild,
    viewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarEvent, i18n, SettingsService } from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { UserPipe } from '@placeos/users';
import { EventsStateService } from './events-state.service';

@Component({
    selector: 'room-booking-search',
    template: `
        <div
            class="relative z-40"
            (focusout)="leaveSearch($event)"
            (keydown.escape)="dismiss($event)"
            (keydown.arrowdown)="move($event, 1)"
            (keydown.arrowup)="move($event, -1)"
        >
            <app-form-field class="no-subscript">
                <input
                    #input_el
                    data-shortcut="search"
                    [(ngModel)]="search"
                    (focus)="showSearch(); focused_booking = null"
                    (click)="showSearch()"
                    (input)="show.set(true)"
                    (keydown.enter)="selectFirst($event)"
                    [attr.aria-label]="
                        'APP.CONCIERGE.ROOM_BOOKINGS' | translate
                    "
                    [placeholder]="'COMMON.SEARCH' | translate"
                />
                <icon class="text-xl" suffix>search</icon>
            </app-form-field>
            @if (show()) {
                <div
                    class="border-base-300 bg-base-100 absolute top-full right-0 max-h-[65vh] w-[26rem] translate-y-2 overflow-auto rounded-sm border shadow-sm"
                    animate.enter="motion-drop-in"
                >
                    <div class="bg-base-100 sticky top-0 z-10 rounded-sm p-4">
                        <div class="text-xs opacity-70">
                            {{
                                'APP.CONCIERGE.ROOMS_SEARCH_COUNT'
                                    | translate
                                        : {
                                              count: filtered().length,
                                              total: events().length,
                                          }
                            }}
                        </div>
                    </div>
                    @if (!filtered().length) {
                        <div
                            class="flex items-center justify-center p-4 text-center text-sm opacity-70"
                        >
                            @if (loading()) {
                                {{ 'COMMON.LOADING' | translate }}
                            } @else if (load_error()) {
                                {{ 'COMMON.LOAD_ERROR' | translate }}
                            } @else if (failed_rooms()) {
                                {{
                                    'APP.CONCIERGE.BOOKINGS_CALENDAR_ERROR'
                                        | translate: { names: failed_rooms() }
                                }}
                            } @else {
                                {{
                                    (events().length
                                        ? 'APP.CONCIERGE.ROOMS_SEARCH_EMPTY'
                                        : 'APP.CONCIERGE.ROOMS_EMPTY'
                                    ) | translate
                                }}
                            }
                        </div>
                    }
                    <div class="-mt-2 px-2 pb-2">
                        @for (event of filtered(); track bookingKey(event)) {
                            <button
                                ripple
                                class="hover:bg-base-200 relative z-0 flex w-full items-center space-x-2 rounded-sm p-2 text-left"
                                #result
                                [attr.data-booking]="bookingKey(event)"
                                (focus)="focused_booking = result"
                                (click)="select(event)"
                            >
                                <div
                                    class="h-10 w-1 rounded-full"
                                    [style.background-color]="typeColor(event)"
                                ></div>
                                <div date class="leading-tight">
                                    <div class="mx-auto text-2xl">
                                        {{ event.date | date: 'dd' }}
                                    </div>
                                    <div
                                        class="mx-auto -mt-1 text-sm font-medium uppercase"
                                    >
                                        {{ event.date | date: 'MMM' }}
                                    </div>
                                </div>
                                <div class="w-1/2 flex-1">
                                    <div
                                        class="flex w-full items-center space-x-2"
                                    >
                                        <div
                                            class="flex-1 truncate text-sm"
                                            [class.line-through]="
                                                event.state === 'done'
                                            "
                                        >
                                            {{ event.title }}
                                        </div>
                                        <div class="text-xs opacity-70">
                                            {{ event.date | date: time_format }}
                                            &ndash;
                                            {{
                                                event.date_end
                                                    | date: time_format
                                            }}
                                        </div>
                                    </div>
                                    <div class="truncate text-xs opacity-70">
                                        {{ event.system?.display_name }}
                                    </div>
                                    <div class="truncate text-xs opacity-70">
                                        {{
                                            (event.host | user | async)?.name ||
                                                event.host
                                        }}
                                    </div>
                                </div>
                            </button>
                        }
                    </div>
                </div>
            }
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        FormFieldComponent,
        UserPipe,
        FormsModule,
        IconComponent,
        TranslatePipe,
    ],
})
export class RoomBookingSearchComponent implements OnInit {
    private _state = inject(EventsStateService);
    private _settings = inject(SettingsService);

    public readonly selected = output<CalendarEvent>();
    public readonly show = signal(false);
    public readonly search = signal('');
    public readonly events = this._state.filtered;
    public readonly failed_rooms = input('');
    public focused_booking: HTMLButtonElement | null = null;
    public readonly loading = this._state.loading;
    public readonly load_error = this._state.load_error;

    public bookingKey(event: CalendarEvent) {
        return `${event.id || event.ical_uid}:${event.date}:${event.system?.id || event.calendar}`;
    }

    public types: any[] = [
        { id: 'internal', name: 'Internal', color: '#D81B60' },
        { id: 'external', name: 'External', color: '#1E88E5' },
        { id: 'cancelled', name: 'Cancelled', color: '#eeeeee' },
    ];

    public readonly filtered = computed(() => {
        const search = this.search().toLowerCase();
        return this.events().filter((e) => {
            return (
                !e.is_system_event &&
                ((e.title || '').toLowerCase().includes(search) ||
                    e.organiser?.name?.toLowerCase().includes(search) ||
                    e.host?.toLowerCase().includes(search) ||
                    e.system?.display_name?.toLowerCase().includes(search) ||
                    e.system?.name?.toLowerCase().includes(search) ||
                    e.resources?.[0]?.display_name
                        ?.toLowerCase()
                        ?.includes(search) ||
                    e.resources?.[0]?.name?.toLowerCase()?.includes(search) ||
                    e.resources?.[0]?.email?.toLowerCase()?.includes(search))
            );
        });
    });

    private readonly _input_element =
        viewChild<ElementRef<HTMLInputElement>>('input_el');

    public get time_format() {
        return this._settings.time_format;
    }

    public typeColor(event) {
        const type = this.types.find((_) => _.id === event.type);
        return type?.color || '#EEE';
    }

    public ngOnInit() {
        this.types = [
            {
                id: 'internal',
                name: i18n('COMMON.TYPE_INTERNAL'),
                color: '#D81B60',
            },
            {
                id: 'external',
                name: i18n('COMMON.TYPE_EXTERNAL'),
                color: '#1E88E5',
            },
            {
                id: 'cancelled',
                name: i18n('COMMON.TYPE_CANCELLED'),
                color: '#eeeeee',
            },
        ];
    }

    private readonly _results =
        viewChildren<ElementRef<HTMLButtonElement>>('result');

    constructor() {
        afterRenderEffect(() => {
            // WebKit can remove the focused result without sending focusout.
            const results = this._results();
            if (
                this.show() &&
                this.focused_booking &&
                !results.some(
                    (item) => item.nativeElement === this.focused_booking,
                )
            ) {
                this._input_element()?.nativeElement.focus();
            }
        });
    }

    public showSearch() {
        this.show.set(true);
    }

    public leaveSearch(event: FocusEvent) {
        if (
            !event.relatedTarget &&
            this.focused_booking &&
            this.show() &&
            !this.filtered().some(
                (item) =>
                    this.bookingKey(item) ===
                    this.focused_booking?.dataset.booking,
            )
        )
            return;
        if (
            !(event.currentTarget as HTMLElement).contains(
                event.relatedTarget as Node | null,
            )
        ) {
            this.show.set(false);
            this.search.set('');
        }
    }

    public dismiss(event: Event) {
        event.preventDefault();
        this._input_element()?.nativeElement.focus();
        this.show.set(false);
        this.search.set('');
    }

    public move(event: Event, step: number) {
        event.preventDefault();
        this.show.set(true);
        const results = this._results();
        const index = results.findIndex(
            (item) => item.nativeElement === event.target,
        );
        if (index + step < 0) this._input_element()?.nativeElement.focus();
        else results[index + step]?.nativeElement.focus();
    }

    public selectFirst(event: Event) {
        event.preventDefault();
        const first = this.filtered()[0];
        if (this.show() && first) this.select(first);
    }

    public select(event: CalendarEvent) {
        this._input_element()?.nativeElement.focus();
        this.show.set(false);
        this.search.set('');
        this.selected.emit(event);
    }
}
