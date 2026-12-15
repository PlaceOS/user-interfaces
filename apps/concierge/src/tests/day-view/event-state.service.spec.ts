import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import {
    EventDetailsModalComponent,
    SetupBreakdownModalComponent,
    SpacesService,
} from '@placeos/events';
import {
    addDays,
    endOfDay,
    endOfMonth,
    endOfWeek,
    getUnixTime,
    startOfDay,
    startOfMonth,
    startOfWeek,
} from 'date-fns';
import { EventBookModalComponent } from '../../app/day-view/event-book-modal.component';
import { EventsStateService } from '../../app/day-view/events-state.service';

import { mockData } from '@placeos/common/tests';
import { System, systems } from '@placeos/ts-client';
import { mockPage, mockReply } from '@placeos/ts-client/compat';
import { events, PlaceCalendarEvent } from '@placeos/ts-client/staff';
import { MockProvider } from 'ng-mocks';
import { NEVER, of, Subject } from 'rxjs';

vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

/** A reply of `events.query`, with the calendars that did not load */
const eventsReply = (list: PlaceCalendarEvent[], calendar_issue?: string) => {
    const reply = mockReply(list);
    if (reply.ok && calendar_issue) {
        reply.value.headers.set('x-calendar-issue', calendar_issue);
    }
    return reply;
};

import { Dialog } from '@angular/cdk/dialog';
import {
    Building,
    BuildingLevel,
    CalendarEvent,
    OrganisationService,
    Region,
    SettingsService,
} from '@placeos/common';

/**
 * Flush the reactive graph so resource loaders run and propagate their
 * resolved values into the dependent signals.
 */
async function settle(rounds = 8) {
    for (let i = 0; i < rounds; i++) {
        // The async variant drains microtasks interleaved with the timer
        // advance — the sync one leaves resource loaders stuck mid-await.
        await vi.advanceTimersByTimeAsync(300);
        TestBed.tick();
        await Promise.resolve();
    }
}

