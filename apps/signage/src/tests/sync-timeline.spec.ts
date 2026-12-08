import { MediaAnimation } from '@placeos/ts-client/compat';

import {
    fallbackItem,
    isSyncPlayable,
    parseSync,
    playableItems,
    resolveTimeline,
    seededOrder,
    syncAnimation,
    timelineLength,
} from '../app/sync-timeline';
import { MediaPlayerItem } from '../app/types';

function item(
    id: string,
    overrides: Partial<MediaPlayerItem> = {},
): MediaPlayerItem {
    return {
        id,
        name: id,
        playlist: 'playlist-1',
        playlist_name: 'Playlist',
        animation: MediaAnimation.CrossFade,
        type: 'image',
        start_time: 0,
        duration: 10_000,
        valid_from: 0,
        valid_until: 0,
        getURL: async () => `https://example.com/${id}`,
        ...overrides,
    };
}

describe('parseSync', () => {
    const sync = {
        zone_id: 'zone-wall',
        layout: ['111', '010', '111'],
        index: 3,
        column: 1,
        row: 1,
        columns: 3,
        rows: 3,
        effective_at: 1765155300000,
    };

    it('reads the sync block of a display', () => {
        expect(parseSync(sync)).toEqual(sync);
    });

    it('treats a missing or malformed block as no wall', () => {
        expect(parseSync(undefined)).toBeNull();
        expect(parseSync(null)).toBeNull();
        expect(parseSync({ ...sync, effective_at: 'soon' })).toBeNull();
        expect(parseSync({ ...sync, columns: 0 })).toBeNull();
        expect(parseSync({ ...sync, layout: '111' })).toBeNull();
    });
});

describe('isSyncPlayable', () => {
    it('allows items whose length is known in advance', () => {
        expect(isSyncPlayable(item('image'))).toBe(true);
        expect(
            isSyncPlayable(item('external', { type: 'external_image' })),
        ).toBe(true);
        expect(isSyncPlayable(item('video', { type: 'video' }))).toBe(true);
        expect(isSyncPlayable(item('web', { type: 'webpage' }))).toBe(true);
        for (const playback_type of ['static', 'interactive'] as const) {
            expect(
                isSyncPlayable(
                    item('plugin', {
                        type: 'plugin',
                        plugin: { id: 'p', playback_type } as any,
                    }),
                ),
            ).toBe(true);
        }
    });

    it('rejects play-through plugins and items without a length', () => {
        expect(
            isSyncPlayable(
                item('plugin', {
                    type: 'plugin',
                    plugin: { id: 'p', playback_type: 'playsthrough' } as any,
                }),
            ),
        ).toBe(false);
        expect(isSyncPlayable(item('plugin', { type: 'plugin' }))).toBe(false);
        expect(isSyncPlayable(item('image', { duration: 0 }))).toBe(false);
        expect(isSyncPlayable(item('other', { type: 'other' }))).toBe(false);
    });
});

describe('syncAnimation', () => {
    it('keeps cuts and turns every other transition into a cross fade', () => {
        expect(syncAnimation(MediaAnimation.Cut)).toBe(MediaAnimation.Cut);
        for (const animation of [
            MediaAnimation.Default,
            MediaAnimation.CrossFade,
            MediaAnimation.SlideTop,
            MediaAnimation.SlideLeft,
            MediaAnimation.SlideRight,
            MediaAnimation.SlideBottom,
        ]) {
            expect(syncAnimation(animation)).toBe(MediaAnimation.CrossFade);
        }
    });
});

describe('resolveTimeline', () => {
    const items = [
        item('a', { duration: 10_000 }),
        item('b', { duration: 5_000 }),
        item('c', { duration: 15_000 }),
    ];
    const origin = 1_000_000;

    it('finds the item on screen and when it started', () => {
        expect(resolveTimeline(items, origin, origin)).toMatchObject({
            index: 0,
            started_at: origin,
            ends_at: origin + 10_000,
        });
        expect(resolveTimeline(items, origin, origin + 12_000)).toMatchObject({
            index: 1,
            started_at: origin + 10_000,
            ends_at: origin + 15_000,
        });
        expect(resolveTimeline(items, origin, origin + 15_000)?.item.id).toBe(
            'c',
        );
    });

    it('loops, and names the item that plays next', () => {
        const total = timelineLength(items);
        const slot = resolveTimeline(
            items,
            origin,
            origin + 2 * total + 29_999,
        );
        expect(slot?.item.id).toBe('c');
        expect(slot?.started_at).toBe(origin + 2 * total + 15_000);
        expect(slot?.next.id).toBe('a');
    });

    it('has nothing before the timeline starts or without items', () => {
        expect(resolveTimeline(items, origin, origin - 1)).toBeNull();
        expect(resolveTimeline([], origin, origin)).toBeNull();
    });
});

describe('playableItems', () => {
    it('keeps the items that can play on a wall right now', () => {
        const now = 2_000_000_000_000;
        const list = [
            item('image'),
            item('expired', { valid_until: now / 1000 - 1 }),
            item('later', { valid_from: now / 1000 + 1 }),
            item('plugin', {
                type: 'plugin',
                plugin: { id: 'p', playback_type: 'playsthrough' } as any,
            }),
        ];
        expect(playableItems(list, now).map(({ id }) => id)).toEqual(['image']);
    });
});

describe('fallbackItem', () => {
    const now = 2_000_000_000_000;

    it('is the first valid image of the playlist', () => {
        const list = [
            item('video', { type: 'video' }),
            item('old', { valid_until: now / 1000 - 1 }),
            item('first'),
            item('second'),
        ];
        expect(fallbackItem(list, now)?.id).toBe('first');
    });

    it('counts an external image as an image', () => {
        const list = [
            item('video', { type: 'video' }),
            item('external', { type: 'external_image' }),
        ];
        expect(fallbackItem(list, now)?.id).toBe('external');
    });

    it('is nothing when the playlist has no image', () => {
        const list = [
            item('video', { type: 'video' }),
            item('web', { type: 'webpage' }),
            item('plugin', { type: 'plugin' }),
        ];
        expect(fallbackItem(list, now)).toBeNull();
    });
});

describe('seededOrder', () => {
    it('is a stable permutation for a seed', () => {
        const order = seededOrder(20, 'playlist-1:1765155300000');
        expect(order).toEqual(seededOrder(20, 'playlist-1:1765155300000'));
        expect([...order].sort((a, b) => a - b)).toEqual(
            Array.from({ length: 20 }, (_, index) => index),
        );
    });

    it('changes with the seed', () => {
        expect(seededOrder(20, 'a')).not.toEqual(seededOrder(20, 'b'));
    });
});
