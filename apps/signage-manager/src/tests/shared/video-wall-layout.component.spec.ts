import { TestBed } from '@angular/core/testing';
import { VideoWallLayoutComponent } from '../../app/shared/video-wall-layout.component';

describe('VideoWallLayoutComponent', () => {
    async function make(inputs: Record<string, unknown>) {
        await TestBed.configureTestingModule({
            imports: [VideoWallLayoutComponent],
        }).compileComponents();
        const fixture = TestBed.createComponent(VideoWallLayoutComponent);
        for (const [key, value] of Object.entries(inputs)) {
            fixture.componentRef.setInput(key, value);
        }
        fixture.detectChanges();
        return fixture;
    }

    function cells(element: HTMLElement) {
        return Array.from(element.querySelectorAll<HTMLElement>('[cell]'));
    }

    it('draws a layout with the display at the index highlighted', async () => {
        const fixture = await make({
            layout: '111\n010',
            index: 3,
            label: 'Foyer wall',
        });
        const element: HTMLElement = fixture.nativeElement;

        expect(element.querySelector('[role="img"]')?.ariaLabel).toBe(
            'Foyer wall',
        );
        const highlighted = cells(element).map((cell) =>
            cell.hasAttribute('highlight'),
        );
        expect(highlighted).toEqual([false, false, false, false, true, false]);
    });

    it('fits the layout in its size, keeping the shape of the displays', async () => {
        const fixture = await make({ layout: '1111', size: 100 });

        // Four displays side by side are as wide as the box
        expect(fixture.componentInstance.width()).toBeCloseTo(100);
        expect(fixture.componentInstance.height()).toBeLessThan(20);
    });

    it('picks a display position in select mode', async () => {
        const fixture = await make({
            layout: '101',
            mode: 'select',
            size: 200,
        });
        const buttons: HTMLButtonElement[] = Array.from(
            fixture.nativeElement.querySelectorAll('button'),
        );

        expect(buttons.map((button) => button.textContent?.trim())).toEqual([
            '1',
            '2',
        ]);
        buttons[1].click();
        fixture.detectChanges();

        expect(fixture.componentInstance.index()).toBe(1);
        expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
    });

    it('switches cells between displays and empty space in edit mode', async () => {
        const fixture = await make({ layout: '10', mode: 'edit', size: 200 });
        const component = fixture.componentInstance;
        const buttons = () =>
            Array.from<HTMLButtonElement>(
                fixture.nativeElement.querySelectorAll('button'),
            );

        buttons()[1].click();
        fixture.detectChanges();
        expect(component.layout()).toBe('11');

        buttons()[0].click();
        fixture.detectChanges();
        expect(component.layout()).toBe('01');

        // A wall keeps at least one display
        buttons()[1].click();
        expect(component.layout()).toBe('01');
    });
});
