import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { ActionIconComponent } from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Booking, SettingsService } from '@placeos/common';
import { IconComponent, SimpleTableComponent } from '@placeos/components';
import { DeskBookingsComponent } from '../../app/desks/desk-bookings.component';
import { DesksStateService } from '../../app/desks/desks-state.service';

describe('DeskBookingsComponent', () => {
    let spectator: Spectator<DeskBookingsComponent>;
    const bookings = signal<Booking[]>([]);
    const loading = signal(false);
    const filters_changed = signal(false);
    const has_more_pages = signal(false);
    const createComponent = createComponentFactory({
        component: DeskBookingsComponent,
        providers: [
            MockProvider(DesksStateService, {
                load_error: signal(false),
                setFilters: vi.fn(),
                bookings,
                filters: signal({}),
                has_more_pages,
                last_updated: signal(0),
                loading,
                filters_changed,
                nextPage: vi.fn(),
                refresh: vi.fn(),
                viewBookingHistory: vi.fn(),
            }),
            MockProvider(SettingsService, { time_format: 'h:mm a' }),
        ],
        declarations: [
            MockComponent(ActionIconComponent),
            MockComponent(IconComponent),
        ],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
    });

    beforeEach(() => {
        bookings.set([]);
        loading.set(false);
        filters_changed.set(false);
        has_more_pages.set(false);
        spectator = createComponent();
    });

    it('should load the next page with a spinner when the end of the list scrolls into view', async () => {
        const observers: IntersectionObserverCallback[] = [];
        vi.stubGlobal(
            'IntersectionObserver',
            class {
                constructor(callback: IntersectionObserverCallback) {
                    observers.push(callback);
                }
                public observe = vi.fn();
                public disconnect = vi.fn();
            },
        );
        const state = spectator.inject(DesksStateService);
        let finishPage!: () => void;
        const page = new Promise<void>((resolve) => (finishPage = resolve));
        vi.mocked(state.nextPage).mockReturnValueOnce(page);
        const scrollIntoView = (index: number) =>
            observers[index](
                [{ isIntersecting: true } as IntersectionObserverEntry],
                {} as IntersectionObserver,
            );

        has_more_pages.set(true);
        spectator.detectChanges();
        scrollIntoView(0);
        spectator.detectChanges();
        expect(state.nextPage).toHaveBeenCalledTimes(1);
        expect(spectator.query('app-spinner')).toBeTruthy();

        finishPage();
        await page;
        await Promise.resolve();
        spectator.detectChanges();
        expect(spectator.query('app-spinner')).toBeFalsy();

        // A new sentinel renders after the page loads, so a list that still
        // does not fill the view keeps loading
        scrollIntoView(1);
        expect(state.nextPage).toHaveBeenCalledTimes(2);

        vi.unstubAllGlobals();
    });

    it('should keep rows while more pages load and hide them after a filter change', () => {
        bookings.set([new Booking({ id: 'booking-1' })]);
        loading.set(true);
        expect(spectator.component.bookings()).toHaveLength(1);

        filters_changed.set(true);
        expect(spectator.component.bookings()).toHaveLength(0);
    });

    it.each([
        { rejected: true },
        { status: 'declined' as const },
        { checked_out_at: Math.floor(Date.now() / 1000) },
        { deleted: true },
        { booking_start: Math.floor(Date.now() / 1000) - 7200, duration: 60 },
    ])(
        'should disable status and check-in menus for a completed booking: %j',
        async (state) => {
            bookings.set([
                new Booking({
                    id: 'booking-1',
                    booking_start: Math.floor(Date.now() / 1000),
                    duration: 60,
                    ...state,
                }),
            ]);
            await spectator.fixture.whenStable();
            const triggers = spectator.queryAll<HTMLButtonElement>(
                'button[ripple][class*="rounded-3xl"]',
            );
            expect(triggers).toHaveLength(2);
            expect(triggers.every((button) => button.disabled)).toBe(true);
        },
    );

    it('should allow status and check-in menus for an active booking', async () => {
        bookings.set([
            new Booking({
                id: 'booking-1',
                booking_start: Math.floor(Date.now() / 1000),
                duration: 60,
            }),
        ]);
        await spectator.fixture.whenStable();
        const triggers = spectator.queryAll<HTMLButtonElement>(
            'button[ripple][class*="rounded-3xl"]',
        );
        expect(triggers).toHaveLength(2);
        expect(triggers.every((button) => !button.disabled)).toBe(true);
    });

    it('should hide cancellation for rejected bookings when deletion is enabled', async () => {
        spectator.component.can_delete.set(true);
        bookings.set([new Booking({ id: 'booking-1', rejected: true })]);
        await spectator.fixture.whenStable();
        expect(
            spectator.query('button[icon][ripple][cdkMenuTriggerFor]'),
        ).not.toExist();
        expect(
            spectator.query('[data-testid="desk-booking-history"]'),
        ).toExist();
    });

    it('should keep the history action available when deleting is disabled', () => {
        bookings.set([new Booking({ id: 'booking-1' })]);
        spectator.detectChanges();

        const table = spectator.query(SimpleTableComponent);
        expect(table?.active_columns().map((column) => column.key)).toContain(
            'actions',
        );
        expect(
            spectator.query('[data-testid="desk-booking-history"]'),
        ).toExist();
    });

    it('should open booking history from the list action', () => {
        const booking = new Booking({ id: 'booking-1' });
        bookings.set([booking]);
        spectator.detectChanges();

        spectator.click('[data-testid="desk-booking-history"]');

        expect(
            spectator.inject(DesksStateService).viewBookingHistory,
        ).toHaveBeenCalledWith(expect.objectContaining({ id: booking.id }));
    });
});
