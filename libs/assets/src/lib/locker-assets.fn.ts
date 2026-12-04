import { type RequestOptions } from '@placeos/common';
import { type Asset, assets } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import {
    queryTypeAssetsForZones,
    queryTypeAssetsInZone,
    resolveHiddenAssetTypeId,
    saveAsset,
} from './assets.fn';

const LOCKER_CATEGORY_NAME = '_LOCKERS_';
const LOCKER_BANK_TYPE_NAME = '_LOCKER_BANKS_';
const LOCKER_TYPE_NAME = '_LOCKERS_';

export function resolveLockerBankTypeId(): Promise<string> {
    return resolveHiddenAssetTypeId(
        LOCKER_CATEGORY_NAME,
        LOCKER_BANK_TYPE_NAME,
    );
}

export function resolveLockerTypeId(): Promise<string> {
    return resolveHiddenAssetTypeId(LOCKER_CATEGORY_NAME, LOCKER_TYPE_NAME);
}

export async function queryLockerBankAssetsForZones(
    zone_ids: string[],
    options: RequestOptions = {},
): Promise<Asset[]> {
    if (!zone_ids?.length) return [];
    return queryTypeAssetsForZones(
        await resolveLockerBankTypeId(),
        zone_ids,
        options,
    );
}

/** Query the locker banks within a building or region, by their `zones` */
export async function queryLockerBankAssetsInZone(
    zone_id: string,
    options: RequestOptions = {},
): Promise<Asset[]> {
    // an empty `zones` filter is not a scope, e.g. the building is not loaded
    if (!zone_id) return [];
    return queryTypeAssetsInZone(
        await resolveLockerBankTypeId(),
        zone_id,
        options,
    );
}

export async function saveLockerBankAsset(
    bank: Partial<Asset>,
): Promise<Asset> {
    const type_id = await resolveLockerBankTypeId();
    return saveAsset({ ...bank, asset_type_id: type_id });
}

export function deleteLockerBankAsset(id: string) {
    return assets.destroy({ id }).then(orThrow);
}

export async function queryLockerAssets(
    zone_id: string,
    options: RequestOptions = {},
): Promise<Asset[]> {
    return queryTypeAssetsForZones(
        await resolveLockerTypeId(),
        [zone_id],
        options,
    );
}

export async function queryLockerAssetsForZones(
    zone_ids: string[],
    options: RequestOptions = {},
): Promise<Asset[]> {
    if (!zone_ids?.length) return [];
    return queryTypeAssetsForZones(
        await resolveLockerTypeId(),
        zone_ids,
        options,
    );
}

/** Query the lockers within a building or region, by their `zones` */
export async function queryLockerAssetsInZone(
    zone_id: string,
    options: RequestOptions = {},
): Promise<Asset[]> {
    // an empty `zones` filter is not a scope, e.g. the building is not loaded
    if (!zone_id) return [];
    return queryTypeAssetsInZone(await resolveLockerTypeId(), zone_id, options);
}

export async function saveLockerAsset(locker: Partial<Asset>): Promise<Asset> {
    const type_id = await resolveLockerTypeId();
    return saveAsset({ ...locker, asset_type_id: type_id });
}

export function deleteLockerAsset(id: string) {
    return assets.destroy({ id }).then(orThrow);
}