describe('EventsStateService', () => {
    let spectator: SpectatorService<EventsStateService>;
    let week_start = 0;

    // `queryEvents` is a workspace fn (not mockable under the bundling
    // builder); it calls the staff API `events.query`, so both stubbing and
    // assertions happen at that boundary.
    const event_get_calls = () => vi.mocked(events.query).mock.calls;
    const last_event_params = () => {
        const calls = event_get_calls();
        return calls[calls.length - 1]?.[0];
    };
    const createService = createServiceFactory({
        service: EventsStateService,
        providers: [
            MockProvider(OrganisationService, {
                building: new Building({ id: 'bld-123', parent_id: 'reg-123' }),
                region: new Region({ id: 'reg-123' }),
                active_region: signal({ id: 'reg-123' }),
                active_building: signal({
                    id: 'bld-123',
                    parent_id: 'reg-123',
                }),
                active_levels: signal([]),
                buildingsForRegion: vi.fn(() => [
                    new Building({ id: 'bld-123', parent_id: 'reg-123' }),
                ]),
            } as any),
            MockProvider(SettingsService, {
                get: ((name: string) =>
                    name === 'app.week_start' ? week_start : undefined) as any,
                time_format: 'h:mm a',
            } as Partial<SettingsService>),
            MockProvider(SpacesService, { find: vi.fn() }),
            MockProvider(Dialog, { open: vi.fn(), closeAll: vi.fn() }),
        ],
    });

    beforeEach(() => {
        vi.useFakeTimers();
        week_start = 0;
        // `requestSpacesForZone` calls ts-client `querySystems`; return
        // spaces without room_booking_url so the API-event loader runs.
        vi.mocked(systems.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(System, {
                        id: 'space-1',
                        email: '1',
                        bookable: true,
                    }),
                    mockData(System, {
                        id: 'space-2',
                        email: '2',
                        bookable: true,
                    }),
                ],
            }),
        );
        vi.mocked(events.query).mockResolvedValue(eventsReply([]));
        spectator = createService();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    it('should list events', async () => {
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('day');
        await settle();
        spectator.service.stopPolling();
        expect(spectator.service.event_list()).toHaveLength(0);
        // Rooms are the resource attendees of an event
        vi.mocked(events.query).mockResolvedValue(
            eventsReply([
                mockData(PlaceCalendarEvent, {
                    id: 'e1',
                    attendees: [{ email: '1', resource: true }],
                }),
                mockData(PlaceCalendarEvent, {
                    id: 'e2',
                    attendees: [{ email: '2', resource: true }],
                }),
            ]),
        );
        spectator.service.setZones(['bld-234']);
        await settle();
        expect(spectator.service.event_list()).toHaveLength(2);
    });

    it('should list the pending approvals of the active building', async () => {
        const org = TestBed.inject(OrganisationService) as any;
        const unbind = vi.fn();
        // A module handle gives the value now when it is known
        const moduleOf = (sys: string) => ({
            sys,
            mod: 'RoomBookingApproval',
            index: 1,
            variable: () => ({
                subscribe: (listener: (value: unknown) => void) => {
                    listener({ [sys]: [{ id: `evt-${sys}` }] });
                    return unbind;
                },
            }),
        });
        const module_of: Record<string, string> = {
            'bld-1': 'sys-1',
            'bld-2': 'sys-2',
            'bld-3': 'sys-2',
        };
        const loaded = signal(true);
        org.active_building_loaded = loaded;
        org.module = vi.fn(() => moduleOf(module_of[org.active_building().id]));
        const pendingIds = () => spectator.service.pending().map((_) => _.id);

        org.active_building.set({ id: 'bld-1' });
        TestBed.tick();
        expect(pendingIds()).toEqual(['evt-sys-1']);

        // The building's bindings load after the building is selected
        loaded.set(false);
        org.active_building.set({ id: 'bld-2' });
        TestBed.tick();
        expect(pendingIds()).toEqual([]);
        loaded.set(true);
        TestBed.tick();
        expect(pendingIds()).toEqual(['evt-sys-2']);
        expect(unbind).toHaveBeenCalledTimes(1);

        // A building that shares the module keeps the same binding
        org.active_building.set({ id: 'bld-3' });
        TestBed.tick();
        expect(pendingIds()).toEqual(['evt-sys-2']);
        expect(unbind).toHaveBeenCalledTimes(1);
    });

    it('should keep the loaded events on screen while a poll loads', async () => {
        vi.mocked(events.query).mockResolvedValue(
            eventsReply([
                mockData(PlaceCalendarEvent, {
                    attendees: [{ email: '1', resource: true }],
                }),
            ]),
        );
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('day');
        await settle();
        expect(spectator.service.event_list()).toHaveLength(1);

        // The next poll's request does not end
        vi.mocked(events.query).mockReturnValue(new Promise(() => {}));
        await vi.advanceTimersByTimeAsync(3 * 60 * 1000);
        TestBed.tick();

        expect(spectator.service.event_list()).toHaveLength(1);
        // The list stays usable, as a poll is not a new load
        expect(spectator.service.loading()).toBe(false);
        spectator.service.stopPolling();
    });

    it('should show a retry as loading', async () => {
        vi.mocked(events.query).mockResolvedValue(eventsReply([]));
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('day');
        await settle();

        vi.mocked(events.query).mockReturnValue(new Promise(() => {}));
        spectator.service.reload();
        TestBed.tick();

        expect(spectator.service.loading()).toBe(true);
        spectator.service.stopPolling();
    });

    it('should only flag shown rooms whose calendars did not load', async () => {
        vi.mocked(events.query).mockResolvedValue(
            eventsReply([], '1,group-events@place.com'),
        );
        spectator.service.setZones(['bld-123']);
        await settle();
        expect(
            spectator.service.failed_spaces().map((space) => space.id),
        ).toEqual(['space-1']);
    });

    it('should filter events by period, room, zone and type', () => {
        const event = (id: string, extra: Record<string, unknown> = {}) =>
            new CalendarEvent({
                id,
                date: Date.now(),
                duration: 60,
                resources: [
                    { email: 'room-1@place.tech', zones: ['lvl-1'] } as any,
                ],
                ...extra,
            });
        const events = [
            event('internal'),
            event('external', {
                attendees: [{ email: 'guest@other.com', visit_expected: true }],
            }),
            event('other-room', {
                resources: [
                    { email: 'room-2@place.tech', zones: ['lvl-2'] } as any,
                ],
            }),
            event('yesterday', { date: Date.now() - 24 * 60 * 60 * 1000 }),
        ];
        const start = new Date(Date.now() - 60 * 60 * 1000);
        const end = new Date(Date.now() + 60 * 60 * 1000);
        const filter = (filters: Record<string, unknown>) =>
            (spectator.service as any)
                .filterEvents(events, start, end, filters)
                .map((_: CalendarEvent) => _.id);

        expect(filter({})).toEqual(['internal', 'external', 'other-room']);
        expect(filter({ space_emails: ['room-2@place.tech'] })).toEqual([
            'other-room',
        ]);
        expect(filter({ zone_ids: ['lvl-1'] })).toEqual([
            'internal',
            'external',
        ]);
        expect(filter({ hide_type: ['external'] })).toEqual([
            'internal',
            'other-room',
        ]);
    });

    it('should hide setup and breakdown events unless overflow is enabled', () => {
        const booking = new CalendarEvent({
            id: 'booking',
            date: Date.now(),
            duration: 60,
            resources: [],
        });
        const setup = new CalendarEvent({
            id: 'setup',
            body: 'main_event_id=booking',
            date: Date.now(),
            duration: 30,
            resources: [],
        });
        const start = new Date(Date.now() - 60 * 60 * 1000);
        const end = new Date(Date.now() + 2 * 60 * 60 * 1000);

        expect(
            (spectator.service as any)
                .filterEvents([booking, setup], start, end, {}, [], {})
                .map((event) => event.id),
        ).toEqual(['booking']);
        expect(
            (spectator.service as any)
                .filterEvents([booking, setup], start, end, {}, [], {
                    show_overflow: true,
                })
                .map((event) => event.id),
        ).toEqual(['booking', 'setup']);
    });

    it('should keep only the latest local update for a replaced event', () => {
        const original = new CalendarEvent({
            id: 'booking',
            date: Date.now(),
            duration: 60,
            resources: [
                {
                    email: 'room@example.com',
                    response_status: 'tentative',
                } as any,
            ],
        });
        const updated = new CalendarEvent({
            ...original,
            resources: [
                {
                    email: 'room@example.com',
                    response_status: 'accepted',
                } as any,
            ],
        });
        spectator.service.replace(original);
        spectator.service.replace(updated);
        const added = (spectator.service as any)._added_events();
        const removed = (spectator.service as any)._removed_events();

        expect(added.map((event) => event.status)).toEqual(['approved']);
        expect(removed.map((event) => event.id)).toEqual([
            'booking',
            'booking',
        ]);
    });

    it('should hide a removed local update and show it again on restore', () => {
        const event = new CalendarEvent({
            id: 'booking',
            date: Date.now(),
            duration: 60,
        });
        spectator.service.replace(event);
        const added = () =>
            (spectator.service as any)._added_events().map((_) => _.id);

        spectator.service.remove(event);
        expect(added()).toEqual([]);

        spectator.service.restore(event);
        expect(added()).toEqual(['booking']);
        // the entry from replace() still hides the old copy from the API
        expect(
            (spectator.service as any)._removed_events().map((_) => _.id),
        ).toEqual(['booking']);
    });

    it('should open booking details and pass removal to the caller', () => {
        const dialog = spectator.inject(Dialog);
        const ref = {
            componentInstance: {
                hide_edit: signal(false),
                action: new Subject<string>(),
            },
        };
        vi.mocked(dialog.open).mockReturnValue(ref as any);
        const remove = vi
            .spyOn(spectator.service, 'removeBooking')
            .mockResolvedValue(true);
        const event = new CalendarEvent({ id: 'booking' });

        spectator.service.viewEvent(event);

        expect(dialog.open).toHaveBeenCalledWith(EventDetailsModalComponent, {
            data: expect.objectContaining({ event, allow_delete: false }),
        });
        const data = vi.mocked(dialog.open).mock.calls[0][1].data as {
            remove_fn: (event: CalendarEvent) => void;
        };
        data.remove_fn(event);
        expect(remove).toHaveBeenCalledWith(event, false, undefined);
    });

    it('should not open details for system events', () => {
        const dialog = spectator.inject(Dialog);
        spectator.service.viewEvent({ is_system_event: true } as CalendarEvent);
        expect(dialog.open).not.toHaveBeenCalled();
    });

    it('should open setup and breakdown changes and apply the saved event', async () => {
        const dialog = spectator.inject(Dialog);
        const action = new Subject<string>();
        const event = new CalendarEvent({ id: 'booking' });
        const saved = new CalendarEvent({ id: 'booking', setup_time: 15 });
        vi.mocked(dialog.open)
            .mockReturnValueOnce({
                componentInstance: { hide_edit: signal(false), action },
            } as any)
            .mockReturnValueOnce({ closed: of(saved) } as any);
        const replace = vi.spyOn(spectator.service, 'replace');
        spectator.service.viewEvent(event);

        action.next('edit');
        expect(dialog.open).toHaveBeenCalledTimes(1);

        action.next('setup-breakdown');
        await Promise.resolve();
        expect(dialog.open).toHaveBeenLastCalledWith(
            SetupBreakdownModalComponent,
            { data: event },
        );
        expect(replace).toHaveBeenCalledWith(saved);
    });

    describe('newBooking', () => {
        let modal_event: Subject<{ reason: string; metadata?: unknown }>;
        let closed: Subject<unknown>;

        beforeEach(() => {
            modal_event = new Subject();
            closed = new Subject();
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                componentInstance: { event: modal_event },
                closed: closed,
            } as any);
        });

        it('should add the booking that the modal saves', async () => {
            const event = new CalendarEvent({ id: 'booking' });
            const saved = new CalendarEvent({ id: 'booking', title: 'Saved' });
            const replace = vi.spyOn(spectator.service, 'replace');
            const done = spectator.service.newBooking(event);

            modal_event.next({ reason: 'action' });
            modal_event.next({ reason: 'done', metadata: saved });
            await done;

            expect(spectator.inject(Dialog).open).toHaveBeenCalledWith(
                EventBookModalComponent,
                expect.objectContaining({ data: { event } }),
            );
            expect(replace).toHaveBeenCalledTimes(1);
            expect(replace).toHaveBeenCalledWith(saved);
        });

        it('opens new meetings on the selected calendar day', async () => {
            const day = addDays(Date.now(), 3);
            spectator.service.setDate(day.valueOf());
            const done = spectator.service.newBooking();
            const data = vi
                .mocked(spectator.inject(Dialog).open)
                .mock.calls.at(-1)?.[1]?.data as { event: CalendarEvent };
            expect(new Date(data.event.date).toDateString()).toBe(
                day.toDateString(),
            );
            closed.next(undefined);
            await done;
        });

        it('does not open a new booking beyond the allowed days', () => {
            spectator.service.setDate(addDays(Date.now(), 181).valueOf());
            void spectator.service.newBooking();
            expect(spectator.inject(Dialog).open).not.toHaveBeenCalled();
        });

        it('should change nothing when the modal closes without saving', async () => {
            const replace = vi.spyOn(spectator.service, 'replace');
            const done = spectator.service.newBooking();

            closed.next(undefined);
            await done;

            expect(replace).not.toHaveBeenCalled();
        });
    });

    it('should load building events when no levels are selected', async () => {
        spectator.service.startPolling('day');
        await settle();
        spectator.service.stopPolling();
        expect(last_event_params()).toEqual(
            expect.objectContaining({
                zone_ids: 'bld-123',
                strict: 'limit',
                period_start: getUnixTime(startOfDay(Date.now())),
                period_end: getUnixTime(endOfDay(Date.now())),
            }),
        );
    });

    it('should allow polling of events for day', async () => {
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('day');
        await settle();
        spectator.service.stopPolling();
        expect(last_event_params()).toEqual(
            expect.objectContaining({
                zone_ids: 'bld-123',
                strict: 'limit',
                period_start: getUnixTime(startOfDay(Date.now())),
                period_end: getUnixTime(endOfDay(Date.now())),
            }),
        );
    });

    it('should debounce rapid zone changes before loading events', async () => {
        spectator.service.setZones(['bld-a']);
        spectator.service.setZones(['bld-b']);
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('day');
        await settle();
        spectator.service.stopPolling();

        expect(event_get_calls()).toHaveLength(1);
        expect(last_event_params()).toEqual(
            expect.objectContaining({ zone_ids: 'bld-123' }),
        );
    });

    it('should allow polling of events for week', async () => {
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('week');
        await settle();
        spectator.service.stopPolling();
        expect(last_event_params()).toEqual(
            expect.objectContaining({
                zone_ids: 'bld-123',
                strict: 'limit',
                period_start: getUnixTime(startOfWeek(Date.now())),
                period_end: getUnixTime(endOfWeek(Date.now())),
            }),
        );
    });

    it('should respect the configured week start when polling for week', async () => {
        week_start = 1;
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('week');
        await settle();
        spectator.service.stopPolling();
        expect(last_event_params()).toEqual(
            expect.objectContaining({
                zone_ids: 'bld-123',
                strict: 'limit',
                period_start: getUnixTime(
                    startOfWeek(Date.now(), { weekStartsOn: 1 }),
                ),
                period_end: getUnixTime(
                    endOfWeek(Date.now(), { weekStartsOn: 1 }),
                ),
            }),
        );
    });

    it('should allow polling of events for month', async () => {
        spectator.service.setZones(['bld-123']);
        spectator.service.startPolling('month');
        await settle();
        spectator.service.stopPolling();
        expect(last_event_params()).toEqual(
            expect.objectContaining({
                zone_ids: 'bld-123',
                strict: 'limit',
                period_start: getUnixTime(startOfMonth(Date.now())),
                period_end: getUnixTime(endOfMonth(Date.now())),
            }),
        );
    });

    describe('removeBooking', () => {
        const booking = () =>
            new CalendarEvent({
                id: 'evt-1',
                date: Date.now(),
                duration: 60,
                host: 'host@place.tech',
                // Matches a loaded space, so the API loader keeps it
                resources: [{ email: '1' } as any],
            });
        const listed_ids = () =>
            spectator.service.filtered().map((event) => event.id);
        /** Load the booking from the API, as the day view does */
        const loadBooking = async () => {
            vi.mocked(events.query).mockResolvedValue(
                eventsReply([
                    mockData(PlaceCalendarEvent, {
                        id: 'evt-1',
                        event_start: booking().event_start,
                        event_end: booking().event_end,
                        host: 'host@place.tech',
                        attendees: [{ email: '1', resource: true }],
                    }),
                ]),
            );
            spectator.service.startPolling('day');
            await settle();
            spectator.service.stopPolling();
            return spectator.service.filtered()[0];
        };

        beforeEach(() => {
            // The confirm modal resolves at once as confirmed
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                componentInstance: {
                    event: of({ reason: 'done' }),
                    loading: { set: vi.fn() },
                },
                closed: NEVER,
                close: vi.fn(),
            } as any);
        });

        it('declines the selected room and series and refreshes all occurrences', async () => {
            const occurrences = ['one', 'two'].map((id) =>
                mockData(PlaceCalendarEvent, {
                    id,
                    ical_uid: id,
                    recurring_event_id: 'series',
                    event_start: booking().event_start,
                    event_end: booking().event_end,
                    host: 'host@place.tech',
                    attendees: [{ email: '1', resource: true }],
                }),
            );
            vi.mocked(events.query).mockResolvedValue(eventsReply(occurrences));
            vi.mocked(events.decline).mockResolvedValue(mockReply(''));
            spectator.service.startPolling('week');
            await settle();
            expect(listed_ids()).toHaveLength(2);
            vi.mocked(events.query).mockResolvedValue(eventsReply([]));
            const dialog = spectator.inject(Dialog);
            vi.mocked(dialog.open).mockReturnValueOnce({
                componentInstance: {
                    hide_edit: signal(false),
                    action: new Subject<string>(),
                },
            } as ReturnType<Dialog['open']>);
            const event = spectator.service.filtered()[0];
            spectator.service.viewEvent(event, 'selected-room');
            const data = vi.mocked(dialog.open).mock.calls[0][1].data as {
                remove_fn: (
                    event: CalendarEvent,
                    series: boolean,
                ) => Promise<boolean>;
            };
            await data.remove_fn(event, true);
            expect(events.decline).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: 'series',
                    system_id: 'selected-room',
                }),
            );
            await settle();
            expect(listed_ids()).toEqual([]);
            spectator.service.stopPolling();
        });

        it('should decline the event and drop it from the list', async () => {
            vi.mocked(events.decline).mockResolvedValue(mockReply(''));
            const event = await loadBooking();
            expect(listed_ids()).toEqual(['evt-1']);

            expect(await spectator.service.removeBooking(event)).toBe(true);

            expect(events.decline).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: 'evt-1',
                    calendar: 'host@place.tech',
                }),
            );
            expect(listed_ids()).toEqual([]);
            expect(spectator.inject(Dialog).closeAll).toHaveBeenCalled();
        });

        it('should hide the event while the decline runs and show it again on failure', async () => {
            let rejectDecline: (error: Error) => void;
            vi.mocked(events.decline).mockReturnValue(
                new Promise((_, reject) => (rejectDecline = reject)),
            );
            const event = await loadBooking();

            const removal = spectator.service.removeBooking(event);
            await vi.waitFor(() => expect(events.decline).toHaveBeenCalled());
            expect(listed_ids()).toEqual([]);

            const error = new Error('502');
            rejectDecline(error);
            await expect(removal).rejects.toBe(error);

            expect(listed_ids()).toEqual(['evt-1']);
        });
    });
});

