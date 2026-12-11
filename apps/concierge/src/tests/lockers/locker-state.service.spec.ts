import { EventEmitter, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    SpectatorService,
    createServiceFactory,
} from '@ngneat/spectator/vitest';
import {
    OrganisationService,
    SettingsService,
    clearToasts,
    setTimeInTimezone,
    toasts,
} from '@placeos/common';
import { getUnixTime } from 'date-fns';
import { NEVER, Observable, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import { mockData } from '@placeos/common/tests';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import { Booking as StaffBooking, bookings } from '@placeos/ts-client/staff';
import { MockProvider } from 'ng-mocks';
import { LockerStateService } from '../../app/lockers/locker-state.service';
import { buildingDayEnd, buildingDayStart } from '../../app/ui/building-time';

vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

const CATEGORY_STUB = {
    data: [{ id: 'cat-lockers', name: '_LOCKERS_', hidden: true }],
    total: 1,
    next: null,
};
const TYPE_STUB = {
    data: [
        {
            id: 'type-locker-banks',
            name: '_LOCKER_BANKS_',
            category_id: 'cat-lockers',
        },
        { id: 'type-lockers', name: '_LOCKERS_', category_id: 'cat-lockers' },
    ],
    total: 2,
    next: null,
};

describe('LockerStateService', () => {
    let spectator: SpectatorService<LockerStateService>;
    let current_building: unknown;
    let settings_map: Record<string, any>;

    const organisation_service: any = {
        initialised: signal(true),
        organisation: { id: 'org-1' },
        region: { id: 'region-1' },
        level_list: signal([]),
        buildingsForRegion: vi.fn(() => []),
        levelsForBuilding: vi.fn(() => []),
        levelsForRegion: vi.fn(() => []),
        get building() {
            return current_building;
        },
    };

    const createService = createServiceFactory({
        service: LockerStateService,
        providers: [
            MockProvider(Dialog, { open: vi.fn() }),
            MockProvider(SettingsService, {
                get: vi.fn((name: string) => settings_map[name]),
            }),
            MockProvider(OrganisationService, organisation_service),
        ],
    });

    /** Reset ts-client boundary spies with safe defaults for service bootstrap */
    const stubTsClient = () => {
        (ts_client.asset_categories.query as any).mockReset();
        (ts_client.asset_categories.query as any).mockResolvedValue(
            mockPage(CATEGORY_STUB),
        );
        (ts_client.asset_types.query as any).mockReset();
        (ts_client.asset_types.query as any).mockResolvedValue(
            mockPage(TYPE_STUB),
        );
        (ts_client.assets.query as any).mockReset();
        (ts_client.assets.query as any).mockResolvedValue(
            mockPage({
                data: [],
                total: 0,
                next: null,
            }),
        );
        // @placeos/bookings calls the staff `bookings` operations
        const booking = mockReply(mockData(StaffBooking, { id: 1 }));
        vi.mocked(bookings.query).mockReset();
        vi.mocked(bookings.query).mockResolvedValue(
            mockPage({ data: [], total: 0 }),
        );
        vi.mocked(bookings.create).mockReset();
        vi.mocked(bookings.create).mockResolvedValue(booking);
        vi.mocked(bookings.update).mockReset();
        vi.mocked(bookings.update).mockResolvedValue(booking);
        vi.mocked(bookings.approve).mockReset();
        vi.mocked(bookings.approve).mockResolvedValue(booking);
        vi.mocked(bookings.reject).mockReset();
        vi.mocked(bookings.reject).mockResolvedValue(booking);
        vi.mocked(bookings.rejectInstance).mockReset();
        vi.mocked(bookings.rejectInstance).mockResolvedValue(booking);
        vi.mocked(bookings.destroy).mockReset();
        vi.mocked(bookings.destroy).mockResolvedValue(mockReply(''));
        (ts_client.assets.create as any).mockReset();
        (ts_client.assets.create as any).mockResolvedValue(
            mockReply({ id: 'locker-1' }),
        );
        (ts_client.assets.update as any).mockReset();
        (ts_client.assets.update as any).mockResolvedValue(
            mockReply({ id: 'locker-1' }),
        );
    };

    /** Paged booking listing requests (queryPagedBookings -> bookings.query) */
    const pagedBookingCalls = () => vi.mocked(bookings.query).mock.calls;
    /** Locker asset queries by resolved asset type */
    const assetQueryCalls = (type_id: string) =>
        (ts_client.assets.query as any).mock.calls.filter(
            (c: any[]) => c[0]?.type_id === type_id,
        );

    beforeEach(() => {
        vi.useFakeTimers();
        organisation_service.level_list.set([]);
        organisation_service.buildingsForRegion.mockImplementation(() => []);
        current_building = { id: 'bld-1', timezone: 'Australia/Sydney' };
        settings_map = {
            'app.use_region': false,
            'app.bookings.use_building_timezone': true,
        };
        organisation_service.active_building = signal(current_building);
        organisation_service.active_region = signal({ id: 'region-1' });
        stubTsClient();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    async function settle(rounds = 4) {
        for (let i = 0; i < rounds; i++) {
            await vi.advanceTimersByTimeAsync(500);
            TestBed.flushEffects();
        }
    }

    it('should list active building levels with parking-only levels last', () => {
        spectator = createService();
        organisation_service.buildingsForRegion.mockReturnValue([
            { id: 'bld-1' },
            { id: 'bld-2' },
        ]);
        organisation_service.level_list.set([
            {
                id: 'lvl-parking',
                parent_id: 'bld-1',
                tags: ['level', 'parking'],
            },
            { id: 'lvl-ground', parent_id: 'bld-1', tags: ['level'] },
            { id: 'lvl-other', parent_id: 'bld-2', tags: ['level'] },
        ]);

        expect(spectator.service.levels().map((lvl) => lvl.id)).toEqual([
            'lvl-ground',
            'lvl-parking',
        ]);
    });

    it('should list levels for every building in region mode', () => {
        settings_map['app.use_region'] = true;
        organisation_service.buildingsForRegion.mockReturnValue([
            { id: 'bld-1' },
            { id: 'bld-2' },
        ]);
        organisation_service.level_list.set([
            { id: 'lvl-ground', parent_id: 'bld-1', tags: ['level'] },
            { id: 'lvl-other', parent_id: 'bld-2', tags: ['level'] },
            { id: 'lvl-outside', parent_id: 'bld-3', tags: ['level'] },
        ]);
        spectator = createService();

        expect(spectator.service.levels().map((lvl) => lvl.id)).toEqual([
            'lvl-ground',
            'lvl-other',
        ]);
    });

    it('should apply building timezone to locker booking listing requests', () => {
        const date = new Date('2026-06-15T12:00:00').valueOf();
        spectator = createService();
        const query = (spectator.service as any)._buildFirstPage({ date });

        const timezone = spectator.service.timezone;
        expect(query).toEqual(
            expect.objectContaining({
                period_start: getUnixTime(buildingDayStart(date, timezone)),
                period_end: getUnixTime(buildingDayEnd(date, timezone)),
            }),
        );
    });

    it('should not reload locker bookings when loading state changes', async () => {
        spectator = createService();
        await settle();

        expect(pagedBookingCalls()).toHaveLength(1);
    });

    it('should not reload locker bookings on the first visit', async () => {
        spectator = createService();
        // The filters start the first load, as the page opens
        TestBed.flushEffects();
        spectator.service.refreshLoaded();
        await settle();

        expect(pagedBookingCalls()).toHaveLength(1);
    });

    it('should cancel the last bookings request when a new one starts', async () => {
        spectator = createService();
        await settle();

        spectator.service.refresh();
        spectator.service.refresh();
        await settle();

        const [, superseded, latest] = pagedBookingCalls();
        expect(superseded[1].signal.aborted).toBe(true);
        expect(latest[1].signal.aborted).toBe(false);
    });

    it('should reload locker bookings on refresh', async () => {
        spectator = createService();
        await settle();

        spectator.service.refresh();
        await settle();

        expect(pagedBookingCalls()).toHaveLength(2);
    });

    it('should stop locker booking pagination when a page is empty', async () => {
        spectator = createService();
        const next_page = vi.fn();
        const empty_page = vi.fn().mockResolvedValue({
            data: [],
            total: 2,
            next: next_page,
        });
        const booking = { id: 'booking-1' };
        (spectator.service as any)._bookings_state.set({
            list: [booking],
            total: 2,
            has_next: true,
        });
        (spectator.service as any)._next_page_fn = empty_page;

        await (spectator.service as any)._loadPage(false);

        expect(spectator.service.bookings()).toEqual([booking]);
        expect(spectator.service.has_more_pages()).toBe(false);
        expect((spectator.service as any)._next_page_fn).toBeNull();
        expect(next_page).not.toHaveBeenCalled();
    });

    it('should wait for locker banks before loading lockers', async () => {
        let resolve_banks: (value: any) => void;
        (ts_client.assets.query as any).mockImplementation(
            fromV1Mock(
                (q: any) => {
                    if (q?.type_id === 'type-locker-banks') {
                        return new Promise(
                            (resolve) => (resolve_banks = resolve),
                        );
                    }
                    return Promise.resolve({ data: [], total: 0, next: null });
                },
                ['...'],
                'page',
            ),
        );
        spectator = createService();
        await settle();
        expect(assetQueryCalls('type-lockers')).toHaveLength(0);

        resolve_banks({ data: [], total: 0, next: null });
        await Promise.resolve();
        await settle();

        expect(assetQueryCalls('type-lockers')).toHaveLength(1);
    });

    it('should find locker banks saved on the building levels', async () => {
        organisation_service.levelsForBuilding.mockReturnValue([
            { id: 'lvl-1' },
        ]);
        (ts_client.assets.query as any).mockImplementation(
            fromV1Mock(
                (q: any) =>
                    Promise.resolve({
                        data:
                            q?.type_id === 'type-locker-banks' &&
                            q.zone_id === 'lvl-1'
                                ? [{ id: 'bank-on-level', zone_id: 'lvl-1' }]
                                : [],
                        total: 0,
                        next: null,
                    }),
                ['...'],
                'page',
            ),
        );

        spectator = createService();
        await settle();

        expect(
            assetQueryCalls('type-locker-banks').map((c) => c[0].zone_id),
        ).toEqual(['bld-1', 'lvl-1']);
        expect(spectator.service.lockers_banks().map((_) => _.id)).toEqual([
            'bank-on-level',
        ]);
        organisation_service.levelsForBuilding.mockReturnValue([]);
    });

    it('should show a new locker bank before the list query includes it', async () => {
        (ts_client.assets.create as any).mockResolvedValue(
            mockReply({
                id: 'bank-new',
                identifier: 'Bank New',
                zone_id: 'lvl-1',
                zones: ['lvl-1'],
            }),
        );
        spectator = createService();
        await settle();
        const events = new EventEmitter<any>();
        (spectator.inject(Dialog).open as any).mockReturnValue({
            closed: NEVER,
            componentInstance: { event: events },
            close: vi.fn(),
        });

        // This spec uses fake timers, so advance them while saving.
        const saving = spectator.service.editLockerBank();
        setTimeout(() =>
            events.emit({
                reason: 'done',
                metadata: { name: 'Bank New', level_id: 'lvl-1' },
            }),
        );
        await settle();
        await saving;

        expect(spectator.service.lockers_banks().map((_) => _.id)).toContain(
            'bank-new',
        );
        // banks list every zone they are in so they can be found by building
        expect(ts_client.assets.create).toHaveBeenCalledWith({
            body: expect.objectContaining({
                zone_id: 'lvl-1',
                zones: expect.arrayContaining(['bld-1', 'lvl-1']),
            }),
        });
    });

    it('should tolerate malformed locker metadata', async () => {
        (ts_client.assets.query as any).mockImplementation(
            fromV1Mock(
                (q: any) => {
                    if (q?.type_id === 'type-locker-banks') {
                        return Promise.resolve({
                            data: [{ id: 'bank-1', zone_id: 'bld-1' }],
                            total: 1,
                            next: null,
                        });
                    }
                    return Promise.resolve({
                        data: [
                            {
                                id: 'locker-1',
                                parent_id: 'bank-1',
                                other_data: {
                                    position: '1,2',
                                    size: '1x1',
                                    features: 'power',
                                },
                            },
                        ],
                        total: 1,
                        next: null,
                    });
                },
                ['...'],
                'page',
            ),
        );

        spectator = createService();
        await settle();

        expect(spectator.service.lockers()).toEqual([
            expect.objectContaining({
                id: 'locker-1',
                position: [0, 0],
                size: [1, 1],
                features: [],
            }),
        ]);
    });

    it('should use the building timezone for assigned locker bookings', async () => {
        const mock_now = new Date('2026-06-15T12:00:00Z').valueOf();
        const assigned_start = setTimeInTimezone(
            mock_now,
            2,
            0,
            'Australia/Sydney',
        );
        spectator = createService();
        const dialog_ref = {
            closed: NEVER,
            componentInstance: {
                loading: { set: vi.fn() },
                event: of({
                    reason: 'done',
                    metadata: {
                        id: 'locker-1',
                        name: 'Locker 1',
                        assigned_to: 'staff@example.com',
                        assigned_name: 'Staff Name',
                    },
                }),
            },
            close: vi.fn(),
        };
        (spectator.inject(Dialog).open as any).mockReturnValue(dialog_ref);
        (ts_client.assets.create as any).mockResolvedValue(
            mockReply({ id: 'locker-1' }),
        );
        vi.spyOn(Date, 'now').mockReturnValue(mock_now);

        await spectator.service.editLocker({ id: 'bank-1', tags: [] } as any);

        // saveBooking(no id) -> createBooking -> bookings.create({ body })
        const booking_post = vi.mocked(bookings.create).mock.calls[0];
        expect(booking_post).toBeTruthy();
        expect(booking_post[0].body).toEqual(
            expect.objectContaining({
                booking_start: getUnixTime(assigned_start),
                booking_end: getUnixTime(assigned_start + 20 * 60 * 60 * 1000),
            }),
        );
    });

    it('should put the old assignee back when their booking cannot be cleared', async () => {
        spectator = createService();
        (spectator.inject(Dialog).open as any).mockReturnValue({
            closed: NEVER,
            componentInstance: {
                loading: { set: vi.fn() },
                event: of({
                    reason: 'done',
                    metadata: {
                        name: 'Locker 1',
                        assigned_to: 'new@example.com',
                    },
                }),
            },
            close: vi.fn(),
        });
        (ts_client.assets.update as any).mockResolvedValue(
            mockReply({ id: 'locker-1' }),
        );
        vi.mocked(bookings.query).mockRejectedValue(new Error('500'));

        // A failed save keeps the modal open, so the edit does not end
        void spectator.service.editLocker(
            { id: 'bank-1', tags: [] } as any,
            {
                id: 'locker-1',
                name: 'Locker 1',
                assigned_to: 'old@example.com',
            } as any,
        );
        await settle();

        const saves = (ts_client.assets.update as any).mock.calls;
        expect(saves).toHaveLength(2);
        expect(JSON.stringify(saves[1])).toContain('old@example.com');
        expect(JSON.stringify(saves[1])).not.toContain('new@example.com');
    });

    describe('release all and reject all', () => {
        const locker = (id: string) => ({ id, bank_id: 'bank-1' }) as any;
        let execute: ReturnType<typeof vi.fn>;

        beforeEach(() => {
            execute = vi.fn().mockResolvedValue(undefined);
            // Set before the service is made, as the mock copies it then
            organisation_service.module = vi.fn(() => ({ execute }));
            spectator = createService();
        });

        it('releases the lockers and loads them again', async () => {
            Object.defineProperty(spectator.service, 'lockers', {
                value: () => [locker('l-1')],
            });
            await settle();
            const change = (spectator.service as any)._change();

            await spectator.service.releaseAllLockers();

            expect(execute).toHaveBeenCalledOnce();
            expect(execute).toHaveBeenCalledWith('release_all_lockers', []);
            expect((spectator.service as any)._change()).not.toBe(change);
        });

        it('says there is nothing to release when there are no lockers', async () => {
            clearToasts();
            Object.defineProperty(spectator.service, 'lockers', {
                value: () => [],
            });
            await settle();

            await spectator.service.releaseAllLockers();

            expect(execute).not.toHaveBeenCalled();
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    message: 'APP.CONCIERGE.LOCKERS_RELEASE_ALL_NONE',
                }),
            );
            clearToasts();
        });

        it('rejects the occurrences of the shown bookings that are active', async () => {
            const service = spectator.service as any;
            const params = service._bookings_params();
            service._bookings_loaded_for = params;
            service._first_page_params = params;
            const booking = (id: string, extra = {}) =>
                ({ id, status: 'tentative', deleted: false, ...extra }) as any;
            Object.defineProperty(spectator.service, 'filtered_bookings', {
                value: () => [
                    // The staff API takes integer booking IDs
                    booking('1', { instance: 1_740_000_000 }),
                    booking('2', { status: 'declined' }),
                    booking('3', { status: 'cancelled' }),
                    booking('4', { deleted: true }),
                ],
            });
            (spectator.inject(Dialog).open as any).mockReturnValue({
                componentInstance: {
                    event: of({ reason: 'done' }),
                    loading: { set: vi.fn() },
                },
                closed: NEVER,
                close: vi.fn(),
            });

            await spectator.service.rejectAllBookings();

            expect(bookings.reject).not.toHaveBeenCalled();
            expect(bookings.rejectInstance).toHaveBeenCalledOnce();
            expect(bookings.rejectInstance).toHaveBeenCalledWith({
                id: 1,
                instance: 1_740_000_000,
            });
        });

        it('sends nothing when another date loads while the user confirms', async () => {
            const service = spectator.service as any;
            const params = service._bookings_params();
            service._bookings_loaded_for = params;
            Object.defineProperty(spectator.service, 'filtered_bookings', {
                value: () => [{ id: '1', status: 'tentative' }],
            });
            let confirm: (value: unknown) => void = () => {};
            (spectator.inject(Dialog).open as any).mockReturnValue({
                componentInstance: {
                    event: new Observable((subscriber) => {
                        confirm = (value) => subscriber.next(value);
                    }),
                    loading: { set: vi.fn() },
                },
                closed: NEVER,
                close: vi.fn(),
            });

            const rejecting = spectator.service.rejectAllBookings();
            // Another date loads, and its params become current
            const next_params = { ...params };
            service._bookings_loaded_for = next_params;
            vi.spyOn(service, '_bookings_params').mockReturnValue(next_params);
            confirm({ reason: 'done' });
            await rejecting;

            expect(bookings.reject).not.toHaveBeenCalled();
            expect(bookings.rejectInstance).not.toHaveBeenCalled();
        });

        it('does not reject a list from an earlier date', async () => {
            const service = spectator.service as any;
            service._bookings_loaded_for = { stale: true };
            Object.defineProperty(spectator.service, 'filtered_bookings', {
                value: () => [{ id: '1', status: 'tentative' }],
            });
            await spectator.service.rejectAllBookings();

            expect(bookings.reject).not.toHaveBeenCalled();
            expect(bookings.rejectInstance).not.toHaveBeenCalled();
        });
    });

    describe('share and open a locker', () => {
        const locker = { id: 'l-1', bank_id: 'bank-1', name: 'L1' } as any;
        let execute: ReturnType<typeof vi.fn>;

        beforeEach(() => {
            clearToasts();
            execute = vi.fn().mockResolvedValue(undefined);
            // Set before the service is made, as the mock copies it then
            organisation_service.module = vi.fn(() => ({ execute }));
            spectator = createService();
        });

        afterEach(() => {
            clearToasts();
            delete organisation_service.module;
            vi.mocked(spectator.inject(Dialog).open).mockReset();
        });

        it('should send nothing when the user closes the user picker', async () => {
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                closed: of(undefined),
            } as any);

            await spectator.service.shareLocker(locker);

            expect(execute).not.toHaveBeenCalled();
        });

        it('should allocate the locker, then share it with the chosen user', async () => {
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                closed: of({ id: 'user-2', name: 'Sam' }),
            } as any);
            let allocate: () => void = () => undefined;
            execute.mockReturnValueOnce(
                new Promise<void>((resolve) => (allocate = resolve)),
            );

            const sharing = spectator.service.shareLocker(locker);
            await vi.advanceTimersByTimeAsync(0);
            expect(execute.mock.calls).toEqual([
                ['locker_allocate_me', ['bank-1', 'l-1']],
            ]);

            allocate();
            await sharing;
            expect(execute.mock.calls).toEqual([
                ['locker_allocate_me', ['bank-1', 'l-1']],
                ['locker_share_mine', ['bank-1', 'l-1', 'user-2']],
            ]);
        });

        it('should show an error and not throw when the locker does not open', async () => {
            execute.mockRejectedValue('Jammed');

            await expect(
                spectator.service.openLocker(locker),
            ).resolves.toBeUndefined();

            expect(execute).toHaveBeenCalledWith('locker_unlock_mine', [
                'bank-1',
                'l-1',
            ]);
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    type: 'error',
                    message: 'APP.CONCIERGE.LOCKERS_OPEN_ERROR',
                }),
            );
            expect(toasts()).not.toContainEqual(
                expect.objectContaining({ type: 'success' }),
            );
        });
    });
});
