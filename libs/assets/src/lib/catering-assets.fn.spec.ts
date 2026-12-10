import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

// The real assets.fn save helpers run; only the ts-client add/update/query
// layer beneath them is stubbed. Assertions that used to target
// assets_fn.saveAssetCategory / saveAssetType / saveAsset now target the
// ts-client add/update calls those helpers make.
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

async function load_modules() {
    const catering_assets = await import('./catering-assets.fn');
    return { catering_assets };
}

describe('[Catering Assets]', () => {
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
        vi.mocked(ts_client.assets.update).mockResolvedValue(
            mockReply({} as any),
        );
    });

    it('should encode standalone caterers in catering type names', async () => {
        const { catering_assets } = await load_modules();

        expect(catering_assets.toCateringTypeName('Acme Catering')).toBe(
            'CATERING:Acme Catering',
        );
        expect(catering_assets.toCateringTypeName('')).toBe(
            'CATERING:_STANDALONE_',
        );
        expect(catering_assets.toCateringTypeName('standalone')).toBe(
            'CATERING:_STANDALONE_',
        );
        expect(
            catering_assets.fromCateringTypeName('CATERING:_STANDALONE_'),
        ).toBe('standalone');
        expect(
            catering_assets.fromCateringTypeName('CATERING:Acme Catering'),
        ).toBe('Acme Catering');
    });

    it('should resolve duplicate categories and types to the oldest item', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        { id: 'cat-new', name: '_CATERING_', created_at: 200 },
                        { id: 'cat-old', name: '_CATERING_', created_at: 100 },
                    ]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                ({ category_id }) =>
                    response(
                        category_id === 'cat-old'
                            ? [
                                  {
                                      id: 'type-new',
                                      name: 'CATERING:Acme',
                                      created_at: 200,
                                  },
                                  {
                                      id: 'type-old',
                                      name: 'CATERING:Acme',
                                      created_at: 100,
                                  },
                              ]
                            : [],
                    ),
                ['...'],
                'page',
            ),
        );

        const type_id = await catering_assets.resolveCateringTypeId('Acme');

        expect(type_id).toBe('type-old');
        expect(ts_client.asset_categories.create).not.toHaveBeenCalled();
        expect(ts_client.asset_categories.update).not.toHaveBeenCalled();
        expect(ts_client.asset_types.create).not.toHaveBeenCalled();
        expect(ts_client.asset_types.update).not.toHaveBeenCalled();
    });

    it('should create the hidden catering category and caterer type', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(() => response([]), ['...'], 'page'),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(() => response([]), ['...'], 'page'),
        );
        vi.mocked(ts_client.asset_categories.create).mockResolvedValue(
            mockReply({
                id: 'cat-1',
                name: '_CATERING_',
                hidden: true,
            } as any),
        );
        vi.mocked(ts_client.asset_types.create).mockResolvedValue(
            mockReply({
                id: 'type-1',
                name: 'CATERING:Acme Catering',
            } as any),
        );

        const type_id =
            await catering_assets.resolveCateringTypeId('Acme Catering');

        expect(type_id).toBe('type-1');
        expect(ts_client.asset_categories.create).toHaveBeenCalledWith({
            body: {
                name: '_CATERING_',
                hidden: true,
            },
        });
        expect(ts_client.asset_types.create).toHaveBeenCalledWith({
            body: {
                name: 'CATERING:Acme Catering',
                brand: 'PlaceOS',
                category_id: 'cat-1',
            },
        });
    });

    it('should query only prefixed catering asset types', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        { id: 'type-1', name: 'CATERING:Acme Catering' },
                        { id: 'type-2', name: 'Projector' },
                    ]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        {
                            id: 'asset-1',
                            name: 'Coffee',
                            images: ['coffee.jpg'],
                            other_data: {
                                category: 'Drinks',
                                unit_price: 400,
                                tags: ['Drink'],
                            },
                        },
                    ]),
                ['...'],
                'page',
            ),
        );

        const items = await catering_assets.queryCateringItems('bld-1');

        expect(ts_client.assets.query).toHaveBeenCalledTimes(1);
        expect(ts_client.assets.query).toHaveBeenCalledWith(
            {
                zone_id: 'bld-1',
                type_id: 'type-1',
                limit: 500,
            },
            expect.anything(),
        );
        expect(items[0].name).toBe('Coffee');
        expect(items[0].caterer).toBe('Acme Catering');
        expect(items[0].category).toBe('Drinks');
        expect(items[0].unit_price).toBe(400);
    });

    it('should retry the catering category after a failed load', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query)
            .mockRejectedValueOnce(new Error('offline'))
            .mockImplementation(
                fromV1Mock(
                    () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                    ['...'],
                    'page',
                ),
            );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        { id: 'type-1', name: 'CATERING:Acme Catering' },
                    ]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'asset-1', name: 'Coffee' }]),
                ['...'],
                'page',
            ),
        );

        expect(await catering_assets.queryCateringItems('bld-1')).toEqual([]);
        const items = await catering_assets.queryCateringItems('bld-1');

        expect(items.map((_) => _.id)).toEqual(['asset-1']);
        expect(ts_client.asset_categories.create).not.toHaveBeenCalled();
    });

    it('should create an asset when a supplied item id does not exist', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([{ id: 'type-1', name: 'CATERING:_STANDALONE_' }]),
                ['...'],
                'page',
            ),
        );
        // saveAsset with an id -> updateAsset (404), retry without id -> addAsset
        vi.mocked(ts_client.assets.update).mockRejectedValueOnce({
            status: 404,
        });
        vi.mocked(ts_client.assets.create).mockResolvedValueOnce(
            mockReply({
                id: 'asset-1',
                name: 'Coffee',
                images: [],
                other_data: { category: 'Drinks' },
            } as any),
        );

        const item = await catering_assets.saveCateringItem(
            { id: 'legacy-id', name: 'Coffee', caterer: 'standalone' },
            'bld-1',
        );

        expect(ts_client.assets.update).toHaveBeenCalledTimes(1);
        expect(ts_client.assets.create).toHaveBeenCalledTimes(1);
        expect(
            vi.mocked(ts_client.assets.create).mock.calls[0][0].body.id,
        ).toBeUndefined();
        expect(item.id).toBe('asset-1');
        expect(item.caterer).toBe('standalone');
    });

    it('should save the item details in other_data and read them back', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'type-1', name: 'CATERING:Acme' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.create).mockImplementation(({ body }) =>
            // The saved asset, with a price the server changed
            Promise.resolve(
                mockReply({
                    id: 'asset-1',
                    ...body,
                    other_data: {
                        ...(body.other_data as any),
                        unit_price: 450,
                    },
                } as any),
            ),
        );

        const item = await catering_assets.saveCateringItem(
            {
                name: 'Coffee',
                caterer: 'Acme',
                category: 'Drinks',
                unit_price: 400,
                tags: ['Hot'],
                accept_points: true,
            },
            'bld-1',
        );

        expect(ts_client.assets.create).toHaveBeenCalledWith({
            body: {
                name: 'Coffee',
                identifier: 'Coffee',
                zone_id: 'bld-1',
                asset_type_id: 'type-1',
                images: [],
                other_data: {
                    category: 'Drinks',
                    description: '',
                    unit_price: 400,
                    quantity: 0,
                    options: [],
                    tags: ['Hot'],
                    accept_points: true,
                    discount_cap: 0,
                    hide_for_zones: [],
                },
            },
        });
        expect(item).toMatchObject({
            id: 'asset-1',
            caterer: 'Acme',
            category: 'Drinks',
            unit_price: 450,
            tags: ['Hot'],
            accept_points: true,
        });
    });

    it('should rethrow save errors other than a missing asset', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([{ id: 'type-1', name: 'CATERING:_STANDALONE_' }]),
                ['...'],
                'page',
            ),
        );
        const error = { status: 500 };
        vi.mocked(ts_client.assets.update).mockRejectedValueOnce(error);

        await expect(
            catering_assets.saveCateringItem(
                { id: 'item-1', name: 'Coffee' },
                'bld-1',
            ),
        ).rejects.toBe(error);
        expect(ts_client.assets.create).not.toHaveBeenCalled();
    });

    it('should fall back to the identifier or id and sanitise item details', async () => {
        const { catering_assets } = await load_modules();
        const asset = asset_data({
            id: 'asset-1',
            identifier: 'Tea',
            other_data: { options: 'not-a-list', unit_price: '250' },
        });

        const item = catering_assets.toCateringItem(asset, 'Acme');
        expect(item.name).toBe('Tea');
        expect(item.options).toEqual([]);
        expect(item.unit_price).toBe(250);
        expect(
            catering_assets.toCateringItem(
                asset_data({ id: 'asset-2' }),
                'Acme',
            ).name,
        ).toBe('asset-2');
    });

    it('should sort catering items by name across caterers', async () => {
        const { catering_assets } = await load_modules();
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => response([{ id: 'cat-1', name: '_CATERING_' }]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () =>
                    response([
                        { id: 'type-1', name: 'CATERING:Acme' },
                        { id: 'type-2', name: 'CATERING:Bistro' },
                    ]),
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                ({ type_id }) =>
                    response(
                        type_id === 'type-1'
                            ? [{ id: 'a1', name: 'Tea' }]
                            : [{ id: 'a2', name: 'Coffee' }],
                    ),
                ['...'],
                'page',
            ),
        );

        const items = await catering_assets.queryCateringItems('bld-1');

        expect(items.map((_) => [_.name, _.caterer])).toEqual([
            ['Coffee', 'Bistro'],
            ['Tea', 'Acme'],
        ]);
    });
});