describe('EventsStateService levels', () => {
    let spectator: SpectatorService<EventsStateService>;
    const levels = [
        new BuildingLevel({ id: 'lvl-rooms', parent_id: 'bld-levels' }),
        new BuildingLevel({ id: 'lvl-desks', parent_id: 'bld-levels' }),
        new BuildingLevel({ id: 'lvl-empty', parent_id: 'bld-levels' }),
    ];
    const createService = createServiceFactory({
        service: EventsStateService,
        providers: [
            MockProvider(OrganisationService, {
                building: new Building({ id: 'bld-levels' }),
                active_region: signal(undefined),
                active_building: signal({ id: 'bld-levels' }),
                active_levels: signal(levels),
            } as any),
            MockProvider(SettingsService, { get: (() => false) as any }),
            MockProvider(SpacesService, { find: vi.fn() }),
            MockProvider(Dialog, { open: vi.fn() }),
        ],
    });

    beforeEach(() => {
        vi.useFakeTimers();
        vi.mocked(systems.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(System, {
                        id: 'room',
                        email: 'room@place.os',
                        bookable: true,
                        zones: ['bld-levels', 'lvl-rooms'],
                    }),
                    mockData(System, {
                        id: 'desk-area',
                        email: 'desks@place.os',
                        bookable: false,
                        zones: ['bld-levels', 'lvl-desks'],
                    }),
                ],
            }),
        );
        vi.mocked(events.query).mockResolvedValue(eventsReply([]));
        spectator = createService();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    it('should list levels with bookable rooms from one building query', async () => {
        await settle();
        expect(spectator.service.levels().map(({ id }) => id)).toEqual([
            'lvl-rooms',
        ]);
        const zone_ids = vi
            .mocked(systems.query)
            .mock.calls.map(([query]) => query?.zone_id);
        expect(zone_ids).toEqual([['bld-levels']]);
    });
});
