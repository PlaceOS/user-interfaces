vi.mock('@placeos/ts-client', { spy: true });

import * as ts_client from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { fitsMap, loadBuildingNav } from '../lib/metadata';
import { WAYFINDING_METADATA } from '../lib/types';
import { levelFrom } from './fixtures';

const DATA = levelFrom('...', 0);

/** A child zone of the building, with its wayfinding details */
const child = (zone: { id?: string; map_id?: string }, details: unknown) => ({
    zone,
    metadata: { [WAYFINDING_METADATA]: { details } },
});

describe('loadBuildingNav', () => {
    it('keeps the levels with usable data, with their current map', async () => {
        const reply = mockReply([
            child({ id: 'l1', map_id: 'map-1.svg' }, DATA),
            child({ id: 'l2' }, DATA),
            child({ id: 'bad' }, { version: 2 }),
            child({}, DATA),
        ]);
        vi.mocked(ts_client.metadata.childrenMetadata).mockResolvedValue(
            reply as Awaited<
                ReturnType<typeof ts_client.metadata.childrenMetadata>
            >,
        );
        const { signal } = new AbortController();
        const levels = await loadBuildingNav('building', { signal });
        expect(ts_client.metadata.childrenMetadata).toHaveBeenCalledWith(
            { id: 'building', name: WAYFINDING_METADATA },
            { signal },
        );
        expect(
            levels.map(({ id, map_id, data }) => [id, map_id, data.cols]),
        ).toEqual([
            ['l1', 'map-1.svg', 3],
            ['l2', '', 3],
        ]);
    });
});

describe('fitsMap', () => {
    it('keeps a grid made from the current map, or with no map recorded', () => {
        const level = (made_from: string | undefined, map_id: string) => ({
            id: 'l1',
            map_id,
            data: { ...DATA, map_id: made_from },
        });
        expect(fitsMap(level('map-1.svg', 'map-1.svg'))).toBe(true);
        expect(fitsMap(level(undefined, 'map-2.svg'))).toBe(true);
        expect(fitsMap(level('map-1.svg', 'map-2.svg'))).toBe(false);
    });
});
