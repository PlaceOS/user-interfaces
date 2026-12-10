import { OverlayContainer } from '@angular/cdk/overlay';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MAP_FEATURE_DATA } from '@placeos/common';
import { ngMocks } from 'ng-mocks';

import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import {
    ExploreSensorInfoComponent,
    SensorInfoData,
} from '../lib/explore-sensor-info.component';

describe('ExploreSensorInfoComponent', () => {
    let spectator: Spectator<ExploreSensorInfoComponent>;
    const createComponent = createComponentFactory({
        component: ExploreSensorInfoComponent,
        ...ngMocks.guts(null),
        providers: [{ provide: MAP_FEATURE_DATA, useValue: {} }],
    });

    it('should fallback to default sensor values', () => {
        spectator = createComponent();
        expect(spectator.component.temp()).toBe(0);
        expect(spectator.component.temp_unit()).toBe('C');
        expect(spectator.component.humidity()).toBe(0);
    });

    it.each([
        [{ id: 's1', temp: 82, humidity: 40 }, ['82˚C', '40%'], false],
        [{ id: 's2', temp: 83, temp_unit: 'F' }, ['83˚F'], true],
    ])(
        'should show the readings of %o in the tooltip',
        async (data: Partial<SensorInfoData>, readings, warning) => {
            spectator = createComponent({
                providers: [{ provide: MAP_FEATURE_DATA, useValue: data }],
            });
            const tooltip = spectator
                .inject(OverlayContainer)
                .getContainerElement();
            spectator.query(CustomTooltipComponent).open();

            await vi.waitFor(() => {
                spectator.detectChanges();
                for (const reading of readings) {
                    expect(tooltip).toHaveText(reading);
                }
            });
            // A missing reading is left out
            expect(tooltip.textContent.includes('%')).toBe(!!data.humidity);
            // Above 82 degrees shows a warning
            expect(!!tooltip.querySelector('icon.text-error')).toBe(warning);
        },
    );

    it('does not propagate map interactions from the sensor button', () => {
        spectator = createComponent();
        const parent = spectator.element.parentElement;
        const pointer_down = vi.fn();
        const pointer_up = vi.fn();
        const click = vi.fn();
        parent.addEventListener('pointerdown', pointer_down);
        parent.addEventListener('pointerup', pointer_up);
        parent.addEventListener('click', click);
        const button = spectator.query('button');

        button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
        button.dispatchEvent(new Event('pointerup', { bubbles: true }));
        button.dispatchEvent(new MouseEvent('click', { bubbles: true }));

        expect(pointer_down).not.toHaveBeenCalled();
        expect(pointer_up).not.toHaveBeenCalled();
        expect(click).not.toHaveBeenCalled();
    });
});
