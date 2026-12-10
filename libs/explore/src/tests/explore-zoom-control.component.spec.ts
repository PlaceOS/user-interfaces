import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import { MockComponent, MockDirective } from 'ng-mocks';

import { IconComponent } from 'libs/components/src/lib/icon.component';

import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { ExploreStateService } from '../lib/explore-state.service';
import { ExploreZoomControlComponent } from '../lib/explore-zoom-control.component';

describe('ExploreZoomControlComponent', () => {
    let spectator: Spectator<ExploreZoomControlComponent>;
    const createComponent = createComponentFactory({
        component: ExploreZoomControlComponent,
        declarations: [MockComponent(IconComponent)],
        providers: [
            {
                provide: ExploreStateService,
                useValue: {
                    setPositions: vi.fn(),
                    positions: { zoom: 1, center: { x: 0.5, y: 0.5 } },
                },
            },
        ],
        imports: [MockDirective(TooltipDirective)],
    });

    beforeEach(() => {
        spectator = createComponent();
        spectator.inject(ExploreStateService).setPositions.mockReset();
    });

    it('should allow zooming in', () => {
        const state = spectator.inject(ExploreStateService);
        expect(state.setPositions).not.toHaveBeenCalled();
        spectator.click('button[z-in]');
        expect(state.setPositions).toHaveBeenCalledWith(1.2, {
            x: 0.5,
            y: 0.5,
        });
    });

    it('should allow zooming out', () => {
        const state = spectator.inject(ExploreStateService);
        (state as any).positions = { zoom: 8, center: { x: 0.25, y: 0.25 } };
        expect(state.setPositions).not.toHaveBeenCalled();
        spectator.click('button[z-out]');
        expect(state.setPositions).toHaveBeenCalledWith(8 / 1.2, {
            x: 0.25,
            y: 0.25,
        });
    });

    it('should keep the zoom between 1 and 10', () => {
        const state = spectator.inject(ExploreStateService);
        (state as any).positions = { zoom: 9, center: { x: 0.5, y: 0.5 } };
        spectator.click('button[z-in]');
        expect(state.setPositions).toHaveBeenLastCalledWith(10, {
            x: 0.5,
            y: 0.5,
        });
        (state as any).positions = { zoom: 1.1, center: { x: 0.5, y: 0.5 } };
        spectator.click('button[z-out]');
        expect(state.setPositions).toHaveBeenLastCalledWith(1, {
            x: 0.5,
            y: 0.5,
        });
    });

    it('should allow resetting zoom and position', () => {
        const state = spectator.inject(ExploreStateService);
        (state as any).positions = { zoom: 8, center: { x: 0, y: 0 } };
        expect(state.setPositions).not.toHaveBeenCalled();
        spectator.click('button[reset]');
        expect(state.setPositions).toHaveBeenCalledWith(1, { x: 0.5, y: 0.5 });
    });
});
