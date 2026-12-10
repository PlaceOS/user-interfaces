import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router } from '@angular/router';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { PaymentsService } from 'libs/payments/src/lib/payments.service';
import { of, Subject } from 'rxjs';
import type { Mock, MockedFunction } from 'vitest';

import {
    AssetRequest,
    Booking,
    currentUser,
    i18n,
    OrganisationService,
    setCurrentUser,
    settingSignal,
    StaffUser,
    User,
} from '@placeos/common';
import { AssetStateService } from 'libs/assets/src/lib/asset-state.service';
import { SettingsService } from 'libs/common/src/lib/settings.service';
import { CalendarService } from 'libs/events/src/lib/calendar.service';
import { BookingFormService } from '../lib/booking-form.service';

// bookings.fn, events.fn and booking.utilities run for real; only the
// ts-client operations beneath them are stubbed (queryBookings ->
// bookings.query, bookedResourceList -> bookings.booked, findBookingClashes ->
// bookings.clashingAssets, saveBooking -> bookings.create|update,
// removeBooking -> bookings.destroy, removeEventGuest -> events.deleteAttendee).
// Booking ids are integers in the staff API, so the test bookings have
// numeric ids.
vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import {
    fromV1Mock,
    mockPage,
    mockReply,
    orThrow,
} from '@placeos/ts-client/compat';
import {
    bookings,
    events,
    type Booking as StaffBooking,
} from '@placeos/ts-client/staff';
import { endOfYear } from 'date-fns';
import { MockProvider } from 'ng-mocks';

// Per-test overridable results for the staff operations beneath bookings.fn.
let booked_result: string[] = [];
let clash_result: string[] = [];

/** Id the mocked API gives to a new group container booking */
const GROUP_ID = '9001';

/** Booking data as the mocked staff API sends it. Test data has only some fields */
const staffBooking = (data: object) => data as unknown as StaffBooking;

/** Page of bookings for the mocked `bookings.query` */
const bookingPage = (list: object[]) =>
    mockPage({ data: list.map(staffBooking) });

/** Failed result of a staff operation with an HTTP status and a JSON body */
const httpFailure = (status: number, body: Record<string, string> = {}) => ({
    ok: false as const,
    error: {
        kind: 'http' as const,
        status,
        message: body['error'] ?? null,
        body,
        text: null,
    },
});

/**
 * Bookings sent to the create and update operations. Updates keep the id
 * of the booking.
 */
const savedBookings = (): Booking[] =>
    [
        ...vi.mocked(bookings.create).mock.calls.map(([input]) => input.body),
        ...vi.mocked(bookings.update).mock.calls.map(([input]) => ({
            ...input.body,
            id: `${input.id}`,
        })),
    ] as unknown as Booking[];

/** Bookings sent to the clashing-assets operation (findBookingClashes body). */
const clashBookings = (): Booking[] =>
    vi
        .mocked(bookings.clashingAssets)
        .mock.calls.map(([input]) => input.body) as unknown as Booking[];

