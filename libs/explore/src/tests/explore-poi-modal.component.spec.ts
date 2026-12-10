import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import { MockProvider, ngMocks } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import {
    ExplorePointOfInterestModalComponent,
    POI,
} from '../lib/explore-poi-modal.component';
import { ExploreWayfindingService } from '../lib/explore-wayfinding.service';

function createPOI(overrides: Partial<POI> = {}): POI {
    return {
        id: 'poi-1',
        name: 'Reception',
        level_id: 'level-1',
        location: 'center',
        short_link_id: 'abc',
        ...overrides,
    };
}

describe('ExplorePointOfInterestModalComponent', () => {
    let spectator: Spectator<ExplorePointOfInterestModalComponent>;
    const createComponent = createComponentFactory({
        component: ExplorePointOfInterestModalComponent,
        ...ngMocks.guts(null),
    });

    const wayfinding_enabled = signal(false);

    function setup(data: POI) {
        spectator = createComponent({
            providers: [
                { provide: DIALOG_DATA, useValue: data },
                MockProvider(DialogRef, { close: vi.fn() }),
                MockProvider(ExploreWayfindingService, {
                    enabled: wayfinding_enabled,
                    directionsTo: vi.fn(),
                } as Partial<ExploreWayfindingService>),
            ],
        });
        spectator.detectChanges();
    }

    afterEach(() => wayfinding_enabled.set(false));

    it('should give directions to the point of interest when enabled', () => {
        setup(createPOI({ location: [0.25, 0.5], directions: true }));
        expect(spectator.query('[directions]')).toBeFalsy();
        wayfinding_enabled.set(true);
        spectator.detectChanges();

        spectator.click('[directions]');
        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
        expect(
            spectator.inject(ExploreWayfindingService).directionsTo,
        ).toHaveBeenCalledWith({
            level_id: 'level-1',
            location: { x: 0.25, y: 0.5 },
            name: 'Reception',
        });
    });

    it('should not offer directions where the caller has no map to show them', () => {
        wayfinding_enabled.set(true);
        setup(createPOI());
        expect(spectator.query('[directions]')).toBeFalsy();
    });

    it('should render the point of interest name', () => {
        setup(createPOI({ name: 'Main Lobby' }));
        expect(spectator.query('header h2')).toHaveText('Main Lobby');
    });

    it('should show an empty state when no details are available', () => {
        setup(createPOI());
        expect(spectator.query('main p')).toHaveText(
            'No available details for this point of interest.',
        );
    });

    it('should render an image when provided', () => {
        setup(createPOI({ image: 'https://example.com/poi.png' }));
        const img = spectator.query('main img') as HTMLImageElement;
        expect(img).toBeTruthy();
        expect(img.getAttribute('src')).toBe('https://example.com/poi.png');
        expect(spectator.query('main p')).toBeFalsy();
    });

    it('should render extra detail rows', () => {
        setup(
            createPOI({
                extra_details: [
                    ['Phone', '1234'],
                    ['Email', 'info@place.tech'],
                ],
            }),
        );
        const rows = spectator.queryAll('main .text-sm > div');
        expect(rows.length).toBe(2);
        expect(rows[0]).toContainText('Phone');
        expect(rows[0]).toContainText('1234');
        expect(rows[1]).toContainText('info@place.tech');
    });

    it('should render read-aloud controls when media is available', () => {
        setup(
            createPOI({
                media_url: 'https://example.com/audio.mp3',
                media_type: 'audio',
            }),
        );
        expect(spectator.query('audio')).toBeTruthy();
        expect(spectator.query('main')).toContainText('Read Aloud');
    });

    it('should toggle playback state when the play button is clicked', () => {
        setup(
            createPOI({
                media_url: 'https://example.com/video.mp4',
                media_type: 'video',
            }),
        );
        const media_el = spectator.query('video') as HTMLVideoElement;
        // jsdom does not implement media playback, stub it out.
        media_el.play = vi.fn(() => Promise.resolve());
        media_el.pause = vi.fn();

        expect(spectator.component.playing()).toBe(false);
        spectator.component.togglePlay();
        expect(media_el.play).toHaveBeenCalled();
        expect(spectator.component.playing()).toBe(true);

        spectator.component.togglePlay();
        expect(media_el.pause).toHaveBeenCalled();
        expect(spectator.component.playing()).toBe(false);

        // The play state resets when the media ends by itself
        spectator.component.togglePlay();
        expect(spectator.component.playing()).toBe(true);
        media_el.dispatchEvent(new Event('ended'));
        expect(spectator.component.playing()).toBe(false);
    });
});
