import { listChildMetadata, updateMetadata } from '@placeos/ts-client';
import { NavLevel } from './route';
import { LevelNavData, parseLevelNavData, WAYFINDING_METADATA } from './types';

/**
 * Wayfinding data of every level of a building that has it, in one request.
 * Levels with data that does not parse are left out.
 */
export async function loadBuildingNav(
    building_id: string,
): Promise<NavLevel[]> {
    const items = await listChildMetadata(building_id, {
        name: WAYFINDING_METADATA,
    });
    const levels: NavLevel[] = [];
    for (const item of items) {
        const data = parseLevelNavData(
            item.metadata?.[WAYFINDING_METADATA]?.details,
        );
        if (data && item.zone?.id) levels.push({ id: item.zone.id, data });
    }
    return levels;
}

/** Save the wayfinding data of a level to its zone metadata */
export async function saveLevelNav(level_id: string, data: LevelNavData) {
    await updateMetadata(level_id, {
        name: WAYFINDING_METADATA,
        details: data,
        description: 'Wayfinding grid and points of the level',
    });
}