describe('BookingFormService', () => {
    let spectator: SpectatorService<BookingFormService>;
    const settings_overrides = signal<Record<string, unknown>[]>([]);
    const createService = createServiceFactory({
        service: BookingFormService,
        providers: [
            MockProvider(Router, {
                navigate: vi.fn(),
                events: new Subject(),
            }),
            MockProvider(SettingsService, {
                get: vi.fn(),
                overrides: settings_overrides,
            }),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                waitUntilInitialised: () => Promise.resolve(),
                active_region: signal(null),
                active_building: signal({ id: 'bld-1' }),
                active_building_loaded: signal(true),
                regions: [],
                settings: [],
                building_list: signal([{ id: 'bld-1', parent_id: 'reg-1' }]),
                organisation: { id: 'org-1' },
                region: { id: 'reg-1' },
                building: { id: 'bld-1', parent_id: 'reg-1' },
                buildings: [{ id: 'bld-1', parent_id: 'reg-1' }],
                levelWithID: vi.fn((ids: string[]) =>
                    ids?.[0]
                        ? {
                              id: ids[0],
                              parent_id: 'bld-1',
                              map_id: 'map-lvl-1',
                          }
                        : null,
                ),
            } as any),
            MockProvider(Dialog, { open: vi.fn() }),
            MockProvider(PaymentsService, {
                checkout: vi.fn(async () => ({ status: 'cancelled' as const })),
                enabled: true,
            }),
            // Mock the asset state service so its async `resource()`/effects do
            // not run away when effects are flushed synchronously in tests.
            MockProvider(AssetStateService, {
                getOptions: vi.fn(() => ({ date: 0 })),
                setOptions: vi.fn(),
            }),
            MockProvider(CalendarService, {
                loadCalendars: vi.fn(),
            }),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        // Seed a concrete user so newForm()/loadForm() has stable creator data.
        setCurrentUser(
            new StaffUser({
                id: 'current-user',
                email: 'current.user@example.com',
                name: 'Current User',
            }),
        );
        booked_result = [];
        clash_result = [];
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
        vi.mocked(ts_client.users.show).mockImplementation(
            fromV1Mock(() => undefined, ['id', '...']),
        );
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [{ id: 'desk-1' }, { id: 'desk-1' }],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        // staff operations beneath the real bookings.fn functions.
        vi.mocked(bookings.query).mockResolvedValue(bookingPage([]));
        vi.mocked(bookings.booked).mockImplementation(async () =>
            mockPage({ data: [...booked_result], total: booked_result.length }),
        );
        vi.mocked(bookings.clashingAssets).mockImplementation(async () =>
            mockReply([...clash_result]),
        );
        vi.mocked(bookings.create).mockImplementation(async ({ body }) =>
            // Emulate the backend assigning an id to a newly-created group
            // container so children can reference it as their parent_id.
            mockReply(
                staffBooking(
                    !body?.id && body?.booking_type === 'group'
                        ? { ...body, id: GROUP_ID }
                        : body,
                ),
            ),
        );
        vi.mocked(bookings.update).mockImplementation(async ({ id, body }) =>
            mockReply(staffBooking({ ...body, id })),
        );
        vi.mocked(bookings.destroy).mockResolvedValue(mockReply(''));
        vi.mocked(events.deleteAttendee).mockResolvedValue(mockReply(''));
        spectator = createService();
        vi.spyOn(spectator.inject(SettingsService), 'get').mockImplementation(
            () => undefined,
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
        spectator?.service?.clearForm();
        sessionStorage.removeItem('PLACEOS.booking_form_filters');
    });

    it('should not make resource requests before booking data is consumed', () => {
        expect(ts_client.metadata.show).not.toHaveBeenCalled();
        expect(ts_client.metadata.childrenMetadata).not.toHaveBeenCalled();
    });

    it('should use the current form when listing available resources', async () => {
        const org = spectator.inject(OrganisationService) as any;
        org.active_region = signal({ id: 'reg-1' });
        org.regions = [];
        org.settings = [];
        (spectator.inject(SettingsService).overrides as any).set([{}, {}]);
        const desk = {
            id: 'desk-1',
            name: 'Desk 1',
            zone: { id: 'lvl-1', parent_id: 'bld-1' },
            features: [],
        };
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: { desks: { details: [desk] } },
                    zone: desk.zone,
                },
            ] as any),
        );
        (spectator.service as any)._resources_resource.set([desk]);
        (spectator.service as any)._booking_rules_resource.set({});
        (spectator.service as any)._available_resource.set([]);
        spectator.service.setOptions({ type: 'desk', zone_id: 'lvl-1' });
        spectator.service.model.update((form) => ({
            ...form,
            booking_type: 'desk',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            all_day: false,
            user: currentUser(),
        }));

        const resources = await spectator.service.listAvailableResources();

        expect(resources.map(({ id }) => id)).toEqual(['desk-1']);
    });

    it('should load desk resources from assets when enabled', async () => {
        vi.mocked(spectator.inject(SettingsService).get).mockImplementation(
            (key: string) => key === 'app.desks.use_assets',
        );
        const org = spectator.inject(OrganisationService) as any;
        org.levelsForBuilding = vi.fn(() => [{ id: 'lvl-1' }]);
        vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'desk-category', name: '_DESKS_' }],
            } as any),
        );
        vi.mocked(ts_client.asset_types.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'desk-type', name: '_DESKS_' }],
            } as any),
        );
        vi.mocked(ts_client.assets.query).mockResolvedValue(
            mockPage({
                data: [
                    {
                        id: 'asset-desk-1',
                        asset_type_id: 'desk-type',
                        zone_id: 'lvl-1',
                        identifier: 'Desk One',
                        map_id: 'desk-map-1',
                        bookable: true,
                        place_groups: ['engineering'],
                    },
                ],
            } as any),
        );

        const desks = await spectator.service.loadResourceList('desks');

        expect(desks).toEqual([
            expect.objectContaining({
                id: 'asset-desk-1',
                name: 'Desk One',
                map_id: 'desk-map-1',
                groups: ['engineering'],
            }),
        ]);
        expect(ts_client.metadata.childrenMetadata).not.toHaveBeenCalled();
    });

    it('should share an in-flight resource list load between callers', async () => {
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([]),
        );

        await Promise.all([
            spectator.service.loadResourceList('desks'),
            spectator.service.loadResourceList('desks'),
        ]);
        expect(ts_client.metadata.childrenMetadata).toHaveBeenCalledTimes(1);

        // A load after the first one settles gets fresh data
        await spectator.service.loadResourceList('desks');
        expect(ts_client.metadata.childrenMetadata).toHaveBeenCalledTimes(2);
    });

    it('should stop the form loads on release and not start them on clear', () => {
        const active = () => (spectator.service as any)._network_active();
        spectator.service.newForm('desk');
        expect(active()).toBe(true);

        spectator.service.releaseNetwork();
        spectator.service.clearForm();
        expect(active()).toBe(false);

        // A list call keeps the loads active until it resolves
        void spectator.service.listResources();
        spectator.service.releaseNetwork();
        expect(active()).toBe(true);
    });

    it('should not offer the list of the type before while a new type loads', async () => {
        spectator.service.newForm('desk');
        await spectator.service.listResources();
        expect(spectator.service.resources().length).toBeGreaterThan(0);

        // The parking list loads after the debounce. Desks are not parking.
        spectator.service.setOptions({ type: 'parking' });
        expect(spectator.service.resources()).toEqual([]);
        // Let the parking loads finish, so they do not run in the next tests
        await spectator.service.listAvailableResources();
        spectator.service.releaseNetwork();
    });

    it('should debounce identical booked resource queries', async () => {
        booked_result = ['desk-1'];
        const query = {
            period_start: 100,
            period_end: 200,
            type: 'desk' as const,
            zones: 'bld-1',
        };

        const requests = Promise.all([
            (spectator.service as any)._bookedResourceList(query, 42),
            (spectator.service as any)._bookedResourceList(query, 42),
        ]);

        // The underlying booked-resource query (bookedResourceList) is
        // debounced, so it must not run until the debounce window elapses.
        await new Promise((resolve) => setTimeout(resolve, 250));
        expect(bookings.booked).not.toHaveBeenCalled();
        const [first, second] = await requests;
        expect(first).toEqual(['desk-1']);
        expect(second).toEqual(['desk-1']);
        expect(bookings.booked).toHaveBeenCalledTimes(1);
        expect(bookings.booked).toHaveBeenCalledWith(
            expect.objectContaining({
                period_start: 100,
                period_end: 200,
                type: 'desk',
                zones: 'bld-1',
                limit: 200,
            }),
            expect.anything(),
        );
    });

    it('should report a failed resource list load until a reload succeeds', async () => {
        const previous_overrides = settings_overrides();
        settings_overrides.set([{}, {}]);
        vi.mocked(ts_client.metadata.childrenMetadata).mockRejectedValue(
            new Error('offline'),
        );
        spectator.service.newForm('desk');

        await spectator.service.listResources();
        expect(spectator.service.load_failed()).toBe(true);

        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([]),
        );
        spectator.service.reloadResources();
        for (let i = 0; i < 40 && spectator.service.load_failed(); i++) {
            TestBed.tick();
            await new Promise((resolve) => setTimeout(resolve, 25));
        }

        expect(spectator.service.load_failed()).toBe(false);
        // Stop the loads, so they do not run in the next tests
        spectator.service.releaseNetwork();
        settings_overrides.set(previous_overrides);
    });

    it('should keep form fields bound after storeForm even when cleanObject mutates in place', () => {
        // The real `cleanObject` mutates its argument in place. `storeForm`
        // must clone the live model before cleaning it, otherwise empty keys
        // (e.g. `asset_id: ''`) get deleted out of the signal-forms model,
        // orphaning `[formField]` bindings (`field() is not a function`).
        spectator.service.newForm('visitor');
        spectator.service.storeForm();

        const form = spectator.service.form;
        expect(typeof form.asset_id).toBe('function');
        expect(form.asset_id()).toBeDefined();
        // touching/validating must not throw an orphan-field error
        expect(() => form().markAsTouched()).not.toThrow();
        expect(() => form.asset_id().valid()).not.toThrow();
        expect('asset_id' in spectator.service.model()).toBe(true);
    });

    it('should not recursively clear the form when switching booking types', () => {
        sessionStorage.setItem('PLACEOS.booking_form', '{}');
        sessionStorage.setItem(
            'PLACEOS.booking_form_filters',
            JSON.stringify({ type: 'desk' }),
        );
        const clear_form = vi.spyOn(spectator.service, 'clearForm');

        spectator.service.newForm('visitor');

        expect(clear_form).not.toHaveBeenCalled();
        const stored_form = JSON.parse(
            sessionStorage.getItem('PLACEOS.booking_form') || '{}',
        );
        const stored_filters = JSON.parse(
            sessionStorage.getItem('PLACEOS.booking_form_filters') || '{}',
        );
        expect(stored_form).toHaveProperty('asset_id');
        expect(stored_filters.type).toBe('visitor');
        expect(spectator.service.options().type).toBe('visitor');
        expect(spectator.service.form.asset_id()).toBeDefined();
    });

    it('should use the current user as booking rule host when enabled', async () => {
        (spectator.inject(SettingsService).get as Mock).mockImplementation(
            (key: string) =>
                key === 'app.bookings.force_current_user_for_booking_rules'
                    ? true
                    : undefined,
        );
        const show_user = vi.fn(() => of({ email: 'other@example.com' }));
        vi.mocked(ts_client.users.show).mockImplementation(
            fromV1Mock(show_user as any, ['id', '...']),
        );

        const immediate_host = (spectator.service as any)._bookingRulesHost({
            email: 'other@example.com',
        });
        const loaded_host = await (
            spectator.service as any
        )._loadBookingRulesHost('other@example.com');

        expect(immediate_host.email).toBe(currentUser().email);
        expect(loaded_host.email).toBe(currentUser().email);
        expect(show_user).not.toHaveBeenCalled();
    });

    it('should use the all-day period for the booking window', () => {
        (spectator.inject(SettingsService).get as Mock).mockImplementation(
            (key: string) =>
                key === 'app.bookings.all_day_period'
                    ? { start: 8, end: 18 }
                    : undefined,
        );
        const date = new Date(2026, 8, 23, 13, 30).valueOf();

        expect(spectator.service.bookingWindow({ date, duration: 60 })).toEqual(
            { start: date, end: date + 60 * 60 * 1000 },
        );
        expect(
            spectator.service.bookingWindow({
                date,
                duration: 60,
                all_day: true,
            }),
        ).toEqual({
            start: new Date(2026, 8, 23, 8).valueOf(),
            end: new Date(2026, 8, 23, 18).valueOf(),
        });
    });

    it('should store form changes for the session and drop them on reset and clear', () => {
        const storedDate = () =>
            JSON.parse(sessionStorage.getItem('PLACEOS.booking_form') || '{}')
                .date;
        spectator.service.newForm('desk');
        // The form is stored on the reactive flush, not synchronously
        TestBed.tick();
        const form = spectator.service.form;
        const date = endOfYear(Date.now()).valueOf();
        spectator.service.model.update((m) => ({ ...m, date }));
        TestBed.tick();
        expect(storedDate()).toBe(date);

        spectator.service.resetForm();
        TestBed.tick();
        // Template bindings hold the form, so a reset must keep the object
        expect(spectator.service.form).toBe(form);
        expect(spectator.service.model().date).not.toBe(date);
        expect(storedDate()).not.toBe(date);

        spectator.service.model.update((m) => ({ ...m, date }));
        TestBed.tick();
        expect(storedDate()).toBe(date);
        spectator.service.clearForm();
        TestBed.tick();
        expect(spectator.service.model().date).not.toBe(date);
        expect(storedDate()).not.toBe(date);
    });

    it('should not refresh availability when the selected desk changes', async () => {
        vi.useFakeTimers();
        try {
            const form_value = (spectator.service as any)._form_value;
            form_value.set({
                date: Date.now(),
                duration: 60,
                resources: [],
                asset_id: '',
            });
            TestBed.tick();
            await vi.advanceTimersByTimeAsync(500);
            TestBed.tick();
            const availability_form = (spectator.service as any)
                ._form_value_debounced;
            const initial_value = availability_form.value();
            const desk = {
                id: 'desk-1',
                name: 'Desk 1',
                map_id: 'map-desk-1',
                zone: { id: 'level-1', parent_id: 'building-1' },
            };

            form_value.set({
                ...initial_value,
                resources: [desk],
                booking_asset: desk,
                asset_id: desk.id,
                asset_name: desk.name,
                map_id: desk.map_id,
                name: desk.name,
                description: desk.name,
                zones: [desk.zone.parent_id, desk.zone.id],
            });
            TestBed.tick();
            await vi.advanceTimersByTimeAsync(500);
            TestBed.tick();

            expect(availability_form.value()).toBe(initial_value);
        } finally {
            vi.useRealTimers();
        }
    });

    it('should not update asset options when form date and duration are unchanged', () => {
        const asset_state = spectator.inject(AssetStateService);
        spectator.service.newForm('desk');
        TestBed.tick();

        (asset_state.setOptions as Mock).mockClear();
        const { date, duration } = spectator.service.model();
        (
            asset_state.getOptions as MockedFunction<
                AssetStateService['getOptions']
            >
        ).mockReturnValue({ date, duration });
        spectator.service.model.update((m) => ({ ...m, date, duration }));
        TestBed.tick();

        expect(asset_state.setOptions).not.toHaveBeenCalled();
    });

    it('should not update asset options for unrelated form changes', () => {
        const asset_state = spectator.inject(AssetStateService);
        spectator.service.newForm('desk');
        TestBed.tick();

        (asset_state.setOptions as Mock).mockClear();
        spectator.service.model.update((m) => ({
            ...m,
            title: `${m.title} updated`,
        }));
        TestBed.tick();

        expect(asset_state.setOptions).not.toHaveBeenCalled();
    });

    it('should not update asset options for equivalent date objects', () => {
        const asset_state = spectator.inject(AssetStateService);
        spectator.service.newForm('desk');
        TestBed.tick();

        const { date, duration } = spectator.service.model();
        spectator.service.model.update((m) => ({
            ...m,
            date: new Date(date) as any,
        }));
        TestBed.tick();

        (asset_state.setOptions as Mock).mockClear();
        spectator.service.model.update((m) => ({
            ...m,
            date: new Date(date) as any,
            duration,
        }));
        TestBed.tick();

        expect(asset_state.setOptions).not.toHaveBeenCalled();
    });

    it('should allow reloading previous form details', () => {
        spectator.service.loadForm();
        expect(spectator.service.form).toBeTruthy();
        expect(spectator.service.model().title).toBe('Booking');
        sessionStorage.setItem('PLACEOS.booking_form', '{ "title": "Test" }');
        spectator.service.loadForm();
        expect(spectator.service.model().title).toBe('Test');
    });

    it('should list each feature of the loaded resources once in order', () => {
        (spectator.service as any)._resources_resource.set([
            { id: 'desk-1', features: ['wifi', 'monitor'] },
            { id: 'desk-2', features: ['monitor', 'adjustable'] },
            { id: 'desk-3' },
        ]);

        expect(spectator.service.features()).toEqual([
            'adjustable',
            'monitor',
            'wifi',
        ]);
    });

    it('should add and remove a feature filter without duplicates', () => {
        spectator.service.setFeature('wifi', true);
        spectator.service.setFeature('wifi', true);
        spectator.service.setFeature('monitor', true);
        expect(spectator.service.options().features).toEqual([
            'wifi',
            'monitor',
        ]);

        spectator.service.setFeature('wifi', false);
        spectator.service.setFeature('', true);
        expect(spectator.service.options().features).toEqual(['monitor']);
    });

    it('should list availability for an immediately updated booking window', async () => {
        settings_overrides.set([{}, {}]);
        try {
            spectator.service.newForm('desk');
            spectator.service.model.update((model) => ({
                ...model,
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }));

            const available = await spectator.service.listAvailableResources();

            expect(available.map((asset) => asset.id)).toEqual([
                'desk-1',
                'desk-1',
            ]);
        } finally {
            settings_overrides.set([]);
        }
    });

    it('should follow form updates while quick-book availability is loading', async () => {
        const metadata = await ts_client.metadata
            .childrenMetadata({ id: 'bld-1' })
            .then(orThrow);
        vi.mocked(ts_client.metadata.childrenMetadata).mockImplementation(
            fromV1Mock(async () => {
                await new Promise((resolve) => setTimeout(resolve, 800));
                return metadata;
            }, ['id', '...']),
        );
        settings_overrides.set([{}, {}]);
        try {
            spectator.service.newForm('desk');
            const request = spectator.service.listAvailableResources();
            TestBed.tick();
            await new Promise((resolve) => setTimeout(resolve, 100));
            spectator.service.model.update((model) => ({
                ...model,
                duration: 120,
            }));
            TestBed.tick();

            const available = await request;

            expect(available.map((asset) => asset.id)).toEqual([
                'desk-1',
                'desk-1',
            ]);
        } finally {
            settings_overrides.set([]);
        }
    });

    it('should wait for availability when org data reloads during the request', async () => {
        settings_overrides.set([{}, {}]);
        try {
            spectator.service.newForm('desk');
            const request = spectator.service.listAvailableResources();
            TestBed.tick();
            await spectator.service.listResources();
            // An org reload clears the overrides before the form debounce ends.
            settings_overrides.set([]);
            TestBed.tick();
            await new Promise((resolve) => setTimeout(resolve, 1200));
            settings_overrides.set([{}, {}]);
            TestBed.tick();

            const available = await request;

            expect(available.map((asset) => asset.id)).toEqual([
                'desk-1',
                'desk-1',
            ]);
        } finally {
            settings_overrides.set([]);
        }
    });

    it('should not load the booking rules again for the same buildings and type', async () => {
        settings_overrides.set([{}, {}]);
        try {
            const org = spectator.inject(OrganisationService) as any;
            const rules_requests = () =>
                vi
                    .mocked(ts_client.metadata.show)
                    .mock.calls.filter(
                        ([{ name }]) => name === 'desk_booking_rules',
                    );
            spectator.service.newForm('desk');
            await vi.waitFor(() => {
                TestBed.tick();
                expect(rules_requests()).toHaveLength(1);
            });
            expect(rules_requests()[0][1]).toEqual({
                signal: expect.any(AbortSignal),
            });

            // An org refresh sets a new list, and a form reset sets new
            // options, with the same values
            org.building_list.set([{ id: 'bld-1', parent_id: 'reg-1' }]);
            spectator.service.newForm('desk');
            TestBed.tick();
            await new Promise((resolve) => setTimeout(resolve, 400));
            TestBed.tick();

            expect(rules_requests()).toHaveLength(1);
        } finally {
            settings_overrides.set([]);
        }
    });

    it('should exclude window-booked AND recurring-clash desks', async () => {
        // desk-1 is booked in the first-instance window, desk-2 clashes with a
        // later recurrence instance. Enabling recurrence must exclude both, not
        // replace the window-booked query and let desk-1 re-appear.
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) =>
            key === 'app.desks.use_building_timezone' ? true : undefined,
        );
        (spectator.inject(OrganisationService).building as any).timezone =
            'America/New_York';
        booked_result = ['desk-1'];
        clash_result = ['desk-2'];
        const desks = ['desk-1', 'desk-2', 'desk-3'].map((id) => ({
            id,
            name: id,
            bookable: true,
            features: [],
            zone: { id: 'lvl-1', parent_id: 'bld-1' },
        }));
        // The recurring clash query reads the live form model (== `raw` in
        // production via the debounced value), so seed the recurrence there too.
        spectator.service.model.update((m) => ({
            ...m,
            date: new Date(2028, 5, 15, 15, 0, 0).valueOf(),
            duration: 60,
            timezone: 'Australia/Sydney',
            recurrence_type: 'daily',
            recurrence_interval: 1,
            recurrence_end: Math.floor(
                new Date(2028, 5, 18, 23, 59, 59).valueOf() / 1000,
            ),
        }));

        const available = await (
            spectator.service as any
        )._computeAvailableResources(
            { type: 'desk' },
            desks,
            {},
            {
                date: new Date(2028, 5, 15, 15, 0, 0).valueOf(),
                duration: 60,
                timezone: 'Australia/Sydney',
                recurrence_type: 'daily',
                recurrence_interval: 1,
                recurrence_end: Math.floor(
                    new Date(2028, 5, 18, 23, 59, 59).valueOf() / 1000,
                ),
            },
        );

        expect(bookings.booked).toHaveBeenCalled();
        const clash_booking = clashBookings()[0];
        expect(clash_booking.asset_ids).toEqual(['desk-1', 'desk-2', 'desk-3']);
        expect(clash_booking.recurrence_type).toBe('daily');
        expect(clash_booking.timezone).toBe('America/New_York');
        expect(available.map((_: any) => _.id)).toEqual(['desk-3']);
    });

    it('should list only bookable resources that match the features, levels, groups and favourites', async () => {
        setCurrentUser(
            new StaffUser({
                id: 'current-user',
                email: 'current.user@example.com',
                groups: ['eng'],
            }),
        );
        const desk = (id: string, extra: Record<string, unknown> = {}) => ({
            id,
            name: id,
            bookable: true,
            features: ['wifi', 'monitor'],
            zone: { id: 'lvl-1', parent_id: 'bld-1' },
            ...extra,
        });
        const desks = [
            desk('match', { groups: ['eng'] }),
            desk('open'),
            desk('booked'),
            desk('missing-feature', { features: ['wifi'] }),
            desk('other-level', {
                zone: { id: 'lvl-2', parent_id: 'bld-1' },
            }),
            desk('not-bookable', { bookable: false }),
            desk('other-group', { groups: ['sales'] }),
        ];
        booked_result = ['booked'];
        const raw = { date: Date.now() + 60 * 60 * 1000, duration: 60 };
        const available = (options: Record<string, unknown>) =>
            (spectator.service as any)
                ._computeAvailableResources(
                    {
                        type: 'desk',
                        features: ['monitor', 'wifi'],
                        zones: ['lvl-1'],
                        ...options,
                    },
                    desks,
                    {},
                    raw,
                )
                .then((list: { id: string }[]) => list.map((_) => _.id));

        await expect(available({})).resolves.toEqual(['match', 'open']);

        const favourites = settingSignal('favourite_desks', [], true);
        favourites.set(['open']);
        try {
            await expect(available({ show_fav: true })).resolves.toEqual([
                'open',
            ]);
        } finally {
            favourites.set([]);
        }
    });

    describe('confirmPost', () => {
        const confirmDialog = (reason?: string) => {
            const close = vi.fn();
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                componentInstance: {
                    event: reason ? of({ reason }) : new Subject(),
                    loading: { set: vi.fn() },
                },
                closed: of(undefined),
                close,
            } as any);
            return close;
        };

        it('should not post the booking when the user cancels', async () => {
            confirmDialog();
            const post = vi.spyOn(spectator.service, 'postForm');

            await expect(spectator.service.confirmPost()).rejects.toBe(
                'User cancelled',
            );
            expect(post).not.toHaveBeenCalled();
        });

        it('should post the group flow for a group and close the modal', async () => {
            const close = confirmDialog('done');
            const post = vi.spyOn(spectator.service, 'postForm');
            const post_group = vi
                .spyOn(spectator.service, 'postFormForGroup')
                .mockResolvedValue(undefined);
            spectator.service.setOptions({ type: 'desk', group: true });

            await spectator.service.confirmPost();

            expect(post_group).toHaveBeenCalledTimes(1);
            expect(post).not.toHaveBeenCalled();
            expect(close).toHaveBeenCalled();
        });

        it('should close the modal and rethrow when the post fails', async () => {
            const close = confirmDialog('done');
            vi.spyOn(spectator.service, 'postForm').mockRejectedValue(
                'Desk is taken',
            );

            await expect(spectator.service.confirmPost()).rejects.toBe(
                'Desk is taken',
            );
            expect(close).toHaveBeenCalled();
        });
    });

    it.each([
        ['checked-out', { checked_out_at: 1 }],
        ['cancelled', { status: 'cancelled' as const }],
    ])(
        'should allow a visitor booking after an overlapping visit is %s',
        async (_, ended_state) => {
            const date = Date.now() + 60 * 60 * 1000;
            vi.mocked(bookings.query).mockResolvedValue(
                bookingPage([
                    {
                        id: 'ended-visit',
                        booking_type: 'visitor',
                        asset_id: 'visitor@example.com',
                        user_email: currentUser().email,
                        booking_start: Math.floor(date / 1000),
                        booking_end: Math.floor((date + 30 * 60 * 1000) / 1000),
                        ...ended_state,
                    },
                ]),
            );

            await expect(
                (spectator.service as any)._checkResourceAvailable(
                    {
                        asset_id: 'visitor@example.com',
                        date: date + 20 * 60 * 1000,
                        duration: 30,
                        user_email: currentUser().email,
                    },
                    'visitor',
                ),
            ).resolves.toBe(true);
        },
    );

    it('should reject a visitor booking that overlaps an active visit', async () => {
        const date = Date.now() + 60 * 60 * 1000;
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([
                {
                    id: 'active-visit',
                    booking_type: 'visitor',
                    asset_id: 'visitor@example.com',
                    user_email: currentUser().email,
                    booking_start: Math.floor(date / 1000),
                    booking_end: Math.floor((date + 30 * 60 * 1000) / 1000),
                    status: 'approved',
                },
            ]),
        );

        await expect(
            (spectator.service as any)._checkResourceAvailable(
                {
                    asset_id: 'visitor@example.com',
                    date: date + 20 * 60 * 1000,
                    duration: 30,
                    user_email: currentUser().email,
                },
                'visitor',
            ),
        ).rejects.toBeTruthy();
    });

    it('should clear form on navigation away from form', () => {
        const spy = vi.spyOn(spectator.service, 'clearForm');
        expect(spectator.service.clearForm).not.toHaveBeenCalled();
        const router = spectator.inject(Router);
        (router.events as any).next(
            new NavigationEnd(1, '/book/desks/form', '/book/desks/form'),
        );
        expect(spectator.service.clearForm).not.toHaveBeenCalled();
        (router.events as any).next(
            new NavigationEnd(1, '/schedule', '/schedule'),
        );
        expect(spectator.service.clearForm).toHaveBeenCalled();
        spy.mockRestore();
    });

    it('should clear form on a visit to the landing page', () => {
        const spy = vi.spyOn(spectator.service, 'clearForm');
        const router = spectator.inject(Router);
        (router.events as any).next(
            new NavigationEnd(1, '/landing', '/landing'),
        );
        expect(spy).toHaveBeenCalled();
        spy.mockRestore();
    });

    it('should show user friendly names for invalid form fields', async () => {
        spectator.service.newForm('desk');
        spectator.service.model.update((m) => ({ ...m, asset_id: '' }));
        const error = `${await spectator.service
            .postForm()
            .catch((err) => err)}`;
        expect(error === 'FORM.INVALID_FIELDS' || error.includes('Desk')).toBe(
            true,
        );
        expect(error).not.toContain('asset_id');
    });

    it('should keep past start time when loading an in-progress booking for edit', () => {
        vi.useFakeTimers();
        const booking_date = Date.now() - 10 * 60 * 1000;
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9009',
                booking_type: 'visitor',
                date: booking_date,
                duration: 60,
                asset_id: 'visitor@example.com',
            }),
        );
        vi.runAllTimers();

        expect(spectator.service.model().date).toBe(booking_date);
        vi.useRealTimers();
    });

    it('should use parking booking hours when creating a new parking form', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 2, 20, 18, 15, 0));
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (
                key === 'app.parkings.bookable_hours' ||
                key === 'app.parking.bookable_hours' ||
                key === 'app.bookings.bookable_hours'
            ) {
                return { start: 8, end: 17 };
            }
            return undefined;
        });

        spectator.service.newForm('parking');

        expect(spectator.service.model().date).toBe(
            new Date(2026, 2, 21, 8, 0, 0, 0).valueOf(),
        );
        vi.useRealTimers();
    });

    it('should not overwrite date and duration changed before delayed form sync runs', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 2, 20, 9, 0, 0));

        spectator.service.newForm('parking');
        spectator.service.model.update((m) => ({
            ...m,
            date: new Date(2026, 2, 21, 8, 0, 0).valueOf(),
            duration: 240,
        }));

        vi.runAllTimers();

        expect(spectator.service.model().date).toBe(
            new Date(2026, 2, 21, 8, 0, 0).valueOf(),
        );
        expect(spectator.service.model().duration).toBe(240);
        vi.useRealTimers();
    });

    describe('configured default duration', () => {
        beforeEach(() => {
            vi.useFakeTimers();
            vi.setSystemTime(new Date(2026, 9, 15, 9, 0));
            const get = spectator.inject(SettingsService).get as Mock;
            get.mockImplementation((key: string) =>
                key === 'app.desks.default_duration' ? 90 : undefined,
            );
        });

        afterEach(() => vi.useRealTimers());

        it('starts a new form with the configured default duration', () => {
            spectator.service.newForm('desk');
            vi.runAllTimers();
            TestBed.tick();

            const { date, duration, date_end } = spectator.service.model();
            expect(duration).toBe(90);
            expect(date_end).toBe(date + 90 * 60 * 1000);
        });

        it.each([
            ['default_duration', 120, 'duration'],
            ['all_day_default', true, 'all_day'],
        ] as const)(
            'falls back to app.bookings.%s',
            (setting, value, field) => {
                const get = spectator.inject(SettingsService).get as Mock;
                get.mockImplementation((key: string) =>
                    key === `app.bookings.${setting}` ? value : undefined,
                );

                spectator.service.newForm('desk');
                vi.runAllTimers();
                TestBed.tick();

                expect(spectator.service.model()[field]).toBe(value);
            },
        );

        it('keeps a duration the user chose over the default', () => {
            const node = spectator.service.form.duration();
            node.value.set(120);
            node.markAsDirty();
            TestBed.tick();

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');
            vi.runAllTimers();
            TestBed.tick();

            expect(spectator.service.model().duration).toBe(120);
        });

        it('keeps the duration of an existing booking', () => {
            spectator.service.newForm(
                'desk',
                new Booking({
                    id: '9009',
                    booking_type: 'desk',
                    date: new Date(2026, 9, 16, 9, 0).valueOf(),
                    duration: 45,
                }),
            );
            vi.runAllTimers();
            TestBed.tick();

            expect(spectator.service.model().duration).toBe(45);
        });
    });

    it('should align loaded draft bookings to the start of bookable hours', () => {
        vi.useFakeTimers();
        // Set system time well before the draft date so it is not considered
        // past and snapped to "now" by the form time sync.
        vi.setSystemTime(new Date(2028, 5, 14, 6, 0, 0, 0));
        const draft_date = new Date(2028, 5, 15, 0, 0, 0, 0).valueOf();
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.bookable_hours') {
                return { start: 8, end: 17 };
            }
            return undefined;
        });
        sessionStorage.setItem(
            'PLACEOS.booking_form',
            JSON.stringify({
                booking_type: 'desk',
                date: draft_date,
                duration: 60,
                title: 'Desk booking',
            }),
        );

        spectator.service.setOptions({ type: 'desk' });
        spectator.service.loadForm();
        vi.runAllTimers();

        expect(spectator.service.model().date).toBe(
            new Date(2028, 5, 15, 8, 0, 0, 0).valueOf(),
        );
        vi.useRealTimers();
    });

    it('should move same-day after-hours drafts to the next bookable day', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2028, 5, 15, 18, 15, 0, 0));
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.bookable_hours') {
                return { start: 8, end: 17 };
            }
            return undefined;
        });
        sessionStorage.setItem(
            'PLACEOS.booking_form',
            JSON.stringify({
                booking_type: 'desk',
                date: new Date(2028, 5, 15, 18, 15, 0, 0).valueOf(),
                duration: 60,
                title: 'Desk booking',
            }),
        );

        spectator.service.setOptions({ type: 'desk' });
        spectator.service.loadForm();
        vi.runAllTimers();

        expect(spectator.service.model().date).toBe(
            new Date(2028, 5, 16, 8, 0, 0, 0).valueOf(),
        );
        vi.useRealTimers();
    });

    it('should store visitor_name in extension data when saving visitor bookings', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'visitor',
            new Booking({
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'visitor@example.com',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'visitor',
            asset_id: 'visitor@example.com',
            asset_name: 'Visitor One',
            title: 'Vendor Interview',
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect(
            (savedBookings()[0] as Booking).extension_data.visitor_name,
        ).toBe('Visitor One');
        expect((savedBookings()[0] as Booking).description).toBe(
            'Vendor Interview',
        );
    });

    it('should post the flow type when the form has no booking type', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm('desk');
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: ' ',
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect((savedBookings()[0] as Booking).booking_type).toBe('desk');
    });

    describe('with payments', () => {
        const payment = { id: 'pay-1', status: 'authorized' };
        let payments: Record<string, Mock>;

        const newDeskForm = () => {
            spectator.service.newForm('desk');
            spectator.service.model.update((m) => ({
                ...m,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }));
        };

        beforeEach(() => {
            payments = {
                checkout: vi.fn(async () => ({ status: 'paid', payment })),
                capture: vi.fn(async () => payment),
                release: vi.fn(async (_: unknown, e: unknown) => e),
            };
            Object.assign(spectator.inject(PaymentsService), payments, {
                can_checkout: true,
            });
        });

        it('should save the payment ID and capture the payment after the save', async () => {
            // The backend gives the new booking its ID
            vi.mocked(bookings.create).mockImplementation(async ({ body }) =>
                mockReply(staffBooking({ ...body, id: 'booking-new' })),
            );
            newDeskForm();
            await spectator.service.postForm(true);

            expect(payments.checkout.mock.calls[0][0].items).toEqual([
                expect.objectContaining({
                    resource_type: 'desk',
                    resource_id: 'desk-1',
                    duration: 60,
                }),
            ]);
            expect(savedBookings()[0].extension_data.payment_id).toBe('pay-1');
            expect(payments.capture).toHaveBeenCalledWith(payment, {
                type: 'booking',
                id: 'booking-new',
            });
            expect(payments.release).not.toHaveBeenCalled();
        });

        it('should release the payment when the booking fails to save', async () => {
            vi.mocked(bookings.create).mockResolvedValue(
                httpFailure(500, { error: 'Server error' }),
            );
            newDeskForm();

            await expect(spectator.service.postForm(true)).rejects.toBeTruthy();

            expect(payments.release).toHaveBeenCalledWith(
                payment,
                expect.anything(),
            );
            expect(payments.capture).not.toHaveBeenCalled();
        });

        it('should show the payment ID in place of the save error when the release fails', async () => {
            vi.mocked(bookings.create).mockResolvedValue(
                httpFailure(500, { error: 'Server error' }),
            );
            payments.release.mockResolvedValue('PAYMENTS.RELEASE_FAILED');
            newDeskForm();

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'PAYMENTS.RELEASE_FAILED',
            );
        });

        it('should not save the booking when the user cancels the payment', async () => {
            payments.checkout.mockResolvedValue({ status: 'cancelled' });
            newDeskForm();

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'PAYMENTS.PAYMENT_CANCELLED',
            );

            expect(savedBookings().length).toBe(0);
        });

        it('should not ask for a payment for a group booking', async () => {
            newDeskForm();
            spectator.service.setOptions({ group: true });

            await spectator.service.postForm(true);

            expect(payments.checkout).not.toHaveBeenCalled();
            expect(savedBookings().length).toBe(1);
        });
    });

    it('should keep an untyped stored booking when the flow loads it', () => {
        sessionStorage.setItem(
            'PLACEOS.booking_form',
            JSON.stringify({
                id: 'untyped-1',
                booking_type: ' ',
                asset_id: 'desk-1',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }),
        );

        spectator.service.loadForm('desk');

        expect(spectator.service.model().id).toBe('untyped-1');
        expect(spectator.service.model().booking_type).toBe('desk');
    });

    it('should validate an untyped parking form as parking', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        const require_plate_number = settingSignal(
            'parking.require_plate_number',
            false,
        );
        require_plate_number.set(true);
        try {
            spectator.service.newForm('parking');
            spectator.service.model.update((m) => ({
                ...m,
                asset_id: 'parking-1',
                asset_name: 'Parking 1',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }));

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'FORM.INVALID_FIELDS',
            );
            expect(savedBookings().length).toBe(0);
        } finally {
            require_plate_number.set(false);
        }
    });

    it('should keep an untyped booking when it is opened for editing', () => {
        spectator.service.newForm(
            'desk',
            new Booking({
                id: 'untyped-1',
                asset_id: 'desk-1',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }),
        );

        expect(spectator.service.model().id).toBe('untyped-1');
        expect(spectator.service.model().booking_type).toBe('desk');
    });

    it('should leave approval to the backend for a standard user when approval is skipped', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        (spectator.inject(SettingsService).get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.no_approval' || undefined,
        );
        spectator.service.newForm('desk');
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
        }));

        await spectator.service.postForm(true);

        expect((savedBookings()[0] as Booking).approved).toBe(false);
    });

    it('should send approved for a support user when approval is skipped', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        (spectator.inject(SettingsService).get as Mock).mockImplementation(
            (key: string) => key === 'app.bookings.no_approval' || undefined,
        );
        setCurrentUser(
            new StaffUser({
                id: 'support-user',
                email: 'support.user@example.com',
                name: 'Support User',
                groups: ['placeos_support'],
            }),
        );
        spectator.service.newForm('desk');
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
        }));

        await spectator.service.postForm(true);

        expect((savedBookings()[0] as Booking).approved).toBe(true);
    });

    it('should keep the host when editing a delegated visitor booking', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9005',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'visitor@example.com',
                asset_name: 'Visitor One',
                user_id: 'host-user',
                user_email: 'host@example.com',
                user_name: 'Host User',
                booked_by_id: 'current-user',
                booked_by_email: 'current.user@example.com',
                booked_by_name: 'Current User',
            }),
        );

        expect(spectator.service.model().user?.email).toBe('host@example.com');

        spectator.service.model.update((m) => ({ ...m, title: 'Updated' }));
        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect((savedBookings()[0] as Booking).user_email).toBe(
            'host@example.com',
        );
        expect((savedBookings()[0] as Booking).user_name).toBe('Host User');
    });

    it('should keep the visitor email after edit form effects settle', () => {
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9015',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'visitor@example.com',
                asset_name: 'Visitor One',
            }),
        );

        TestBed.flushEffects();

        expect(spectator.service.model().asset_id).toBe('visitor@example.com');
        expect(spectator.service.form.asset_id().valid()).toBe(true);
    });

    it('should update the host identity when editing a delegated visitor booking', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9005',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'visitor@example.com',
                asset_name: 'Visitor One',
                user_id: 'old-host',
                user_email: 'old.host@example.com',
                user_name: 'Old Host',
                booked_by_id: 'current-user',
                booked_by_email: 'current.user@example.com',
                booked_by_name: 'Current User',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: new User({
                id: 'new-host',
                email: 'new.host@example.com',
                name: 'New Host',
            }),
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect(savedBookings()[0]).toEqual(
            expect.objectContaining({
                user_id: 'new-host',
                user_email: 'new.host@example.com',
                user_name: 'New Host',
            }),
        );
    });

    it('should store the parking request user groups in extension data', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'parking',
            new Booking({
                booking_type: 'parking',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'unallocated-parking',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'parking',
            asset_id: 'unallocated-parking',
            asset_name: 'Parking Request',
            title: 'Parking Request',
            user: {
                email: 'driver@example.com',
                name: 'Driver One',
                groups: ['PlaceOS P1 Parking', 'After Hours Parking'],
            } as any,
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect(
            (savedBookings()[0] as Booking).extension_data.user_groups,
        ).toEqual(['PlaceOS P1 Parking', 'After Hours Parking']);
    });

    it('should only save form fields from booking extension data', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'parking',
            new Booking({
                booking_type: 'parking',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'unallocated-parking',
                extension_data: {
                    notes: 'Needs access',
                    p2_document_names: ['Permit.pdf'],
                    attachments: ['https://example.com/permit.pdf'],
                    cost_code: 'CC-123',
                    resources: [{ id: 'resource-1' }],
                    level: { id: 'lvl-1' },
                },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'parking',
            asset_id: 'unallocated-parking',
            asset_name: 'Parking Request',
            title: 'Parking Request',
            cost_code: 'CC-123',
            p2_document_names: ['Permit.pdf'],
            resources: [{ id: 'resource-1' }],
            level: { id: 'lvl-1' },
            extension_data: {
                notes: 'Needs access',
                p2_document_names: ['Permit.pdf'],
                attachments: ['https://example.com/permit.pdf'],
                cost_code: 'CC-123',
                resources: [{ id: 'resource-1' }],
                assets: [{ id: 'asset-1' }],
                level: { id: 'lvl-1' },
            },
        }));

        await spectator.service.postForm(true);

        const extension_data = (savedBookings()[0] as Booking).extension_data;
        expect(savedBookings().length).toBe(1);
        expect(extension_data.notes).toBe('Needs access');
        expect(extension_data.attachments).toEqual([
            'https://example.com/permit.pdf',
            'Permit.pdf',
        ]);
        expect(extension_data.p2_document_names).toBeUndefined();
        expect(extension_data.cost_code).toBeUndefined();
        expect(extension_data.resources).toBeUndefined();
        expect(extension_data.assets).toEqual([]);
        expect(extension_data.level).toBeUndefined();
    });

    it('should recompute parking request start and end when stale booking fields are present', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;

        const date = new Date(2027, 2, 20, 22, 0, 0, 0).valueOf();
        spectator.service.newForm('parking');
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'parking',
            asset_id: 'unallocated-parking',
            asset_name: 'Parking Request',
            title: 'Parking Request',
            date,
            date_end: date + 8 * 60 * 60 * 1000,
            duration: 8 * 60,
            booking_start: 2,
            booking_end: 1,
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect(savedBookings()[0]).toMatchObject({
            booking_start: Math.floor(date / 1000),
            booking_end: Math.floor((date + 8 * 60 * 60 * 1000) / 1000),
        });
    });

    it('should not post parking requests with a non-positive duration', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;

        spectator.service.newForm('parking');
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'parking',
            asset_id: 'unallocated-parking',
            asset_name: 'Parking Request',
            title: 'Parking Request',
            date: new Date(2027, 2, 20, 22, 0, 0, 0).valueOf(),
            duration: 0,
        }));

        await expect(spectator.service.postForm(true)).rejects.toBe(
            'FORM.INVALID_FIELDS',
        );
        expect(savedBookings().length).toBe(0);
    });

    it('should point favourite desks saved with old desk ids at the desk assets', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'favourite_desks'
                ? ['desk-1', 'asset-2', 'desk-elsewhere']
                : undefined,
        );
        const save = vi
            .spyOn(settings, 'saveUserSetting')
            .mockImplementation(() => undefined);

        (spectator.service as any)._migrateFavouriteDesks([
            { id: 'asset-1', map_id: 'desk-1' },
            { id: 'asset-2', map_id: 'desk-2' },
        ]);
        expect(save).toHaveBeenCalledWith('favourite_desks', [
            'asset-1',
            'asset-2',
            'desk-elsewhere',
        ]);

        // nothing is saved when the favourites already use asset ids
        save.mockClear();
        (spectator.service as any)._migrateFavouriteDesks([
            { id: 'asset-2', map_id: 'desk-2' },
        ]);
        expect(save).not.toHaveBeenCalled();
    });

    it('should point favourite desks saved with old desk ids in place_id at the desk assets', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'favourite_desks' ? ['desk-old'] : undefined,
        );
        const save = vi
            .spyOn(settings, 'saveUserSetting')
            .mockImplementation(() => undefined);

        (spectator.service as any)._migrateFavouriteDesks([
            { id: 'asset-1', map_id: 'map-1', place_id: 'desk-old' },
        ]);
        expect(save).toHaveBeenCalledWith('favourite_desks', ['asset-1']);
    });

    it('should not collapse overnight parking request duration to zero against parking bookable hours', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (
                key === 'app.parkings.bookable_hours' ||
                key === 'app.parking.bookable_hours'
            ) {
                return { start: 7, end: 17 };
            }
            return undefined;
        });

        const date = new Date(2027, 2, 20, 22, 0, 0, 0).valueOf();
        spectator.service.newForm('parking');
        spectator.service.applyDurationSettings();
        spectator.service.model.update((m) => ({
            ...m,
            booking_type: 'parking',
            asset_id: 'unallocated-parking',
            asset_name: 'Parking Request',
            title: 'Parking Request',
            date,
            date_end: date + 8 * 60 * 60 * 1000,
            duration: 8 * 60,
        }));
        TestBed.tick();

        expect(spectator.service.model().duration).toBeGreaterThan(0);
        expect(spectator.service.model().date_end).toBeGreaterThan(
            spectator.service.model().date,
        );
        expect(spectator.service.form.duration().valid()).toBe(true);
    });

    it('should block self desk bookings when the user has an assigned desk', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'deny';
            }
            return undefined;
        });
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [
                                {
                                    id: 'assigned-desk',
                                    assigned_to: currentUser().email,
                                },
                            ],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await expect(spectator.service.postForm(true)).rejects.toBe(
            'You have an assigned desk and cannot book another desk.',
        );
        expect(savedBookings().length).toBe(0);
    });

    it('should allow desk bookings for other users when the current user has an assigned desk', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'other_only';
            }
            return undefined;
        });
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [
                                {
                                    id: 'assigned-desk',
                                    assigned_to: currentUser().email,
                                },
                            ],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: {
                email: 'other.user@example.com',
                name: 'Other User',
                id: 'other-user',
            } as any,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect((savedBookings()[0] as Booking).user_email).toBe(
            'other.user@example.com',
        );
    });

    it.each([false, true])(
        'should block desk bookings for other users who have an assigned desk (ignore_check: %s)',
        async (ignore_check) => {
            const get = spectator.inject(SettingsService).get as Mock;
            (spectator.inject(PaymentsService) as any).enabled = false;
            get.mockImplementation((key: string) => {
                if (key === 'app.desks.assigned_resource_booking') {
                    return 'other_only';
                }
                return undefined;
            });
            vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
                mockReply([
                    {
                        metadata: {
                            desks: {
                                details: [
                                    {
                                        id: 'assigned-desk',
                                        assigned_to: 'other.user@example.com',
                                    },
                                ],
                            },
                        },
                        zone: { id: 'lvl-1' },
                    },
                ] as any),
            );
            spectator.service.newForm(
                'desk',
                new Booking({
                    booking_type: 'desk',
                    date: Date.now() + 60 * 60 * 1000,
                    duration: 60,
                    asset_id: 'desk-1',
                }),
            );
            spectator.service.model.update((m) => ({
                ...m,
                user: {
                    email: 'other.user@example.com',
                    name: 'Other User',
                    id: 'other-user',
                } as any,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                resources: [
                    {
                        id: 'desk-1',
                        name: 'Desk 1',
                        zone: { id: 'lvl-1', parent_id: 'bld-1' },
                        features: [],
                    },
                ],
            }));

            await expect(spectator.service.postForm(ignore_check)).rejects.toBe(
                'This user has an assigned desk and cannot book another desk.',
            );
            expect(savedBookings().length).toBe(0);
        },
    );

    it('should block self desk bookings by default when the user has an assigned desk', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [
                                {
                                    id: 'assigned-desk',
                                    assigned_to: currentUser().email,
                                },
                            ],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await expect(spectator.service.postForm(true)).rejects.toBe(
            'You have an assigned desk and cannot book another desk.',
        );
        expect(savedBookings().length).toBe(0);
    });

    it('should allow self desk bookings for users with an assigned desk when the setting is enabled', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'allow';
            }
            return undefined;
        });
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [
                                {
                                    id: 'assigned-desk',
                                    assigned_to: currentUser().email,
                                },
                            ],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
    });

    it('should resolve assigned-resource booking from desk settings regardless of the active flow type', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'allow';
            }
            return undefined;
        });
        // Simulate another flow (e.g. parking) being active on the shared
        // singleton. The desk allowance must remain stable so the reserved-desk
        // block does not appear intermittently.
        spectator.service.newForm('parking');
        expect(spectator.service.assignedResourceBooking('desk')).toBe('allow');
        spectator.service.newForm('desk');
        expect(spectator.service.assignedResourceBooking('desk')).toBe('allow');
    });

    it('should treat an unknown assigned-resource booking setting as other only', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'block';
            }
            return undefined;
        });
        expect(spectator.service.assignedResourceBooking('desk')).toBe(
            'other_only',
        );
    });

    it('should resolve assigned-resource booking independently for each resource type', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.parking.assigned_resource_booking') {
                return 'deny';
            }
            return undefined;
        });
        expect(spectator.service.assignedResourceBooking('parking')).toBe(
            'deny',
        );
        expect(spectator.service.assignedResourceBooking('desk')).toBe(
            'other_only',
        );
        expect(spectator.service.assignedResourceBooking('locker')).toBe(
            'other_only',
        );
    });

    it('should fall back to booking-level assigned-resource settings for any resource type', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) => {
            if (key === 'app.bookings.assigned_resource_booking') {
                return 'deny';
            }
            return undefined;
        });
        expect(spectator.service.assignedResourceBooking('desk')).toBe('deny');
        expect(spectator.service.assignedResourceBooking('parking')).toBe(
            'deny',
        );
        expect(spectator.service.assignedResourceBooking('locker')).toBe(
            'deny',
        );
    });

    it('should block bookings for a user with an assigned booking even when the daily limit is higher', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'other_only';
            }
            if (key === 'app.bookings.allowed_daily_desk_count') return 3;
            return undefined;
        });
        // Permanent allocations are stored as bookings tagged `is_assigned`,
        // and can exist without a matching `assigned_to` in desk metadata.
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([
                {
                    id: '9011',
                    type: 'desk',
                    asset_id: 'assigned-desk',
                    user_email: 'other.user@example.com',
                    extension_data: { is_assigned: true },
                },
            ]),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: {
                email: 'other.user@example.com',
                name: 'Other User',
                id: 'other-user',
            } as any,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await expect(spectator.service.postForm()).rejects.toBe(
            'This user has an assigned desk and cannot book another desk.',
        );
        expect(savedBookings().length).toBe(0);
    });

    it('should allow bookings alongside an assigned booking when assigned resource booking is allowed', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') return 'allow';
            if (key === 'app.bookings.allowed_daily_desk_count') return 3;
            return undefined;
        });
        vi.mocked(ts_client.users.show).mockImplementation(
            fromV1Mock(
                () =>
                    Promise.resolve({ email: 'other.user@example.com' }) as any,
                ['id', '...'],
            ),
        );
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([
                {
                    id: '9011',
                    type: 'desk',
                    asset_id: 'assigned-desk',
                    user_email: 'other.user@example.com',
                    extension_data: { is_assigned: true },
                },
            ]),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: {
                email: 'other.user@example.com',
                name: 'Other User',
                id: 'other-user',
            } as any,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [],
        }));

        await spectator.service.postForm();

        expect(savedBookings().length).toBe(1);
    });

    it('should allow desk bookings for others when self-booking is prevented for reserved-desk users', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        (spectator.inject(PaymentsService) as any).enabled = false;
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.assigned_resource_booking') {
                return 'other_only';
            }
            return undefined;
        });
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            mockReply([
                {
                    metadata: {
                        desks: {
                            details: [
                                {
                                    id: 'assigned-desk',
                                    assigned_to: currentUser().email,
                                },
                            ],
                        },
                    },
                    zone: { id: 'lvl-1' },
                },
            ] as any),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: {
                email: 'other.user@example.com',
                name: 'Other User',
                id: 'other-user',
            } as any,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            resources: [
                {
                    id: 'desk-1',
                    name: 'Desk 1',
                    zone: { id: 'lvl-1', parent_id: 'bld-1' },
                    features: [],
                },
            ],
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect((savedBookings()[0] as Booking).user_email).toBe(
            'other.user@example.com',
        );
    });

    it('should clear saved host changes after a permission error', async () => {
        const current_user = currentUser();
        (spectator.inject(PaymentsService) as any).enabled = false;
        // Reject the create call to simulate a 403.
        vi.mocked(bookings.create).mockResolvedValue(
            httpFailure(403, { error: 'Forbidden' }),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            user: {
                email: 'unauthorised.user@example.com',
                name: 'Unauthorised User',
                id: 'unauthorised-user',
            } as any,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
        }));

        await expect(spectator.service.postForm(true)).rejects.toMatchObject({
            message: 'Forbidden',
            status: 403,
        });

        const saved_form = JSON.parse(
            sessionStorage.getItem('PLACEOS.booking_form'),
        );
        expect(saved_form.user_email).toBe(current_user.email);
        expect(saved_form.user.email).toBe(current_user.email);
        expect(spectator.service.model().user_email).toBe(current_user.email);
    });

    it('should keep the selected desk in the form when the save fails', async () => {
        // The confirm sheet reads `booking_asset` when the user tries again
        vi.mocked(bookings.create).mockResolvedValue(
            httpFailure(504, { error: 'Gateway Timeout' }),
        );
        spectator.service.newForm('desk');
        const desk = { id: 'desk-1', name: 'Desk 1', zones: ['lvl-1'] };
        spectator.service.model.update((m) => ({
            ...m,
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            asset_id: desk.id,
            asset_name: desk.name,
            booking_asset: desk,
        }));

        await expect(spectator.service.postForm(true)).rejects.toMatchObject({
            status: 504,
        });

        expect(spectator.service.model().booking_asset).toEqual(desk);
    });

    it('should keep the explanation of the server when a save fails', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        // The server explains the failure in `message`, not `error`
        vi.mocked(bookings.create).mockResolvedValue(
            httpFailure(409, { message: 'Desk already booked' }),
        );
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
            }),
        );

        await expect(spectator.service.postForm(true)).rejects.toEqual({
            message: 'Desk already booked',
            status: 409,
        });
    });

    it('should post current-day all-day bookings from the all-day period start', async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 2, 20, 10, 2, 0, 0));
        try {
            const get = spectator.inject(SettingsService).get as Mock;
            (spectator.inject(PaymentsService) as any).enabled = false;
            get.mockImplementation((key: string) => {
                if (key === 'app.bookings.all_day_period') {
                    return { start: 9, end: 17 };
                }
                return undefined;
            });

            spectator.service.newForm('desk');
            spectator.service.model.update((m) => ({
                ...m,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                date: new Date(2026, 2, 20, 8, 0, 0, 0).valueOf(),
            }));
            spectator.service.model.update((m) => ({ ...m, all_day: true }));

            await spectator.service.postForm(true);

            expect(savedBookings().length).toBe(1);
            expect(savedBookings()[0]).toMatchObject({
                all_day: true,
                booking_start: Math.floor(
                    new Date(2026, 2, 20, 9, 0, 0, 0).valueOf() / 1000,
                ),
                booking_end: Math.floor(
                    new Date(2026, 2, 20, 17, 0, 0, 0).valueOf() / 1000,
                ),
            });
        } finally {
            vi.useRealTimers();
        }
    });

    it('should use the building timezone for recurring clash checks and saving', async () => {
        const get = spectator.inject(SettingsService).get as Mock;
        get.mockImplementation((key: string) =>
            key === 'app.desks.use_building_timezone' ? true : undefined,
        );
        (spectator.inject(OrganisationService).building as any).timezone =
            'America/New_York';
        (spectator.inject(PaymentsService) as any).enabled = false;
        const date = Date.now() + 24 * 60 * 60 * 1000;
        const desk = {
            id: 'desk-1',
            name: 'Desk 1',
            zone: { id: 'lvl-1', parent_id: 'bld-1' },
            features: [],
        };
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date,
                duration: 60,
                asset_id: desk.id,
                timezone: 'Australia/Sydney',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: desk.id,
            asset_name: desk.name,
            resources: [desk],
            recurrence_type: 'daily',
            recurrence_interval: 1,
            recurrence_end: Math.floor((date + 7 * 24 * 60 * 60 * 1000) / 1000),
        }));
        vi.spyOn(
            spectator.service as any,
            '_checkResourceRules',
        ).mockResolvedValue(true);

        await spectator.service.postForm(false, false);

        expect(clashBookings()).toHaveLength(1);
        expect(clashBookings()[0].timezone).toBe('America/New_York');
        expect(savedBookings()).toHaveLength(1);
        expect(savedBookings()[0].timezone).toBe('America/New_York');
    });

    it('should assign unique desks when posting desk group bookings', async () => {
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-3',
                map_id: 'map-3',
                name: 'Desk 3',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1], desk_list[2]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const saved_desks: string[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_desks.push(value.asset_id);
            return new Booking({
                id: `booking-${saved_desks.length}`,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                } as any,
            ],
        });

        await spectator.service.postFormForGroup();

        expect(saved_desks).toEqual(['desk-1', 'desk-2', 'desk-3']);
        expect(new Set(saved_desks).size).toBe(saved_desks.length);
    });

    it('should keep child group booking resources aligned with the booked desk', async () => {
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const saved_forms: {
            asset_id: string;
            resource_id: string;
            extension_name: string;
        }[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_forms.push({
                asset_id: value.asset_id,
                resource_id: value.resources?.[0]?.id,
                extension_name: value.name,
            });
            return new Booking({
                id: `booking-${saved_forms.length}`,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            name: 'Desk 1',
            map_id: 'map-1',
            resources: [desk_list[0]],
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
            ],
        });

        await spectator.service.postFormForGroup();

        expect(saved_forms).toEqual([
            {
                asset_id: 'desk-1',
                resource_id: 'desk-1',
                extension_name: 'Desk 1',
            },
            {
                asset_id: 'desk-2',
                resource_id: 'desk-2',
                extension_name: 'Desk 2',
            },
        ]);
    });

    it('should create a group container parent before desk group booking children', async () => {
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const child_parent_ids: string[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            child_parent_ids.push(value.parent_id);
            return new Booking({
                id: `booking-child-${child_parent_ids.length}`,
                parent_id: value.parent_id,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
            ],
        });

        await spectator.service.postFormForGroup();

        expect(savedBookings().length).toBe(1);
        expect(savedBookings()[0]).toEqual(
            expect.objectContaining({
                // `asset_name` and `type` are not in the staff schema, so
                // the request body does not have them
                booking_type: 'group',
            }),
        );
        expect(
            (savedBookings()[0] as Booking).extension_data.group_resource_type,
        ).toBe('desk');
        expect(child_parent_ids).toEqual(['9001', '9001']);
    });

    it('should complete desk group bookings with child errors when rollback is disabled', async () => {
        Object.defineProperty(spectator.inject(PaymentsService), 'enabled', {
            value: false,
        });
        const get = spectator.inject(SettingsService).get as Mock;
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-3',
                map_id: 'map-3',
                name: 'Desk 3',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        get.mockImplementation((key: string) => {
            if (key === 'app.desks.rollback_group_bookings') return false;
            return undefined;
        });
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1], desk_list[2]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const saved_users: string[] = [];
        vi.mocked(bookings.create).mockImplementation(async ({ body }) => {
            if (body.booking_type === 'group') {
                return mockReply(staffBooking({ ...body, id: GROUP_ID }));
            }
            saved_users.push(body.user_email);
            if (body.user_email === 'member.one@example.com') {
                return httpFailure(409, { error: 'Member refused' });
            }
            return mockReply(
                staffBooking({ ...body, id: `910${saved_users.length}` }),
            );
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                } as any,
            ],
        });

        await expect(spectator.service.postFormForGroup()).resolves.toEqual(
            expect.objectContaining({ user_email: currentUser().email }),
        );

        expect(saved_users).toEqual([
            currentUser().email,
            'member.one@example.com',
            'member.two@example.com',
        ]);
        expect(bookings.destroy).not.toHaveBeenCalled();
        expect(spectator.service.view()).toBe('success');
        expect(
            JSON.parse(localStorage.getItem('PLACEOS.last_group_booking_ids')),
        ).toEqual(['9001', '9101', '9103']);
        expect(
            JSON.parse(
                localStorage.getItem('PLACEOS.last_group_booking_errors'),
            ),
        ).toEqual([
            {
                email: 'member.one@example.com',
                name: 'Member One',
                asset_id: 'desk-2',
                asset_name: 'Desk 2',
                error: 'Member refused',
            },
        ]);
    });

    it('should use desk id as asset_name when group member desks have no name', async () => {
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: '',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-3',
                map_id: 'map-3',
                name: null,
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1], desk_list[2]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const saved_names: string[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_names.push(value.asset_name);
            return new Booking({
                id: `booking-${saved_names.length}`,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                } as any,
            ],
        });

        await spectator.service.postFormForGroup();

        expect(saved_names).toEqual(['Desk 1', 'desk-2', 'desk-3']);
        expect(saved_names.every((_) => !!_)).toBe(true);
    });

    it('should assign a new desk to added desk-group members during edit', async () => {
        const all_desks = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-3',
                map_id: 'map-3',
                name: 'Desk 3',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            all_desks,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            [all_desks[1], all_desks[2]],
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([all_desks[2]]);
        const saved_forms: { user_email: string; asset_id: string }[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_forms.push({
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
            return new Booking({
                id: `booking-${saved_forms.length}`,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                id: '9002',
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                user_email: currentUser().email,
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            id: '9002',
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                } as any,
            ],
        });

        await spectator.service.editFormForGroup([
            new Booking({
                id: '9002',
                booking_type: 'desk',
                user_email: currentUser().email,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
            }),
            new Booking({
                id: '9010',
                parent_id: '9002',
                booking_type: 'desk',
                user_email: 'member.one@example.com',
                asset_id: 'desk-2',
                asset_name: 'Desk 2',
            }),
        ]);

        expect(saved_forms).toEqual([
            { user_email: currentUser().email, asset_id: 'desk-1' },
            { user_email: 'member.one@example.com', asset_id: 'desk-2' },
            { user_email: 'member.two@example.com', asset_id: 'desk-3' },
        ]);
        expect(new Set(saved_forms.map((_) => _.asset_id)).size).toBe(
            saved_forms.length,
        );
    });

    it('should update group container metadata when editing container-backed desk groups', async () => {
        const all_desks = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            all_desks,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            [all_desks[1]],
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([all_desks[1]]);
        const saved_forms: { id: string; parent_id: string }[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_forms.push({ id: value.id, parent_id: value.parent_id });
            return new Booking({
                id: value.id || `booking-child-${saved_forms.length}`,
                parent_id: value.parent_id,
                user_email: value.user_email,
                asset_id: value.asset_id,
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                id: '9006',
                parent_id: '9001',
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                user_email: currentUser().email,
                extension_data: {
                    group: 'group-ref',
                    map_id: 'map-1',
                    group_members: [
                        { email: currentUser().email, name: '<empty>' },
                    ],
                },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            id: '9006',
            parent_id: '9001',
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
            ],
        });

        await spectator.service.editFormForGroup([
            new Booking({
                id: '9006',
                parent_id: '9001',
                booking_type: 'desk',
                user_email: currentUser().email,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
            }),
        ]);

        expect(savedBookings().length).toBe(1);
        expect(savedBookings()[0]).toEqual(
            expect.objectContaining({
                id: '9001',
                booking_type: 'group',
            }),
        );
        expect(
            (savedBookings()[0] as Booking).extension_data.group_members,
        ).toHaveLength(2);
        expect(saved_forms).toEqual([
            { id: '9006', parent_id: '9001' },
            { id: '', parent_id: '9001' },
        ]);
    });

    it('should set last_success to the current user booking after posting a desk group booking', async () => {
        const desk_list = [
            {
                id: 'desk-1',
                map_id: 'map-1',
                name: 'Desk 1',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-2',
                map_id: 'map-2',
                name: 'Desk 2',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
            {
                id: 'desk-3',
                map_id: 'map-3',
                name: 'Desk 3',
                zone: { id: 'lvl-1', parent_id: 'bld-1' },
                features: [],
            },
        ] as any[];
        vi.spyOn(spectator.service, 'listResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(spectator.service, 'listAvailableResources').mockResolvedValue(
            desk_list,
        );
        vi.spyOn(
            spectator.service as any,
            '_getNearbyResources',
        ).mockResolvedValue([desk_list[1], desk_list[2]]);
        vi.spyOn(
            spectator.service as any,
            '_checkResourceAvailable',
        ).mockResolvedValue(true);
        const group_members_payload = [
            {
                id: '',
                email: currentUser().email,
                name: '<empty>',
                company: '',
                phone: '',
                international: false,
            },
            {
                id: '',
                email: 'member.one@example.com',
                name: 'Member One',
                company: '',
                phone: '',
                international: false,
            },
            {
                id: '',
                email: 'member.two@example.com',
                name: 'Member Two',
                company: '',
                phone: '',
                international: false,
            },
        ];
        let booking_count = 0;
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            booking_count++;
            return new Booking({
                id: `booking-${booking_count}`,
                user_email: value.user_email,
                asset_id: value.asset_id,
                extension_data: { group_members: group_members_payload },
            });
        });
        spectator.service.newForm(
            'desk',
            new Booking({
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                extension_data: { map_id: 'map-1' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-1',
            asset_name: 'Desk 1',
            map_id: 'map-1',
        }));
        spectator.service.setOptions({
            type: 'desk',
            group: true,
            members: [
                {
                    email: currentUser().email,
                    name: '<empty>',
                } as any,
                {
                    email: 'member.one@example.com',
                    name: 'Member One',
                } as any,
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                } as any,
            ],
        });

        await spectator.service.postFormForGroup();

        // last_success must be the CURRENT USER's booking, not the last
        // group member's booking. Before the fix, postForm() overwrites
        // last_success on every iteration so it ends up holding
        // member.two's booking instead of the current user's booking.
        expect(spectator.service.last_success).not.toBeNull();
        expect(spectator.service.last_success.user_email).toBe(
            currentUser().email,
        );
    });

    it('should only clear grouped visitor edit form after all siblings are saved', async () => {
        const clear_form = vi.spyOn(spectator.service, 'clearForm');
        const saved_forms: {
            asset_id: string;
            zones: string[];
            location: string;
        }[] = [];
        const post_form = vi
            .spyOn(spectator.service, 'postForm')
            .mockImplementation(async () => {
                const value = spectator.service.model();
                saved_forms.push({
                    asset_id: value.asset_id,
                    zones: [...(value.zones || [])],
                    location: value.location,
                });
                return new Booking({
                    ...value,
                    id:
                        value.asset_id === 'visitor.one@example.com'
                            ? '9002'
                            : '9010',
                } as any);
            });
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9002',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                zones: ['org-1', 'bld-1'],
                extension_data: { location: 'Main Lobby' },
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            id: '9002',
            booking_type: 'visitor',
            title: 'Vendor Visit',
            asset_id: 'visitor.one@example.com',
            asset_name: 'Visitor One',
            zones: ['org-1', 'bld-1'],
            location: 'Main Lobby',
        }));
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [
                {
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                } as any,
                {
                    name: 'Visitor Two',
                    email: 'visitor.two@example.com',
                } as any,
            ],
        });
        clear_form.mockClear();

        await spectator.service.editFormForGroup([
            new Booking({
                id: '9002',
                asset_id: 'visitor.one@example.com',
                booking_type: 'visitor',
            }),
            new Booking({
                id: '9010',
                parent_id: '9002',
                asset_id: 'visitor.two@example.com',
                booking_type: 'visitor',
            }),
        ]);

        expect(post_form).toHaveBeenCalledTimes(2);
        expect(post_form).toHaveBeenNthCalledWith(1, true, false);
        expect(post_form).toHaveBeenNthCalledWith(2, true, false);
        expect(clear_form).toHaveBeenCalledTimes(1);
        expect(saved_forms[0].zones).toEqual(['org-1', 'reg-1', 'bld-1']);
        expect(saved_forms[1].location).toBe('Main Lobby');
    });

    it('should add a container when editing a legacy visitor group', async () => {
        const saved_forms: {
            id: string;
            parent_id: string;
            asset_id: string;
            asset_name: string;
        }[] = [];
        vi.spyOn(spectator.service, 'postForm').mockImplementation(async () => {
            const value = spectator.service.model();
            saved_forms.push({
                id: value.id,
                parent_id: value.parent_id,
                asset_id: value.asset_id,
                asset_name: value.asset_name,
            });
            return new Booking({
                ...value,
                id: value.id || 'booking-new',
            } as any);
        });
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9004',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'removed@example.com',
                asset_name: 'Removed Visitor',
            }),
        );
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [
                new User({
                    name: 'Retained Visitor',
                    email: 'retained@example.com',
                }),
                new User({
                    name: 'New Visitor',
                    email: 'new@example.com',
                }),
            ],
        });

        await spectator.service.editFormForGroup([
            new Booking({
                id: '9004',
                booking_type: 'visitor',
                asset_id: 'removed@example.com',
                asset_name: 'Removed Visitor',
            }),
            new Booking({
                id: '9008',
                booking_type: 'visitor',
                asset_id: 'retained@example.com',
                asset_name: 'Retained Visitor',
            }),
        ]);

        expect(savedBookings()).toHaveLength(2);
        expect(savedBookings()[0]).toEqual(
            expect.objectContaining({
                // `asset_name` and `type` are not in the staff schema, so
                // the request body does not have them
                booking_type: 'group',
            }),
        );
        expect(
            (savedBookings()[0] as Booking).extension_data.group_resource_type,
        ).toBe('visitor');
        expect(
            (savedBookings()[0] as Booking).extension_data.group_members.map(
                (member) => member.email,
            ),
        ).toEqual(['retained@example.com', 'new@example.com']);
        expect(saved_forms).toEqual([
            {
                id: '9008',
                parent_id: '9001',
                asset_id: 'retained@example.com',
                asset_name: 'Retained Visitor',
            },
            {
                id: '',
                parent_id: '9001',
                asset_id: 'new@example.com',
                asset_name: 'New Visitor',
            },
        ]);
        expect(bookings.destroy).toHaveBeenCalledWith(
            expect.objectContaining({ id: 9004 }),
        );
    });

    it('should load unlinked visitor group siblings by their `grp-` description', async () => {
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([
                {
                    id: '9003',
                    type: 'visitor',
                    description: 'grp-abc12345',
                    asset_id: 'visitor.one@example.com',
                },
                {
                    id: '9007',
                    type: 'visitor',
                    description: 'grp-abc12345',
                    asset_id: 'visitor.two@example.com',
                },
                {
                    id: '9021',
                    type: 'visitor',
                    description: 'grp-zzz99999',
                    asset_id: 'visitor.three@example.com',
                },
                {
                    id: '9019',
                    type: 'visitor',
                    description: 'Vendor Visit',
                    asset_id: 'visitor.four@example.com',
                },
            ]),
        );
        spectator.service.setOptions({ type: 'visitor' });

        const siblings = await spectator.service.loadGroupSiblings(
            new Booking({
                id: '9003',
                booking_type: 'visitor',
                description: 'grp-abc12345',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }),
        );

        expect(siblings.map((_) => _.id)).toEqual(['9003', '9007']);
    });

    it('should load unlinked visitor group siblings by their shared group reference', async () => {
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([
                {
                    id: '9003',
                    type: 'visitor',
                    asset_id: 'visitor.one@example.com',
                    extension_data: { group: 'host@example.com[2026-07-28]' },
                },
                {
                    id: '9007',
                    type: 'visitor',
                    asset_id: 'visitor.two@example.com',
                    extension_data: { group: 'host@example.com[2026-07-28]' },
                },
                {
                    id: '9020',
                    type: 'visitor',
                    asset_id: 'visitor.three@example.com',
                    extension_data: { group: 'host@example.com[2026-07-29]' },
                },
                {
                    id: '9018',
                    type: 'visitor',
                    asset_id: 'visitor.four@example.com',
                },
            ]),
        );
        spectator.service.setOptions({ type: 'visitor' });

        const siblings = await spectator.service.loadGroupSiblings(
            new Booking({
                id: '9003',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: { group: 'host@example.com[2026-07-28]' },
            }),
        );

        expect(siblings.map((_) => _.id)).toEqual(['9003', '9007']);
    });

    it('should exclude removed visitors when reopening a group', async () => {
        spectator.service.setOptions({ type: 'visitor' });
        const retained = new Booking({
            id: '9012',
            parent_id: '9014',
            booking_type: 'visitor',
            asset_id: 'retained@example.com',
            date: new Date('2026-09-10T09:00:00Z').valueOf(),
            duration: 60,
        });
        const removed = new Booking({
            ...retained.toJSON(),
            id: '9013',
            asset_id: 'removed@example.com',
            deleted: true,
        });
        vi.mocked(bookings.query).mockResolvedValue(
            bookingPage([retained.toJSON(), removed.toJSON()]),
        );

        const members =
            await spectator.service.loadGroupMembersForBooking(retained);

        expect(members.map((member) => member.email)).toEqual([
            'retained@example.com',
        ]);
    });

    it('should include bookings made by the current user when loading group siblings', async () => {
        spectator.service.setOptions({ type: 'visitor' });

        await spectator.service.loadGroupSiblings(
            new Booking({
                id: '9003',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                user_email: 'host@example.com',
                booked_by_email: 'current.user@example.com',
            }),
        );

        expect(bookings.query).toHaveBeenCalledWith(
            expect.objectContaining({ include_booked_by: true }),
            expect.anything(),
        );
    });

    it('should use the stored period when loading siblings after the booking period changes', async () => {
        const original_date = new Date('2026-09-10T09:00:00.000Z').valueOf();
        const booking = new Booking({
            id: '9003',
            parent_id: '9001',
            booking_type: 'desk',
            date: original_date,
            duration: 60,
        });
        spectator.service.newForm('desk', booking);
        spectator.service.model.update((form) => ({
            ...form,
            date: original_date + 60 * 60 * 1000,
            duration: 90,
        }));

        const changed_form = spectator.service.model();
        await spectator.service.loadGroupSiblings(
            new Booking({
                id: changed_form.id,
                parent_id: changed_form.parent_id,
                booking_type: changed_form.booking_type,
                date: changed_form.date,
                duration: changed_form.duration,
            }),
        );

        expect(bookings.query).toHaveBeenCalledWith(
            expect.objectContaining({
                period_start: original_date / 1000,
                period_end: original_date / 1000 + 60 * 60,
            }),
            expect.anything(),
        );
    });

    it('should mark a removed visitor and update the linked event and parent group', async () => {
        Object.defineProperty(spectator.inject(PaymentsService), 'enabled', {
            value: false,
        });
        const removed = new User({
            name: 'Removed Visitor',
            email: 'removed@example.com',
        });
        const retained = new User({
            name: 'Retained Visitor',
            email: 'retained@example.com',
        });
        const booking = new Booking({
            id: '9004',
            parent_id: '9001',
            booking_type: 'visitor',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            asset_id: removed.email,
            asset_name: removed.name,
            linked_event: {
                event_id: 'calendar/event-id',
                system_id: 'sys-room',
                resource_calendar: 'room@example.com',
                host_email: 'host@example.com',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                date_end: Date.now() + 2 * 60 * 60 * 1000,
            },
            attendees: [removed, retained],
            extension_data: { group_members: [removed, retained] },
        });
        spectator.service.newForm('visitor', booking);
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [retained],
        });

        await spectator.service.editFormForGroup([
            booking,
            new Booking({
                ...booking.toJSON(),
                id: '9008',
                asset_id: retained.email,
                asset_name: retained.name,
            }),
        ]);

        expect(bookings.update).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 9004,
                body: expect.objectContaining({
                    extension_data: expect.objectContaining({
                        removed_from_group: true,
                    }),
                }),
            }),
        );
        expect(events.deleteAttendee).toHaveBeenCalledExactlyOnceWith({
            id: 'calendar/event-id',
            email: 'removed@example.com',
            system_id: 'sys-room',
            calendar: 'room@example.com',
        });
        expect(bookings.destroy).toHaveBeenCalledExactlyOnceWith(
            expect.objectContaining({ id: 9004 }),
        );
        const group = savedBookings().find((item) => item.id === '9001');
        expect(group.attendees.map((attendee) => attendee.email)).toEqual([
            retained.email,
        ]);
        expect(
            group.extension_data.group_members.map(
                (member: User) => member.email,
            ),
        ).toEqual([retained.email]);
        const visitor = savedBookings().find((item) => item.id === '9008');
        expect(visitor.attendees.map((attendee) => attendee.email)).toEqual([
            retained.email,
        ]);
    });

    it('should restore the removal marker if cancelling a removed visitor fails', async () => {
        const booking = new Booking({
            id: '9004',
            parent_id: '9001',
            booking_type: 'visitor',
            asset_id: 'removed@example.com',
        });
        spectator.service.newForm('visitor', booking);
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [new User({ email: 'retained@example.com' })],
        });
        const error = new Error('Booking cancellation failed');
        vi.mocked(bookings.destroy).mockRejectedValueOnce(error);

        await expect(
            spectator.service.editFormForGroup([booking]),
        ).rejects.toThrow(error);

        expect(bookings.update).toHaveBeenLastCalledWith(
            expect.objectContaining({
                id: 9004,
                body: expect.objectContaining({
                    extension_data: expect.objectContaining({
                        removed_from_group: false,
                    }),
                }),
            }),
        );
        expect(bookings.update).toHaveBeenCalledTimes(2);
    });

    it('should leave the visitor booking active if linked event removal fails', async () => {
        const booking = new Booking({
            id: '9004',
            parent_id: '9001',
            booking_type: 'visitor',
            asset_id: 'removed@example.com',
            linked_event: {
                id: 'linked-event',
                event_id: '',
                system_id: 'sys-room',
                resource_calendar: 'room@example.com',
                host_email: 'host@example.com',
                date: Date.now(),
                duration: 60,
                date_end: Date.now() + 60 * 60 * 1000,
            },
        });
        spectator.service.newForm('visitor', booking);
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [new User({ email: 'retained@example.com' })],
        });
        const error = new Error('Event update failed');
        vi.mocked(events.deleteAttendee).mockRejectedValueOnce(error);

        await expect(
            spectator.service.editFormForGroup([booking]),
        ).rejects.toThrow(error);

        expect(events.deleteAttendee).toHaveBeenCalledExactlyOnceWith({
            id: 'linked-event',
            email: 'removed@example.com',
            system_id: 'sys-room',
            calendar: 'room@example.com',
        });
        expect(bookings.destroy).not.toHaveBeenCalled();
        expect(savedBookings()).toEqual([]);
    });

    it('should drop invited visitors after a partial visitor group failure', async () => {
        const alice = new User({ email: 'alice@example.com' });
        const bob = new User({ email: 'bob@example.com' });
        spectator.service.newForm(
            'visitor',
            new Booking({
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
            }),
        );
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [alice, bob],
        });
        vi.spyOn(
            spectator.service as any,
            'createGroupContainerBooking',
        ).mockResolvedValue(new Booking({ id: '9017' }));
        vi.spyOn(spectator.service, 'postForm')
            .mockResolvedValueOnce(new Booking({ id: '9016' }))
            .mockRejectedValueOnce('Refused');

        await expect(
            spectator.service.postFormForVisitorGroup(),
        ).rejects.toBeTruthy();

        expect(spectator.service.options().members).toEqual([bob]);
        expect(spectator.service.model().assets).toEqual([bob]);
    });

    it('should keep overlapping visitor groups separate for the same host', async () => {
        Object.defineProperty(spectator.inject(PaymentsService), 'enabled', {
            value: false,
        });
        const now = Date.now();
        vi.spyOn(Date, 'now').mockReturnValue(now);
        const groups = [
            ['alice@example.com', 'bob@example.com'],
            ['carol@example.com', 'dave@example.com'],
        ];
        for (const emails of groups) {
            spectator.service.newForm(
                'visitor',
                new Booking({
                    booking_type: 'visitor',
                    date: now + 60 * 60 * 1000,
                    duration: 60,
                }),
            );
            spectator.service.setOptions({
                type: 'visitor',
                group: true,
                members: emails.map((email) => new User({ email })),
            });

            await spectator.service.postFormForVisitorGroup();
        }

        const saved = savedBookings();
        const parents = saved.filter(
            (booking) => booking.booking_type === 'group',
        );
        const visitors = saved.filter(
            (booking) => booking.booking_type === 'visitor',
        );
        expect(parents).toHaveLength(2);
        expect(parents[0].user_email).toBe(parents[1].user_email);
        expect(parents[0].booking_start).toBe(parents[1].booking_start);
        expect(parents[0].asset_id).toBeTruthy();
        expect(parents[1].asset_id).toBeTruthy();
        expect(parents[0].asset_id).not.toBe(parents[1].asset_id);
        expect(visitors).toHaveLength(4);
        for (const [index, emails] of groups.entries()) {
            expect(parents[index].extension_data.group).toBe(
                parents[index].asset_id,
            );
            const members = visitors.filter((booking) =>
                emails.includes(booking.asset_id),
            );
            expect(members.map((booking) => booking.asset_id)).toEqual(emails);
            expect(
                members.every(
                    (booking) =>
                        booking.extension_data.group ===
                            parents[index].asset_id &&
                        // The staff API reads `parent_id` as an integer
                        Number(booking.parent_id) === 9001,
                ),
            ).toBe(true);
        }
    });

    it.each(['grp-existing-id', 'host@example.com[2026-09-22]'])(
        'should preserve visitor group identifier %s during edits',
        async (group) => {
            Object.defineProperty(
                spectator.inject(PaymentsService),
                'enabled',
                {
                    value: false,
                },
            );
            const member = new User({ email: 'alice@example.com' });
            const booking = new Booking({
                id: '9023',
                parent_id: '9001',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: member.email,
                extension_data: { group },
            });
            spectator.service.newForm('visitor', booking);
            spectator.service.setOptions({
                type: 'visitor',
                group: true,
                members: [member],
            });

            await spectator.service.editFormForGroup([booking]);

            expect(savedBookings()).toEqual([
                expect.objectContaining({
                    id: '9001',
                    asset_id: group,
                    extension_data: expect.objectContaining({ group }),
                }),
                expect.objectContaining({
                    id: booking.id,
                    // The staff API reads `parent_id` as an integer
                    parent_id: Number(booking.parent_id),
                    asset_id: member.email,
                    extension_data: expect.objectContaining({ group }),
                }),
            ]);
        },
    );

    it('should save each visitor against their own asset on group edit', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'visitor',
            new Booking({
                id: '9003',
                parent_id: '9001',
                booking_type: 'visitor',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                title: 'Vendor Visit',
                asset_id: 'visitor.one@example.com',
                asset_name: 'Visitor One',
                zones: ['org-1', 'bld-1'],
                extension_data: { visitor_name: 'Visitor One' },
            }),
        );
        spectator.service.setOptions({
            type: 'visitor',
            group: true,
            members: [
                new User({
                    name: 'Visitor One',
                    email: 'visitor.one@example.com',
                }),
                new User({
                    name: 'Visitor Two',
                    email: 'visitor.two@example.com',
                }),
            ],
        });

        await spectator.service.editFormForGroup([
            new Booking({
                id: '9003',
                parent_id: '9001',
                booking_type: 'visitor',
                asset_id: 'visitor.one@example.com',
                asset_name: 'Visitor One',
            }),
            new Booking({
                id: '9007',
                parent_id: '9001',
                booking_type: 'visitor',
                asset_id: 'visitor.two@example.com',
                asset_name: 'Visitor Two',
            }),
        ]);

        // `asset_ids` is what the API stores the visitor against. Carrying the
        // edited booking's stale value onto every sibling made all of them
        // resolve to the first visitor's name in the bookings list.
        const visitor_bookings = savedBookings().filter(
            (_) => _.booking_type === 'visitor',
        );
        expect(visitor_bookings.map((_) => [_.asset_id, _.asset_ids])).toEqual([
            ['visitor.one@example.com', ['visitor.one@example.com']],
            ['visitor.two@example.com', ['visitor.two@example.com']],
        ]);
    });

    it('should not save a stale asset_ids when the booked resource changes', async () => {
        (spectator.inject(PaymentsService) as any).enabled = false;
        spectator.service.newForm(
            'desk',
            new Booking({
                id: '9022',
                booking_type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
            }),
        );
        spectator.service.model.update((m) => ({
            ...m,
            asset_id: 'desk-2',
            asset_name: 'Desk 2',
        }));

        await spectator.service.postForm(true);

        expect(savedBookings().length).toBe(1);
        expect((savedBookings()[0] as Booking).asset_ids).toEqual(['desk-2']);
    });

    describe('initialisation after the user has already loaded', () => {
        /**
         * The case the flows actually hit. Every booking flow renders its form
         * on first paint but initialises it late: `ParkingFlowComponent.ngOnInit`
         * awaits org initialisation plus a 300ms settle, then calls `loadForm`
         * and — for a fresh booking — `newForm`, back to back.
         *
         * The current user is restored from the localStorage cache within about
         * 50ms of bootstrap, long before org data arrives, so `newForm` never
         * takes its deferred branch here. Nothing is mocked and no runtime probe
         * is neutralised: this is the ordinary path.
         */
        function userEdits(field: string, value: unknown) {
            const node = spectator.service.form[field]();
            node.value.set(value);
            node.markAsDirty();
        }

        it('keeps input entered before the flow initialises the form', () => {
            userEdits('title', 'Quiet corner desk');
            userEdits('all_day', true);

            // exactly what desk-flow.component.ts does once org data lands
            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            expect(spectator.service.model().title).toBe('Quiet corner desk');
            expect(spectator.service.model().all_day).toBe(true);
        });

        it('does not request a locker on a new desk form', () => {
            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            expect(spectator.service.model().secondary_resource).toBe('');
        });

        it('keeps a "Require locker" choice made before the flow initialises the form', () => {
            spectator.service.setUserValues({ secondary_resource: 'locker' });

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            expect(spectator.service.model().secondary_resource).toBe('locker');
        });

        it('keeps a cleared "Require locker" over a stored locker request', () => {
            sessionStorage.setItem(
                'PLACEOS.booking_form',
                JSON.stringify({ secondary_resource: 'locker' }),
            );
            spectator.service.setUserValues({ secondary_resource: '' });

            spectator.service.loadForm('desk');

            expect(spectator.service.model().secondary_resource).toBe('');
        });

        it('keeps a start time chosen before the flow initialises the form', () => {
            vi.useFakeTimers();
            vi.setSystemTime(new Date(2026, 9, 12, 9, 0));
            try {
                const date = new Date(2026, 9, 12, 11, 0).valueOf();
                spectator.service.setUserValues({ date });
                // Let the time sync set the end time for the user's start.
                TestBed.tick();

                spectator.service.loadForm('desk');
                spectator.service.newForm('desk');
                // The delayed window sync must not replace the user's time.
                vi.runAllTimers();
                TestBed.tick();

                const model = spectator.service.model();
                expect(model.date).toBe(date);
                // The end time moves with the start time. The end time of
                // the new booking is before the user's start, and the time
                // sync would reduce the duration to the minimum.
                expect(model.duration).toBe(60);
                expect(model.date_end).toBe(date + 60 * 60 * 1000);
            } finally {
                vi.useRealTimers();
            }
        });

        it('keeps a duration chosen before the flow initialises the form', () => {
            userEdits('duration', 120);
            // Let the time sync set the end time for the user's duration.
            TestBed.tick();

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');
            TestBed.tick();

            expect(spectator.service.model().duration).toBe(120);
        });

        it('keeps a recurrence chosen before the flow initialises the form', () => {
            spectator.service.setUserValues({
                recurrence_type: 'weekly',
                recurrence_interval: 2,
            });

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            const { recurrence_type, recurrence_interval } =
                spectator.service.model();
            expect(recurrence_type).toBe('weekly');
            expect(recurrence_interval).toBe(2);
        });

        it('keeps a group selection made before the flow initialises the form', () => {
            const members = [new StaffUser({ email: 'jo@example.com' })];
            spectator.service.setOptions({ group: true, members });

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            expect(spectator.service.options().group).toBe(true);
            expect(spectator.service.options().members).toEqual(members);
        });

        it('keeps a choice made on a desk form that a reset already initialised', () => {
            // The usual path in the app: the landing page clears the form,
            // which gives the model the type `desk`.
            spectator.service.clearForm();
            spectator.service.setUserValues({ secondary_resource: 'locker' });

            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');

            expect(spectator.service.model().secondary_resource).toBe('locker');
        });

        it('keeps input on a visitor form after the landing page cleared the form', () => {
            spectator.service.clearForm();
            userEdits('title', 'Visitor title');

            spectator.service.loadForm('visitor');
            spectator.service.newForm('visitor');

            expect(spectator.service.model().title).toBe('Visitor title');
        });

        it('carries a typed title between booking forms, deliberately', () => {
            // Switching desk -> parking without leaving the booking area does not
            // reset the form, so the user's own typing follows them. Pinned
            // rather than left to chance: only fields they actually edited move,
            // `isCrossTypeEdit` still discards the previous booking's identity,
            // and leaving the booking section entirely calls `clearForm()`.
            userEdits('title', 'Desk title');
            spectator.service.loadForm('parking');
            spectator.service.newForm('parking');
            expect(spectator.service.model().title).toBe('Desk title');
        });

        it('does not move desk choices to the form of a different booking type', () => {
            // No other form shows a locker request, a recurrence, or a group
            // selection.
            spectator.service.newForm('desk');
            spectator.service.setUserValues({
                secondary_resource: 'locker',
                recurrence_type: 'weekly',
            });
            spectator.service.setOptions({ group: true });

            spectator.service.loadForm('parking');
            spectator.service.newForm('parking');

            const { secondary_resource, recurrence_type } =
                spectator.service.model();
            expect(secondary_resource).toBe('');
            expect(recurrence_type).toBe('none');
            expect(spectator.service.options().group).toBeFalsy();
        });

        it('does not carry those edits into a later unrelated form', () => {
            userEdits('title', 'Quiet corner desk');
            spectator.service.loadForm('desk');
            spectator.service.newForm('desk');
            expect(spectator.service.model().title).toBe('Quiet corner desk');

            // A form opened later must start clean, not inherit the last one.
            spectator.service.newForm('desk');
            expect(spectator.service.model().title).not.toBe(
                'Quiet corner desk',
            );
        });
    });

    describe('initialisation while the user is still loading', () => {
        /**
         * Put the service into the state `newForm` sees on a slow load: no
         * current user yet, so it defers and returns while the form is already
         * rendered and interactive.
         *
         * Nothing is mocked. `currentUserIsLoaded()` is real, and it reports
         * "loaded" whenever it detects a test runtime, so the runtime probe
         * (`typeof vi`) is what has to be neutralised to reach the branch.
         * That keeps the real promise plumbing in `currentUserLoaded()` under
         * test rather than a stub of it.
         */
        function deferCurrentUser() {
            const runtime_vi = (globalThis as any).vi;
            setCurrentUser(new StaffUser({}));
            (globalThis as any).vi = undefined;
            const restore = () => ((globalThis as any).vi = runtime_vi);
            return {
                restore,
                release: async () => {
                    restore();
                    setCurrentUser(
                        new StaffUser({
                            id: 'current-user',
                            email: 'current.user@example.com',
                            name: 'Current User',
                        }),
                    );
                    // let the `.then` re-entry and its patches settle
                    await Promise.resolve();
                    await Promise.resolve();
                    await Promise.resolve();
                },
            };
        }

        /** Type into a field the way the Field directive does. */
        function userEdits(field: string, value: unknown) {
            const node = spectator.service.form[field]();
            node.value.set(value);
            node.markAsDirty();
        }

        it('does not start the form loads when a clear waits for the user', async () => {
            const active = () => (spectator.service as any)._network_active();
            spectator.service.releaseNetwork();
            const deferred = deferCurrentUser();
            try {
                spectator.service.clearForm();
                await deferred.release();
                expect(active()).toBe(false);
            } finally {
                deferred.restore();
            }
        });

        it('keeps input the user entered before initialisation finished', async () => {
            const deferred = deferCurrentUser();
            try {
                spectator.service.newForm('desk');

                userEdits('title', 'Quiet corner desk');
                userEdits('all_day', true);

                await deferred.release();

                expect(spectator.service.model().title).toBe(
                    'Quiet corner desk',
                );
                expect(spectator.service.model().all_day).toBe(true);
            } finally {
                deferred.restore();
            }
        });

        it('does not resurrect that input on the next new form', async () => {
            // The preserved edits are one-shot. If they leaked, opening a
            // second form would silently inherit the previous booking's title.
            const deferred = deferCurrentUser();
            try {
                spectator.service.newForm('desk');
                userEdits('title', 'Quiet corner desk');
                await deferred.release();
            } finally {
                deferred.restore();
            }

            spectator.service.newForm('desk');

            expect(spectator.service.model().title).not.toBe(
                'Quiet corner desk',
            );
        });

        it('leaves untouched fields to the incoming booking', async () => {
            // Only dirty fields are carried across. A field the user never
            // touched must still take its value from the booking being opened.
            const deferred = deferCurrentUser();
            try {
                spectator.service.newForm(
                    'desk',
                    new Booking({
                        id: '9005',
                        booking_type: 'desk',
                        title: 'From the booking',
                        asset_id: 'desk-1',
                    }),
                );

                userEdits('all_day', true);

                await deferred.release();

                expect(spectator.service.model().all_day).toBe(true);
                expect(spectator.service.model().title).toBe(
                    'From the booking',
                );
            } finally {
                deferred.restore();
            }
        });
    });

    describe('asset request failures', () => {
        /** Booking ids sent to the destroy operation (removeBooking). */
        const deletedBookingIds = () =>
            vi
                .mocked(bookings.destroy)
                .mock.calls.map(([input]) => `${input.id}`);

        /**
         * Create handler that assigns an id to created bookings, and fails the
         * `asset-request` records created after the desk booking with the
         * HTTP `status` and `message` when given.
         */
        const postBookings = (status?: number, message?: string) =>
            vi.mocked(bookings.create).mockImplementation(async ({ body }) => {
                if (status && body?.booking_type === 'asset-request') {
                    return httpFailure(
                        status,
                        message ? { error: message } : {},
                    );
                }
                return mockReply(
                    staffBooking(body?.id ? body : { ...body, id: 9009 }),
                );
            });

        const useDeskFormWithAssets = (booking?: Booking) => {
            spectator.service.newForm('desk', booking);
            spectator.service.model.update((m) => ({
                ...m,
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
                assets: [
                    new AssetRequest({
                        id: 'asset-request-1',
                        items: [
                            {
                                id: 'asset-type-1',
                                name: 'Monitor',
                                quantity: 1,
                                item_ids: [],
                            },
                        ],
                    }),
                ],
            }));
        };

        beforeEach(() => {
            (spectator.inject(PaymentsService) as any).enabled = false;
            // Asset group availability is resolved from the asset APIs before
            // the requests are posted.
            vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
                mockPage({
                    data: [{ id: 'category-1', name: 'AV' }],
                    next: null,
                    total: 1,
                } as any),
            );
            vi.mocked(ts_client.asset_types.query).mockResolvedValue(
                mockPage({
                    data: [
                        {
                            id: 'asset-type-1',
                            name: 'Monitors',
                            category_id: 'category-1',
                        },
                    ],
                    next: null,
                    total: 1,
                } as any),
            );
            vi.mocked(ts_client.assets.query).mockResolvedValue(
                mockPage({
                    data: [
                        {
                            id: 'asset-1',
                            asset_type_id: 'asset-type-1',
                        },
                    ],
                    next: null,
                    total: 1,
                } as any),
            );
            postBookings();
        });

        it('should remove the new booking when its asset requests fail', async () => {
            postBookings(422, 'Asset unavailable');
            useDeskFormWithAssets();

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'Asset unavailable',
            );

            expect(deletedBookingIds()).toEqual(['9009']);
        });

        it('should release the payment when the asset requests fail', async () => {
            const payment = { id: 'pay-1', status: 'authorized' };
            const payments = {
                can_checkout: true,
                checkout: vi.fn(async () => ({ status: 'paid', payment })),
                capture: vi.fn(),
                release: vi.fn(async (_: unknown, e: unknown) => e),
            };
            Object.assign(spectator.inject(PaymentsService), payments);
            postBookings(422, 'Asset unavailable');
            useDeskFormWithAssets();

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'Asset unavailable',
            );

            expect(payments.release).toHaveBeenCalledWith(
                payment,
                expect.anything(),
            );
            expect(payments.capture).not.toHaveBeenCalled();
        });

        it('should report an asset clash instead of the desk being unavailable', async () => {
            postBookings(409);
            useDeskFormWithAssets();

            await expect(spectator.service.postForm(true)).rejects.toBe(
                i18n('BOOKINGS.ASSETS_CLASH_ERROR'),
            );

            expect(deletedBookingIds()).toEqual(['9009']);
        });

        it('should keep an existing booking when its asset requests fail', async () => {
            postBookings(422, 'Asset unavailable');
            vi.mocked(bookings.update).mockImplementation(async ({ body }) =>
                mockReply(staffBooking({ ...body, id: 9005 })),
            );
            useDeskFormWithAssets(
                new Booking({
                    id: '9005',
                    booking_type: 'desk',
                    asset_id: 'desk-1',
                }),
            );

            await expect(spectator.service.postForm(true)).rejects.toBe(
                'Asset unavailable',
            );

            expect(deletedBookingIds()).toEqual([]);
        });

        it('should keep the booking when its asset requests succeed', async () => {
            useDeskFormWithAssets();

            await spectator.service.postForm(true);

            expect(
                savedBookings().some((_) => _.booking_type === 'asset-request'),
            ).toBe(true);
            expect(deletedBookingIds()).toEqual([]);
        });
    });
});
