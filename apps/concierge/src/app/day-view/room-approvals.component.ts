import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule, formatDate } from '@angular/common';
import {
    Component,
    computed,
    inject,
    LOCALE_ID,
    OnInit,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    CalendarEvent,
    getTimezoneOffsetString,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import {
    AuthenticatedImageDirective,
    BuildingPipe,
    IconComponent,
    LevelPipe,
    openConfirmModal,
    runBulkAction,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { SpacePipe } from '@placeos/events';
import { errorText } from '../ui/modal-actions';
import { PulseOnChangeDirective } from '../ui/pulse-on-change.directive';
import { EventsStateService } from './events-state.service';

@Component({
    selector: 'room-bookings-approvals',
    template: `
        <div
            class="border-base-300 flex h-full w-[20rem] flex-col overflow-hidden border-l transition-[width] duration-(--motion-base) ease-(--motion-ease)"
            [style.width]="show() ? '' : '0px'"
        >
            <div
                class="border-base-200 relative flex items-center justify-center space-x-2 border-b p-2"
            >
                <button
                    icon
                    default
                    ripple
                    class="absolute top-3 left-2"
                    [appTooltip]="
                        'APP.CONCIERGE.ROOMS_PENDING_HIDE' | translate
                    "
                    appTooltipPosition="left"
                    (click)="setShow(!show())"
                    [attr.aria-label]="
                        'APP.CONCIERGE.ROOMS_PENDING_HIDE' | translate
                    "
                >
                    <icon>chevron_right</icon>
                </button>
                <h3 class="flex-1 py-3 text-center">
                    {{
                        'APP.CONCIERGE.ROOMS_PENDING_HEADER'
                            | translate
                                : {
                                      count: filtered_pending().length || '0',
                                      total: pending().length || '0',
                                  }
                    }}
                </h3>
                <div
                    class="bg-info-light rounded-full px-2 py-1 text-xs"
                    [pulseOnChange]="pending().length"
                >
                    {{ filtered_pending().length || '0' }} of
                    {{ pending().length || '0' }}
                </div>
            </div>
            <div class="border-base-300 relative -mt-px border-b">
                <input
                    type="text"
                    [placeholder]="'COMMON.SEARCH' | translate"
                    class="w-full py-4 pr-4 pl-10"
                    [(ngModel)]="search"
                />
                <icon
                    class="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-2xl"
                >
                    search
                </icon>
            </div>
            @if (approvable().length > 1) {
                <button btn ripple class="inverse m-2" (click)="approveAll()">
                    {{
                        'APP.CONCIERGE.ROOMS_APPROVE_ALL'
                            | translate: { count: approvable().length }
                    }}
                </button>
            }
            <div
                class="bg-base-200 relative flex-1 space-y-1 overflow-auto p-1"
            >
                @if (!filtered_pending().length) {
                    <!-- Over the list, so a card that fades out stays in place -->
                    <div
                        class="absolute inset-0 flex flex-col items-center justify-center space-y-2"
                    >
                        <img alt="" src="assets/icons/no-pending.svg" />
                        <p class="opacity-70">
                            {{
                                'APP.CONCIERGE.ROOMS_PENDING_EMPTY' | translate
                            }}
                        </p>
                    </div>
                }
                @for (event of filtered_pending(); track event.id) {
                    <!-- Fades out when approved, declined or filtered out -->
                    <div
                        class="border-base-300 bg-base-100 hover:border-info relative w-full rounded-lg border p-2 hover:shadow-lg"
                        animate.leave="motion-fade-out"
                    >
                        @if (event.recurring_event_id) {
                            <div
                                class="absolute top-3 right-2 text-2xl"
                                appTooltip="Recurring Series"
                                appTooltipPosition="left"
                            >
                                <icon label="Recurring Series"
                                    >event_repeat</icon
                                >
                            </div>
                        }
                        @let space =
                            (event.resources.length
                                ? (event.resources[0]?.email | space | async)
                                : (event.mailbox | space | async)) ||
                            event.system;
                        @let busy = in_progress()[event.id];
                        <h3 class="font-medium">{{ event.title }}</h3>
                        <p class="mb-2 text-xs opacity-70">
                            {{ event.date | date: 'mediumDate' : tz }}
                            {{ event.date | date: time_format : tz }} &ndash;
                            {{ event.date_end | date: time_format : tz }}
                            @if (tz) {
                                <span>{{
                                    event.date | date: 'zzzz' : tz
                                }}</span>
                            }
                        </p>
                        @if (space?.images?.length) {
                            <div
                                class="bg-base-200 mb-2 h-32 w-full overflow-hidden rounded-sm"
                            >
                                <img
                                    alt=""
                                    auth
                                    class="min-h-full min-w-full object-cover object-center"
                                    [source]="space?.images[0]"
                                />
                            </div>
                        } @else {
                            <hr class="border-base-300 bg-base-200 mb-2" />
                        }
                        <div class="mb-2 flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon class="text-xl">place</icon>
                            </div>
                            @let bld = $any(space?.zones) | building;
                            @let lvl = $any(space?.zones) | level;
                            <div class="flex-1">
                                <div class="text-sm">
                                    {{
                                        space?.display_name ||
                                            space?.name ||
                                            'No Location'
                                    }}
                                </div>
                                <div class="text-xs opacity-70">
                                    {{ bld?.display_name || bld?.name }},
                                    {{ lvl?.display_name || lvl?.name }}
                                </div>
                            </div>
                        </div>
                        <div class="mb-2 flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-8 w-8 items-center justify-center rounded-full"
                            >
                                <icon class="text-xl">person</icon>
                            </div>
                            <div class="flex-1 text-sm">
                                {{ event.organiser?.name || event.host }}
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <button
                                btn
                                ripple
                                class="border-success bg-success-light flex min-w-0 flex-1 items-center space-x-1 text-black"
                                [disabled]="
                                    !!busy || status()[event.id] === 'accept'
                                "
                                (click)="approve(event)"
                            >
                                <div class="ml-2">
                                    {{
                                        (status()[event.id] === 'accept'
                                            ? 'COMMON.APPROVED'
                                            : 'COMMON.APPROVE'
                                        ) | translate
                                    }}
                                </div>
                                @if (busy === 'accept') {
                                    <app-spinner
                                        class="mx-2 min-w-5"
                                        diameter="20"
                                    ></app-spinner>
                                } @else {
                                    <icon class="text-success text-2xl"
                                        >done</icon
                                    >
                                }
                            </button>
                            <button
                                btn
                                ripple
                                class="border-error bg-error-light flex min-w-0 flex-1 items-center space-x-1 text-black"
                                [disabled]="
                                    !!busy || status()[event.id] === 'decline'
                                "
                                (click)="reject(event)"
                            >
                                <div class="ml-2">
                                    {{
                                        (status()[event.id] === 'decline'
                                            ? 'COMMON.DECLINED'
                                            : 'COMMON.DECLINE'
                                        ) | translate
                                    }}
                                </div>
                                @if (busy === 'decline') {
                                    <app-spinner
                                        class="mx-2 min-w-5"
                                        diameter="20"
                                    ></app-spinner>
                                } @else {
                                    <icon class="text-error text-2xl"
                                        >close</icon
                                    >
                                }
                            </button>
                            @if (event.recurring_event_id) {
                                <button
                                    icon
                                    ripple
                                    class="border-base-300 bg-base-200 h-12 w-12 rounded-md border"
                                    [disabled]="!!busy"
                                    [cdkMenuTriggerFor]="menu"
                                    [attr.aria-label]="
                                        'COMMON.MORE_OPTIONS' | translate
                                    "
                                >
                                    <icon>more_vert</icon>
                                </button>
                                <ng-template #menu
                                    ><div cdkMenu>
                                        <button
                                            cdkMenuItem
                                            (click)="approveSeries(event)"
                                        >
                                            <div
                                                class="flex items-center space-x-2 pr-4"
                                            >
                                                <icon
                                                    class="text-success text-2xl"
                                                    >done</icon
                                                >
                                                <div>
                                                    {{
                                                        'APP.CONCIERGE.APPROVE_SERIES'
                                                            | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                        <button
                                            cdkMenuItem
                                            (click)="rejectSeries(event)"
                                        >
                                            <div
                                                class="flex items-center space-x-2 pr-4"
                                            >
                                                <icon
                                                    class="text-error text-2xl"
                                                    >close</icon
                                                >
                                                <div>
                                                    {{
                                                        'APP.CONCIERGE.REJECT_SERIES'
                                                            | translate
                                                    }}
                                                </div>
                                            </div>
                                        </button>
                                    </div></ng-template
                                >
                            }
                        </div>
                    </div>
                }
            </div>
        </div>
        @if (!show()) {
            <button
                icon
                default
                ripple
                class="absolute top-3 -left-7"
                (click)="setShow(!show())"
                [appTooltip]="'APP.CONCIERGE.ROOMS_PENDING_SHOW' | translate"
                appTooltipPosition="left"
                [attr.aria-label]="
                    'APP.CONCIERGE.ROOMS_PENDING_SHOW' | translate
                "
            >
                <icon>chevron_left</icon>
            </button>
        }
    `,
    styles: [
        `
            :host {
                display: block;
                position: relative;
                height: 100%;
            }
        `,
    ],
    imports: [
        PulseOnChangeDirective,
        CommonModule,
        TranslatePipe,
        IconComponent,
        BuildingPipe,
        LevelPipe,
        SpacePipe,
        FormsModule,
        SpinnerComponent,
        AuthenticatedImageDirective,
        TooltipDirective,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
    ],
})
export class RoomBookingsApprovalsComponent implements OnInit {
    private _state = inject(EventsStateService);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);
    private _locale = inject(LOCALE_ID);

    public readonly show = signal(true);
    public readonly in_progress = signal<
        Record<string, 'accept' | 'decline' | undefined>
    >({});
    /** Events currently being processed, retained so their card stays visible
     * with a loading state even after the pending binding drops them. The
     * index keeps the card in its original list position while processing. */
    private readonly _in_progress_events = signal<
        Record<string, { event: CalendarEvent; index: number }>
    >({});
    public readonly status = signal<
        Record<string, 'accept' | 'decline' | undefined>
    >({});
    public readonly search = signal('');

    public readonly pending = this._state.pending;

    public get time_format() {
        return this._settings.time_format;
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

    public readonly filtered_pending = computed(() => {
        const search = this.search().toLowerCase();
        const status = this.status();
        const in_progress_events = this._in_progress_events();
        // Retain events still being processed even if the pending binding has
        // already dropped them, so their loading state stays visible. Re-insert
        // them at their original index so the card doesn't jump position.
        const events = [...this.pending()];
        const retained = Object.values(in_progress_events)
            .filter(({ event }) => !events.some((_) => _.id === event.id))
            .sort((a, b) => a.index - b.index);
        for (const { event, index } of retained) {
            const at =
                index < 0 ? events.length : Math.min(index, events.length);
            events.splice(at, 0, event);
        }
        return events.filter(
            (event) =>
                !status[event.id] &&
                (!event.recurring_event_id ||
                    !status[event.recurring_event_id]) &&
                (event.title.toLowerCase().includes(search) ||
                    event.host.toLowerCase().includes(search) ||
                    event.organiser?.name?.toLowerCase().includes(search)),
        );
    });

    public setShow(value: boolean) {
        this.show.set(value);
        sessionStorage.setItem(
            'PlaceOS.Concierge.show_room_approvals',
            `${value}`,
        );
    }

    public ngOnInit() {
        this.show.set(
            sessionStorage.getItem('PlaceOS.Concierge.show_room_approvals') !==
                'false',
        );
    }

    public async approve(event: CalendarEvent) {
        const mod = this._org.module('approvals', 'RoomBookingApproval');
        if (!mod) return;
        this._setInProgress([event], 'accept');
        try {
            await mod.execute('accept_event', [event.mailbox, event.id], {
                timeout_ms: 30 * 1000,
            });
        } catch (e) {
            this._clearInProgress([event]);
            return notifyError(`Failed to approve booking: ${errorText(e)}`);
        }
        this._clearInProgress([event]);
        this.status.update((s) => ({ ...s, [event.id]: 'accept' }));
        this._state.replace(this._eventWithStatus(event, 'approved'));
        notifySuccess('Booking approved');
    }

    /** Requests shown that are not approved, declined or in progress */
    public readonly approvable = computed(() => {
        const status = this.status();
        const in_progress = this.in_progress();
        return this.filtered_pending().filter(
            (event) => !status[event.id] && !in_progress[event.id],
        );
    });

    /** Approve every request shown, a few at a time, after the user confirms */
    public async approveAll() {
        const mod = this._org.module('approvals', 'RoomBookingApproval');
        const events = this.approvable();
        if (!mod || !events.length) return;
        return runBulkAction(
            events,
            async (shown) => {
                // Another user or the binding can handle it while this runs,
                // so use the latest copy of the request
                const event = this.pending().find(({ id }) => id === shown.id);
                if (
                    !event ||
                    this.status()[event.id] ||
                    this.in_progress()[event.id]
                ) {
                    throw new Error('No longer pending');
                }
                this._setInProgress([event], 'accept');
                try {
                    await mod.execute(
                        'accept_event',
                        [event.mailbox, event.id],
                        { timeout_ms: 30 * 1000 },
                    );
                } finally {
                    this._clearInProgress([event]);
                }
                this.status.update((s) => ({ ...s, [event.id]: 'accept' }));
                this._state.replace(this._eventWithStatus(event, 'approved'));
            },
            {
                dialog: this._dialog,
                confirm: {
                    title: i18n('APP.CONCIERGE.ROOMS_APPROVE_ALL_TITLE'),
                    content: i18n('APP.CONCIERGE.ROOMS_APPROVE_ALL_MSG', {
                        count: events.length,
                    }),
                    icon: 'event_available',
                },
            },
        );
    }

    public async approveSeries(event: CalendarEvent) {
        const mod = this._org.module('approvals', 'RoomBookingApproval');
        if (!mod) return;
        const events = this._seriesEvents(event);
        this._setInProgress(events, 'accept');
        try {
            await mod.execute(
                'accept_recurring_event',
                [event.mailbox, event.recurring_event_id || event.id],
                { timeout_ms: 30 * 1000 },
            );
        } catch (e) {
            this._clearInProgress(events);
            return notifyError(`Failed to approve series: ${errorText(e)}`);
        }
        this._clearInProgress(events);
        this._setSeriesStatus(event, 'accept');
        this._replaceSeriesEvents(event, 'approved');
        notifySuccess('Booking series approved');
    }

    public async reject(event: CalendarEvent) {
        const mod = this._org.module('approvals', 'RoomBookingApproval');
        if (!mod || !(await this._confirmDecline(event, false))) return;
        this._setInProgress([event], 'decline');
        try {
            await mod.execute('decline_event', [event.mailbox, event.id], {
                timeout_ms: 30 * 1000,
            });
        } catch (e) {
            this._clearInProgress([event]);
            return notifyError(`Failed to decline booking: ${errorText(e)}`);
        }
        this._clearInProgress([event]);
        this.status.update((s) => ({ ...s, [event.id]: 'decline' }));
        this._state.replace(this._eventWithStatus(event, 'declined'));
        notifySuccess('Booking declined');
    }

    public async rejectSeries(event: CalendarEvent) {
        const mod = this._org.module('approvals', 'RoomBookingApproval');
        if (!mod || !(await this._confirmDecline(event, true))) return;
        const events = this._seriesEvents(event);
        this._setInProgress(events, 'decline');
        try {
            await mod.execute(
                'decline_recurring_event',
                [event.mailbox, event.recurring_event_id || event.id],
                { timeout_ms: 30 * 1000 },
            );
        } catch (e) {
            this._clearInProgress(events);
            return notifyError(`Failed to decline series: ${errorText(e)}`);
        }
        this._clearInProgress(events);
        this._setSeriesStatus(event, 'decline');
        this._replaceSeriesEvents(event, 'declined');
        notifySuccess('Booking series declined');
    }

    /** Ask before declining. The row then shows its own progress state. */
    private async _confirmDecline(event: CalendarEvent, series: boolean) {
        // Same time zone as the row, so the dialog shows the time the user sees
        const time = formatDate(
            event.date,
            `dd MMM yyyy ${this.time_format}`,
            this._locale,
            this.tz || undefined,
        );
        const details = await openConfirmModal(
            {
                title: series ? 'Decline booking series' : 'Decline booking',
                content: series
                    ? `Decline all occurrences of "${event.title}", including the booking at ${time}?`
                    : `Decline "${event.title}" at ${time}?`,
                icon: { content: 'event_busy' },
                confirm_text: 'Decline',
            },
            this._dialog,
        );
        details.close();
        return details.reason === 'done';
    }

    private _seriesEvents(event: CalendarEvent) {
        const recurring_event_id = event.recurring_event_id || event.id;
        const events = this.pending().filter(
            (_) => (_.recurring_event_id || _.id) === recurring_event_id,
        );
        return events.length ? events : [event];
    }

    private _setInProgress(
        events: CalendarEvent[],
        action: 'accept' | 'decline',
    ) {
        const pending = this.pending();
        this.in_progress.update((s) => ({
            ...s,
            ...Object.fromEntries(events.map((event) => [event.id, action])),
        }));
        this._in_progress_events.update((s) => ({
            ...s,
            ...Object.fromEntries(
                events.map((event) => [
                    event.id,
                    {
                        event,
                        index: pending.findIndex((_) => _.id === event.id),
                    },
                ]),
            ),
        }));
    }

    private _clearInProgress(events: CalendarEvent[]) {
        this.in_progress.update((s) => {
            const next = { ...s };
            for (const event of events) delete next[event.id];
            return next;
        });
        this._in_progress_events.update((s) => {
            const next = { ...s };
            for (const event of events) delete next[event.id];
            return next;
        });
    }

    private _setSeriesStatus(
        event: CalendarEvent,
        status: 'accept' | 'decline',
    ) {
        const recurring_event_id = event.recurring_event_id || event.id;
        const series_events = this.pending().filter(
            (_) => (_.recurring_event_id || _.id) === recurring_event_id,
        );
        this.status.update((s) => ({
            ...s,
            [recurring_event_id]: status,
            ...Object.fromEntries(series_events.map((_) => [_.id, status])),
            [event.id]: status,
        }));
    }

    private _replaceSeriesEvents(
        event: CalendarEvent,
        status: 'approved' | 'declined',
    ) {
        const recurring_event_id = event.recurring_event_id || event.id;
        const series_events = this.pending().filter(
            (_) => (_.recurring_event_id || _.id) === recurring_event_id,
        );
        for (const series_event of series_events.length
            ? series_events
            : [event]) {
            this._state.replace(this._eventWithStatus(series_event, status));
        }
    }

    private _eventWithStatus(
        event: CalendarEvent,
        status: 'approved' | 'declined',
    ) {
        const response_status = status === 'approved' ? 'accepted' : 'declined';
        return new CalendarEvent({
            ...event,
            status,
            resources: event.resources.map((resource) => ({
                ...resource,
                response_status,
            })) as any,
            system: event.system
                ? ({ ...event.system, response_status } as any)
                : event.system,
        });
    }
}
