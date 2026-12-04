import { computed, signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { MockPipe, MockProvider } from 'ng-mocks';

import { ExploreDirectionsComponent } from '../lib/explore-directions.component';
import { ExploreStateService } from '../lib/explore-state.service';
import { ExploreWayfindingService } from '../lib/explore-wayfinding.service';

describe('ExploreDirectionsComponent', () => {
    let spectator: Spectator<ExploreDirectionsComponent>;
    const pick = vi.fn();

    const createComponent = createComponentFactory({
        component: ExploreDirectionsComponent,
        providers: [
            MockProvider(ExploreStateService, {
                level: signal(null),
                setLevel: vi.fn(),
            } as never),
            MockProvider(ExploreWayfindingService, {
                status: signal('picking'),
                variant: signal('route'),
                destination: signal('Room 1'),
                summary: signal(''),
                steps: signal([]),
                stack: computed(() => null),
                overview: signal(false),
                start_points: signal([
                    {
                        id: 'l',
                        kind: 'lift',
                        name: 'Lift A',
                        x: 0.2,
                        y: 0.4,
                    },
                ]),
                pick,
                levelName: vi.fn(() => ''),
            } as never),
        ],
        declareComponent: false,
        overrideComponents: [
            [
                ExploreDirectionsComponent,
                {
                    remove: { imports: [TranslatePipe] },
                    add: {
                        imports: [
                            MockPipe(TranslatePipe, (key: string) => key),
                        ],
                    },
                },
            ],
        ],
    });

    beforeEach(() => {
        pick.mockClear();
        spectator = createComponent();
    });

    it('starts from a point picked with the keyboard, without tapping the map', async () => {
        const select = spectator.query('[start-from]') as HTMLElement;
        expect(select.getAttribute('aria-labelledby')).toBe(
            'wayfinding-start-from',
        );
        const press = async (key: string) => {
            select.dispatchEvent(new KeyboardEvent('keydown', { key }));
            spectator.detectChanges();
            await spectator.fixture.whenStable();
        };
        select.focus();
        // Open the list. The first point is active from the next frame.
        await press('ArrowDown');
        await new Promise((resolve) => requestAnimationFrame(resolve));
        await press('Enter');
        expect(pick).toHaveBeenCalledWith({ x: 0.2, y: 0.4 });
        // The list goes with the route, so focus moves to the panel
        spectator.detectChanges();
        expect(document.activeElement).toBe(spectator.query('section'));
    });
});

describe('ExploreDirectionsComponent with a route between buildings', () => {
    let spectator: Spectator<ExploreDirectionsComponent>;
    const step = (level_id: string, text: string, outdoor = false) => ({
        icon: 'directions_walk',
        text,
        level_id,
        outdoor,
    });

    const createComponent = createComponentFactory({
        component: ExploreDirectionsComponent,
        providers: [
            MockProvider(ExploreStateService, {
                level: signal(null),
            } as never),
            MockProvider(ExploreWayfindingService, {
                status: signal('ready'),
                variant: signal('route'),
                destination: signal('Lobby'),
                summary: signal(''),
                steps: signal([
                    step('a0', 'Walk'),
                    step('a0', 'Leave by the door', true),
                    step('b0', 'Go in by the door'),
                ]),
                stack: computed(() => null),
                overview: signal(false),
                outdoor: signal(false),
                start_points: signal([]),
                levelName: vi.fn(() => 'Ground'),
                buildingName: vi.fn((id: string) =>
                    id === 'a0' ? 'North' : 'South',
                ),
                showOutdoor: vi.fn(),
                showLevel: vi.fn(),
            } as never),
        ],
        overrideComponents: [
            [
                ExploreDirectionsComponent,
                {
                    remove: { imports: [TranslatePipe] },
                    add: {
                        imports: [
                            MockPipe(TranslatePipe, (key: string) => key),
                        ],
                    },
                },
            ],
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('names the buildings, and puts the walk outside under its own heading', () => {
        expect(
            spectator
                .queryAll('[level] span')
                .map((el) => el.textContent?.trim()),
        ).toEqual(['North · Ground', 'South · Ground']);
        spectator.click('[outdoor]');
        const wayfinding = spectator.inject(ExploreWayfindingService);
        expect(wayfinding.showOutdoor).toHaveBeenCalledWith(true);
        spectator.click(spectator.queryAll('[level]')[1]);
        expect(wayfinding.showLevel).toHaveBeenCalledWith('b0');
    });
});
