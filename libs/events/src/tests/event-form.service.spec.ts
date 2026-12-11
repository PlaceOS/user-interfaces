import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
    AssetRequest,
    Building,
    CalendarEvent,
    CateringOrder,
    currentUser,
    EMPTY_USER,
    ExternalCateringService,
    i18n,
    OrganisationService,
    setCurrentUser,
    SETTING_KEYS,
    SettingsService,
    Space,
    User,
} from '@placeos/common';
import { Subject } from 'rxjs';

import { AssetStateService } from 'libs/assets/src/lib/asset-state.service';
import type { Payment } from 'libs/payments/src/lib/payment.types';
import { PaymentsService } from 'libs/payments/src/lib/payments.service';

import { Dialog } from '@angular/cdk/dialog';
import { httpFailure, mockData } from '@placeos/common/tests';
import * as ts_client from '@placeos/ts-client';
import { System, type SystemInput } from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import {
    type BookingInput,
    bookings,
    calendars,
    events,
    PlaceCalendarEvent,
    type PlaceCalendarEventInput,
    Booking as StaffBooking,
} from '@placeos/ts-client/staff';
import { CalendarService } from '../lib/calendar.service';
import { EventFormService } from '../lib/event-form.service';

// Only the ts-client API layers are stubbed; the real events.fn and
// bookings.fn wrappers run (findEventClashes is steered by stubbing the staff
// `events.clashingAssets` beneath it).
vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

/** Staff API booking with the given fields */
const staffBooking = (data: BookingInput) => mockData(StaffBooking, data);
/** Staff API event with the given fields */
const staffEvent = (data: PlaceCalendarEventInput) =>
    mockData(PlaceCalendarEvent, data);
/** REST API system with the given fields */
const system = (data: SystemInput) => mockData(System, data);

/** Answers each booking create with the posted booking and the given id */
const echoBookingCreate = (id: number) =>
    vi
        .mocked(bookings.create)
        .mockImplementation(async (input) =>
            mockReply(staffBooking({ ...input.body, id })),
        );

/** Result of a call that the API refused with a 400 */
const HTTP_400 = httpFailure(400);
/** Result of a call that the API refused with a 404 */
const HTTP_404 = httpFailure(404);

/** Body of each booking create call */
const createdBookings = () =>
    vi.mocked(bookings.create).mock.calls.map(([input]) => input.body);

/** Answers each booking list with the bookings for the type */
const mockBookingLists = (lists: Record<string, BookingInput[]> = {}) =>
    vi
        .mocked(bookings.query)
        .mockImplementation(async (input) =>
            mockReply((lists[input?.type ?? ''] ?? []).map(staffBooking)),
        );

