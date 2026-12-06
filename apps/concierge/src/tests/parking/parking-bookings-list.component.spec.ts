import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { Booking, settingSignal, SettingsService } from '@placeos/common';
import { SimpleTableComponent } from '@placeos/components';
import { MockProvider } from 'ng-mocks';

import { ParkingBookingsListComponent } from '../../app/parking/parking-bookings-list.component';
import { ParkingStateService } from '../../app/parking/parking-state.service';

describe('ParkingBookingsListComponent', () => {
    let spectator: Spectator<ParkingBookingsListComponent>;
    let bookings: Booking[] = [];
    let can_approve = true;
    let show_requests = true;
    let hide_bay_number = false;
    let hide_assign_space = false;
    let show_waitlist = true;
    let show_user_groups: string[] = [];
    let space_restriction_options: { id: number; name: string }[] = [];
    let custom_booking_columns: unknown[] = [];
    let bookable_hours: { start: number; end: number } | undefined;
    let timezone = 'Australia/Perth';
    let selected_date = Date.now();
    let request_filter: 'all' | 'bookings' | 'requests' | 'waitlist' = 'all';
    const use_region = signal(false);

    const createComponent = createComponentFactory({
        component: ParkingBookingsListComponent,
        providers: [
            MockProvider(ParkingStateService, {
                use_region,
                bookingLocation: vi.fn(() => ({
                    building_name: 'Tower A',
                    level_name: 'P1',
                    location: 'Tower A P1',
                })),
                load_error: signal(false),
                bookings: (() => bookings) as any,
                options: (() => ({
                    date: selected_date,
                    search: '',
                    zones: [],
                    period: 'day',
                    request_filter,
                })) as any,
                loading: (() => []) as any,
                period: (() => 'day') as any,
                has_more_pages: (() => false) as any,
                last_updated: (() => 0) as any,
                nextPage: vi.fn(),
                refresh: vi.fn(),
                filterEventList: vi.fn((list: Booking[]) => list),
                filterEventSearch: vi.fn((list: Booking[]) => list),
                rejectBooking: vi.fn(),
                approveBooking: vi.fn(),
                editReservation: vi.fn(),
                assignSpace: vi.fn(),
                removeBooking: vi.fn(),
                viewBookingHistory: vi.fn(),
                isRequest: vi.fn((booking: Booking) =>
                    booking.asset_id?.startsWith('unallocated'),
                ),
                isManualRequest: vi.fn(
                    (booking: Booking) =>
                        !!booking.extension_data?.approver_group,
                ),
                isWaitlisted: vi.fn(
                    (booking: Booking) => booking.id === 'waitlisted',
                ),
                canApproveBooking: vi.fn(() => can_approve),
                get timezone() {
                    return timezone;
                },
            }),
            MockProvider(SettingsService as any, {
                get: vi.fn((name: string) =>
                    name === 'app.parking.show_requests'
                        ? show_requests
                        : name === 'app.parking.show_waitlist'
                          ? show_waitlist
                          : name === 'app.parking.hide_bay_number'
                            ? hide_bay_number
                            : name === 'app.parking.hide_assign_space'
                              ? hide_assign_space
                              : name === 'app.parking.show_user_groups'
                                ? show_user_groups
                                : name ===
                                    'app.parking.request_space_restrictions'
                                  ? space_restriction_options
                                  : name ===
                                      'app.parking.custom_booking_columns'
                                    ? custom_booking_columns
                                    : name === 'app.parking.bookable_hours'
                                      ? bookable_hours
                                      : false,
                ),
                signal: vi.fn((_: string, initial: boolean) => signal(initial)),
                time_format: 'h:mm a',
            }),
        ],
    });

    beforeEach(() => {
        bookings = [];
        can_approve = true;
        show_requests = true;
        hide_bay_number = false;
        hide_assign_space = false;
        show_waitlist = true;
        show_user_groups = [];
        space_restriction_options = [];
        custom_booking_columns = [];
        bookable_hours = undefined;
        timezone = 'Australia/Perth';
        selected_date = Date.now();
        request_filter = 'all';
        use_region.set(false);
        settingSignal('parking.allow_editing', true).set(true);
        settingSignal('parking.allow_deleting', false).set(false);
    });

    it('should show the vehicle type column when requests are enabled', () => {
        show_requests = true;
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'tentative',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(table?.active_columns().map((column) => column.key)).toEqual([
            'state',
            'vehicle_type',
            'date',
            'bay_number',
            'user_name',
            'booked_by_name',
            'plate_number',
            'status',
            'created_at',
            'space_restriction',
            'actions',
        ]);
    });

    it('should expose requested at from booking created_at', () => {
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                created_at: 1_700_000_000,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        expect(spectator.component.filtered_events()[0]).toMatchObject({
            created_at: 1_700_000_000_000,
        });
    });

    it('should hide the vehicle type column when requests are disabled', () => {
        show_requests = false;
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(
            table?.active_columns().map((column) => column.key),
        ).not.toContain('vehicle_type');
    });

    it('should expose the parking display timezone', () => {
        timezone = 'Australia/Perth';
        spectator = createComponent();

        expect(spectator.component.timezone).toBe('Australia/Perth');
    });

    it('should show start and end times for all-day bookings', () => {
        selected_date = new Date(2026, 6, 21, 8).valueOf();
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                all_day: true,
                date: new Date(2026, 6, 21, 8).valueOf(),
                date_end: new Date(2026, 6, 21, 17).valueOf(),
                duration: 9 * 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const time = spectator.query('[data-testid="parking-booking-time"]');
        expect(time).toHaveText('8:00 AM–5:00 PM');
        expect(time).not.toHaveText('All Day');
    });

    it('should show all day when the booking matches the bookable period', () => {
        bookable_hours = { start: 8, end: 17 };
        // `isParkingAllDayBooking` converts the booking into `timezone`
        // (Australia/Perth here) before checking that it starts and ends on the
        // same day. Building these from machine-local hours only holds while
        // the runner sits near +08:00 — on a UTC runner the end lands on the
        // following Perth day and the booking stops reading as all-day. So
        // state the instants in Perth, which is what the assertion is about.
        selected_date = new Date('2026-07-21T08:00:00+08:00').valueOf();
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                all_day: true,
                date: new Date('2026-07-21T08:00:00+08:00').valueOf(),
                date_end: new Date('2026-07-21T17:00:00+08:00').valueOf(),
                duration: 9 * 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        expect(spectator.component.isAllDayBooking(bookings[0])).toBe(true);
        expect(
            spectator.query('[data-testid="parking-booking-time"]'),
        ).not.toHaveText(':');
    });

    it('should only show bookings that start on the selected day', () => {
        selected_date = new Date('2026-08-03T12:00:00+08:00').valueOf();
        bookings = [
            {
                id: 'previous-day',
                asset_id: 'bay-1',
                status: 'approved',
                date: new Date('2026-08-02T17:30:00+08:00').valueOf(),
                date_end: new Date('2026-08-03T06:30:00+08:00').valueOf(),
                duration: 13 * 60,
            },
            {
                id: 'selected-day',
                asset_id: 'bay-2',
                status: 'approved',
                date: new Date('2026-08-03T17:30:00+08:00').valueOf(),
                date_end: new Date('2026-08-04T06:30:00+08:00').valueOf(),
                duration: 13 * 60,
            },
        ] as Booking[];
        spectator = createComponent();

        expect(
            spectator.component.filtered_events().map(({ id }) => id),
        ).toEqual(['selected-day']);
    });

    it('should mark overnight booking end times as the next day', () => {
        selected_date = new Date('2026-08-03T12:00:00+08:00').valueOf();
        bookings = [
            {
                id: 'overnight',
                asset_id: 'bay-1',
                status: 'approved',
                date: new Date('2026-08-03T17:30:00+08:00').valueOf(),
                date_end: new Date('2026-08-04T06:30:00+08:00').valueOf(),
                duration: 13 * 60,
            } as Booking,
        ];
        spectator = createComponent();

        expect(spectator.query('sup')).toHaveText('+1');
    });

    it('should add custom extension data columns', () => {
        custom_booking_columns = [
            { field: 'cost_code', name: 'Cost Code' },
            { field: 'vehicle.colour', display_name: 'Vehicle Colour' },
        ];
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: {
                    cost_code: 'CC-123',
                    vehicle: { colour: 'Blue' },
                },
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(table?.active_columns().map((column) => column.key)).toContain(
            'extension_data.cost_code',
        );
        expect(table?.active_columns().map((column) => column.name)).toContain(
            'Vehicle Colour',
        );
        expect(spectator.component.filtered_events()[0]).toMatchObject({
            'extension_data.cost_code': 'CC-123',
            'extension_data.vehicle.colour': 'Blue',
        });
    });

    it('should sort user groups alphabetically by the first group', () => {
        show_user_groups = ['Alpha', 'Beta', 'Gamma', 'Zulu'];
        bookings = [
            {
                id: 'booking-beta',
                asset_id: 'bay-1',
                date: selected_date,
                extension_data: { user_groups: ['Beta', 'Alpha'] },
            },
            {
                id: 'booking-alpha',
                asset_id: 'bay-2',
                date: selected_date,
                extension_data: { user_groups: ['Alpha', 'Zulu'] },
            },
            {
                id: 'booking-gamma',
                asset_id: 'bay-3',
                date: selected_date,
                extension_data: { user_groups: ['Gamma'] },
            },
        ] as unknown as Booking[];
        spectator = createComponent();

        const table =
            spectator.query<SimpleTableComponent<Booking>>(
                SimpleTableComponent,
            );
        table?.setSort('user_groups');

        expect(table?.data_view().map((booking) => booking.id)).toEqual([
            'booking-alpha',
            'booking-beta',
            'booking-gamma',
        ]);

        table?.setSort('user_groups');

        expect(table?.data_view().map((booking) => booking.id)).toEqual([
            'booking-gamma',
            'booking-beta',
            'booking-alpha',
        ]);
        expect(
            table
                ?.column('user_groups')
                ?.sort_fn?.(['Alpha', 'Zulu'], ['Alpha', 'Beta']),
        ).toBe(0);
    });

    it('should show request and allocation parking groups', () => {
        show_user_groups = ['Staff'];
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                date: selected_date,
                extension_data: {
                    user_groups: ['Staff'],
                    parking_group: '  HIO PlaceOS P1 Parking  ',
                },
            },
        ] as unknown as Booking[];
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        const columns = table?.active_columns();

        expect(columns?.map((column) => column.key)).toEqual(
            expect.arrayContaining(['user_groups', 'parking_group']),
        );
        expect(
            columns?.findIndex((column) => column.key === 'parking_group'),
        ).toBe(
            (columns?.findIndex((column) => column.key === 'user_groups') ??
                -1) + 1,
        );
        expect(spectator.component.filtered_events()[0]).toMatchObject({
            user_groups: ['Staff'],
            parking_group: 'HIO PlaceOS P1 Parking',
        });
    });

    it('should leave missing or blank allocation groups empty', () => {
        spectator = createComponent();

        expect(
            spectator.component.allocationGroup({
                extension_data: { parking_group: '   ' },
            } as unknown as Booking),
        ).toBe('');
        expect(
            spectator.component.allocationGroup({
                extension_data: { parking_group: null },
            } as unknown as Booking),
        ).toBe('');
        expect(spectator.component.allocationGroup({} as Booking)).toBe('');
    });

    it('should resolve and sort parking space restrictions by name', () => {
        show_user_groups = ['Staff'];
        space_restriction_options = [
            { id: 2, name: 'Electric Vehicle' },
            { id: 9, name: 'ACROD (Max height 2.1m)' },
            { id: 1, name: 'None' },
        ];
        bookings = [
            {
                id: 'booking-electric',
                asset_id: 'bay-2',
                date: selected_date,
                extension_data: {
                    user_groups: ['Staff'],
                    space_restrictions: 2,
                },
            },
            {
                id: 'booking-none',
                asset_id: 'bay-3',
                date: selected_date,
                extension_data: { space_restrictions: 1 },
            },
            {
                id: 'booking-acrod',
                asset_id: 'bay-1',
                date: selected_date,
                extension_data: { space_restrictions: 9 },
            },
        ] as unknown as Booking[];
        spectator = createComponent();

        const table =
            spectator.query<SimpleTableComponent<Booking>>(
                SimpleTableComponent,
            );
        const column_keys = table?.active_columns().map((column) => column.key);

        expect(
            spectator.component
                .filtered_events()
                .find((booking) => booking.id === 'booking-electric'),
        ).toMatchObject({
            id: 'booking-electric',
            space_restriction: 'Electric Vehicle',
        });
        expect(column_keys?.indexOf('space_restriction')).toBe(
            (column_keys?.indexOf('parking_group') ?? -1) + 1,
        );
        expect(table?.column('space_restriction')?.name).toBe(
            'Space Restriction',
        );

        table?.setSort('space_restriction');

        expect(table?.data_view().map((booking) => booking.id)).toEqual([
            'booking-acrod',
            'booking-electric',
            'booking-none',
        ]);
    });

    it('should show the building and level column only for the region scope', () => {
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                zones: ['bld-1', 'lvl-1'],
                date: selected_date,
                date_end: selected_date + 60 * 60 * 1000,
                extension_data: {},
            } as unknown as Booking,
        ];
        spectator = createComponent();
        const columnKeys = () =>
            spectator
                .query(SimpleTableComponent)
                ?.active_columns()
                .map((column) => column.key);
        expect(columnKeys()).not.toContain('location');

        use_region.set(true);
        spectator.detectChanges();

        expect(columnKeys()).toContain('location');
        expect(spectator.component.filtered_events()[0]).toMatchObject({
            building_name: 'Tower A',
            level_name: 'P1',
            location: 'Tower A P1',
        });
        expect(
            spectator.query('[data-testid="parking-booking-location"]')
                ?.textContent,
        ).toContain('Tower A');
    });

    it('should hide the bay number column when viewing requests', () => {
        request_filter = 'requests';
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(
            table?.active_columns().map((column) => column.key),
        ).not.toContain('bay_number');
    });

    it('should hide the bay number column when the setting is enabled', () => {
        hide_bay_number = true;
        request_filter = 'bookings';
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(
            table?.active_columns().map((column) => column.key),
        ).not.toContain('bay_number');
    });

    it('should show parking request notes when bookings include notes', () => {
        bookings = [
            {
                id: 'request-1',
                asset_id: 'unallocated-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: { notes: 'After hours access required' },
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const table = spectator.query(SimpleTableComponent);
        expect(table?.active_columns().map((column) => column.key)).toContain(
            'notes',
        );
        expect(spectator.component.filtered_events()[0]).toMatchObject({
            notes: 'After hours access required',
        });
    });

    it('should hide the assign space action when the setting is enabled', () => {
        hide_assign_space = true;
        bookings = [
            {
                id: 'request-1',
                asset_id: 'unallocated-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: {},
            } as unknown as Booking,
        ];
        spectator = createComponent();

        expect(
            spectator
                .queryAll('icon')
                .some((icon) => icon.textContent?.includes('add_location')),
        ).toBe(false);
    });

    it('should keep the history action available when no edit actions are available', () => {
        hide_assign_space = true;
        request_filter = 'bookings';
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();
        spectator.component.can_edit.set(false);
        spectator.detectChanges();

        const table = spectator.query(SimpleTableComponent);
        expect(table?.active_columns().map((column) => column.key)).toContain(
            'actions',
        );
        expect(
            spectator.query('[data-testid="parking-booking-history"]'),
        ).toExist();
    });

    it('should open booking history from the day view action', () => {
        const booking = {
            id: 'booking-1',
            asset_id: 'bay-1',
            status: 'approved',
            date: Date.now(),
            date_end: Date.now() + 60 * 60 * 1000,
            duration: 60,
        } as unknown as Booking;
        bookings = [booking];
        spectator = createComponent();

        spectator.click('[data-testid="parking-booking-history"]');

        expect(
            spectator.inject(ParkingStateService).viewBookingHistory,
        ).toHaveBeenCalledWith(expect.objectContaining({ id: booking.id }));
    });

    it('should show the delete action when deleting is enabled', () => {
        hide_assign_space = true;
        request_filter = 'bookings';
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        settingSignal('parking.allow_deleting', false).set(true);
        spectator = createComponent();
        spectator.component.can_edit.set(false);
        spectator.detectChanges();

        expect(
            spectator
                .queryAll('icon')
                .some((icon) => icon.textContent?.includes('delete')),
        ).toBe(true);
    });

    it('should show cancelled bookings in red and disable their mutating actions', () => {
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'unallocated-1',
                status: 'cancelled',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        settingSignal('parking.allow_deleting', false).set(true);
        spectator = createComponent();

        const status_button = spectator.query('button[status-chip]');
        const action_button = (icon_name: string) =>
            spectator
                .queryAll('icon')
                .find((icon) => icon.textContent?.includes(icon_name))
                ?.closest('button');

        expect(spectator.component.statusLabel(bookings[0])).toBe(
            'COMMON.TYPE_CANCELLED',
        );
        expect(status_button).toBeDisabled();
        expect(spectator.component.statusChip(bookings[0]).color).toBe(
            'var(--error)',
        );
        expect(action_button('add_location')).toBeDisabled();
        expect(action_button('edit')).toBeDisabled();
        expect(action_button('delete')).toBeDisabled();
        expect(action_button('history')).not.toBeDisabled();
    });

    it('should map bookings to the expected vehicle type labels', () => {
        spectator = createComponent();

        expect(
            spectator.component.vehicleTypeLabel({ asset_id: 'bay-1' } as any),
        ).toBe('BOOKINGS.PARKING_VEHICLE_CAR');
        expect(
            spectator.component.vehicleTypeLabel({
                extension_data: { vehicle_type: 'truck' },
            } as any),
        ).toBe('BOOKINGS.PARKING_VEHICLE_TRUCK');
    });

    it('should map bookings to the expected vehicle type icons', () => {
        spectator = createComponent();

        expect(
            spectator.component.vehicleTypeIcon({ asset_id: 'bay-1' } as any),
        ).toBe('directions_car');
        expect(
            spectator.component.vehicleTypeIcon({
                extension_data: { vehicle_type: 'bike' },
            } as any),
        ).toBe('pedal_bike');
        expect(
            spectator.component.vehicleTypeIcon({
                extension_data: { vehicle_type: 'van' },
            } as any),
        ).toBe('airport_shuttle');
        expect(
            spectator.component.vehicleTypeIcon({
                extension_data: { vehicle_type: 'other' },
            } as any),
        ).toBe('category');
    });

    it('should hide waitlisted state when the setting is disabled', () => {
        show_waitlist = false;
        spectator = createComponent();

        expect(
            spectator.component.statusTone({
                id: 'waitlisted',
                asset_id: 'unallocated-1',
                approved: false,
                status: 'tentative',
                process_state: 'wait_list',
            } as any),
        ).toBe('warning');
    });

    it('should sort bays in natural order', () => {
        bookings = ['B10', 'B2', ''].map(
            (asset_name) =>
                ({
                    asset_id: 'bay',
                    asset_name,
                    date: selected_date,
                    date_end: selected_date + 60 * 60 * 1000,
                }) as unknown as Booking,
        );
        spectator = createComponent();

        expect(
            spectator.component
                .filtered_events()
                .map(({ asset_name }) => asset_name),
        ).toEqual(['', 'B2', 'B10']);
    });

    it('should map bookings to sortable vehicle type values', () => {
        bookings = [
            {
                asset_id: 'bay-1',
                date: selected_date,
                date_end: selected_date + 60 * 60 * 1000,
                extension_data: { vehicle_type: 'truck' },
            } as unknown as Booking,
        ];
        spectator = createComponent();

        expect(spectator.component.filtered_events()[0]).toMatchObject({
            vehicle_type: 'truck',
        });
    });

    it('should show the status action as disabled when the user cannot approve the booking', () => {
        can_approve = false;
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const status_button = spectator.query('button[status-chip]');

        expect(status_button).toBeDisabled();
        expect(spectator.component.statusChip(bookings[0]).color).toBe(
            'var(--success)',
        );
    });

    it('should show assigned bookings as assigned and disable status actions', () => {
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: { is_assigned: true },
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const booking = {
            asset_id: 'bay-1',
            status: 'tentative',
            extension_data: { is_assigned: true },
        } as unknown as Booking;
        const status_button = spectator.query('button[status-chip]');

        expect(spectator.component.statusLabel(booking)).toBe(
            'APP.CONCIERGE.BOOKING_STATUS_ASSIGNED',
        );
        expect(spectator.component.isStatusActionDisabled(booking)).toBe(true);
        expect(status_button).toBeDisabled();
        expect(spectator.component.statusChip(booking).color).toBe(
            'var(--secondary)',
        );
        expect(
            spectator
                .queryAll('icon')
                .some((icon) => icon.textContent?.includes('expand_more')),
        ).toBe(false);
    });

    it('should show deleted bookings as cancelled in red and disable status actions', () => {
        bookings = [
            {
                id: 'booking-1',
                asset_id: 'bay-1',
                status: 'approved',
                deleted: true,
                date: Date.now(),
                date_end: Date.now() + 60 * 60 * 1000,
                duration: 60,
                extension_data: {},
            } as unknown as Booking,
        ];
        spectator = createComponent();

        const booking = {
            asset_id: 'bay-1',
            status: 'approved',
            deleted: true,
            extension_data: {},
        } as unknown as Booking;
        const status_button = spectator.query('button[status-chip]');

        expect(spectator.component.statusLabel(booking)).toBe(
            'APP.CONCIERGE.BOOKING_STATUS_DELETED',
        );
        expect(spectator.component.isStatusActionDisabled(booking)).toBe(true);
        expect(status_button).toBeDisabled();
        expect(spectator.component.statusChip(booking).color).toBe(
            'var(--error)',
        );
        expect(
            spectator
                .queryAll('icon')
                .some((icon) => icon.textContent?.includes('expand_more')),
        ).toBe(false);
    });

    it('should show bay blockouts with only the bay, booker, status and actions', () => {
        bookings = [
            new Booking({
                id: 'blockout-1',
                asset_id: 'bay-1',
                user_name: 'Lexie Morris',
                booked_by_name: 'Lexie Morris',
                booking_start: Math.floor(Date.now() / 1000),
                booking_end: Math.floor(Date.now() / 1000) + 3600,
                approved: true,
                timezone,
                extension_data: {
                    request_type: 'blockout',
                    plate_number: 'ABC123',
                },
            }),
        ];
        spectator = createComponent();
        spectator.component.can_edit.set(false);
        spectator.detectChanges();

        const text = spectator.element.textContent || '';
        expect(
            spectator.query('[data-testid="parking-blockout-status"]'),
        ).toBeTruthy();
        expect(text).not.toContain('ABC123');
        // The booker name shows once, in the reserved by column
        expect(text.split('Lexie Morris').length - 1).toBe(1);
        const icons = spectator
            .queryAll('icon')
            .map((icon) => icon.textContent?.trim());
        expect(icons).toContain('do_not_disturb_on');
        expect(icons).toEqual(
            expect.arrayContaining(['history', 'edit', 'delete']),
        );
        // Blockouts cannot be approved or rejected
        expect(icons).not.toContain('arrow_drop_down');
    });

    it('should not show a deleted bay blockout as blocked', () => {
        bookings = [
            new Booking({
                id: 'blockout-1',
                asset_id: 'bay-1',
                booking_start: Math.floor(Date.now() / 1000),
                booking_end: Math.floor(Date.now() / 1000) + 3600,
                deleted: true,
                timezone,
                extension_data: { request_type: 'blockout' },
            }),
        ];
        spectator = createComponent();
        spectator.detectChanges();

        expect(
            spectator.query('[data-testid="parking-blockout-status"]'),
        ).toBeFalsy();
    });
});
