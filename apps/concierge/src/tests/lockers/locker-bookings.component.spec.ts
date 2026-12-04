import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { SettingsService } from '@placeos/common';
import { IconComponent, SimpleTableComponent } from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { LockerBookingsComponent } from '../../app/lockers/locker-bookings.component';
import { LockerStateService } from '../../app/lockers/locker-state.service';

describe('LockerBookingsComponent', () => {
    let spectator: Spectator<LockerBookingsComponent>;
    let state: any;

    const createComponent = createComponentFactory({
        component: LockerBookingsComponent,
        declarations: [
            MockComponent(IconComponent),
            MockComponent(SimpleTableComponent),
        ],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
        providers: [MockProvider(SettingsService, { time_format: 'h:mm a' })],
    });

    beforeEach(() => {
        state = {
            filters: signal({}),
            search: signal(''),
            has_more_pages: signal(false),
            load_error: signal(false),
            loading: signal(''),
            lockers: signal([{ id: 'locker-1', name: 'Locker 1' }]),
            filtered_bookings: signal([
                { id: 'bk-1', date: 1_000, duration: 30 },
            ]),
            nextPage: vi.fn(),
            checkinLocker: vi.fn(async () => null),
            approveLocker: vi.fn(async () => null),
            rejectLocker: vi.fn(async () => null),
        };
        spectator = createComponent({
            providers: [{ provide: LockerStateService, useValue: state }],
        });
    });

    it('should derive an end timestamp for each booking', () => {
        expect(spectator.component.bookings()).toEqual([
            { id: 'bk-1', date: 1_000, duration: 30, end: 1_000 + 30 * 60_000 },
        ]);
    });

    it('should name a locker from the loaded lockers, falling back to the id', () => {
        const name = (row: any) => spectator.component.lockerName(row);
        expect(name({ asset_id: 'locker-1', asset_name: 'locker-1' })).toBe(
            'Locker 1',
        );
        expect(name({ asset_id: 'locker-9', asset_name: 'Named' })).toBe(
            'Named',
        );
        expect(name({ asset_id: 'locker-9', asset_name: '' })).toBe('locker-9');
    });

    it('should colour the status chip from the booking state', () => {
        const chip = (row: any) => spectator.component.statusChip(row);
        expect(chip({ status: 'approved', deleted: true }).label).toBe(
            'APP.CONCIERGE.BOOKING_STATUS_DELETED',
        );
        expect(chip({ status: 'approved' }).color).toBe('var(--success)');
        expect(chip({ status: 'declined' }).color).toBe('var(--error)');
        expect(chip({ status: 'tentative' }).color).toBe('var(--warn)');
    });

    it('should request the next page when loading more', () => {
        spectator.component.loadMore();
        expect(state.nextPage).toHaveBeenCalledTimes(1);
    });

    it('should toggle loading state around an approve action', async () => {
        const booking = { id: 'bk-1' };
        const promise = spectator.component.approve(booking);
        expect(spectator.component.loading()).toBe('approve');

        await promise;

        expect(state.approveLocker).toHaveBeenCalledWith(booking);
        expect(spectator.component.loading()).toBe('');
    });

    it('should update the check-in flag on the booking after checkin', async () => {
        const booking: any = { id: 'bk-1' };
        await spectator.component.checkin(booking, true);

        expect(state.checkinLocker).toHaveBeenCalledWith(booking, true);
        expect(booking.checked_in).toBe(true);
        expect(spectator.component.loading()).toBe('');
    });
});
