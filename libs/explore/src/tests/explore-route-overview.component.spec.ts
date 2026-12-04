import { computed, signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator';
import type { Route } from '@placeos/wayfinding';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { MockComponent, MockPipe, MockProvider } from 'ng-mocks';

import { ExploreRouteOverviewComponent } from '../lib/explore-route-overview.component';
import { ExploreStateService } from '../lib/explore-state.service';
import { ExploreWayfindingService } from '../lib/explore-wayfinding.service';
import { routeStack } from '../lib/route-stack';

const ROUTE: Route = {
    legs: [
        {
            level_id: 'l1',
            points: [
                { x: 0.1, y: 0.5 },
                { x: 0.5, y: 0.5 },
            ],
            distance_m: 8,
        },
        {
            level_id: 'l0',
            points: [
                { x: 0.5, y: 0.5 },
                { x: 0.9, y: 0.5 },
            ],
            distance_m: 8,
        },
    ],
    transfers: [
        {
            kind: 'lift',
            name: 'Lift A',
            from_level_id: 'l1',
            to_level_id: 'l0',
            floors: -1,
        },
    ],
    distance_m: 16,
    end_point: null,
};
const LEVELS = new Map([
    ['l1', { width_m: 20, height_m: 10, floor: 1 }],
    ['l0', { width_m: 20, height_m: 10, floor: 0 }],
]);

describe('ExploreRouteOverviewComponent', () => {
    let spectator: Spectator<ExploreRouteOverviewComponent>;
    const overview = signal(true);

    const createComponent = createComponentFactory({
        component: ExploreRouteOverviewComponent,
        providers: [
            MockProvider(ExploreStateService, {
                level: signal(null),
                setLevel: vi.fn(),
            } as never),
            MockProvider(ExploreWayfindingService, {
                stack: computed(() => routeStack(ROUTE, LEVELS)),
                overview,
                variant: signal('route'),
                levelName: (id: string) => (id === 'l1' ? 'Level 1' : 'Ground'),
                levelMap: (id: string) => `/maps/${id}.svg`,
                showLevel: vi.fn(() => overview.set(false)),
            } as never),
        ],
        overrideComponents: [
            [
                ExploreRouteOverviewComponent,
                {
                    remove: { imports: [IconComponent, TranslatePipe] },
                    add: {
                        imports: [
                            MockComponent(IconComponent),
                            MockPipe(TranslatePipe, (key: string) => key),
                        ],
                    },
                },
            ],
        ],
    });

    beforeEach(() => {
        overview.set(true);
        spectator = createComponent();
    });

    it('draws each level of the route, joined by the lift', () => {
        expect(
            spectator.queryAll('[level]').map((el) => el.textContent?.trim()),
        ).toEqual(['Ground', 'Level 1']);
        expect(
            spectator.queryAll('image').map((el) => el.getAttribute('href')),
        ).toEqual(['/maps/l0.svg', '/maps/l1.svg']);
        expect(spectator.query('[link]')?.textContent).toContain('Lift A');
    });

    it('shows a level on the map in place of the overview', () => {
        spectator.click(spectator.queryAll('[level]')[1]);
        expect(
            spectator.inject(ExploreWayfindingService).showLevel,
        ).toHaveBeenCalledWith('l1');
        expect(overview()).toBe(false);
    });
});
