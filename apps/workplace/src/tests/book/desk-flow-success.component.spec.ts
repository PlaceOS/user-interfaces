import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { BookingFormService } from '@placeos/bookings';
import {
    Booking,
    Building,
    BuildingLevel,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import { BuildingPipe, LevelPipe, TranslatePipe } from '@placeos/components';
import { fromV1Mock } from '@placeos/ts-client/compat';
import { bookings as staff_bookings } from '@placeos/ts-client/staff';
import { MockPipe, MockProvider } from 'ng-mocks';

import { NewDeskFlowSuccessComponent } from '../../app/book/desk-flow-new/desk-flow-success.component';

vi.mock('@placeos/ts-client/staff', { spy: true });

describe('NewDeskFlowSuccessComponent', () => {
    const group_members = [
        {
            id: 'user-1',
            email: 'member.one@example.com',
            name: 'Member One',
            company: '',
            phone: '',
            international: false,
        },
        {
            id: 'user-2',
            email: 'member.two@example.com',
            name: 'Member Two',
            company: '',
            phone: '',
            international: false,
        },
        {
            id: 'user-3',
            email: 'member.three@example.com',
            name: 'Member Three',
            company: '',
            phone: '',
            international: false,
        },
    ];

    const list_resources = vi.fn(async () => [
        { id: 'desk-1', name: 'Current Desk One' },
        { id: 'desk-2', name: 'Current Desk Two' },
    ]);

    const group_booking = new Booking({
        id: 'booking-group-1',
        booking_type: 'desk',
        user_email: 'member.one@example.com',
        asset_id: 'desk-1',
        asset_name: 'Desk 1',
        date: Date.now() + 60 * 60 * 1000,
        duration: 60,
        zones: ['org-1', 'bld-1', 'lvl-1'],
        extension_data: {
            group_members,
        },
    });

    let spectator: SpectatorRouting<NewDeskFlowSuccessComponent>;
    const createComponent = createRoutingFactory({
        component: NewDeskFlowSuccessComponent,
        declarations: [
            MockPipe(
                TranslatePipe,
                (key, details) => `${key} ${JSON.stringify(details)}`,
            ),
        ],
        providers: [
            MockProvider(BookingFormService, {
                last_success: group_booking,
                listResources: list_resources,
                openBookingLinkModal: vi.fn(),
            } as any),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                waitUntilInitialised: () => Promise.resolve(),
                buildings: [],
                levelWithID: vi.fn(() => new BuildingLevel()),
                buildingWithID: vi.fn(() => new Building()),
            } as any),
            MockProvider(SettingsService, {
                get: vi.fn(() => undefined),
                time_format: 'h:mm a',
            }),
            // The component uses inject(LevelPipe) and inject(BuildingPipe)
            // directly, so they must be provided in the test's injector.
            {
                provide: LevelPipe,
                useValue: { transform: vi.fn(() => new BuildingLevel()) },
            },
            {
                provide: BuildingPipe,
                useValue: { transform: vi.fn(() => new Building()) },
            },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        spectator = createComponent();
        spectator.component.last_event.set(group_booking);
    });

    it('should return the number of group_members from extension_data as group_size', () => {
        // The buggy code reads from `last_event.attendees` which is always
        // empty for desk bookings, so group_size incorrectly returns 1.
        // After the fix it should read extension_data.group_members.length
        // and return 3.
        expect(spectator.component.group_size()).toBe(3);
    });

    it('should consider the booking a group booking when extension_data has group_members', () => {
        // The buggy code derives is_group from group_size > 1, but because
        // group_size reads from the wrong field (attendees), is_group is
        // always false for desk group bookings before the fix.
        expect(spectator.component.is_group()).toBe(true);
    });

    it('should include failed group members in the group booking list', () => {
        spectator.component.group_bookings.set([
            new Booking({
                id: 'booking-1',
                user_email: 'member.one@example.com',
                user_name: 'Member One',
                asset_id: 'desk-1',
                asset_name: 'Desk 1',
            }),
        ]);
        spectator.component.group_failures.set([
            {
                email: 'member.two@example.com',
                name: 'Member Two',
                asset_id: 'desk-2',
                asset_name: 'Desk 2',
                error: 'Save failed',
            },
        ]);

        expect(spectator.component.group_booking_items()).toEqual([
            expect.objectContaining({
                email: 'member.one@example.com',
                asset_name: 'desk-1',
                failed: false,
            }),
            expect.objectContaining({
                email: 'member.two@example.com',
                asset_name: 'desk-2',
                failed: true,
                error: 'Save failed',
            }),
        ]);
    });

    it.each([false, true])(
        'should show partial success for all_day=%s',
        async (all_day) => {
            spectator.component.last_event.set(
                new Booking({
                    ...group_booking,
                    all_day,
                }),
            );
            spectator.component.group_bookings.set([group_booking]);
            spectator.component.group_loading.set(false);
            const failures = [
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                    error: 'Member refused',
                },
            ];
            // The delayed group load reads the failures from storage, so a
            // slow run keeps them when that load fires first.
            localStorage.setItem(
                'PLACEOS.last_group_booking_errors',
                JSON.stringify(failures),
            );
            spectator.component.group_failures.set(failures);

            await spectator.fixture.whenStable();

            expect(spectator.query('main > p')?.textContent).toContain(
                'BOOKINGS.DESK_SUCCESS_GROUP_PARTIAL',
            );
        },
    );

    it('should show the approval message only for a booking that is not approved', async () => {
        spectator.component.last_event.set(
            new Booking({ ...group_booking, approved: true }),
        );
        await spectator.fixture.whenStable();
        expect(spectator.query('[approval]')).toBeNull();

        spectator.component.last_event.set(
            new Booking({ ...group_booking, approved: false }),
        );
        await spectator.fixture.whenStable();
        expect(spectator.query('[approval]')).toHaveText(
            'BOOKINGS.SUCCESS_WAIT_APPROVED',
        );
    });

    it('should not show the level name in place of a missing building name', () => {
        spectator.component.building.set(new Building({ name: 'Tower A' }));
        spectator.component.level.set(new BuildingLevel({ name: 'Level 3' }));
        expect(spectator.component.location()).toBe('Tower A, Level 3');

        spectator.component.building.set(new Building());
        expect(spectator.component.location()).toBe('Level 3');
    });

    it('should not report a success count when booking details cannot be loaded', async () => {
        localStorage.setItem(
            'PLACEOS.last_group_booking_ids',
            JSON.stringify(['101', '102']),
        );
        localStorage.setItem(
            'PLACEOS.last_group_booking_errors',
            JSON.stringify([
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                    error: 'Member refused',
                },
            ]),
        );
        vi.mocked(staff_bookings.show).mockRejectedValue(
            new Error('Network unavailable'),
        );

        await spectator.component['_loadGroupBookings']();
        await spectator.fixture.whenStable();

        expect(spectator.query('main > p')?.textContent).toContain(
            'BOOKINGS.DESK_GROUP_RESULTS_ERROR',
        );
        expect(spectator.query('main > p')?.textContent).not.toContain(
            'BOOKINGS.DESK_SUCCESS_GROUP',
        );
    });

    it('should use current desk names for group booking details', async () => {
        localStorage.setItem(
            'PLACEOS.last_group_booking_ids',
            JSON.stringify(['101', '102']),
        );
        localStorage.setItem(
            'PLACEOS.last_group_booking_errors',
            JSON.stringify([
                {
                    email: 'member.two@example.com',
                    name: 'Member Two',
                    asset_id: 'desk-2',
                    asset_name: 'Stale Desk Two',
                    error: 'Save failed',
                },
            ]),
        );
        // Staff booking ids are integers: 101 is the group, 102 the member
        vi.mocked(staff_bookings.show).mockImplementation(
            fromV1Mock(
                async (id: number) => {
                    const is_group = id === 101;
                    return {
                        id,
                        booking_type: is_group ? 'group' : 'desk',
                        user_email: 'member.one@example.com',
                        user_name: 'Member One',
                        asset_id: 'desk-1',
                        asset_name: 'Stale Desk One',
                    };
                },
                ['id'],
            ),
        );

        await (spectator.component as any)._loadGroupBookings();

        expect(list_resources).toHaveBeenCalled();
        expect(spectator.component.group_booking_items()).toEqual([
            expect.objectContaining({
                email: 'member.one@example.com',
                asset_name: 'Current Desk One',
                failed: false,
            }),
            expect.objectContaining({
                email: 'member.two@example.com',
                asset_name: 'Current Desk Two',
                failed: true,
            }),
        ]);
    });
});