describe('EventFormService', () => {
    let service: EventFormService;
    let init_spy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        sessionStorage.clear();
        // Seed a loaded user so currentUserIsLoaded() is true and the form
        // methods (newForm/loadForm) run synchronously instead of deferring.
        setCurrentUser({ email: 'host@test.com', name: 'Host' } as any);
        init_spy = vi
            .spyOn(EventFormService.prototype, 'init')
            .mockResolvedValue(undefined);

        TestBed.configureTestingModule({
            providers: [
                EventFormService,
                {
                    provide: OrganisationService,
                    useValue: {
                        building: { id: 'bld-1', timezone: 'Australia/Sydney' },
                        buildings: [{ id: 'bld-1' }],
                        settings: [],
                        buildingSettings: vi.fn(() => ({})),
                        regionSettings: vi.fn(() => ({})),
                        loadBuildingData: vi.fn(() => Promise.resolve()),
                        loadBuildingsForZones: vi.fn(
                            async (zone_lists: string[][]) =>
                                zone_lists.map(
                                    (zones) =>
                                        new Building({
                                            id:
                                                zones.find((id) =>
                                                    id.startsWith('bld-'),
                                                ) || '',
                                        }),
                                ),
                        ),
                        building_list: signal([]),
                        active_building: signal({}),
                        active_region: signal({}),
                        initialised: signal(true),
                        organisation: { id: 'org-1' },
                        region: { id: 'reg-1' },
                        waitUntilInitialised: vi.fn(() => Promise.resolve()),
                    },
                },
                {
                    provide: SettingsService,
                    useValue: {
                        get: vi.fn(() => undefined),
                        value: vi.fn(() => undefined),
                        overrides: signal([]),
                    },
                },
                {
                    provide: Router,
                    useValue: {
                        events: new Subject(),
                    },
                },
                {
                    provide: AssetStateService,
                    useValue: {
                        setOptions: vi.fn(),
                    },
                },
                {
                    provide: CalendarService,
                    useValue: {
                        loadCalendars: vi.fn(),
                    },
                },
                {
                    provide: Dialog,
                    useValue: { open: vi.fn() },
                },
            ],
        });

        vi.mocked(ts_client.metadata.show).mockReset();
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: [],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        service = TestBed.inject(EventFormService);
    });

    afterEach(() => {
        init_spy.mockRestore();
        sessionStorage.clear();
    });

    describe('approval of native room bookings when approval is skipped', () => {
        const performBooking = (service_under_test: EventFormService) =>
            (
                service_under_test as unknown as {
                    _performBooking: (
                        event: CalendarEvent,
                        query: Record<string, string | number>,
                    ) => Promise<CalendarEvent>;
                }
            )._performBooking(
                new CalendarEvent({
                    date: new Date(2028, 5, 18, 9).valueOf(),
                    duration: 60,
                    resources: [
                        new Space({
                            id: 'room-1',
                            email: 'room@example.com',
                            zones: ['bld-1'],
                        }),
                    ],
                }),
                {},
            );

        beforeEach(() => {
            vi.spyOn(service, 'book_internal', 'get').mockReturnValue(true);
            vi.mocked(TestBed.inject(SettingsService).get).mockImplementation(
                (key: string) =>
                    key === 'app.bookings.no_approval' || undefined,
            );
            vi.mocked(bookings.create).mockClear();
            echoBookingCreate(1);
        });

        it('should leave approval to the backend for a standard user', async () => {
            await performBooking(service);

            expect(createdBookings()).toContainEqual(
                expect.objectContaining({ approved: false }),
            );
        });

        it('should send approved for a support user', async () => {
            setCurrentUser({
                email: 'support@test.com',
                name: 'Support',
                groups: ['placeos_support'],
            } as any);

            await performBooking(service);

            expect(createdBookings()).toContainEqual(
                expect.objectContaining({ approved: true }),
            );
        });
    });

    it.each([0, 1, 2, 3, 4, 5, 6])(
        'should submit native weekly room recurrence for weekday %s',
        async (weekday) => {
            vi.spyOn(service, 'book_internal', 'get').mockReturnValue(true);
            const date = new Date(2028, 5, 18 + weekday, 9).valueOf();
            const end = new Date(2028, 7, 31, 23, 59).valueOf();
            const room = new Space({
                id: 'room-weekly',
                email: 'room@example.com',
                zones: ['bld-1'],
            });
            const event = new CalendarEvent({
                date,
                duration: 60,
                resources: [room],
                recurring: true,
                recurrence: {
                    pattern: 'weekly',
                    interval: 1,
                    days_of_week: [weekday],
                    start: date,
                    end,
                },
            });
            vi.mocked(bookings.create).mockClear();
            echoBookingCreate(2);

            await (
                service as unknown as {
                    _performBooking: (
                        event: CalendarEvent,
                        query: Record<string, string | number>,
                    ) => Promise<CalendarEvent>;
                }
            )._performBooking(event, {});

            expect(createdBookings()).toContainEqual(
                expect.objectContaining({
                    booking_type: 'room',
                    asset_id: room.id,
                    recurrence_type: 'daily',
                    recurrence_days: 1 << weekday,
                    recurrence_interval: 1,
                    recurrence_end: end / 1000,
                }),
            );
        },
    );

    it.each([EMPTY_USER.email, 'delegate@test.com'])(
        'should exclude placeholder attendees and create only valid visitor bookings for host %s',
        async (host) => {
            const perform_booking_spy = vi
                .spyOn(
                    service as unknown as {
                        _performBooking: (
                            event: CalendarEvent,
                        ) => Promise<CalendarEvent>;
                    },
                    '_performBooking',
                )
                .mockImplementation(
                    async (event) =>
                        new CalendarEvent({ ...event, id: 'event-1' }),
                );
            mockBookingLists();
            vi.mocked(bookings.create).mockClear();
            vi.mocked(bookings.create).mockResolvedValue(
                mockReply(staffBooking({ id: 101 })),
            );
            const guest = new User({
                name: 'Test Visitor',
                email: 'visitor@example.com',
            });
            const room = new Space({ id: 'space-1', email: 'room@test.com' });
            const date = new Date(2028, 5, 16, 16).valueOf();
            sessionStorage.setItem(
                'PLACEOS.event',
                JSON.stringify({
                    id: 'event-1',
                    date,
                    duration: 60,
                    resources: [room],
                }),
            );
            sessionStorage.setItem(
                'PLACEOS.event_form',
                JSON.stringify({
                    host,
                    creator: EMPTY_USER.email,
                    organiser: EMPTY_USER,
                    title: 'Visitor meeting',
                    date,
                    duration: 60,
                    attendees: [
                        new User(EMPTY_USER),
                        new User({ email: '@app.user' }),
                        new User(),
                        guest,
                    ],
                    resources: [room],
                }),
            );
            service.loadForm();
            await expect(service.postForm(true)).resolves.toMatchObject({
                id: 'event-1',
            });

            const posted_event = perform_booking_spy.mock.calls[0][0];
            expect(posted_event.attendees.map((user) => user.email)).toEqual([
                guest.email,
                host === EMPTY_USER.email ? currentUser().email : host,
            ]);
            expect(
                posted_event.attendees.find(
                    (user) => user.email === guest.email,
                )?.name,
            ).toBe(guest.name);
            expect(bookings.create).toHaveBeenCalledTimes(1);
            // The staff `Booking` schema has no `asset_name`, so the name is
            // only in the extension data
            expect(createdBookings()).toContainEqual(
                expect.objectContaining({
                    booking_type: 'visitor',
                    asset_id: guest.email,
                    extension_data: expect.objectContaining({
                        name: guest.name,
                    }),
                    attendees: [
                        expect.objectContaining({
                            email: guest.email,
                            name: guest.name,
                        }),
                    ],
                }),
            );
        },
    );

    it('should link a new event to its payment and capture the payment', async () => {
        const payment = { id: 'pay-1', status: 'authorized' } as Payment;
        vi.spyOn(
            service as unknown as { _takePayment: () => Promise<Payment> },
            '_takePayment',
        ).mockResolvedValue(payment);
        const capture = vi
            .spyOn(TestBed.inject(PaymentsService), 'capture')
            .mockResolvedValue(payment);
        const perform_booking_spy = vi
            .spyOn(
                service as unknown as {
                    _performBooking: (
                        event: CalendarEvent,
                    ) => Promise<CalendarEvent>;
                },
                '_performBooking',
            )
            .mockImplementation(
                async (event) => new CalendarEvent({ ...event, id: 'event-1' }),
            );
        mockBookingLists();
        service.newForm();
        service.model.update((model) => ({
            ...model,
            title: 'Paid meeting',
            date: new Date(2028, 5, 16, 16).valueOf(),
            duration: 60,
        }));

        await service.postForm(true);

        expect(
            perform_booking_spy.mock.calls[0][0].extension_data.payment_id,
        ).toBe('pay-1');
        expect(capture).toHaveBeenCalledWith(
            payment,
            { type: 'event', id: 'event-1' },
            [],
        );
    });

    it.each([
        ['a selected room', false],
        ['the fallback room of the building', true],
    ])(
        'should release the payment when the calendar declines %s',
        async (_, fallback) => {
            const space = new Space({
                id: 'space-1',
                email: 'space-1@test.com',
                name: 'Sydney room',
                zones: ['bld-1'],
            });
            const payment = { id: 'pay-1', status: 'authorized' } as Payment;
            type Internals = {
                _takePayment: () => Promise<Payment>;
                _checkBuildingBookableHours: () => Promise<void>;
                _checkResourcesAvailable: () => Promise<boolean>;
                _checkResourceRules: () => Promise<boolean>;
                _performBooking: () => Promise<CalendarEvent>;
                _space_pipe: { transform: () => Promise<Space> };
            };
            const internals = service as unknown as Internals;
            vi.spyOn(internals, '_takePayment').mockResolvedValue(payment);
            vi.spyOn(
                internals,
                '_checkBuildingBookableHours',
            ).mockResolvedValue();
            vi.spyOn(internals, '_checkResourcesAvailable').mockResolvedValue(
                true,
            );
            vi.spyOn(internals, '_checkResourceRules').mockResolvedValue(true);
            vi.spyOn(internals._space_pipe, 'transform').mockResolvedValue(
                space,
            );
            vi.spyOn(internals, '_performBooking').mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    resources: [
                        new Space({ ...space, response_status: 'declined' }),
                    ],
                }),
            );
            if (fallback) {
                vi.mocked(
                    TestBed.inject(SettingsService).get,
                ).mockImplementation((key: string) =>
                    key === 'app.events.no_space_resource'
                        ? space.email
                        : undefined,
                );
            }
            const payments = TestBed.inject(PaymentsService);
            const cancel = vi
                .spyOn(payments, 'cancel')
                .mockResolvedValue(payment);
            const capture = vi.spyOn(payments, 'capture');
            vi.mocked(bookings.query).mockClear();
            vi.mocked(bookings.create).mockClear();
            mockBookingLists();
            service.newForm();
            service.model.update((model) => ({
                ...model,
                host: 'host@test.com',
                organiser: new User({ email: 'host@test.com' }),
                creator: 'host@test.com',
                title: 'Paid meeting',
                date: new Date(2028, 5, 15, 10).valueOf(),
                duration: 60,
                attendees: [],
                resources: fallback ? [] : [space],
                catering: [new CateringOrder({ id: 'order-1' })],
            }));

            await service.postForm(true);

            expect(cancel).toHaveBeenCalledWith(payment);
            expect(capture).not.toHaveBeenCalled();
            // The payment held the catering, so it is not ordered
            expect(bookings.query).not.toHaveBeenCalledWith(
                expect.objectContaining({ type: 'catering-order' }),
            );
            expect(createdBookings()).not.toContainEqual(
                expect.objectContaining({ booking_type: 'catering-order' }),
            );
        },
    );

    describe('payment of the rooms and the catering', () => {
        type Internals = {
            _checkBuildingBookableHours: () => Promise<void>;
            _checkResourcesAvailable: () => Promise<boolean>;
            _checkResourceRules: () => Promise<boolean>;
            _performBooking: (event: CalendarEvent) => Promise<CalendarEvent>;
            _space_pipe: { transform: (email: string) => Promise<Space> };
        };
        const payment = {
            id: 'pay-1',
            status: 'authorized',
            items: [],
        } as unknown as Payment;
        const room = (id: string) =>
            new Space({
                id,
                email: `${id}@test.com`,
                name: id,
                zones: ['bld-1'],
            });

        /** Book the rooms with a paid checkout. `save` returns the saved event */
        const book = async (
            rooms: Space[],
            save: Internals['_performBooking'],
        ) => {
            const internals = service as unknown as Internals;
            vi.spyOn(
                internals,
                '_checkBuildingBookableHours',
            ).mockResolvedValue();
            vi.spyOn(internals, '_checkResourcesAvailable').mockResolvedValue(
                true,
            );
            vi.spyOn(internals, '_checkResourceRules').mockResolvedValue(true);
            vi.spyOn(internals._space_pipe, 'transform').mockImplementation(
                async (email) => rooms.find((_) => _.email === email) as Space,
            );
            vi.spyOn(internals, '_performBooking').mockImplementation(save);
            mockBookingLists();
            const payments = TestBed.inject(PaymentsService);
            vi.spyOn(payments, 'can_checkout', 'get').mockReturnValue(true);
            const spies = {
                checkout: vi
                    .spyOn(payments, 'checkout')
                    .mockResolvedValue({ status: 'paid', payment }),
                capture: vi
                    .spyOn(payments, 'capture')
                    .mockResolvedValue(payment),
                cancel: vi.spyOn(payments, 'cancel').mockResolvedValue(payment),
            };
            service.newForm();
            service.model.update((model) => ({
                ...model,
                host: 'host@test.com',
                organiser: new User({ email: 'host@test.com' }),
                creator: 'host@test.com',
                title: 'Paid meeting',
                date: new Date(2028, 5, 15, 10).valueOf(),
                duration: 60,
                attendees: [],
                resources: rooms,
                catering: [
                    new CateringOrder({
                        id: 'order-1',
                        items: [
                            {
                                id: 'coffee',
                                name: 'Coffee',
                                quantity: 2,
                                options: [{ id: 'oat', active: true }],
                            },
                        ],
                    } as unknown as Partial<CateringOrder>),
                ],
            }));
            const result = service.postForm(true);
            return { result, ...spies };
        };

        it('should send the rooms and the catering with its options to checkout', async () => {
            const { result, checkout } = await book(
                [room('space-1')],
                async (event) => new CalendarEvent({ ...event, id: 'event-1' }),
            );
            await result;

            expect(checkout.mock.calls[0][0].items).toEqual([
                expect.objectContaining({
                    resource_type: 'room',
                    resource_id: 'space-1',
                    duration: 60,
                }),
                expect.objectContaining({
                    resource_type: 'catering',
                    resource_id: 'coffee',
                    quantity: 2,
                    option_ids: ['oat'],
                }),
            ]);
        });

        it('should release the payment and not capture it when the save fails', async () => {
            const { result, capture, cancel } = await book(
                [room('space-1')],
                () => Promise.reject('Calendar error'),
            );

            await expect(result).rejects.toBeDefined();
            expect(cancel).toHaveBeenCalledWith(payment);
            expect(capture).not.toHaveBeenCalled();
        });

        it('should not take the rooms that declined when another room accepts', async () => {
            const rooms = [room('space-1'), room('space-2')];
            const { result, capture, cancel } = await book(
                rooms,
                async (event) =>
                    new CalendarEvent({
                        ...event,
                        id: 'event-1',
                        resources: [
                            new Space({
                                ...rooms[0],
                                response_status: 'declined',
                            }),
                            new Space({
                                ...rooms[1],
                                response_status: 'accepted',
                            }),
                        ],
                    }),
            );
            await result;

            expect(cancel).not.toHaveBeenCalled();
            expect(capture).toHaveBeenCalledWith(
                payment,
                { type: 'event', id: 'event-1' },
                ['space-1'],
            );
        });
    });

    it('should remove the visitor booking when the last visitor leaves an event', async () => {
        vi.spyOn(
            service as unknown as {
                _performBooking: (
                    event: CalendarEvent,
                ) => Promise<CalendarEvent>;
            },
            '_performBooking',
        ).mockImplementation(async (event) => new CalendarEvent(event));
        mockBookingLists({
            visitor: [
                {
                    id: 101,
                    booking_type: 'visitor',
                    extension_data: { parent_id: 'event-1' },
                },
            ],
        });
        vi.mocked(bookings.destroy).mockClear();
        vi.mocked(bookings.destroy).mockResolvedValue(mockReply(''));
        const room = new Space({ id: 'space-1', email: 'room@test.com' });
        const date = new Date(2028, 5, 16, 16).valueOf();
        sessionStorage.setItem(
            'PLACEOS.event',
            JSON.stringify({
                id: 'event-1',
                date,
                duration: 60,
                resources: [room],
            }),
        );
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify({
                id: 'event-1',
                host: 'host@test.com',
                title: 'Visitor meeting',
                date,
                duration: 60,
                attendees: [],
                resources: [room],
            }),
        );
        service.loadForm();

        await service.postForm(true);

        expect(bookings.destroy).toHaveBeenCalledWith(
            expect.objectContaining({ id: 101 }),
        );
    });

    it('should leave catering bookings alone when the edit form holds no orders', async () => {
        vi.spyOn(
            service as unknown as {
                _performBooking: (
                    event: CalendarEvent,
                ) => Promise<CalendarEvent>;
            },
            '_performBooking',
        ).mockImplementation(async (event) => new CalendarEvent(event));
        vi.mocked(bookings.query).mockClear();
        mockBookingLists({
            'catering-order': [
                {
                    id: 102,
                    booking_type: 'catering-order',
                    extension_data: { parent_id: 'event-1' },
                },
            ],
        });
        vi.mocked(bookings.destroy).mockClear();
        vi.mocked(bookings.destroy).mockResolvedValue(mockReply(''));
        const room = new Space({ id: 'space-1', email: 'room@test.com' });
        const date = new Date(2028, 5, 16, 16).valueOf();
        sessionStorage.setItem(
            'PLACEOS.event',
            JSON.stringify({
                id: 'event-1',
                date,
                duration: 60,
                resources: [room],
            }),
        );
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify({
                id: 'event-1',
                host: 'host@test.com',
                title: 'Catered meeting',
                date,
                duration: 60,
                attendees: [],
                catering: [],
                resources: [room],
            }),
        );
        service.loadForm();

        await service.postForm(true);

        const types = vi
            .mocked(bookings.query)
            .mock.calls.map(([input]) => input?.type);
        expect(types).toContain('visitor');
        expect(types).not.toContain('catering-order');
        expect(bookings.destroy).not.toHaveBeenCalled();
    });

    it('should recreate the visitor booking when the host change moves the event', async () => {
        const old_booking = {
            id: 101,
            booking_type: 'visitor',
            user_email: 'host@test.com',
            extension_data: { parent_id: 'event-1' },
        };
        vi.spyOn(
            service as unknown as {
                _performBooking: (
                    event: CalendarEvent,
                ) => Promise<CalendarEvent>;
            },
            '_performBooking',
        ).mockImplementation(
            async (event) =>
                new CalendarEvent({
                    ...event,
                    id: 'event-2',
                    ical_uid: 'event-2@test.com',
                    linked_bookings: [old_booking] as never,
                }),
        );
        mockBookingLists({ visitor: [old_booking] });
        vi.mocked(bookings.create).mockClear();
        vi.mocked(bookings.create).mockResolvedValue(
            mockReply(staffBooking({ id: 103 })),
        );
        vi.mocked(bookings.destroy).mockClear();
        vi.mocked(bookings.destroy).mockResolvedValue(mockReply(''));
        const room = new Space({ id: 'space-1', email: 'room@test.com' });
        const date = new Date(2028, 5, 16, 16).valueOf();
        sessionStorage.setItem(
            'PLACEOS.event',
            JSON.stringify({
                id: 'event-1',
                host: 'host@test.com',
                date,
                duration: 60,
                resources: [room],
            }),
        );
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify({
                id: 'event-1',
                host: 'new.host@test.com',
                title: 'Visitor meeting',
                date,
                duration: 60,
                attendees: [
                    {
                        email: 'visitor@external.com',
                        name: 'Visitor',
                        is_external: true,
                        visit_expected: true,
                    },
                ],
                resources: [room],
            }),
        );
        service.loadForm();

        await service.postForm(true);

        expect(bookings.destroy).toHaveBeenCalledWith(
            expect.objectContaining({ id: 101 }),
        );
        const created = vi
            .mocked(bookings.create)
            .mock.calls.find(([input]) => input.event_id === 'event-2');
        expect(created?.[0].body).toMatchObject({
            booking_type: 'visitor',
            user_email: 'new.host@test.com',
            extension_data: { parent_id: 'event-2' },
        });
    });

    describe('booking rule host', () => {
        /** Settings with force_current_user_for_booking_rules set to `force` */
        const forceCurrentUser = (force: boolean) =>
            (TestBed.inject(SettingsService) as any).get.mockImplementation(
                (key: string) =>
                    key === 'app.events.force_current_user_for_booking_rules'
                        ? force
                        : undefined,
            );

        it('should use the current user when enabled', async () => {
            forceCurrentUser(true);

            const host = await (service as any)._bookingRulesHost(
                'other@example.com',
            );

            expect(host.email).toBe(currentUser().email);
            expect(ts_client.users.show).not.toHaveBeenCalled();
        });

        it('should use the current user when the host is the current user', async () => {
            forceCurrentUser(false);

            const host = await (service as any)._bookingRulesHost(
                currentUser().email,
            );

            expect(host).toBe(currentUser());
            expect(ts_client.users.show).not.toHaveBeenCalled();
        });

        it('should use the groups of the engine user for another host', async () => {
            forceCurrentUser(false);
            vi.mocked(ts_client.users.show).mockResolvedValueOnce(
                mockReply(
                    mockData(ts_client.User, {
                        email: 'other@example.com',
                        groups: ['delegates'],
                    }),
                ),
            );

            const host = await (service as any)._bookingRulesHost(
                'other@example.com',
            );

            expect(ts_client.users.show).toHaveBeenCalledWith({
                id: 'other@example.com',
            });
            expect(host.groups).toEqual(['delegates']);
        });

        it('should use the email alone when the host lookup fails', async () => {
            forceCurrentUser(false);
            vi.mocked(ts_client.users.show).mockResolvedValueOnce(HTTP_404);

            const host = await (service as any)._bookingRulesHost(
                'other@example.com',
            );

            expect(host).toEqual({
                email: 'other@example.com',
                name: 'other@example.com',
            });
        });
    });

    describe('room capacity filter', () => {
        const capacities = () =>
            service.filtered_spaces().map((space) => space.capacity);

        beforeEach(() => {
            const spaces = [2, 4, 12].map(
                (capacity) =>
                    new Space({
                        id: `space-${capacity}`,
                        zones: ['bld-1'],
                        capacity,
                    }),
            );
            Object.assign(service, { spaces: signal(spaces) });
        });

        it('should use the capacity as a minimum', () => {
            service.setFilters({ capacity: 3 });
            expect(capacities()).toEqual([4, 12]);
        });

        it('should apply the upper limit only when one is set', () => {
            service.setFilters({ capacity: 3, capacity_max: 4 });
            expect(capacities()).toEqual([4]);
        });
    });

    describe('space, rule and availability loads', () => {
        /** Make the organisation and settings ready for the loads */
        const makeRequestsReady = (zone_id: string) => {
            const org = TestBed.inject(OrganisationService) as unknown as {
                regions: unknown[];
                active_building: ReturnType<typeof signal<{ id?: string }>>;
                building_list: ReturnType<typeof signal<{ id: string }[]>>;
            };
            org.regions = [];
            org.active_building.set({ id: zone_id });
            org.building_list.set([{ id: zone_id }]);
            const settings = TestBed.inject(SettingsService) as unknown as {
                overrides: ReturnType<typeof signal<object[]>>;
            };
            settings.overrides.set([{}, {}]);
        };

        it('should not load booking rules until a form opens', async () => {
            vi.mocked(ts_client.systems.query).mockResolvedValueOnce(
                mockPage({ data: [] }),
            );
            makeRequestsReady('bld-1');
            TestBed.tick();
            // Wait longer than the 300ms zone debounce
            await new Promise((resolve) => setTimeout(resolve, 350));
            TestBed.tick();
            expect(ts_client.metadata.show).not.toHaveBeenCalled();

            service.newForm();

            await vi.waitFor(() => {
                TestBed.tick();
                expect(ts_client.metadata.show).toHaveBeenCalledWith(
                    {
                        id: 'bld-1',
                        name: 'room_booking_rules',
                    },
                    { signal: expect.any(AbortSignal) },
                );
            });
        });

        it('should list only bookable rooms with an email and no external booking link', async () => {
            const zone = 'bld-space-list';
            vi.mocked(ts_client.systems.query).mockResolvedValueOnce(
                mockPage({
                    data: [
                        { id: 'room-1', bookable: true, email: 'r1@test.com' },
                        { id: 'room-2', bookable: false, email: 'r2@test.com' },
                        { id: 'room-3', bookable: true, email: '' },
                        {
                            id: 'room-4',
                            bookable: true,
                            email: 'r4@test.com',
                            room_booking_url: 'https://rooms.example.com',
                        },
                    ].map(system),
                }),
            );
            makeRequestsReady(zone);
            service.newForm();

            await vi.waitFor(() => {
                TestBed.tick();
                expect(service.loaded_space_zone()).toBe(zone);
            });
            expect(service.spaces().map(({ id }) => id)).toEqual(['room-1']);
            expect(service.loaded_space_lists()[zone]).toEqual(
                service.spaces(),
            );
            expect(service.spaces_load_failed()).toBe(false);
        });

        it('should flag a failed room list load', async () => {
            vi.mocked(ts_client.systems.query).mockRejectedValueOnce(
                new Error('offline'),
            );
            makeRequestsReady('bld-space-list-error');
            service.newForm();

            await vi.waitFor(() => {
                TestBed.tick();
                expect(service.spaces_load_failed()).toBe(true);
            });
            expect(service.spaces()).toEqual([]);
        });
    });

    describe('room list', () => {
        const room = (data: Partial<Space>) =>
            new Space({ zones: ['bld-1'], ...data } as Space);

        it('should keep rooms of the active building that match the favourite and feature filters, smallest first', () => {
            Object.assign(service, {
                spaces: signal([
                    room({ id: 'b', name: 'B', capacity: 4, features: ['tv'] }),
                    room({ id: 'a', name: 'A', capacity: 4, features: ['tv'] }),
                    room({
                        id: 'small',
                        name: 'Z',
                        capacity: 2,
                        features: ['tv'],
                    }),
                    room({ id: 'no-tv', name: 'C', capacity: 2 }),
                    room({
                        id: 'not-fav',
                        name: 'D',
                        capacity: 2,
                        features: ['tv'],
                    }),
                    room({
                        id: 'other-bld',
                        name: 'E',
                        capacity: 2,
                        features: ['tv'],
                        zones: ['bld-2'],
                    } as Partial<Space>),
                ]),
            });
            vi.mocked(TestBed.inject(SettingsService).get).mockImplementation(
                (key: string) =>
                    key === SETTING_KEYS.FAVORITE_ROOMS
                        ? ['a', 'b', 'small', 'no-tv', 'other-bld']
                        : undefined,
            );

            service.setFilters({ show_fav: true, features: ['tv'] });

            expect(service.filtered_spaces().map(({ id }) => id)).toEqual([
                'small',
                'a',
                'b',
            ]);
        });

        it('should list selected rooms that the filters show but that are not available', () => {
            const shown_free = room({ id: 'free' });
            const shown_busy = room({ id: 'busy' });
            const hidden = room({
                id: 'hidden',
                zones: ['bld-2'],
            } as Partial<Space>);
            Object.assign(service, {
                spaces: signal([shown_free, shown_busy, hidden]),
                available_spaces: signal([shown_free]),
            });

            service.model.update((m) => ({
                ...m,
                resources: [shown_free, shown_busy, hidden],
            }));

            expect(service.unavailable_resources().map(({ id }) => id)).toEqual(
                ['busy'],
            );
        });
    });

    it('should refresh last_success when saved event has same start time', () => {
        const date = 1775527143000;
        service.last_success.set(
            new CalendarEvent({
                id: 'event-1',
                title: 'Previous booking',
                date,
                date_end: date + 30 * 60 * 1000,
            }),
        );
        sessionStorage.setItem(
            'PLACEOS.last_modified_event',
            JSON.stringify({
                id: 'event-2',
                title: 'Updated booking',
                date,
                date_end: date + 60 * 60 * 1000,
            }),
        );

        service.loadLastSuccess();

        expect(service.last_success()?.id).toBe('event-2');
        expect(service.last_success()?.title).toBe('Updated booking');
        expect(service.last_success()?.date_end).toBe(date + 60 * 60 * 1000);
    });

    it.each([0, 30])(
        'should reject a new room booking overlapping a previously edited event by offset %s minutes',
        async (offset) => {
            const date = new Date(2028, 5, 15, 10).valueOf();
            const space = new Space({
                id: 'space-1',
                email: 'space-1@test.com',
                zones: ['bld-1'],
                bookable: true,
            });
            const previous = new CalendarEvent({
                id: 'event-1',
                title: 'Existing meeting',
                date,
                duration: 60,
                resources: [space],
            });
            vi.spyOn(service, 'book_internal', 'get').mockReturnValue(false);
            vi.spyOn(
                (
                    service as unknown as {
                        _space_pipe: {
                            transform: (email: string) => Promise<Space>;
                        };
                    }
                )._space_pipe,
                'transform',
            ).mockResolvedValue(space);
            vi.mocked(calendars.freeBusy).mockClear();
            vi.mocked(calendars.freeBusy).mockResolvedValue(
                mockReply([
                    {
                        id: space.email,
                        system: null,
                        availability: [
                            {
                                status: 'busy',
                                starts_at: date / 1000,
                                ends_at: date / 1000 + 3600,
                                timezone: 'UTC',
                            },
                        ],
                    },
                ]),
            );
            const save = vi
                .spyOn(
                    service as unknown as {
                        _performBooking: (
                            event: CalendarEvent,
                        ) => Promise<CalendarEvent>;
                    },
                    '_performBooking',
                )
                .mockResolvedValue(previous);

            service.newForm(previous);
            service.newForm();
            service.model.update((model) => ({
                ...model,
                title: 'Conflicting meeting',
                date: date + offset * 60_000,
                duration: 60,
                resources: [space],
            }));

            await expect(service.postForm(true)).rejects.toEqual(
                i18n('CALENDAR_EVENT.SPACE_UNAVAILABLE', {
                    spaces: space.email,
                }),
            );
            expect(save).not.toHaveBeenCalled();
            expect(calendars.freeBusy).not.toHaveBeenCalled();
        },
    );

    it('should clear the previous event when a new form is reloaded', () => {
        service.newForm(
            new CalendarEvent({ id: 'event-1', title: 'Old meeting' }),
        );
        service.newForm();
        service.loadForm();

        expect(service.model().id).toBeFalsy();
        expect(service.model().title).not.toBe('Old meeting');
    });

    it('should open the form page with the values of newFormWith on a new event', () => {
        service.newForm(
            new CalendarEvent({ id: 'event-1', title: 'Old meeting' }),
        );
        const room = { id: 'space-1', email: 'space-1@test.com', zones: [] };

        service.newFormWith({ resources: [room] });
        service.loadForm();

        expect(service.model().id).toBe('');
        expect(service.model().title).toBe('');
        expect(service.model().resources).toEqual([room]);
    });

    it('should forget the values of newFormWith after the form is cleared', () => {
        const room = { id: 'space-1', email: 'space-1@test.com', zones: [] };
        service.newFormWith({ resources: [room] });

        service.clearForm();
        service.loadForm();

        expect(service.model().resources).toEqual([]);
    });

    it('should keep custom all-day events marked all-day in the form', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            all_day: false,
            date: new Date(2028, 5, 15, 9, 0, 0, 0).valueOf(),
            date_end: new Date(2028, 5, 15, 17, 0, 0, 0).valueOf(),
            extension_data: { custom_all_day: true },
        });

        service.newForm(event);

        expect(service.model().all_day).toBe(true);
    });

    it('should keep custom all-day events marked all-day after reloading the form', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            all_day: false,
            date: new Date(2028, 5, 15, 9, 0, 0, 0).valueOf(),
            date_end: new Date(2028, 5, 15, 17, 0, 0, 0).valueOf(),
            extension_data: { custom_all_day: true },
        });
        sessionStorage.setItem('PLACEOS.event', JSON.stringify(event.toJSON()));

        service.loadForm();

        expect(service.model().all_day).toBe(true);
    });

    it('should offer attendee-only notifications only when adding attendees to a room booking', async () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            title: 'Team meeting',
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });
        service.newForm(event);
        await new Promise((resolve) => setTimeout(resolve));

        expect(service.can_notify_new_attendees_only()).toBe(false);

        service.model.update((model) => ({
            ...model,
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);

        service.model.update((model) => ({
            ...model,
            title: 'Normalised team meeting',
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);

        service.model.update((model) => ({
            ...model,
            title: 'Team meeting',
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);

        service.model.update((model) => ({
            ...model,
            attendees: model.attendees.filter(
                (_) => _.email !== 'existing@test.com',
            ),
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);

        service.model.update((model) => ({
            ...model,
            attendees: model.attendees.filter(
                (_) => _.email !== 'new.attendee@test.com',
            ),
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);
    });

    it('should offer attendee-only notifications after the form syncs a one-off event', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            title: 'Team meeting',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });

        service.newForm(event);
        // Let the form's field-sync effects run - seeding the date must not
        // invent a recurrence on a non-recurring event.
        TestBed.tick();
        service.model.update((model) => ({
            ...model,
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));

        expect(service.model().recurrence).toEqual({});
        expect(service.can_notify_new_attendees_only()).toBe(true);
    });

    it('should preserve attendee-only notification eligibility after reloading the form', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            title: 'Team meeting',
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });
        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify(service.model()),
        );

        service.loadForm();

        expect(service.can_notify_new_attendees_only()).toBe(true);
    });

    it('should ignore derived and re-hydrated fields when checking for other changes', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            title: 'Team meeting',
            date: new Date(2028, 5, 15, 10, 14, 0, 0).valueOf(),
            duration: 60,
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                { id: 'space-1', email: 'space-1@test.com', zones: [] } as any,
            ],
        });
        service.newForm(event);

        // The form rounds the derived end time up and the space list is
        // re-hydrated with the full space details, neither of which is a
        // booking detail the user changed.
        service.model.update((model) => ({
            ...model,
            date_end: model.date_end + 60 * 1000,
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    name: 'Space 1',
                    capacity: 8,
                    zones: ['zone-1'],
                },
            ],
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);

        // Swapping the booked room is a change to the booking though.
        service.model.update((model) => ({
            ...model,
            resources: [
                { id: 'space-2', email: 'space-2@test.com', zones: [] },
            ],
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);
    });

    it('should restore attendee-only notification eligibility for equivalent form values', () => {
        const date = new Date(2028, 5, 15, 10).valueOf();
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            title: 'Team meeting',
            body: 'Original notes',
            date,
            duration: 90,
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'calendar-resource-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });
        service.newForm(event);
        TestBed.tick();
        service.model.update((model) => ({
            ...model,
            attendees: [...model.attendees, { email: 'new@test.com' }],
        }));

        service.model.update((model) => ({ ...model, all_day: true }));
        TestBed.tick();
        expect(service.can_notify_new_attendees_only()).toBe(false);
        service.model.update((model) => ({ ...model, all_day: false }));
        TestBed.tick();
        expect(service.model()).toEqual(
            expect.objectContaining({
                date,
                duration: 90,
                date_end: date + 90 * 60 * 1000,
                all_day: false,
            }),
        );
        expect(service.can_notify_new_attendees_only()).toBe(true);

        service.model.update((model) => ({
            ...model,
            recurrence: {
                pattern: 'daily',
                _pattern: 'daily',
                interval: 1,
                start: date,
                end: date + 24 * 60 * 60 * 1000,
            },
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);
        service.model.update((model) => ({
            ...model,
            recurrence: {
                pattern: 'daily',
                _pattern: 'none',
                interval: 1,
                days_of_week: [],
                start: date,
                end: date,
            },
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);

        service.model.update((model) => ({
            ...model,
            resources: [
                {
                    id: 'placeos-system-2',
                    email: 'space-2@test.com',
                },
            ],
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);
        service.model.update((model) => ({
            ...model,
            resources: [
                {
                    id: 'placeos-system-1',
                    email: 'space-1@test.com',
                },
            ],
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);

        service.model.update((model) => ({
            ...model,
            body: '<div>Changed notes</div>',
        }));
        expect(service.can_notify_new_attendees_only()).toBe(false);
        service.model.update((model) => ({
            ...model,
            body: '<div>Original notes</div>',
        }));
        expect(service.can_notify_new_attendees_only()).toBe(true);
    });

    it('should suppress existing attendee notifications for attendee-only edits', async () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            creator: 'host@test.com',
            title: 'Team meeting',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(event);
        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));
        service.notify_new_attendees_only.set(true);

        await service.postForm(true);

        expect(perform_booking_spy).toHaveBeenCalledWith(
            expect.anything(),
            expect.objectContaining({ notify_existing_attendees: false }),
        );
    });

    it('should notify existing attendees when another booking detail changes', async () => {
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            creator: 'host@test.com',
            title: 'Team meeting',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
            attendees: [{ email: 'existing@test.com' } as any],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@test.com',
                    zones: [],
                } as any,
            ],
        });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(event);
        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            title: 'Updated team meeting',
            attendees: [...model.attendees, { email: 'new.attendee@test.com' }],
        }));
        service.notify_new_attendees_only.set(true);

        await service.postForm(true);

        expect(perform_booking_spy).toHaveBeenCalledWith(
            expect.anything(),
            expect.not.objectContaining({
                notify_existing_attendees: false,
            }),
        );
    });

    it('should allow multiday events ending exactly at the bookable-hours end', async () => {
        const settings = TestBed.inject(SettingsService) as any;
        settings.get.mockImplementation((key: string) =>
            key === 'app.events.bookable_hours'
                ? { start: 9, end: 17 }
                : undefined,
        );
        const start = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const end = new Date(2028, 5, 16, 17, 0, 0, 0).valueOf();
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    host: 'host@test.com',
                    organiser: { email: 'host@test.com' } as any,
                    creator: 'host@test.com',
                    title: 'Boundary booking',
                    date: start,
                    duration: Math.round((end - start) / 60000),
                    date_end: end,
                    attendees: [],
                    resources: [],
                }),
            );

        service.newForm();
        service.model.update((m) => ({
            ...m,
            host: 'host@test.com',
            organiser: { email: 'host@test.com' } as User,
            creator: 'host@test.com',
            title: 'Boundary booking',
            date: start,
            duration: Math.round((end - start) / 60000),
            date_end: end,
            attendees: [],
            resources: [],
        }));

        await expect(service.postForm(true)).resolves.toMatchObject({
            id: 'event-1',
            title: 'Boundary booking',
        });
        expect(perform_booking_spy).toHaveBeenCalled();
    });

    it('should keep the submitted time when the saved event response is stale', async () => {
        const stale_start = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const submitted_start = new Date(2028, 5, 16, 16, 0, 0, 0).valueOf();
        const submitted_end = new Date(2028, 5, 16, 17, 0, 0, 0).valueOf();
        sessionStorage.setItem(
            'PLACEOS.last_modified_event',
            JSON.stringify({
                id: 'previous-event',
                title: 'Previous booking',
                event_start: Math.floor(stale_start / 1000),
                event_end: Math.floor((stale_start + 30 * 60 * 1000) / 1000),
            }),
        );
        vi.spyOn(service as any, '_performBooking').mockResolvedValue(
            new CalendarEvent({
                id: 'event-1',
                host: 'host@test.com',
                organiser: { email: 'host@test.com' } as any,
                creator: 'host@test.com',
                title: 'Moved booking',
                event_start: Math.floor(stale_start / 1000),
                event_end: Math.floor((stale_start + 30 * 60 * 1000) / 1000),
                attendees: [],
                resources: [],
            }),
        );

        service.newForm();
        service.model.update((m) => ({
            ...m,
            host: 'host@test.com',
            organiser: { email: 'host@test.com' } as User,
            creator: 'host@test.com',
            title: 'Moved booking',
            date: submitted_start,
            duration: 60,
            date_end: submitted_end,
            attendees: [],
            resources: [],
        }));

        const result = await service.postForm(true);
        const last_success = JSON.parse(
            sessionStorage.getItem('PLACEOS.last_modified_event'),
        );

        expect(result.date).toBe(submitted_start);
        expect(result.date_end).toBe(submitted_end);
        expect(service.last_success()?.id).toBe('event-1');
        expect(service.last_success()?.date).toBe(submitted_start);
        expect(service.last_success()?.date_end).toBe(submitted_end);
        expect(last_success.event_start).toBe(
            Math.floor(submitted_start / 1000),
        );
        expect(last_success.event_end).toBe(Math.floor(submitted_end / 1000));
    });

    it('should save all rooms and keep a partial booking when one declines', async () => {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const spaces = [
            new Space({
                id: 'space-1',
                email: 'space-1@test.com',
                name: 'Sydney room',
                zones: ['bld-1'],
            }),
            new Space({
                id: 'space-2',
                email: 'space-2@test.com',
                name: 'Perth room',
                zones: ['bld-2'],
            }),
        ];
        vi.spyOn(
            service as unknown as {
                _checkBuildingBookableHours: (
                    spaces: Space[],
                    date: number,
                    date_end: number,
                    timezone: string,
                ) => Promise<void>;
            },
            '_checkBuildingBookableHours',
        ).mockResolvedValue();
        vi.spyOn(
            service as unknown as {
                _checkResourcesAvailable: (
                    spaces: Space[],
                    date: number,
                    duration: number,
                    ignore?: string,
                ) => Promise<boolean>;
            },
            '_checkResourcesAvailable',
        ).mockResolvedValue(true);
        vi.spyOn(
            service as unknown as {
                _checkResourceRules: (
                    spaces: Space[],
                    date: number,
                    duration: number,
                    host: string,
                ) => Promise<boolean>;
            },
            '_checkResourceRules',
        ).mockResolvedValue(true);
        vi.spyOn(
            (
                service as unknown as {
                    _space_pipe: {
                        transform: (email: string) => Promise<Space>;
                    };
                }
            )._space_pipe,
            'transform',
        ).mockImplementation((email: string) =>
            Promise.resolve(spaces.find((_) => _.email === email)!),
        );
        const perform_booking = vi
            .spyOn(
                service as unknown as {
                    _performBooking: (
                        event: CalendarEvent,
                        query: Record<string, string | number>,
                    ) => Promise<CalendarEvent>;
                },
                '_performBooking',
            )
            .mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    title: 'Cross-region meeting',
                    date,
                    duration: 60,
                    resources: [
                        new Space({
                            ...spaces[0],
                            response_status: 'accepted',
                        }),
                        new Space({
                            ...spaces[1],
                            response_status: 'declined',
                        }),
                    ],
                }),
            );
        service.newForm();
        service.model.update((model) => ({
            ...model,
            host: 'host@test.com',
            organiser: new User({ email: 'host@test.com' }),
            creator: 'host@test.com',
            title: 'Cross-region meeting',
            date,
            duration: 60,
            attendees: [],
            resources: spaces,
        }));

        const result = await service.postForm(true);
        const submitted_event = perform_booking.mock.calls[0][0];

        expect(submitted_event.resources.map((_) => _.id)).toEqual([
            'space-1',
            'space-2',
        ]);
        expect(
            submitted_event
                .toJSON()
                .attendees.filter((_) => _.resource)
                .map((_) => _.email),
        ).toEqual(['space-1@test.com', 'space-2@test.com']);
        expect(result.resources.map((_) => _.id)).toEqual(['space-1']);
        expect(service.last_success()?.resources.map((_) => _.id)).toEqual([
            'space-1',
        ]);
    });

    it('should treat an omitted room as failed in a multi-room response', () => {
        const requested = [
            new Space({ id: 'space-1', email: 'space-1@test.com' }),
            new Space({ id: 'space-2', email: 'space-2@test.com' }),
        ];
        const saved = [
            new Space({
                ...requested[0],
                response_status: 'accepted',
            }),
        ];

        const resolved = (
            service as unknown as {
                _resolveResourceResponses: (
                    requested: Space[],
                    saved: Space[],
                ) => Space[];
            }
        )._resolveResourceResponses(requested, saved);

        expect(resolved.map((space) => space.response_status)).toEqual([
            'accepted',
            'declined',
        ]);
    });

    it('should remove a room when editing a multi-room meeting', async () => {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const first = new Space({
            id: 'space-1',
            email: 'space-1@test.com',
            zones: ['bld-1'],
        });
        const second = new Space({
            id: 'space-2',
            email: 'space-2@test.com',
            zones: ['bld-2'],
        });
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            creator: 'host@test.com',
            title: 'Cross-region meeting',
            date,
            duration: 60,
            resources: [first, second],
        });
        vi.spyOn(
            service as unknown as {
                _checkBuildingBookableHours: (
                    spaces: Space[],
                    date: number,
                    date_end: number,
                    timezone: string,
                ) => Promise<void>;
            },
            '_checkBuildingBookableHours',
        ).mockResolvedValue();
        vi.spyOn(
            service as unknown as {
                _checkResourceRules: (
                    spaces: Space[],
                    date: number,
                    duration: number,
                    host: string,
                ) => Promise<boolean>;
            },
            '_checkResourceRules',
        ).mockResolvedValue(true);
        vi.spyOn(
            (
                service as unknown as {
                    _space_pipe: {
                        transform: (email: string) => Promise<Space>;
                    };
                }
            )._space_pipe,
            'transform',
        ).mockResolvedValue(second);
        const perform_booking = vi
            .spyOn(
                service as unknown as {
                    _performBooking: (
                        event: CalendarEvent,
                        query: Record<string, string | number>,
                    ) => Promise<CalendarEvent>;
                },
                '_performBooking',
            )
            .mockResolvedValue(
                new CalendarEvent({ ...event, resources: [second] }),
            );
        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            resources: [second],
        }));

        await service.postForm(true);

        expect(
            perform_booking.mock.calls[0][0].resources.map((_) => _.id),
        ).toEqual(['space-2']);
        expect(perform_booking.mock.calls[0][1]).toEqual(
            expect.objectContaining({ system_id: 'space-1' }),
        );
    });

    function prepareRoomAssetBooking(
        item_ids?: string[],
        existing?: CalendarEvent,
    ) {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const space = new Space({
            id: 'space-1',
            email: 'space-1@test.com',
            zones: ['bld-1'],
        });
        const asset_request = new AssetRequest({
            items: [
                {
                    id: 'asset-type-1',
                    ...(item_ids ? { item_ids } : {}),
                    name: 'Projector',
                    quantity: 1,
                },
            ],
        });
        vi.spyOn((service as any)._space_pipe, 'transform').mockResolvedValue(
            space,
        );
        vi.spyOn(service as any, '_checkResourcesAvailable').mockResolvedValue(
            true,
        );
        vi.spyOn(service as any, '_checkResourceRules').mockResolvedValue(true);
        mockBookingLists();
        vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'category-1', name: 'AV' }],
                total: 1,
            } as any),
        );
        vi.mocked(ts_client.asset_types.query).mockResolvedValue(
            mockPage({
                data: [
                    {
                        id: 'asset-type-1',
                        name: 'Projectors',
                        category_id: 'category-1',
                    },
                ],
                total: 1,
            } as any),
        );
        vi.mocked(ts_client.assets.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'asset-1', asset_type_id: 'asset-type-1' }],
                total: 1,
            } as any),
        );
        vi.mocked(bookings.create).mockClear();
        vi.mocked(bookings.create).mockResolvedValue(
            mockReply(staffBooking({ id: 104 })),
        );
        vi.spyOn(service as any, '_performBooking').mockResolvedValue(
            new CalendarEvent({
                id: 'event-1',
                title: 'Room with asset',
                date,
                duration: 60,
                attendees: [],
                resources: [],
            }),
        );

        service.newForm(existing);
        service.model.update((model) => ({
            ...model,
            host: 'host@test.com',
            organiser: { email: 'host@test.com' } as any,
            creator: 'host@test.com',
            title: 'Room with asset',
            date,
            duration: 60,
            attendees: [],
            resources: [
                {
                    ...space,
                },
            ],
            assets: [asset_request],
        }));
    }

    it('should complete a room booking with an asset request', async () => {
        prepareRoomAssetBooking();

        await expect(service.postForm(true)).resolves.toMatchObject({
            id: 'event-1',
        });
        expect(ts_client.asset_types.query).toHaveBeenCalledWith(
            expect.objectContaining({
                zone_id: 'org-1,reg-1,bld-1',
            }),
            expect.anything(),
        );
        expect(createdBookings()).toContainEqual(
            expect.objectContaining({
                asset_id: 'asset-1',
                asset_ids: ['asset-1'],
            }),
        );
    });

    it('should remove a new room booking when its asset request fails', async () => {
        prepareRoomAssetBooking(['asset-1']);
        vi.mocked(bookings.create).mockResolvedValue(HTTP_400);
        vi.mocked(events.destroy).mockClear();
        vi.mocked(events.destroy).mockResolvedValue(mockReply(''));

        await expect(service.postForm(true)).rejects.toBe(
            i18n('CALENDAR_EVENT.ASSETS_ERROR'),
        );
        expect(events.destroy).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'event-1' }),
        );
    });

    it('should keep an edited room booking when its asset request fails', async () => {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        prepareRoomAssetBooking(
            ['asset-1'],
            new CalendarEvent({
                id: 'event-1',
                date,
                duration: 60,
                resources: [new Space({ id: 'space-1', zones: ['bld-1'] })],
            }),
        );
        vi.mocked(bookings.create).mockClear();
        vi.mocked(bookings.create).mockResolvedValue(HTTP_400);
        vi.mocked(events.destroy).mockClear();

        await expect(service.postForm(true)).rejects.toBe(
            i18n('CALENDAR_EVENT.ASSETS_PARTIAL_ERROR'),
        );
        expect(createdBookings()).toContainEqual(
            expect.objectContaining({ asset_id: 'asset-1' }),
        );
        expect(events.destroy).not.toHaveBeenCalled();
    });

    it('should not save a meeting with external guests and no room', async () => {
        const perform_booking = vi.spyOn(service as any, '_performBooking');
        service.newForm();
        service.model.update((m) => ({
            ...m,
            host: 'host@test.com',
            title: 'Guest meeting',
            attendees: [new User({ email: 'guest@external.com' })],
            resources: [],
        }));

        await expect(service.postForm(true)).rejects.toBe(
            i18n('CALENDAR_EVENT.SPACE_EXTERNALS_ERROR'),
        );
        expect(perform_booking).not.toHaveBeenCalled();
        expect(service.loading()).toBe('');
    });

    describe('external catering', () => {
        const order = { id: 'order-1', items: [{ id: 'item-1', quantity: 1 }] };
        let place_orders: ReturnType<typeof vi.spyOn>;

        /** Post a form with one catering order for a new or an existing event */
        const postCateredForm = async (event_id: string) => {
            const date = new Date(2028, 5, 16, 16).valueOf();
            const room = new Space({ id: 'space-1', email: 'room@test.com' });
            // A new booking checks room availability and rules first
            vi.spyOn(
                (service as any)._space_pipe,
                'transform',
            ).mockResolvedValue(room);
            vi.spyOn(
                service as any,
                '_checkResourcesAvailable',
            ).mockResolvedValue(true);
            vi.spyOn(service as any, '_checkResourceRules').mockResolvedValue(
                true,
            );
            vi.spyOn(service as any, '_performBooking').mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    host: 'host@test.com',
                    date,
                    duration: 60,
                    resources: [room],
                }),
            );
            mockBookingLists();
            vi.mocked(bookings.create).mockClear();
            echoBookingCreate(105);
            sessionStorage.setItem(
                'PLACEOS.event',
                JSON.stringify(
                    event_id
                        ? {
                              id: event_id,
                              date,
                              duration: 60,
                              resources: [room],
                          }
                        : {},
                ),
            );
            sessionStorage.setItem(
                'PLACEOS.event_form',
                JSON.stringify({
                    host: 'host@test.com',
                    title: 'Catered meeting',
                    date,
                    duration: 60,
                    attendees: [],
                    catering: [order],
                    resources: [room],
                }),
            );
            service.loadForm();
            await service.postForm(true);
        };

        beforeEach(() => {
            vi.mocked(TestBed.inject(SettingsService).get).mockImplementation(
                (key: string) =>
                    key === 'app.catering.backend' ? 'external' : undefined,
            );
            place_orders = vi
                .spyOn(TestBed.inject(ExternalCateringService), 'placeOrders')
                .mockImplementation(
                    async (_, orders) =>
                        orders.map((item) => ({
                            order: item,
                            reference: { order_id: 'external-1' },
                        })) as any,
                );
        });

        it('should place the orders of a new booking and link them to the external orders', async () => {
            await postCateredForm('');

            expect(place_orders).toHaveBeenCalledTimes(1);
            expect(createdBookings()).toContainEqual(
                expect.objectContaining({
                    booking_type: 'catering-order',
                    extension_data: expect.objectContaining({
                        parent_id: 'event-1',
                        details: expect.objectContaining({
                            external_reference: { order_id: 'external-1' },
                        }),
                    }),
                }),
            );
        });

        it('should not place the orders again when an existing booking is edited', async () => {
            await postCateredForm('event-1');

            expect(place_orders).not.toHaveBeenCalled();
            expect(createdBookings()).not.toContainEqual(
                expect.objectContaining({ booking_type: 'catering-order' }),
            );
        });
    });

    it('should post the selected time after reloading a new meeting form', async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2028, 5, 15, 13, 25, 0, 0));
        try {
            const submitted_start = new Date(
                2028,
                5,
                16,
                16,
                0,
                0,
                0,
            ).valueOf();
            const submitted_end = new Date(2028, 5, 16, 17, 0, 0, 0).valueOf();
            const perform_booking_spy = vi
                .spyOn(service as any, '_performBooking')
                .mockResolvedValue(
                    new CalendarEvent({
                        id: 'event-1',
                        title: 'Selected slot',
                        attendees: [],
                        resources: [],
                    }),
                );
            sessionStorage.setItem(
                'PLACEOS.event_form',
                JSON.stringify({
                    host: 'host@test.com',
                    organiser: { email: 'host@test.com' },
                    creator: 'host@test.com',
                    title: 'Selected slot',
                    date: submitted_start,
                    duration: 60,
                    date_end: submitted_end,
                    attendees: [],
                    resources: [],
                }),
            );

            service.loadForm();
            await service.postForm(true);
            const posted_event = perform_booking_spy.mock
                .calls[0][0] as CalendarEvent;
            const posted_json = posted_event.toJSON();

            expect(posted_json.event_start).toBe(
                Math.floor(submitted_start / 1000),
            );
            expect(posted_json.event_end).toBe(
                Math.floor(submitted_end / 1000),
            );
        } finally {
            vi.useRealTimers();
        }
    });

    it('should use the original calendar when changing host on an existing room booking', async () => {
        const current_user = currentUser();
        const new_host = 'new.host@example.com';
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const event = new CalendarEvent({
            id: 'event-1',
            host: current_user.email,
            calendar: current_user.email,
            creator: current_user.email,
            title: 'Host change test',
            date,
            duration: 60,
            attendees: [],
            resources: [
                {
                    id: 'space-1',
                    email: 'space-1@example.com',
                    name: 'Boardroom',
                    zones: ['bld-1'],
                } as any,
            ],
        });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    host: new_host,
                    calendar: new_host,
                    creator: current_user.email,
                    title: 'Host change test',
                    date,
                    duration: 60,
                    attendees: [],
                    resources: event.resources,
                }),
            );

        service.newForm(event);
        service.model.update((m) => ({
            ...m,
            host: new_host,
            organiser: { email: new_host, name: 'New Host' } as any,
        }));

        await expect(service.postForm(true)).resolves.toBeTruthy();
        expect(perform_booking_spy).toHaveBeenCalledWith(
            expect.objectContaining({ host: new_host }),
            expect.objectContaining({
                calendar: current_user.email,
                system_id: 'space-1',
            }),
        );
    });

    it('should keep the system when forcing a calendar for event metadata updates', async () => {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            calendar: 'group-events@test.com',
            creator: 'host@test.com',
            title: 'Public event',
            date,
            duration: 60,
            attendees: [],
            resources: [
                {
                    id: 'sys-events',
                    email: 'group-events@test.com',
                    zones: [],
                } as any,
            ],
            extension_data: { view_access: 'OPEN' },
        });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(event);

        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            view_access: 'PUBLIC',
        }));

        await service.postForm(true, ['group-events@test.com'], true, true);

        const [saved_event, query] = perform_booking_spy.mock.calls[0] as [
            CalendarEvent,
            Record<string, string>,
        ];
        expect(saved_event.toJSON()).toMatchObject({
            permission: 'PUBLIC',
            extension_data: { view_access: 'PUBLIC' },
        });
        expect(query).toMatchObject({
            calendar: 'group-events@test.com',
            system_id: 'sys-events',
        });
    });

    it('should save a changed view access over the stored permission', async () => {
        const events_calendar = new Space({
            id: 'sys-events',
            email: 'group-events@test.com',
            zones: ['bld-1'],
        });
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'group-events@test.com',
            calendar: 'group-events@test.com',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
            resources: [events_calendar],
            permission: 'public',
            extension_data: { view_access: 'PUBLIC' },
        });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(event);

        service.newForm(event);
        // Concierge copies the stored metadata, permission included, into the form.
        service.model.update((model) => ({
            ...model,
            permission: 'PUBLIC',
            view_access: 'OPEN',
        }));

        await service.postForm(true, ['group-events@test.com'], true, true);

        const [saved_event] = perform_booking_spy.mock.calls[0] as [
            CalendarEvent,
        ];
        expect(saved_event.toJSON()).toMatchObject({
            permission: 'OPEN',
            extension_data: { view_access: 'OPEN' },
        });
    });

    it('should not check an ignored events calendar for availability', async () => {
        const events_calendar = new Space({
            id: 'sys-events',
            email: 'group-events@test.com',
            zones: ['bld-1'],
        });
        // Staff API returns the events calendar as an attendee, not a resource.
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'group-events@test.com',
            calendar: 'group-events@test.com',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
            resources: [],
        });
        const availability_spy = vi
            .spyOn(service as any, '_checkResourcesAvailable')
            .mockResolvedValue(true);
        vi.spyOn(service as any, '_checkResourceRules').mockResolvedValue(
            undefined,
        );
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(event);

        service.newForm(event);
        service.model.update((model) => ({
            ...model,
            resources: [events_calendar],
        }));

        await service.postForm(true, ['group-events@test.com'], true, true);

        expect(availability_spy).not.toHaveBeenCalled();
        const [, query] = perform_booking_spy.mock.calls[0] as [
            CalendarEvent,
            Record<string, string>,
        ];
        expect(query).toMatchObject({ system_id: 'sys-events' });
    });

    /** Save a new event with building timezones on. London is the default active building. */
    async function saveWithBuildingTimezones(
        resources: Space[],
        {
            ignore_space_check = [] as string[],
            all_day = false,
            active_building = 'bld-london',
            date = new Date(2028, 5, 15, 10).valueOf(),
        } = {},
    ) {
        const org = TestBed.inject(OrganisationService) as any;
        const settings = TestBed.inject(SettingsService);
        const building_timezones: Record<string, string> = {
            'bld-sydney': 'Australia/Sydney',
            'bld-london': 'Europe/London',
        };
        org.building = {
            id: active_building,
            timezone: building_timezones[active_building],
        };
        vi.mocked(org.loadBuildingsForZones).mockImplementation(
            async (zone_lists: string[][]) =>
                zone_lists.map(
                    ([id]) =>
                        new Building({ id, timezone: building_timezones[id] }),
                ),
        );
        vi.mocked(settings.get).mockImplementation((key: string) =>
            key === 'app.events.use_building_timezone' ? true : undefined,
        );
        vi.spyOn(service as any, '_checkResourcesAvailable').mockResolvedValue(
            true,
        );
        vi.spyOn(service as any, '_checkResourceRules').mockResolvedValue(
            undefined,
        );
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockImplementation(
                async (event) =>
                    new CalendarEvent({ ...(event as any), id: 'event-1' }),
            );
        mockBookingLists();
        vi.mocked(bookings.create).mockResolvedValue(
            mockReply(staffBooking({ id: 106 })),
        );
        vi.spyOn((service as any)._space_pipe, 'transform').mockImplementation(
            async (email: string) => resources.find((_) => _.email === email),
        );

        service.newForm();
        service.model.update((model) => ({
            ...model,
            host: 'host@test.com',
            organiser: { email: 'host@test.com' } as any,
            creator: 'host@test.com',
            title: 'Sydney event',
            date,
            duration: 60,
            all_day,
            attendees: [],
            resources,
        }));

        await service.postForm(true, ignore_space_check);

        return (perform_booking_spy.mock.calls[0] as [CalendarEvent])[0];
    }

    const sydney_room = new Space({
        id: 'sys-sydney',
        email: 'sydney@test.com',
        zones: ['bld-sydney'],
    });

    it('should save the timezone of the room building with building timezones on', async () => {
        const saved_event = await saveWithBuildingTimezones([sydney_room]);

        expect(saved_event.timezone).toBe('Australia/Sydney');
    });

    it('should use the room building over an ignored events calendar', async () => {
        const events_calendar = new Space({
            id: 'sys-events',
            email: 'group-events@test.com',
            zones: ['bld-london'],
        });

        const saved_event = await saveWithBuildingTimezones(
            [events_calendar, sydney_room],
            { ignore_space_check: ['Group-Events@test.com'] },
        );

        expect(saved_event.timezone).toBe('Australia/Sydney');
    });

    it('should keep an all day event in the room building timezone', async () => {
        const saved_event = await saveWithBuildingTimezones([sydney_room], {
            all_day: true,
        });

        expect(saved_event.toJSON()).toMatchObject({
            all_day: true,
            timezone: 'Australia/Sydney',
        });
        expect(saved_event.toJSON().extension_data.custom_all_day).toBeFalsy();
    });

    it('should keep the picked all day date when the form timezone is ahead', async () => {
        const london_room = new Space({
            id: 'sys-london',
            email: 'london@test.com',
            zones: ['bld-london'],
        });
        // 15 June midnight in Sydney is still 14 June in London.
        const sydney_midnight = Date.UTC(2028, 5, 14, 14);

        const saved_event = await saveWithBuildingTimezones([london_room], {
            all_day: true,
            active_building: 'bld-sydney',
            date: sydney_midnight,
        });

        const json = saved_event.toJSON();
        expect(json.timezone).toBe('Europe/London');
        expect(json.all_day).toBe(true);
        // 15 June midnight in London (UTC+1 in June).
        expect(json.event_start).toBe(Date.UTC(2028, 5, 14, 23) / 1000);
    });

    it('should clear saved host changes after a permission error', async () => {
        const current_user = currentUser();
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockRejectedValue({ status: 403, error: 'Forbidden' });

        service.newForm();
        service.model.update((m) => ({
            ...m,
            host: 'unauthorised.user@example.com',
            organiser: {
                email: 'unauthorised.user@example.com',
                name: 'Unauthorised User',
            } as any,
            creator: 'unauthorised.user@example.com',
            calendar: 'unauthorised.user@example.com',
            title: 'Permission test',
            date: new Date(2028, 5, 15, 10, 0, 0, 0).valueOf(),
            duration: 60,
            attendees: [],
            resources: [],
        }));
        sessionStorage.setItem(
            'PLACEOS.event_form',
            JSON.stringify(service.model()),
        );

        await expect(service.postForm(true)).rejects.toMatchObject({
            status: 403,
            error: 'Forbidden',
        });

        const saved_form = JSON.parse(
            sessionStorage.getItem('PLACEOS.event_form'),
        );
        expect(perform_booking_spy).toHaveBeenCalled();
        expect(saved_form.host).toBe(current_user.email);
        expect(saved_form.organiser.email).toBe(current_user.email);
        expect(saved_form.calendar).toBe(current_user.email);
        expect(service.model().host).toBe(current_user.email);
    });

    it('should preserve the original start time for in-progress bookings', async () => {
        const start = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        const end = new Date(2028, 5, 15, 11, 0, 0, 0).valueOf();
        const event = new CalendarEvent({
            id: 'event-1',
            host: 'host@test.com',
            calendar: 'host@test.com',
            organiser: { email: 'host@test.com' } as any,
            creator: 'host@test.com',
            title: 'Standup',
            date: start,
            date_end: end,
            attendees: [],
            resources: [],
        });
        Object.defineProperty(event, 'state', { value: 'started' });
        const perform_booking_spy = vi
            .spyOn(service as any, '_performBooking')
            .mockResolvedValue(
                new CalendarEvent({
                    id: 'event-1',
                    host: 'host@test.com',
                    calendar: 'host@test.com',
                    organiser: { email: 'host@test.com' } as any,
                    creator: 'host@test.com',
                    title: 'Updated standup',
                    date: start,
                    date_end: end,
                    attendees: [],
                    resources: [],
                }),
            );

        service.newForm(event);
        service.model.update((m) => ({
            ...m,
            host: 'host@test.com',
            calendar: 'host@test.com',
            creator: 'host@test.com',
            title: 'Updated standup',
        }));

        expect(service.form.date().disabled()).toBe(true);

        await expect(service.postForm(true)).resolves.toBeTruthy();
        expect(perform_booking_spy).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'event-1',
                date: start,
            }),
            expect.anything(),
        );
    });

    it('should post current-day all-day meetings from the all-day period start', async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2028, 5, 15, 10, 2, 0, 0));
        try {
            const settings = TestBed.inject(SettingsService) as any;
            settings.get.mockImplementation((key: string) =>
                key === 'app.events.all_day_period'
                    ? { start: 9, end: 17 }
                    : undefined,
            );
            const perform_booking_spy = vi
                .spyOn(service as any, '_performBooking')
                .mockResolvedValue(
                    new CalendarEvent({
                        id: 'event-1',
                        host: 'host@test.com',
                        organiser: { email: 'host@test.com' } as any,
                        creator: 'host@test.com',
                        title: 'All day meeting',
                        date: new Date(2028, 5, 15, 9, 0, 0, 0).valueOf(),
                        duration: 480,
                        date_end: new Date(2028, 5, 15, 17, 0, 0, 0).valueOf(),
                        attendees: [],
                        resources: [],
                    }),
                );

            service.newForm();
            service.model.update((m) => ({
                ...m,
                host: 'host@test.com',
                organiser: { email: 'host@test.com' } as any,
                creator: 'host@test.com',
                title: 'All day meeting',
                date: new Date(2028, 5, 15, 8, 0, 0, 0).valueOf(),
                attendees: [],
                resources: [],
            }));
            service.model.update((m) => ({ ...m, all_day: true }));

            await expect(service.postForm(true)).resolves.toBeTruthy();
            expect(perform_booking_spy).toHaveBeenCalledWith(
                expect.objectContaining({
                    all_day: true,
                    date: new Date(2028, 5, 15, 9, 0, 0, 0).valueOf(),
                    duration: 480,
                    date_end: new Date(2028, 5, 15, 17, 0, 0, 0).valueOf(),
                }),
                expect.anything(),
            );
        } finally {
            vi.useRealTimers();
        }
    });

    it('should fetch and enforce booking rules on demand when not preloaded', async () => {
        // The booking panel submits bookings before the reactive rules
        // resource has loaded, so the rules metadata must be fetched on
        // demand and still block hidden rooms.
        vi.mocked(ts_client.metadata.show).mockImplementationOnce(
            fromV1Mock(
                () =>
                    ({
                        details: [
                            {
                                zone: '*',
                                conditions: {},
                                rules: { hidden: true },
                            },
                        ],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        const space = {
            id: 'space-1',
            email: 'space-1@example.com',
            name: 'Boardroom',
            zones: ['bld-1'],
        } as any;

        await expect(
            (service as any)._checkResourceRules(
                [space],
                new Date(2028, 5, 15, 10, 0, 0, 0).valueOf(),
                60,
                currentUser().email,
            ),
        ).rejects.toBe(i18n('CALENDAR_EVENT.SPACE_BOOKING_RULES_HIDDEN'));
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'bld-1',
            name: 'room_booking_rules',
        });
    });

    it('should allow bookings when on-demand rules do not hide the room', async () => {
        vi.mocked(ts_client.metadata.show).mockImplementationOnce(
            fromV1Mock(
                () =>
                    ({
                        details: [
                            {
                                zone: '*',
                                conditions: {},
                                rules: { hidden: false },
                            },
                        ],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        const space = {
            id: 'space-1',
            email: 'space-1@example.com',
            name: 'Boardroom',
            zones: ['bld-1'],
        } as any;

        await expect(
            (service as any)._checkResourceRules(
                [space],
                new Date(2028, 5, 15, 10, 0, 0, 0).valueOf(),
                60,
                currentUser().email,
            ),
        ).resolves.toBe(true);
    });

    it('should reject a meeting outside any selected building hours', async () => {
        const org = TestBed.inject(OrganisationService) as unknown as {
            buildings: Building[];
            buildingSettings: ReturnType<typeof vi.fn>;
            regionSettings: ReturnType<typeof vi.fn>;
            loadBuildingData: ReturnType<typeof vi.fn>;
            loadBuildingsForZones: ReturnType<typeof vi.fn>;
        };
        org.buildings = [
            new Building({
                id: 'bld-1',
                parent_id: 'region-1',
                timezone: 'Australia/Sydney',
            }),
            new Building({
                id: 'bld-2',
                parent_id: 'region-2',
                timezone: 'Australia/Perth',
            }),
        ];
        org.buildingSettings.mockImplementation(() => ({
            events: {
                bookable_hours: { start: 9, end: 17 },
            },
        }));
        org.loadBuildingsForZones.mockImplementation(
            async (zone_lists: string[][]) =>
                org.buildings.filter((building) =>
                    zone_lists.some((zones) => zones.includes(building.id)),
                ),
        );
        const date = Date.UTC(2028, 5, 15, 0, 0, 0);
        const spaces = [
            new Space({ id: 'space-1', zones: ['bld-1'] }),
            new Space({ id: 'space-2', zones: ['bld-2'] }),
        ];

        await expect(
            (
                service as unknown as {
                    _checkBuildingBookableHours: (
                        spaces: Space[],
                        date: number,
                        date_end: number,
                        timezone: string,
                    ) => Promise<void>;
                }
            )._checkBuildingBookableHours(
                spaces,
                date,
                date + 60 * 60 * 1000,
                'Australia/Sydney',
            ),
        ).rejects.toBe(i18n('FORM.BOOKABLE_HOURS_ERROR'));
        expect(org.loadBuildingData).toHaveBeenCalledTimes(2);
    });

    it('should enforce booking rules for rooms in different buildings', async () => {
        const org = TestBed.inject(OrganisationService) as unknown as {
            buildings: Building[];
            loadBuildingsForZones: ReturnType<typeof vi.fn>;
        };
        org.buildings = [
            new Building({ id: 'bld-1' }),
            new Building({ id: 'bld-2' }),
        ];
        org.loadBuildingsForZones.mockImplementation(
            async (zone_lists: string[][]) =>
                org.buildings.filter((building) =>
                    zone_lists.some((zones) => zones.includes(building.id)),
                ),
        );
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                (id: string) =>
                    Promise.resolve({
                        details: [
                            {
                                zone: '*',
                                conditions: {},
                                rules: { hidden: id === 'bld-2' },
                            },
                        ],
                    } as unknown as Awaited<
                        ReturnType<typeof ts_client.metadata.show>
                    >),
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        const spaces = [
            new Space({ id: 'space-1', zones: ['bld-1'] }),
            new Space({ id: 'space-2', zones: ['bld-2'] }),
        ];

        await expect(
            (
                service as unknown as {
                    _checkResourceRules: (
                        spaces: Space[],
                        date: number,
                        duration: number,
                        host: string,
                    ) => Promise<boolean>;
                }
            )._checkResourceRules(
                spaces,
                Date.UTC(2028, 5, 15, 0, 0, 0),
                60,
                currentUser().email,
            ),
        ).rejects.toBe(i18n('CALENDAR_EVENT.SPACE_BOOKING_RULES_HIDDEN'));
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'bld-1',
            name: 'room_booking_rules',
        });
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'bld-2',
            name: 'room_booking_rules',
        });
    });

    it('should block recurring room bookings that clash by default', async () => {
        const date = new Date(2028, 5, 15, 10, 0, 0, 0).valueOf();
        // Real findEventClashes runs; stub the staff operation beneath it so
        // it returns a clash on a later instance (not the first one).
        vi.mocked(events.clashingAssets).mockClear();
        vi.mocked(events.clashingAssets).mockResolvedValue(
            mockReply([
                // Staff API gives the room and times of an event clash
                {
                    system_id: 'space-1',
                    event_start: Math.floor(date / 1000) + 24 * 60 * 60,
                    event_end: Math.floor(date / 1000) + 24 * 60 * 60 + 60 * 60,
                },
            ]),
        );
        const event = new CalendarEvent({
            id: 'event-1',
            date,
            duration: 60,
            recurring: true,
            recurrence: {
                start: date,
                end: date + 7 * 24 * 60 * 60 * 1000,
                interval: 1,
                pattern: 'daily',
                days_of_week: [],
            },
            resources: [
                new Space({
                    id: 'space-1',
                    email: 'space-1@example.com',
                    name: 'Boardroom',
                    zones: ['bld-1'],
                }),
                new Space({
                    id: 'space-2',
                    email: 'space-2@example.com',
                    name: 'Training room',
                    zones: ['bld-2'],
                }),
            ],
        });

        await expect(
            (
                service as unknown as {
                    _checkRecurringClashes: (
                        event: CalendarEvent,
                    ) => Promise<boolean>;
                }
            )._checkRecurringClashes(event),
        ).rejects.toBe(i18n('CALENDAR_EVENT.RECURRING_CLASHES_NOT_ALLOWED'));
        expect(events.clashingAssets).toHaveBeenCalledWith(
            expect.objectContaining({
                body: expect.objectContaining({
                    attendees: expect.arrayContaining([
                        expect.objectContaining({
                            email: 'space-1@example.com',
                            resource: true,
                        }),
                        expect.objectContaining({
                            email: 'space-2@example.com',
                            resource: true,
                        }),
                    ]),
                }),
            }),
        );
        expect(TestBed.inject(Dialog).open).not.toHaveBeenCalled();
    });

    it('should remove the old room from the attendees when the room changes', async () => {
        vi.mocked(events.create).mockImplementation(async (input) =>
            mockReply(staffEvent({ ...input.body, id: 'event-1' })),
        );
        const event = new CalendarEvent({
            date: new Date(2028, 5, 18, 9).valueOf(),
            duration: 60,
            old_system: system({
                id: 'sys-old',
                email: 'old-room@dev.place.tech',
            }),
            resources: [
                new Space({
                    id: 'sys-new',
                    email: 'new-room@dev.place.tech',
                    zones: ['bld-1'],
                }),
            ],
            attendees: [
                new User({ email: 'old-room@dev.place.tech' }),
                new User({ email: 'staff@dev.place.tech' }),
            ],
        });

        const saved = await (
            service as unknown as {
                _performBooking: (
                    event: CalendarEvent,
                    query: Record<string, string>,
                ) => Promise<CalendarEvent>;
            }
        )._performBooking(event, {});

        expect(saved.attendees.map((_) => _.email)).toEqual([
            'staff@dev.place.tech',
        ]);
    });

    it('should replace the saved visitor entry when a visitor changes name', () => {
        const settings = TestBed.inject(SettingsService);
        vi.mocked(settings.get).mockImplementation((key: string) =>
            key === 'visitor-invitees'
                ? ['na@example.com|Na|Org', 'anna@example.com|Old|Org']
                : undefined,
        );
        settings.saveUserSetting = vi.fn();

        (
            service as unknown as {
                _updateVisitorList: (attendees: User[]) => void;
            }
        )._updateVisitorList([
            new User({
                email: 'anna@example.com',
                name: 'New',
                organisation: 'Org',
            }),
        ]);

        expect(settings.saveUserSetting).toHaveBeenCalledWith(
            'visitor-invitees',
            ['na@example.com|Na|Org', 'anna@example.com|New|Org'],
        );
    });
});
