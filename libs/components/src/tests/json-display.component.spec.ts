import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';

import { CustomTooltipData } from '../lib/custom-tooltip.component';
import { JsonDisplayComponent } from '../lib/json-display.component';

describe('JsonDisplayComponent', () => {
    let spectator: Spectator<JsonDisplayComponent>;
    const createComponent = createComponentFactory({
        component: JsonDisplayComponent,
        providers: [
            {
                provide: CustomTooltipData,
                useValue: { data: { from_tooltip: true }, close: vi.fn() },
            },
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should display data injected from a tooltip', () => {
        spectator.detectChanges();
        expect('pre').toContainText('"from_tooltip": true');
    });

    it('should display the json input over tooltip data with 4 space indentation', () => {
        const data = { name: 'Test', nested: { count: 2 } };
        spectator.setInput({ json: data });
        spectator.detectChanges();
        expect(spectator.query('pre').textContent).toBe(
            '{\n    "name": "Test",\n    "nested": {\n        "count": 2\n    }\n}',
        );
    });

    it('should display errors and circular values without failing', () => {
        spectator.setInput({ json: { error: new Error('Lost connection') } });
        spectator.detectChanges();
        expect('pre').toContainText('"error": "Error: Lost connection"');
        const circular: Record<string, unknown> = { name: 'Loop' };
        circular['self'] = circular;
        spectator.setInput({ json: circular });
        expect(() => spectator.detectChanges()).not.toThrow();
        expect('pre').toContainText('[object Object]');
    });
});
