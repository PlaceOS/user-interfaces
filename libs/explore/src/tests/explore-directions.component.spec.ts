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
