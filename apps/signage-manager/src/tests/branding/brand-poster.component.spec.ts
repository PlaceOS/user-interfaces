import { TestBed } from '@angular/core/testing';
import {
    BrandPosterComponent,
    inkOn,
} from '../../app/branding/brand-poster.component';

describe('BrandPosterComponent', () => {
    beforeEach(() => {
        TestBed.overrideComponent(BrandPosterComponent, {
            set: { template: '' },
        });
    });

    function make(inputs: Record<string, unknown>) {
        const fixture = TestBed.createComponent(BrandPosterComponent);
        for (const [key, value] of Object.entries(inputs)) {
            fixture.componentRef.setInput(key, value);
        }
        return fixture.componentInstance;
    }

    it('picks the ink with more contrast', () => {
        expect(inkOn('#000')).toBe('#FFFFFF');
        expect(inkOn('#0E6E52')).toBe('#FFFFFF');
        expect(inkOn('#FFD400')).toBe('#111111');
    });

    it('does not use a colour that is only partly typed', () => {
        const poster = make({ colours: ['#0E6', '#12', '#FFD400'] });

        expect(poster.ground()).toBe('#0E6');
        expect(poster.seat_colour()).toContain('color-mix');
        expect(poster.accent()).toBe('#FFD400');
    });

    it('shows a logo on the ground it is made for', () => {
        expect(make({ logo_on_light: '/light' }).logo()).toMatchObject({
            url: '/light',
            ground: '#FFFFFF',
        });
        expect(make({ logo_on_dark: '/dark' }).logo()).toMatchObject({
            url: '/dark',
            ground: '#1B2420',
        });
    });
});
