import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { BookingFormService, ParkingService } from '@placeos/bookings';
import {
    Booking,
    CalendarEvent,
    OrganisationService,
    setCurrentUser,
    SettingsService,
    StaffUser,
} from '@placeos/common';
import {
    EventFormService,
    newCalendarEventFromBooking,
    SpacesService,
} from '@placeos/events';
import { endOfDay, getUnixTime, startOfDay } from 'date-fns';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockPage } from '@placeos/ts-client/compat';
import {
    bookings as staff_bookings,
    events as staff_events,
} from '@placeos/ts-client/staff';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import {
    bookingTypeCounts,
    isBookingForOtherUser,
    overlapsDay,
    ScheduleStateService,
} from '../../app/schedule/schedule-state.service';

describe('ScheduleStateService', () => {
    let spectator: SpectatorService<ScheduleStateService>;
    const router = { navigate: vi.fn() };
    const event_form = { newForm: vi.fn() };
    const spaces = {
        find: vi.fn(),
        loadSpace: vi.fn(),
    };
    const parking_factory = vi.fn(() => ({
        spaces: signal([{ id: 'space-1', name: 'Bay 1', identifier: 'B1' }]),
    }));
    const createService = createServiceFactory({
        service: ScheduleStateService,
        providers: [
            MockProvider(SettingsService, {
                get: vi.fn(),
                time_format: 'h:mm a',
                // `listen` returns a WritableSignal in production; the service
                // invokes its result (`listen(name)()`), so the mock must hand
                // back a callable signal, not an observable.
                listen: vi.fn(() => signal(0)),
            } as any),
            MockProvider(OrganisationService, {
                active_building: signal({} as any),
                active_region: signal(null),
                building_list: signal([]),
                level_list: signal([]),
                module: vi.fn(() => null),
            } as any),
            MockProvider(Dialog, {
                closeAll: vi.fn(),
                open: vi.fn(() => ({
                    componentInstance: {
                        event: of({ reason: 'done' }),
                        loading: signal(''),
                    },
                    closed: of(null),
                    close: vi.fn(),
                })) as any,
            } as any),
            MockProvider(Router, router),
            MockProvider(EventFormService, event_form),
            MockProvider(BookingFormService, {
                newForm: vi.fn(),
                model: Object.assign(
                    vi.fn(() => ({})),
                    {
                        update: vi.fn(),
                    },
                ),
            } as any),
            MockProvider(SpacesService, spaces),
            {
                provide: ParkingService,
                useFactory: parking_factory,
            },
        ],
    });

    beforeEach(() => {
        vi.useFakeTimers();
        vi.clearAllMocks();
        router.navigate.mockClear();
        event_form.newForm.mockClear();
        spaces.find.mockReset();
        spaces.loadSpace.mockReset();
        // The schedule fns (queryAllBookings/queryEvents/requestSpacesForZone/
        // loadLockerResources) are workspace fns that can't be spied; they all
        // funnel into the staff `bookings` and `events` operations and
        // `systems.query`, so stub + assert one layer down.
        vi.mocked(staff_bookings.query).mockImplementation(
            fromV1Mock(
                () => ({ data: [], next: null, total: 0 }),
                ['...'],
                'page',
            ),
        );
        vi.mocked(staff_events.query).mockImplementation(
            fromV1Mock(() => [], ['...']),
        );
        vi.mocked(ts_client.systems.query).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        vi.mocked(staff_bookings.checkIn).mockImplementation(
            fromV1Mock(() => ({}), ['...']),
        );
        vi.mocked(staff_bookings.destroy).mockImplementation(
            fromV1Mock(() => '', ['...']),
        );
        vi.mocked(staff_bookings.destroyInstance).mockImplementation(
            fromV1Mock(() => '', ['...']),
        );
        vi.mocked(staff_events.destroy).mockImplementation(
            fromV1Mock(() => '', ['...']),
        );
        spectator = createService();
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it('should resolve the space name of allocated parking bookings', () => {
        const list = [
            new Booking({
                id: 'bk-1',
                booking_type: 'parking',
                asset_id: 'space-1',
                asset_name: 'space-1',
            }),
        ];
        const [allocated] = (spectator.service as any)._resolveParkingNames(
            list,
        );
        expect(allocated.asset_name).toBe('Bay 1');
    });

    it('should use the event system as selected room when resources are missing', async () => {
        const room = {
            id: 'room-1',
            email: 'room-1@example.com',
            name: 'Boardroom',
            display_name: 'Boardroom',
            zones: ['lvl-1'],
        };
        spaces.find.mockImplementation((id) =>
            id === 'room-1' ? room : undefined,
        );
        const event = new CalendarEvent({
            id: 'event-1',
            creator: 'user@example.com',
            mailbox: 'user@example.com',
            system: { id: 'room-1', name: 'Boardroom' } as any,
            resources: [],
            title: 'Existing booking',
            date: new Date(2028, 5, 15, 10, 0, 0, 0).valueOf(),
            duration: 60,
        });

        await spectator.service.edit(event);
        vi.advanceTimersByTime(300);

        expect(router.navigate).toHaveBeenCalledWith([
            '/book',
            'meeting',
            'form',
        ]);
        expect(event_form.newForm).toHaveBeenCalledWith(
            expect.objectContaining({
                resources: [room],
            }),
        );
    });

    it('should not patch resources when editing visitor bookings', () => {
        const booking_form = spectator.inject(BookingFormService);
        const booking = new Booking({
            booking_type: 'visitor',
            type: 'visitor',
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        } as any);

        spectator.service.editBooking(booking);
        vi.runAllTimers();

        expect(booking_form.newForm).toHaveBeenCalledWith('visitor', booking);
        expect(booking_form.model.update).not.toHaveBeenCalled();
    });

    it('should patch resources when editing non-visitor bookings', () => {
        const booking_form = spectator.inject(BookingFormService);
        const booking = new Booking({
            booking_type: 'desk',
            type: 'desk',
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
        } as any);

        spectator.service.editBooking(booking);
        vi.runAllTimers();

        expect(booking_form.model.update).toHaveBeenCalled();
        const updater = (booking_form.model.update as any).mock.calls[0][0];
        expect(updater({})).toEqual({
            resources: [{ id: 'desk-1', name: 'Desk 1' }],
            asset_id: 'desk-1',
        });
    });

    it('should refresh ended bookings without hiding them as deleted', async () => {
        const now = new Date(2026, 5, 23, 10).valueOf();
        vi.setSystemTime(now);
        const triggerPoll = vi.spyOn(spectator.service, 'triggerPoll');
        const removeItem = vi.spyOn(spectator.service, 'removeItem');
        const booking = new Booking({
            id: '701',
            booking_type: 'desk',
            type: 'desk',
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            date: now - 10 * 60 * 1000,
            duration: 60,
        } as any);

        await spectator.service.end(booking);

        expect(staff_bookings.checkIn).toHaveBeenCalledWith(
            expect.objectContaining({ id: 701 }),
        );
        expect(triggerPoll).toHaveBeenCalled();
        expect(removeItem).not.toHaveBeenCalled();
    });

    it('should refresh cancelled bookings without hiding them as deleted', async () => {
        const triggerPoll = vi.spyOn(spectator.service, 'triggerPoll');
        const removeItem = vi.spyOn(spectator.service, 'removeItem');
        const booking = new Booking({
            id: '701',
            booking_type: 'visitor',
            type: 'visitor',
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor',
        } as any);

        await spectator.service.remove(booking);

        expect(staff_bookings.destroy).toHaveBeenCalled();
        expect(triggerPoll).toHaveBeenCalled();
        expect(removeItem).not.toHaveBeenCalled();
    });

    it('should not make schedule requests before schedule data is consumed', () => {
        expect(parking_factory).not.toHaveBeenCalled();
        expect(staff_events.query).not.toHaveBeenCalled();
        expect(staff_bookings.query).not.toHaveBeenCalled();
        expect(ts_client.systems.query).not.toHaveBeenCalled();
    });

    it('should not make schedule requests for disabled features when consumed', () => {
        spectator.service.bookings();

        expect(staff_events.query).not.toHaveBeenCalled();
        expect(staff_bookings.query).not.toHaveBeenCalled();
        expect(ts_client.systems.query).not.toHaveBeenCalled();
    });

    it('should only mark enabled feature booking types as loadable', () => {
        const settings = spectator.inject(SettingsService);
        settings.get.mockImplementation((key: string) =>
            key === 'app.features' ? ['desks', 'parking-requests'] : undefined,
        );

        expect((spectator.service as any)._canLoadBookingType('desk')).toBe(
            true,
        );
        expect((spectator.service as any)._canLoadBookingType('parking')).toBe(
            true,
        );
        expect((spectator.service as any)._canLoadBookingType('visitor')).toBe(
            false,
        );
        expect((spectator.service as any)._canLoadBookingType('locker')).toBe(
            false,
        );
        expect((spectator.service as any)._canLoadEvents()).toBe(false);
    });

    it('should show bookings made by me for others by default', () => {
        const settings = spectator.inject(SettingsService) as any;
        settings.get.mockImplementation((key: string) =>
            key === 'app.features' ? ['desks'] : undefined,
        );
        const mine = new Booking({
            id: 'mine',
            booking_type: 'desk',
            user_email: 'me@example.com',
            booked_by_email: 'me@example.com',
        });
        const for_other = new Booking({
            id: 'other',
            booking_type: 'desk',
            user_email: 'other@example.com',
            booked_by_email: 'me@example.com',
        });
        vi.spyOn(spectator.service, 'isBookingForOtherUser').mockImplementation(
            (item) => item === for_other,
        );
        (spectator.service as any)._desks.set([mine, for_other]);

        expect(spectator.service.filtered_bookings()).toEqual([
            mine,
            for_other,
        ]);

        spectator.service.toggleBookingsForOthers();

        expect(spectator.service.filtered_bookings()).toEqual([mine]);
    });

    describe('booking list', () => {
        const setFeatures = (features: string[]) =>
            (spectator.inject(SettingsService) as any).get.mockImplementation(
                (key: string) =>
                    key === 'app.features' ? features : undefined,
            );

        beforeEach(() => {
            sessionStorage.removeItem('PLACEOS.events.deleted');
            setCurrentUser(
                new StaffUser({ id: 'me', email: 'me@example.com' }),
            );
        });

        afterEach(() => {
            sessionStorage.removeItem('PLACEOS.events.deleted');
            setCurrentUser(null);
        });

        it('should hide each item type that the filters do not show', () => {
            setFeatures(['spaces', 'group-events', 'desks', 'parking']);
            const meeting = new CalendarEvent({ id: 'meeting' });
            const group = new CalendarEvent({
                id: 'group',
                extension_data: { shared_event: true },
            });
            const desk = new Booking({
                id: 'desk',
                booking_type: 'desk',
            });
            const car = new Booking({
                id: 'car',
                booking_type: 'parking',
            });
            (spectator.service as any)._api_events.set([meeting, group]);
            (spectator.service as any)._desks.set([desk]);
            (spectator.service as any)._parking_bookings.set([car]);
            const ids = () =>
                spectator.service
                    .filtered_bookings()
                    .map((_) => _.id)
                    .sort();

            expect(ids()).toEqual(['car', 'desk', 'group', 'meeting']);

            spectator.service.setType('event', false);
            spectator.service.setType('parking', false);
            expect(ids()).toEqual(['desk', 'group']);

            spectator.service.setType('group-event', false);
            expect(ids()).toEqual(['desk']);
        });

        it('should hide only the removed instance of a recurring booking', () => {
            setFeatures(['desks']);
            const first = new Booking({
                id: 'recurring',
                instance: 1,
                booking_type: 'desk',
                date: 1,
            });
            const second = new Booking({
                id: 'recurring',
                instance: 2,
                booking_type: 'desk',
                date: 2,
            });
            (spectator.service as any)._desks.set([first, second]);
            expect(spectator.service.filtered_bookings()).toEqual([
                first,
                second,
            ]);

            // the list hides the item at once, not on the next reload
            spectator.service.removeItem(first);
            expect(spectator.service.filtered_bookings()).toEqual([second]);
        });

        it('should list an event once when two sources or a desk booking return it', () => {
            setFeatures(['spaces', 'desks']);
            spectator.service.setEventSources(['api', 'driver']);
            const date = spectator.service.date();
            const api_event = new CalendarEvent({
                id: 'api',
                date,
                ical_uid: 'uid-1',
            });
            const driver_copy = new CalendarEvent({
                id: 'driver',
                date,
                host: 'me@example.com',
                ical_uid: 'uid-1',
            });
            const driver_only = new CalendarEvent({
                id: 'driver-only',
                date,
                host: 'me@example.com',
                ical_uid: 'uid-2',
            });
            const desk_event = new CalendarEvent({
                id: 'desk-event',
                date,
                meeting_id: 'desk-1',
            });
            const desk = new Booking({
                id: 'desk-1',
                booking_type: 'desk',
                date: date + 1,
            });
            (spectator.service as any)._api_events.set([api_event, desk_event]);
            (spectator.service as any)._user_bookings.set([
                driver_copy,
                driver_only,
            ]);
            (spectator.service as any)._desks.set([desk]);

            expect(spectator.service.bookings().map((_) => _.id)).toEqual([
                'api',
                'driver-only',
                'desk-1',
            ]);
        });

        it('should count items for each filter type', () => {
            expect(
                bookingTypeCounts([
                    new CalendarEvent({ id: 'meeting' }),
                    new CalendarEvent({
                        id: 'group',
                        extension_data: { shared_event: true },
                    }),
                    new Booking({
                        booking_type: 'desk',
                        user_email: 'me@example.com',
                        booked_by_email: 'me@example.com',
                    }),
                    new Booking({
                        booking_type: 'desk',
                        user_email: 'other@example.com',
                        booked_by_email: 'me@example.com',
                    }),
                ]),
            ).toEqual({
                event: 1,
                'group-event': 1,
                desk: 2,
                'bookings-for-others': 1,
            });
        });

        it('should apply the type defaults of a building only once', () => {
            spectator.service.setTypeDefaults('bld-1', {
                desk: false,
                locker: false,
            });
            spectator.service.setType('desk', true);
            spectator.service.setTypeDefaults('bld-1', { desk: false });
            expect(spectator.service.filters().shown_types).toContain('desk');
            expect(spectator.service.filters().shown_types).not.toContain(
                'locker',
            );

            spectator.service.setTypeDefaults('bld-2', { desk: false });
            expect(spectator.service.filters().shown_types).not.toContain(
                'desk',
            );
        });
    });

    it('should ignore a range end date that is before the selected date', async () => {
        const day = (date: number) => new Date(2026, 9, date, 10).valueOf();
        spectator.service.setOptions({ period: 'range' });
        spectator.service.setDateRange(day(5), day(9));
        expect(spectator.service.end_date()).toBe(day(9));

        // The landing page moves the date and leaves the range end in place
        spectator.service.setDate(day(12));

        expect(spectator.service.end_date()).toBeNull();
        await spectator.service['_bookingQuery'](
            'desk',
            spectator.service['_periodQuery'](
                spectator.service.options().period,
                spectator.service.date(),
                spectator.service.end_date(),
            ),
        );
        const params = vi.mocked(staff_bookings.query).mock.lastCall?.[0];
        expect(params).toMatchObject({
            period_start: getUnixTime(startOfDay(day(12))),
            period_end: getUnixTime(endOfDay(day(12))),
        });
    });

    it('should match a multi-day booking on each day that it covers', () => {
        const day = (date: number) => new Date(2026, 9, date, 12).valueOf();
        const window = {
            date: startOfDay(day(5)).valueOf(),
            duration: 3 * 24 * 60,
            all_day: true,
        };

        // `date_end` of these items is the end of the first day
        for (const item of [new Booking(window), new CalendarEvent(window)]) {
            expect(overlapsDay(item, day(4))).toBe(false);
            expect(overlapsDay(item, day(5))).toBe(true);
            expect(overlapsDay(item, day(6))).toBe(true);
            expect(overlapsDay(item, day(7))).toBe(true);
            expect(overlapsDay(item, day(8))).toBe(false);
        }

        const meeting = new CalendarEvent({ date: day(5), duration: 60 });
        expect(overlapsDay(meeting, day(5))).toBe(true);
        expect(overlapsDay(meeting, day(6))).toBe(false);
    });

    it('should identify bookings made by the current user for someone else', () => {
        expect(
            isBookingForOtherUser(
                new Booking({
                    booking_type: 'desk',
                    user_email: 'other@example.com',
                    booked_by_email: 'me@example.com',
                }),
                'me@example.com',
            ),
        ).toBe(true);
        expect(
            isBookingForOtherUser(
                new Booking({
                    booking_type: 'desk',
                    user_email: 'me@example.com',
                    booked_by_email: 'me@example.com',
                }),
                'me@example.com',
            ),
        ).toBe(false);
    });

    it('should make one events request while the schedule settings load', async () => {
        const org = spectator.inject(OrganisationService) as any;
        org.initialised = signal(true);
        org.regions = [];
        const settings = spectator.inject(SettingsService) as any;
        settings.overrides = signal([{}, {}]);
        let features = ['spaces'];
        settings.get.mockImplementation((key: string) =>
            key === 'app.features' ? features : undefined,
        );
        let resolve_events: (list: unknown[]) => void = () => undefined;
        vi.mocked(staff_events.query).mockImplementation(
            fromV1Mock(
                () => new Promise((resolve) => (resolve_events = resolve)),
                ['...'],
            ),
        );
        const settle = async () => {
            for (let i = 0; i < 4; i++) {
                TestBed.tick();
                await vi.advanceTimersByTimeAsync(400);
            }
        };
        // The organisation mock is shared between tests
        try {
            org.active_building.set({ id: 'bld-1' });
            spectator.service.raw_events();
            await settle();

            features = ['spaces', 'desks'];
            settings.overrides.set([{}, {}, {}]);
            await settle();
            features = ['spaces', 'desks', 'lockers'];
            settings.overrides.set([{}, {}, {}, {}]);
            await settle();

            const event_requests = vi.mocked(staff_events.query).mock.calls;
            expect(event_requests).toHaveLength(1);
            expect(spectator.service.loading()).toBe(true);
            resolve_events([]);
            await settle();
            expect(spectator.service.loading()).toBe(false);
        } finally {
            resolve_events([]);
            org.initialised.set(false);
            org.active_building.set({});
            TestBed.tick();
        }
    });

    it('should load bookings again only for a new period, and abort the old request', async () => {
        const org = spectator.inject(OrganisationService) as any;
        org.initialised = signal(true);
        org.regions = [];
        const settings = spectator.inject(SettingsService) as any;
        settings.overrides = signal([{}, {}]);
        settings.get.mockImplementation((key: string) =>
            key === 'app.features' ? ['visitor-invite'] : undefined,
        );
        const visitor_calls = () =>
            vi
                .mocked(staff_bookings.query)
                .mock.calls.filter(([q]) => q?.type === 'visitor');
        const settle = async () => {
            for (let i = 0; i < 4; i++) {
                TestBed.tick();
                await vi.advanceTimersByTimeAsync(400);
            }
        };
        // The organisation mock is shared between tests
        try {
            org.active_building.set({ id: 'bld-1' });
            spectator.service.visitors();
            await settle();
            expect(visitor_calls()).toHaveLength(1);

            // A settings change after the response does not load again
            settings.overrides.set([{}, {}, {}]);
            await settle();
            expect(visitor_calls()).toHaveLength(1);

            vi.mocked(staff_bookings.query).mockImplementation(
                () => new Promise(() => undefined),
            );
            spectator.service.setDate(new Date(2026, 5, 22, 9).valueOf());
            await settle();
            spectator.service.setDate(new Date(2026, 5, 23, 9).valueOf());
            await settle();

            const calls = visitor_calls();
            expect(calls).toHaveLength(3);
            expect(calls[1][1]?.signal?.aborted).toBe(true);
            expect(calls[2][1]?.signal?.aborted).toBe(false);
        } finally {
            org.initialised.set(false);
            org.active_building.set({});
            TestBed.tick();
        }
    });

    it('should refresh only when no bookings load', async () => {
        const org = spectator.inject(OrganisationService) as any;
        org.initialised = signal(true);
        org.regions = [];
        const settings = spectator.inject(SettingsService) as any;
        settings.overrides = signal([{}, {}]);
        settings.get.mockImplementation((key: string) =>
            key === 'app.features' ? ['visitor-invite'] : undefined,
        );
        const visitor_calls = () =>
            vi
                .mocked(staff_bookings.query)
                .mock.calls.filter(([q]) => q?.type === 'visitor');
        const settle = async () => {
            for (let i = 0; i < 4; i++) {
                TestBed.tick();
                await vi.advanceTimersByTimeAsync(400);
            }
        };
        // The organisation mock is shared between tests
        try {
            let resolve_first: (value: unknown) => void = () => undefined;
            vi.mocked(staff_bookings.query).mockImplementationOnce(
                () => new Promise((resolve) => (resolve_first = resolve)),
            );
            // A page that opens before the first load starts uses it
            spectator.service.refresh();
            org.active_building.set({ id: 'bld-1' });
            spectator.service.visitors();
            await settle();
            expect(spectator.service.loading()).toBe(true);

            // A page that opens while the bookings load uses that request
            spectator.service.refresh();
            await settle();
            expect(visitor_calls()).toHaveLength(1);
            expect(visitor_calls()[0][1]?.signal?.aborted).toBe(false);

            resolve_first(mockPage({ data: [] } as any));
            await settle();
            spectator.service.refresh();
            await settle();
            expect(visitor_calls()).toHaveLength(2);
        } finally {
            org.initialised.set(false);
            org.active_building.set({});
            TestBed.tick();
        }
    });

    it('should list every page of a day, not only the first', async () => {
        vi.mocked(staff_bookings.query).mockImplementationOnce(
            fromV1Mock(
                () => ({
                    total: 3,
                    data: [
                        new Booking({ id: 'page-1-a', booking_type: 'desk' }),
                        new Booking({ id: 'page-1-b', booking_type: 'desk' }),
                    ],
                    next: () =>
                        Promise.resolve({
                            total: 3,
                            data: [
                                new Booking({
                                    id: 'page-2-a',
                                    booking_type: 'desk',
                                }),
                            ],
                            next: null,
                        }),
                }),
                ['...'],
                'page',
            ),
        );

        const bookings = await spectator.service['_bookingQuery'](
            'desk',
            spectator.service['_periodQuery'](
                'day',
                new Date(2026, 5, 22, 9).valueOf(),
            ),
        );

        expect(bookings.map((booking) => booking.id)).toEqual([
            'page-1-a',
            'page-1-b',
            'page-2-a',
        ]);
    });

    it('should hide removed visitors but keep ordinary cancellations and failed removals', async () => {
        vi.mocked(staff_bookings.query).mockImplementation(
            fromV1Mock(
                () => ({
                    total: 4,
                    next: null,
                    // The rows go through `new Booking` again, as the API data does
                    data: [
                        new Booking({
                            id: 'retained',
                            booking_type: 'visitor',
                        }),
                        new Booking({
                            id: 'cancelled',
                            booking_type: 'visitor',
                            deleted: true,
                        }),
                        new Booking({
                            id: 'removed',
                            booking_type: 'visitor',
                            deleted: true,
                            extension_data: { removed_from_group: true },
                        }),
                        new Booking({
                            id: 'failed-removal',
                            booking_type: 'visitor',
                            extension_data: { removed_from_group: true },
                        }),
                    ],
                }),
                ['...'],
                'page',
            ),
        );

        const bookings = await spectator.service['_bookingQuery'](
            'visitor',
            spectator.service['_periodQuery'](
                'day',
                new Date(2026, 5, 22, 9).valueOf(),
            ),
        );

        expect(bookings.map((booking) => booking.id)).toEqual([
            'retained',
            'cancelled',
            'failed-removal',
        ]);
    });

    it('should request cancelled and ended bookings', async () => {
        await spectator.service['_bookingQuery'](
            'visitor',
            spectator.service['_periodQuery'](
                'day',
                new Date(2026, 5, 22, 9).valueOf(),
            ),
        );

        const params = vi.mocked(staff_bookings.query).mock.lastCall?.[0];
        expect(params).toMatchObject({
            include_checked_out: true,
            include_deleted: true,
            deleted: true,
        });
    });

    /** Make the next confirm modal resolve with `reason` */
    function confirmRemoval(reason = 'done') {
        const close = vi.fn();
        vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
            closed: of({ reason }),
            componentInstance: {
                event: reason === 'done' ? of({ reason }) : NEVER,
                loading: { set: vi.fn() },
            },
            close,
        } as unknown as ReturnType<Dialog['open']>);
        return close;
    }

    describe('booking removal', () => {
        const SECOND = 1000;
        const start = 1_800_000_000;

        function deskBooking(fields: Partial<Booking> = {}) {
            return new Booking({
                id: '702',
                booking_type: 'desk',
                asset_id: 'desk-1',
                booking_start: start,
                booking_end: start + 3600,
                ...fields,
            });
        }

        it('removes only the selected instance of a recurring booking', async () => {
            confirmRemoval();
            const poll = vi.spyOn(spectator.service, 'triggerPoll');

            await spectator.service.remove(deskBooking({ instance: start }));

            expect(
                staff_bookings.destroyInstance,
            ).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 702, instance: start }),
            );
            expect(poll).toHaveBeenCalled();
        });

        it('removes the whole series when asked', async () => {
            confirmRemoval();

            await spectator.service.remove(
                deskBooking({ instance: start }),
                true,
            );

            expect(staff_bookings.destroy).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 702 }),
            );
        });

        it('does not end a booking that has already ended', async () => {
            vi.setSystemTime((start + 7200) * SECOND);

            await spectator.service.end(deskBooking());

            expect(spectator.inject(Dialog).open).not.toHaveBeenCalled();
            expect(staff_bookings.checkIn).not.toHaveBeenCalled();
            expect(staff_bookings.destroy).not.toHaveBeenCalled();
        });

        it('removes a booking that has not started when it is ended', async () => {
            confirmRemoval();
            vi.setSystemTime((start - 60) * SECOND);

            await spectator.service.end(deskBooking());

            expect(staff_bookings.destroy).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 702 }),
            );
            expect(staff_bookings.checkIn).not.toHaveBeenCalled();
        });

        it('checks out a booking in progress when it is ended', async () => {
            confirmRemoval();
            vi.setSystemTime((start + 60) * SECOND);
            const poll = vi.spyOn(spectator.service, 'triggerPoll');

            await spectator.service.end(deskBooking());

            expect(staff_bookings.checkIn).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 702, state: false }),
            );
            expect(staff_bookings.destroy).not.toHaveBeenCalled();
            expect(poll).toHaveBeenCalled();
        });
    });

    describe('room cancellation', () => {
        function nativeRoom() {
            return newCalendarEventFromBooking(
                new Booking({
                    id: '703',
                    booking_type: 'room',
                    asset_id: 'room-1',
                    user_email: 'staff@example.com',
                    extension_data: { creator: 'staff@example.com' },
                    booking_start: 1800000000,
                    booking_end: 1800003600,
                }),
            );
        }

        it.each([true, false])(
            'uses the native API regardless of the current setting %s',
            async (use_bookings) => {
                confirmRemoval();
                vi.mocked(
                    spectator.inject(SettingsService).get,
                ).mockReturnValue(use_bookings);
                const removeItem = vi.spyOn(spectator.service, 'removeItem');
                const booking = nativeRoom();

                await spectator.service.remove(booking);

                expect(staff_bookings.destroy).toHaveBeenCalledExactlyOnceWith(
                    expect.objectContaining({ id: 703 }),
                );
                expect(staff_events.destroy).not.toHaveBeenCalled();
                expect(removeItem).toHaveBeenCalledWith(booking);
            },
        );

        it('keeps calendar events on the calendar API', async () => {
            confirmRemoval();
            const event = new CalendarEvent({
                id: 'calendar-event-1',
                creator: 'staff@example.com',
                mailbox: 'staff@example.com',
            });

            await spectator.service.remove(event);

            expect(staff_events.destroy).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 'calendar-event-1' }),
            );
        });

        it('does not request an API when confirmation is dismissed', async () => {
            confirmRemoval('close');

            await spectator.service.remove(nativeRoom());

            expect(staff_bookings.destroy).not.toHaveBeenCalled();
            expect(staff_events.destroy).not.toHaveBeenCalled();
        });

        it('keeps the booking visible when native cancellation fails', async () => {
            const close = confirmRemoval();
            const removeItem = vi.spyOn(spectator.service, 'removeItem');
            const error = new Error('Cancellation failed');
            vi.mocked(staff_bookings.destroy).mockRejectedValueOnce(error);

            await expect(
                spectator.service.remove(nativeRoom()),
            ).rejects.toThrow(error);

            expect(close).toHaveBeenCalled();
            expect(removeItem).not.toHaveBeenCalled();
        });
    });

    describe('auto release', () => {
        const now = new Date(2026, 5, 22, 9).valueOf();

        /** User with `location` and an auto release of desks 10 minutes after the start */
        function setup(location: string) {
            vi.setSystemTime(now);
            setCurrentUser({
                id: 'me',
                email: 'me@example.com',
                location,
            } as any);
            vi.mocked(spectator.inject(SettingsService).get).mockImplementation(
                (key: string) => {
                    if (key === 'app.features') return ['desks'];
                    if (key === 'app.auto_release') {
                        return {
                            time_after: 10,
                            time_before: 5,
                            resources: ['desk'],
                        };
                    }
                    return undefined;
                },
            );
            vi.mocked(staff_bookings.query).mockImplementation(
                fromV1Mock(
                    () => [
                        {
                            id: 702,
                            booking_type: 'desk',
                            asset_id: 'desk-1',
                            booking_start: now / 1000,
                            booking_end: now / 1000 + 3600,
                        },
                    ],
                    ['...'],
                ),
            );
        }
        const check = () => (spectator.service as any)._checkCancel();

        it('should check in the desk of an away user who keeps the booking', async () => {
            setup('wfh');
            confirmRemoval();

            await check();

            expect(spectator.inject(Dialog).open).toHaveBeenCalledTimes(1);
            expect(staff_bookings.checkIn).toHaveBeenCalledExactlyOnceWith(
                expect.objectContaining({ id: 702, state: true }),
            );
        });

        it('should not ask about a booking again after the user dismisses the prompt', async () => {
            setup('wfh');
            confirmRemoval('close');

            await check();
            await check();

            expect(spectator.inject(Dialog).open).toHaveBeenCalledTimes(1);
            expect(staff_bookings.checkIn).not.toHaveBeenCalled();
        });

        it('should not check the bookings of a user who works in the office', async () => {
            setup('wfo');

            await check();

            expect(staff_bookings.query).not.toHaveBeenCalled();
            expect(spectator.inject(Dialog).open).not.toHaveBeenCalled();
        });
    });

    it.each([
        ['app.schedule.use_driver', 'driver'],
        ['app.schedule.use_websocket', 'ws'],
    ])(
        'should read the event source from the legacy %s setting',
        (setting, source) => {
            vi.mocked(spectator.inject(SettingsService).get).mockImplementation(
                (key: string) => key === setting,
            );
            const org = spectator.inject(OrganisationService) as any;
            org.active_building.set({ id: `bld-${source}` });
            TestBed.tick();

            expect(spectator.service.event_sources()).toEqual([source]);
        },
    );

    describe('event sources', () => {
        let open_bindings = 0;
        let configured_sources: string[] = ['api'];
        let initialised = signal(true);

        const settle = async () => {
            for (let i = 0; i < 4; i++) {
                TestBed.tick();
                await vi.advanceTimersByTimeAsync(400);
            }
        };

        /** Open the schedule for `building_id` with the configured sources */
        const open = async (building_id: string, sources: string[]) => {
            configured_sources = sources;
            const org = spectator.inject(OrganisationService) as any;
            org.active_building.set({ id: building_id });
            spectator.service.raw_events();
            await settle();
        };

        beforeEach(() => {
            open_bindings = 0;
            configured_sources = ['api'];
            const org = spectator.inject(OrganisationService) as any;
            initialised = signal(true);
            org.initialised = initialised;
            org.regions = [];
            const settings = spectator.inject(SettingsService) as any;
            settings.overrides = signal([{}, {}]);
            settings.get.mockImplementation((key: string) => {
                if (key === 'app.features') return ['spaces'];
                if (key === 'app.schedule.event_sources') {
                    return configured_sources;
                }
                return undefined;
            });
            vi.mocked(ts_client.systems.query).mockResolvedValue(
                mockPage({
                    data: [
                        { id: 'sys-1', email: 'room-1@example.com' },
                        { id: 'sys-2', email: 'room-2@example.com' },
                    ],
                } as any),
            );
            const place: TestPlaceClient = startTestPlaceClient();
            place.bind.mockImplementation((_target, listener) => {
                open_bindings++;
                listener({ kind: 'value', value: [] });
                return () => open_bindings--;
            });
        });

        // The organisation mock is shared between tests. Stop the requests of
        // this test's service, so it does not bind rooms in a later test.
        afterEach(() => {
            initialised.set(false);
            TestBed.tick();
        });

        it('should not bind room bookings when the WebSocket source is not selected', async () => {
            await open('bld-api-only', ['api']);

            expect(spectator.service.event_sources()).toEqual(['api']);
            expect(ts_client.systems.query).not.toHaveBeenCalled();
            expect(open_bindings).toBe(0);
        });

        it('should bind room bookings only while the WebSocket source is selected', async () => {
            await open('bld-ws', ['ws', 'api']);
            expect(open_bindings).toBe(2);

            spectator.service.setEventSources(['api']);
            await settle();
            expect(open_bindings).toBe(0);
        });

        it('should not bind rooms when the source changes while the room list loads', async () => {
            let resolveSpaces: (value: unknown) => void = () => null;
            vi.mocked(ts_client.systems.query).mockImplementationOnce(
                fromV1Mock(
                    () =>
                        new Promise(
                            (resolve) => (resolveSpaces = resolve),
                        ) as any,
                    ['...'],
                    'page',
                ),
            );
            await open('bld-slow', ['ws']);
            spectator.service.setEventSources(['api']);
            await settle();

            resolveSpaces({ data: [{ id: 'sys-1' }, { id: 'sys-2' }] });
            await settle();

            expect(open_bindings).toBe(0);
            expect(spectator.service.loading()).toBe(false);
        });
    });
});
