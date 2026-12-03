import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent } from 'ng-mocks';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
    EMBED_SLOW_MS,
    FullscreenEmbedComponent,
    FullscreenEmbedData,
} from '../lib/fullscreen-embed.component';
import { IconComponent } from '../lib/icon.component';
import { SafePipe } from '../lib/safe.pipe';

describe('FullscreenEmbedComponent', () => {
    let spectator: Spectator<FullscreenEmbedComponent>;

    const createComponent = createComponentFactory({
        component: FullscreenEmbedComponent,
        imports: [SafePipe],
        declarations: [MockComponent(IconComponent)],
        providers: [{ provide: DIALOG_DATA, useValue: '' }],
    });

    const create = (data: string | FullscreenEmbedData) =>
        (spectator = createComponent({
            providers: [{ provide: DIALOG_DATA, useValue: data }],
        }));

    afterEach(() => vi.useRealTimers());

    it('renders an iframe pointing at the embedded url', () => {
        create('https://embed.example/portal');
        spectator.detectChanges();
        const iframe = spectator.query('iframe');
        expect(iframe).toExist();
        expect(iframe.getAttribute('src')).toBe('https://embed.example/portal');
        expect(spectator.query('header')).toBeNull();
    });

    it('shows a heading bar with the title', () => {
        create({ url: 'https://embed.example/room', title: 'Alpha Room' });
        spectator.detectChanges();
        expect(spectator.query('header h2')).toHaveText('Alpha Room');
        expect(spectator.query('iframe').getAttribute('title')).toBe(
            'Alpha Room',
        );
    });

    it('reloads a titled page from the heading bar, also after it loads', () => {
        create({ url: 'https://embed.example/room', title: 'Alpha Room' });
        spectator.detectChanges();
        frameAt('https://embed.example/room');
        spectator.dispatchFakeEvent('iframe', 'load');
        expect(spectator.query('app-spinner')).toBeNull();
        spectator.click('header button:last-of-type');
        expect(spectator.query('app-spinner')).toExist();
    });

    /** Sets the location the frame shows, as jsdom does not load pages */
    const frameAt = (href: string) =>
        Object.defineProperty(spectator.query('iframe'), 'contentWindow', {
            configurable: true,
            value: { location: { href } },
        });

    it('shows a spinner until the page loads', () => {
        create('https://embed.example/portal');
        spectator.detectChanges();
        expect(spectator.query('app-spinner')).toExist();
        frameAt('https://embed.example/portal');
        spectator.dispatchFakeEvent('iframe', 'load');
        expect(spectator.query('app-spinner')).toBeNull();
    });

    it('keeps the spinner when the empty start page of the frame loads', () => {
        create('https://embed.example/portal');
        spectator.detectChanges();
        frameAt('about:blank');
        spectator.dispatchFakeEvent('iframe', 'load');
        expect(spectator.query('app-spinner')).toExist();
    });

    it('offers a retry when the page is slow to load', () => {
        vi.useFakeTimers();
        create('https://embed.example/portal');
        spectator.detectChanges();
        vi.advanceTimersByTime(EMBED_SLOW_MS);
        spectator.detectChanges();
        expect(spectator.query('app-inline-note')).toExist();
        spectator.click('app-inline-note button');
        expect(spectator.component.slow()).toBe(false);
        expect(spectator.query('app-spinner')).toExist();
    });
});
