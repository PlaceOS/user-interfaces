import { type CallOptions, type JsonValue, metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { NavLevel } from './route';
import { LevelNavData, parseLevelNavData, WAYFINDING_METADATA } from './types';

/** Saved level data, with the URL of the current map of the level */
export interface LoadedNavLevel extends NavLevel {
    map_id: string;
}

/**
 * Wayfinding data of every level of a building that has it, in one request.
 * Levels with data that does not parse are left out. `options.signal`
 * aborts the request.
 */
export async function loadBuildingNav(
    building_id: string,
    options: Pick<CallOptions, 'signal'> = {},
): Promise<LoadedNavLevel[]> {
    const items = await metadata
        .childrenMetadata(
            { id: building_id, name: WAYFINDING_METADATA },
            { signal: options.signal },
        )
        .then(orThrow);
    const levels: LoadedNavLevel[] = [];
    for (const item of items) {
        const data = parseLevelNavData(
            item.metadata?.[WAYFINDING_METADATA]?.details,
        );
        if (!data || !item.zone?.id) continue;
        levels.push({ id: item.zone.id, data, map_id: item.zone.map_id || '' });
    }
    return levels;
}

/** Whether the grid of a level was made from the current map of the level */
export function fitsMap(level: LoadedNavLevel): boolean {
    return !level.data.map_id || level.data.map_id === level.map_id;
}

/** Save the wayfinding data of a level to its zone metadata */
export async function saveLevelNav(level_id: string, data: LevelNavData) {
    // The level data is plain JSON: numbers, strings, lists and objects
    const details: JsonValue = JSON.parse(JSON.stringify(data));
    await metadata
        .update({
            id: level_id,
            body: {
                name: WAYFINDING_METADATA,
                details,
                description: 'Wayfinding grid and points of the level',
            },
        })
        .then(orThrow);
}
