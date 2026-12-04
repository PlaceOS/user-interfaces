import { Desk } from '@placeos/common';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

vi.mock('@placeos/ts-client', { spy: true });

/** A v7 asset with the given fields. The other fields are empty */
function asset_data(data: ts_client.AssetInput): ts_client.Asset {
    const result = ts_client.parseResponse(ts_client.Asset, data, {
        missing_fields: 'zero',
    });
    if (result.ok === false) throw new Error(result.error.path);
    return result.value;
}

function response(data: any[]) {
    return Promise.resolve({
        data,
        total: data.length,
        next: () => null,
    });
}

async function load_module() {
    return await import('./desk-assets.fn');
}

describe('[Desk Assets]', () => {
    beforeEach(() => {
        vi.resetModules();
        vi.clearAllMocks();
        vi.mocked(ts_client.asset_categories.create).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.asset_types.create).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.assets.create).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.assets.destroy).mockResolvedValue(
            mockReply(undefined),
        );
    });

    it('should reuse the existing hidden desk category and type', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );

        expect(await desks.resolveDeskTypeId()).toBe('type-1');
        expect(ts_client.asset_categories.create).not.toHaveBeenCalled();
        expect(ts_client.asset_types.create).not.toHaveBeenCalled();
    });

    it('should create the hidden desk category and type when missing', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(() => response([]), ['...'], 'page'),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(() => response([]), ['...'], 'page'),
        );
        vi.mocked(ts_client.asset_categories.create).mockResolvedValue(
            mockReply({
                id: 'cat-1',
                name: '_DESKS_',
            } as any),
        );
        vi.mocked(ts_client.asset_types.create).mockResolvedValue(
            mockReply({
                id: 'type-1',
                name: '_DESKS_',
            } as any),
        );

        expect(await desks.resolveDeskTypeId()).toBe('type-1');
        expect(ts_client.asset_categories.create).toHaveBeenCalledWith({
            body: {
                name: '_DESKS_',
                hidden: true,
            },
        });
        expect(ts_client.asset_types.create).toHaveBeenCalledWith({
            body: {
                name: '_DESKS_',
                brand: 'PlaceOS',
                category_id: 'cat-1',
            },
        });
    });

    it('should query and flatten desk assets for the requested zones', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                ({ zone_id }) => response([{ id: `${zone_id}-desk` }]),
                ['...'],
                'page',
            ),
        );

        const list = await desks.queryDeskAssetsForZones([
            'level-1',
            'level-2',
        ]);

        expect(list.map((item: any) => item.id)).toEqual([
            'level-1-desk',
            'level-2-desk',
        ]);
    });

    it('should retry resolving the desk type after a failure', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query)
            .mockImplementationOnce(
                fromV1Mock(
                    () => Promise.reject('offline') as any,
                    ['...'],
                    'page',
                ),
            )
            .mockImplementation(
                fromV1Mock(
                    () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                    ['...'],
                    'page',
                ),
            );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );

        await expect(desks.resolveDeskTypeId()).rejects.toBe('offline');
        expect(await desks.resolveDeskTypeId()).toBe('type-1');
    });

    it('should load every page of desk assets on a level', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                () =>
                    Promise.resolve({
                        data: [{ id: 'asset-1' }],
                        total: 2,
                        next: () =>
                            Promise.resolve({
                                data: [{ id: 'asset-2' }],
                                total: 2,
                                next: () => null,
                            }),
                    }) as any,
                ['...'],
                'page',
            ),
        );

        const assets = await desks.queryDeskAssets('level-1');
        expect(assets.map((asset) => asset.id)).toEqual(['asset-1', 'asset-2']);
    });

    it('should map asset fields to and from a desk', async () => {
        const desks = await load_module();
        const asset = asset_data({
            id: 'asset-1',
            asset_type_id: 'type-1',
            zone_id: 'level-1',
            identifier: 'Desk 1',
            map_id: 'desk-map-1',
            bookable: true,
            place_groups: ['engineering'],
            security_system_groups: ['secure-desks'],
        });

        const desk = desks.deskFromAsset(asset);
        expect(desk.name).toBe('Desk 1');
        expect(desk.groups).toEqual(['engineering']);
        expect(desk.security).toBe('secure-desks');
        expect(
            desks.deskToAsset(desk, 'level-1', [
                'org-1',
                'building-1',
                'level-1',
            ]),
        ).toMatchObject({
            id: 'asset-1',
            identifier: 'Desk 1',
            map_id: 'desk-map-1',
            zones: ['org-1', 'building-1', 'level-1'],
            place_groups: ['engineering'],
            security_system_groups: ['secure-desks'],
        });
    });

    it('should expose custom desk fields from other_data and client_ids and save them back', async () => {
        const desks = await load_module();
        const asset = asset_data({
            id: 'asset-1',
            asset_type_id: 'type-1',
            zone_id: 'level-1',
            identifier: 'Desk 1',
            map_id: 'desk-1',
            security_system_groups: ['secure-desks', 'level-6'],
            client_ids: { floorsense_id: 'fs-1234', place_id: 'desk-old' },
            other_data: {
                tags: ['quiet'],
                homebase: 'engineering',
                layout: { x: 1 },
            } as any,
        });

        const desk = desks.deskFromAsset(asset);
        expect(desk.tags).toEqual(['quiet']);
        expect(desk.homebase).toBe('engineering');
        expect(desk['floorsense_id']).toBe('fs-1234');
        expect(desk['place_id']).toBe('desk-old');
        expect(desk['layout']).toEqual({ x: 1 });
        expect(desk['client_ids']).toEqual(asset.client_ids);
        expect(desk['other_data']).toEqual(asset.other_data);

        // edits are merged into the existing client_ids and other_data,
        // unrelated keys and the original desk id survive
        const edited = new (desk.constructor as any)({
            ...desk,
            tags: ['quiet', 'window'],
            homebase: '',
            floorsense_id: 'fs-5678',
            locker_id: 'locker-1',
        });
        const saved = desks.deskToAsset(edited, 'level-1');
        expect(saved.client_ids).toEqual({
            floorsense_id: 'fs-5678',
            locker_id: 'locker-1',
            place_id: 'desk-old',
        });
        expect(saved.other_data).toEqual({
            tags: ['quiet', 'window'],
            layout: { x: 1 },
        });
        // additional security groups are kept while the primary is unchanged
        expect(saved.security_system_groups).toEqual([
            'secure-desks',
            'level-6',
        ]);

        const moved = new (desk.constructor as any)({
            ...desk,
            security: 'other',
        });
        expect(
            desks.deskToAsset(moved, 'level-1').security_system_groups,
        ).toEqual(['other']);
    });

    it('should store string custom fields of new desks in client_ids', async () => {
        const desks = await load_module();
        const desk = new Desk({
            id: 'desk-1',
            name: 'Desk 1',
            tags: ['quiet'],
            homebase: 'engineering',
            floorsense_id: 'fs-1',
        } as any);

        const saved = desks.deskToAsset(desk, 'level-1');
        expect(saved.id).toBeUndefined();
        expect(saved.client_ids).toEqual({ floorsense_id: 'fs-1' });
        expect(saved.other_data).toEqual({
            tags: ['quiet'],
            homebase: 'engineering',
        });
    });

    it('should move string fields saved in other_data to client_ids', async () => {
        const desks = await load_module();
        const asset = asset_data({
            id: 'asset-1',
            asset_type_id: 'type-1',
            map_id: 'desk-1',
            other_data: { floorsense_id: 'fs-1', homebase: 'eng' },
        });

        const saved = desks.deskToAsset(desks.deskFromAsset(asset), 'level-1');
        expect(saved.client_ids).toEqual({ floorsense_id: 'fs-1' });
        expect(saved.other_data).toEqual({ homebase: 'eng' });
    });

    it('should use the asset map id or id, not other_data, for the map id', async () => {
        const desks = await load_module();
        const asset = asset_data({
            id: 'asset-1',
            other_data: { map_id: 'desk-legacy' },
        });
        expect(desks.deskFromAsset(asset).map_id).toBe('asset-1');
        expect(
            desks.deskFromAsset(asset_data({ id: 'asset-1', map_id: 'desk-1' }))
                .map_id,
        ).toBe('desk-1');
    });

    it('should find desks by asset id before the original desk id', async () => {
        const { findDeskByLegacyId } = await load_module();
        const desks = [
            { id: 'asset-1', map_id: 'desk-2' },
            { id: 'desk-2', map_id: 'desk-9' },
        ];

        expect(findDeskByLegacyId(desks, 'desk-2')).toBe(desks[1]);
        expect(findDeskByLegacyId(desks, 'desk-9')).toBe(desks[1]);
        expect(findDeskByLegacyId(desks, 'missing')).toBeUndefined();
        expect(findDeskByLegacyId(desks, '')).toBeUndefined();
    });

    it('should find desks by their original desk id in place_id', async () => {
        const { findDeskByLegacyId } = await load_module();
        const desks = [
            { id: 'asset-1', map_id: 'desk-1' },
            { id: 'asset-2', map_id: 'map-2', place_id: 'desk-1' },
        ];

        // the original desk id wins over another desk's map id
        expect(findDeskByLegacyId(desks, 'desk-1')).toBe(desks[1]);
        expect(findDeskByLegacyId(desks, 'map-2')).toBe(desks[1]);
    });

    it('should find the desk asset in a building by its original desk id', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        { id: 'asset-1', map_id: 'desk-1' },
                        {
                            id: 'asset-2',
                            map_id: 'map-2',
                            client_ids: { place_id: 'desk-1' },
                        },
                    ]),
                ['...'],
                'page',
            ),
        );

        const asset = await desks.queryDeskAssetByLegacyId('bld-1', 'desk-1');

        expect(asset?.id).toBe('asset-2');
        expect(ts_client.assets.query).toHaveBeenCalledWith(
            expect.objectContaining({ zones: ['bld-1'], type_id: 'type-1' }),
            expect.anything(),
        );
        expect(
            await desks.queryDeskAssetByLegacyId('bld-1', 'missing'),
        ).toBeUndefined();
    });

    it('should not query desks in a zone without a zone id', async () => {
        const desks = await load_module();

        expect(await desks.queryDeskAssetsInZone('')).toEqual([]);
        expect(ts_client.asset_categories.query).not.toHaveBeenCalled();
        expect(ts_client.assets.query).not.toHaveBeenCalled();
    });

    it('should save new desk assets with the desk type', async () => {
        const desks = await load_module();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: '_DESKS_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.create).mockResolvedValue(
            mockReply({
                id: 'asset-1',
            } as any),
        );

        await desks.saveDeskAsset(
            { id: 'desk-map-1', map_id: 'desk-map-1', name: 'Desk 1' } as any,
            'level-1',
        );
        expect(ts_client.assets.create).toHaveBeenCalledWith({
            body: expect.objectContaining({
                asset_type_id: 'type-1',
                zone_id: 'level-1',
                identifier: 'Desk 1',
                map_id: 'desk-map-1',
            }),
        });
    });
});
