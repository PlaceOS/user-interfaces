import { signal } from '@angular/core';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import {
    BuildingLevel,
    OrganisationService,
    settingSignal,
    SettingsService,
    UploadsService,
} from '@placeos/common';

import {
    MAP_HISTORY_KEY,
    MapManagementService,
} from '../../app/map-manager/map-management.service';

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

vi.mock('@placeos/ts-client', { spy: true });

describe('MapManagementService', () => {
    let spectator: SpectatorService<MapManagementService>;
    let org: any;
    let settings: any;
    let uploads: any;
    const level = new BuildingLevel({
        id: 'l1',
        parent_id: 'b1',
        name: 'Level 1',
        display_name: 'L1',
        map_id: '/maps/old.svg',
        tags: ['level'],
    });

    const createService = createServiceFactory({
        service: MapManagementService,
        providers: [
            { provide: Dialog, useValue: { open: vi.fn() } },
            { provide: OrganisationService, useValue: {} },
            { provide: SettingsService, useValue: {} },
            { provide: UploadsService, useValue: {} },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        org = {
            level_list: signal<unknown[]>([
                level,
                new BuildingLevel({
                    id: 'l2',
                    parent_id: 'b1',
                    name: 'Level 2',
                }),
            ]),
            building_list: signal<unknown[]>([{ id: 'b1', name: 'Alpha' }]),
            organisation: { id: 'org-1' },
            addZone: vi.fn(),
        };
        settings = { get: vi.fn(() => undefined) };
        uploads = { uploadFileToCompletion: vi.fn(async () => 'upload-9') };
        vi.mocked(ts_client.zones.update).mockImplementation(
            fromV1Mock(
                async (id: string, form: any) =>
                    ({ id, ...form, tags: ['level'] }) as any,
                ['id', 'body'],
            ),
        );
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: [
                            {
                                upload_id: 'u1',
                                map_id: '/m/1',
                                at: 1,
                                by: '',
                                summary: '',
                            },
                        ],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        vi.mocked(ts_client.metadata.update).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.zones.show).mockResolvedValue(
            mockReply({
                map_id: '/maps/elsewhere.svg',
            } as any),
        );
        spectator = createService({
            providers: [
                { provide: OrganisationService, useValue: org },
                { provide: SettingsService, useValue: settings },
                { provide: UploadsService, useValue: uploads },
            ],
        });
    });

    it('lists the levels with a map and applies the filters', () => {
        expect(spectator.service.rows().map((row) => row.id)).toEqual(['l1']);
        spectator.service.setSearchString('nothing');
        expect(spectator.service.rows()).toEqual([]);
        spectator.service.setSearchString('');
        spectator.service.setFilters({ building: 'b2' });
        expect(spectator.service.rows()).toEqual([]);
        spectator.service.setFilters({ building: undefined });
        expect(spectator.service.level('l1')).toBe(level);
        expect(spectator.service.building(level)?.name).toBe('Alpha');
    });

    it('uploads the map, points the level at it and records the version', async () => {
        const saved = await spectator.service.saveLevelMap(
            level,
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>',
            'Recolour',
        );
        const file: File = uploads.uploadFileToCompletion.mock.calls[0][0];
        expect(file.name).toBe('old.svg');
        expect(file.type).toBe('image/svg+xml');
        expect(saved.upload_id).toBe('upload-9');
        expect(saved.map_id).toBe('/api/engine/v2/uploads/upload-9/url');
        expect(ts_client.zones.update).toHaveBeenCalledWith({
            id: 'l1',
            body: { map_id: '/api/engine/v2/uploads/upload-9/url' },
        });
        expect(org.addZone).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'l1',
                map_id: '/api/engine/v2/uploads/upload-9/url',
                tags: ['level'],
            }),
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'l1',
                name: MAP_HISTORY_KEY,
            },
            expect.anything(),
        );
        const [{ id: metadata_id, body: metadata }] = vi.mocked(
            ts_client.metadata.update,
        ).mock.calls[0] as any[];
        expect(metadata_id).toBe('l1');
        expect(metadata.name).toBe(MAP_HISTORY_KEY);
        expect(metadata.details[0]).toMatchObject({
            upload_id: 'upload-9',
            map_id: '/api/engine/v2/uploads/upload-9/url',
            summary: 'Recolour',
            file_name: 'old.svg',
        });
        expect(metadata.details[1].upload_id).toBe('u1');
    });

    it('names the saved file after the current upload even when the list has not looked it up yet', async () => {
        const uploaded = new BuildingLevel({
            ...level,
            id: 'l9',
            map_id: '/api/engine/v2/uploads/u7/url',
        });
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: [
                            {
                                upload_id: 'u7',
                                map_id: '/api/engine/v2/uploads/u7/url',
                                at: 1,
                                by: '',
                                summary: '',
                                file_name: 'ground-floor.svg',
                            },
                        ],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        await spectator.service.saveLevelMap(uploaded, '<svg/>', '');
        const file: File = uploads.uploadFileToCompletion.mock.calls[0][0];
        expect(file.name).toBe('ground-floor.svg');
    });

    it('still saves when the history write fails', async () => {
        vi.mocked(ts_client.metadata.update).mockRejectedValue(
            new Error('403'),
        );
        const warn = vi
            .spyOn(console, 'warn')
            .mockImplementation(() => undefined);
        const saved = await spectator.service.saveLevelMap(level, '<svg/>', '');
        expect(saved.map_id).toBe('/api/engine/v2/uploads/upload-9/url');
        expect(org.addZone).toHaveBeenCalled();
        expect(warn).toHaveBeenCalled();
        warn.mockRestore();
    });

    it('fails the save when the upload fails and leaves the level alone', async () => {
        uploads.uploadFileToCompletion.mockRejectedValue(
            new Error('no storage'),
        );
        await expect(
            spectator.service.saveLevelMap(level, '<svg/>', ''),
        ).rejects.toThrow('no storage');
        expect(ts_client.zones.update).not.toHaveBeenCalled();
        expect(org.addZone).not.toHaveBeenCalled();
    });

    it('reads the current map url and the studio link from settings', async () => {
        expect(await spectator.service.currentMapId('l1')).toBe(
            '/maps/elsewhere.svg',
        );
        expect(spectator.service.studioUrl()).toBe('/map-studio/');
        settings.get.mockImplementation((key: string) =>
            key === 'app.map_studio_url'
                ? 'https://studio.example.com'
                : undefined,
        );
        expect(spectator.service.studioUrl()).toBe(
            'https://studio.example.com/',
        );
    });

    it('allows converting maps to 3D unless the setting turns it off', () => {
        const disabled = settingSignal('maps.disable_3d_conversion', false);
        expect(spectator.service.can_convert_3d()).toBe(true);
        disabled.set(true);
        expect(spectator.service.can_convert_3d()).toBe(false);
        disabled.set(false);
    });

    it('protects desk asset map ids when desks use assets', async () => {
        settings.get.mockImplementation((key: string) =>
            key === 'app.desks.use_assets' ? true : undefined,
        );
        const page = (data: any[]) =>
            Promise.resolve({ data, total: data.length, next: () => null });
        vi.mocked(ts_client.asset_categories.query).mockImplementation(
            fromV1Mock(
                () => page([{ id: 'cat-1', name: '_DESKS_' }]) as any,
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.asset_types.query).mockImplementation(
            fromV1Mock(
                () => page([{ id: 'type-1', name: '_DESKS_' }]) as any,
                ['...'],
                'page',
            ),
        );
        vi.mocked(ts_client.assets.query).mockImplementation(
            fromV1Mock(
                () =>
                    page([
                        {
                            id: 'asset-1',
                            zone_id: 'l1',
                            identifier: 'Desk 1',
                            map_id: 'desk-1',
                        },
                    ]) as any,
                ['...'],
                'page',
            ),
        );

        const sources = spectator.service.protectedIdSources({
            id: 'l1',
        } as any);

        await expect(sources.desks()).resolves.toEqual([
            { id: 'desk-1', kind: 'desk', label: 'Desk 1' },
        ]);
        expect(ts_client.metadata.show).not.toHaveBeenCalledWith({
            id: 'l1',
            name: 'desks',
        });
    });

    it('stores an AI snapshot as a file and answers with the upload id', async () => {
        const blob = new Blob(['png'], { type: 'image/png' });
        await expect(
            spectator.service.uploadMapSnapshot(blob, 'map-snapshot.png'),
        ).resolves.toBe('upload-9');
        const file: File = uploads.uploadFileToCompletion.mock.calls[0][0];
        expect(file.name).toBe('map-snapshot.png');
        expect(file.type).toBe('image/png');
        expect(file.size).toBe(3);
    });
});
