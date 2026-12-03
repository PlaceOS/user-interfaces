import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import {
    ExploreMapViewComponent,
    ExploreStateService,
    ExploreWayfindingService,
} from '@placeos/explore';
import { differenceInMinutes } from 'date-fns';
import { MockProvider } from 'ng-mocks';
import { FooterMenuComponent } from '../../app/components/footer-menu.component';
import { TopbarComponent } from '../../app/components/topbar.component';
import {
    ExploreComponent,
    msUntilMinuteChange,
} from '../../app/explore/explore.component';
import { LandingStateService } from '../../app/landing/landing-state.service';

describe('ExploreComponent', () => {
    let spectator: Spectator<ExploreComponent>;
    const upcoming_events = signal<any[]>([]);
    const directions_active = signal(false);
    const wayfinding_enabled = signal(false);
    const directionsTo = vi.fn();
    const levelWithID = vi.fn();
    const createComponent = createComponentFactory({
        component: ExploreComponent,
        providers: [
            MockProvider(LandingStateService, {
                upcoming_events,
            }),
            MockProvider(ExploreStateService, {
                setLevel: vi.fn(),
                setFeatures: vi.fn(),
            }),
            MockProvider(ExploreWayfindingService, {
                active: directions_active,
                enabled: wayfinding_enabled,
                directionsTo,
            } as never),
            MockProvider(OrganisationService, { levelWithID }),
        ],
        declarations: [
            mockComponent(TopbarComponent),
            mockComponent(FooterMenuComponent),
            mockComponent(ExploreMapViewComponent),
        ],
    });

    beforeEach(() => {
        upcoming_events.set([]);
        directions_active.set(false);
        wayfinding_enabled.set(false);
        directionsTo.mockClear();
        levelWithID.mockReturnValue({ id: 'lvl-1' });
        spectator = createComponent();
    });

    it('should place the upcoming booking pill below map controls on mobile', () => {
        upcoming_events.set([
            {
                title: 'Desk booking',
                type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                date_end: Date.now() + 2 * 60 * 60 * 1000,
                zones: ['lvl-1'],
            },
        ]);
        spectator.detectChanges();

        const pill = spectator.query('[name="upcoming-booking-map-pill"]');
        expect(pill).toHaveClass('top-20');
        expect(pill).toHaveClass('sm:top-2');
    });

    it('should hide the upcoming booking pill while directions show in its place', () => {
        upcoming_events.set([
            {
                title: 'Desk booking',
                type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                date_end: Date.now() + 2 * 60 * 60 * 1000,
                zones: ['lvl-1'],
            },
        ]);
        directions_active.set(true);
        spectator.detectChanges();
        expect(
            spectator.query('[name="upcoming-booking-map-pill"]'),
        ).toBeNull();

        directions_active.set(false);
        spectator.detectChanges();
        expect(
            spectator.query('[name="upcoming-booking-map-pill"]'),
        ).toBeTruthy();
    });

    it('should give directions to the booking when wayfinding is on, else pin it', () => {
        upcoming_events.set([
            {
                title: 'Desk booking',
                type: 'desk',
                date: Date.now() + 60 * 60 * 1000,
                date_end: Date.now() + 2 * 60 * 60 * 1000,
                zones: ['lvl-1'],
                extension_data: { map_id: 'desk-1' },
            },
        ]);
        const state = spectator.inject(ExploreStateService);
        wayfinding_enabled.set(true);
        spectator.detectChanges();
        spectator.click('[booking-location]');
        expect(directionsTo).toHaveBeenCalledWith({
            level_id: 'lvl-1',
            location: 'desk-1',
            name: 'Desk booking',
        });
        expect(state.setFeatures).not.toHaveBeenCalled();

        wayfinding_enabled.set(false);
        spectator.detectChanges();
        spectator.click('[booking-location]');
        expect(directionsTo).toHaveBeenCalledTimes(1);
        expect(state.setFeatures).toHaveBeenCalledWith(
            '_upcoming_',
            expect.any(Array),
        );
    });

    describe('countdown', () => {
        afterEach(() => vi.useRealTimers());

        it('should find the next time a whole-minute count changes', () => {
            const now = new Date(2026, 9, 15, 9, 0, 20).valueOf();
            const start = new Date(2026, 9, 15, 9, 30, 0).valueOf();
            const end = new Date(2026, 9, 15, 10, 0, 50).valueOf();
            // Start: 29 min 40 s left, so the count drops in 40 s + 1 ms.
            // End: 60 min 30 s left, so the count drops in 30 s + 1 ms.
            const delay = msUntilMinuteChange(now, [start, end]);
            expect(delay).toBe(30_001);
            expect(differenceInMinutes(end, now + delay)).toBe(
                differenceInMinutes(end, now) - 1,
            );
            expect(differenceInMinutes(end, now + delay - 1)).toBe(
                differenceInMinutes(end, now),
            );
            expect(msUntilMinuteChange(now, [now - 1, now])).toBeNull();
        });

        it('should update the countdown once a minute and keep it correct', async () => {
            vi.useFakeTimers();
            vi.setSystemTime(new Date(2026, 9, 15, 9, 0, 0));
            const start = new Date(2026, 9, 15, 9, 10, 0).valueOf();
            upcoming_events.set([
                {
                    title: 'Desk booking',
                    type: 'desk',
                    date: start,
                    date_end: start + 60 * 60 * 1000,
                    zones: ['lvl-1'],
                },
            ]);
            spectator.detectChanges();
            expect(spectator.component.begins_in()).toBe(10);

            const time = (spectator.component as any)._time;
            const set = vi.spyOn(time, 'set');
            for (let i = 0; i < 4; i++) {
                await vi.advanceTimersByTimeAsync(60_000);
                spectator.detectChanges();
            }
            // Four minutes pass: one update for each minute, not one each 300 ms
            expect(set.mock.calls.length).toBeLessThanOrEqual(5);
            expect(spectator.component.begins_in()).toBe(
                differenceInMinutes(start, Date.now()),
            );
            expect(spectator.component.begins_in()).toBe(6);
        });
    });
});
