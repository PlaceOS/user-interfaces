import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { clearToasts, i18n, toasts } from '@placeos/common';
import { type Zone } from '@placeos/ts-client';
import {
    DisplayEditModalComponent,
    DisplayEditModalData,
} from '../../app/displays/display-edit-modal.component';
import { signageSystem, signageZone } from '../../app/signage-models';

describe('DisplayEditModalComponent', () => {
    const roots = signal<Zone[]>([]);
    const zones = signal<Zone[]>([]);
    const query_zones = vi.fn();
    const query_video_walls = vi.fn();
    const on_add = vi.fn();
    const on_edit = vi.fn();
    // A zone with the organisation as its only ancestor
    const zone_ids = vi.fn(async (zone: Zone) => ['org', zone.id]);
    const load_zone = vi.fn(async (id: string) =>
        id === 'level-9' ? signageZone({ id, display_name: 'Level 9' }) : null,
    );
    const dialog_ref = { close: vi.fn(), disableClose: false };

    async function make(
        display = signageSystem({}),
        default_zone_ids: string[] = [],
    ) {
        const data: DisplayEditModalData = {
            display,
            default_zone_ids,
            roots,
            zones,
            load_children: vi.fn().mockResolvedValue([]),
            query_zones,
            zone_ids,
            load_zone,
            query_video_walls,
            onAdd: on_add,
            onEdit: on_edit,
        };
        await TestBed.configureTestingModule({
            imports: [DisplayEditModalComponent],
            providers: [
                { provide: DIALOG_DATA, useValue: data },
                { provide: DialogRef, useValue: dialog_ref },
            ],
        })
            .overrideComponent(DisplayEditModalComponent, {
                set: { template: '', imports: [] },
            })
            .compileComponents();
        return TestBed.createComponent(DisplayEditModalComponent)
            .componentInstance;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        query_zones.mockReturnValue(null);
        query_video_walls.mockReturnValue(null);
        clearToasts();
        dialog_ref.disableClose = false;
        roots.set([signageZone({ id: 'org', name: 'Organisation' })]);
        zones.set([
            signageZone({ id: 'org', name: 'Organisation' }),
            signageZone({ id: 'building', name: 'Building' }),
        ]);
        on_add.mockResolvedValue(signageSystem({ id: 'display-new' }));
        on_edit.mockResolvedValue(signageSystem({ id: 'display-1' }));
    });

    it('searches without a parent selection', async () => {
        const component = await make();
        component.selected_zone.set(null);
        TestBed.tick();
        component.zone_list.search.set('lobby');
        // wait out the search debounce, slow under parallel test load
        await vi.waitFor(() =>
            expect(query_zones).toHaveBeenCalledWith('lobby', '', {
                signal: expect.any(AbortSignal),
            }),
        );
    });

    it('creates a display with its default zones and orientation', async () => {
        const component = await make(signageSystem({}), ['org', 'building']);
        component.model.update((model) => ({
            ...model,
            name: 'SIGNAGE Foyer',
            display_name: 'Foyer',
            description: 'Main entrance',
            orientation: 'portrait',
        }));

        await component.saveDisplay();

        expect(on_add).toHaveBeenCalledWith({
            name: 'SIGNAGE Foyer',
            display_name: 'Foyer',
            description: 'Main entrance',
            orientation: 'portrait',
            signage: true,
            zones: ['org', 'building'],
            sign_sync_zone_id: null,
            sign_sync_index: 0,
        });
        expect(on_edit).not.toHaveBeenCalled();
        expect(dialog_ref.close).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'display-new' }),
        );
    });

    it('updates an existing display and preserves its zones', async () => {
        const component = await make(
            signageSystem({
                id: 'display-1',
                name: 'SIGNAGE Old name',
                display_name: 'Old name',
                version: 7,
                zones: ['existing-zone'],
            }),
            ['unused-default'],
        );
        expect(component.model().name).toBe('SIGNAGE Old name');
        expect(component.model().display_name).toBe('Old name');
        component.model.update((model) => ({
            ...model,
            name: 'SIGNAGE Cafe',
            display_name: 'Cafe',
        }));

        await component.saveDisplay();

        expect(on_edit).toHaveBeenCalledWith(
            'display-1',
            expect.objectContaining({
                name: 'SIGNAGE Cafe',
                display_name: 'Cafe',
                version: 7,
                zones: ['existing-zone'],
            }),
        );
        expect(on_add).not.toHaveBeenCalled();
    });

    it('adds and removes zones without duplicates', async () => {
        const component = await make(signageSystem({}), ['org']);
        const building = signageZone({ id: 'building', name: 'Building' });

        await component.addZone(building);
        await component.addZone(building);
        component.removeZone('org');

        expect(component.model().zones).toEqual(['building']);
        expect(component.selected_zones()[0].name).toBe('Building');
    });

    it('shows the names of display zones outside the zone list', async () => {
        const component = await make(
            signageSystem({
                id: 'display-1',
                zones: ['building', 'level-9'],
            }),
        );
        TestBed.tick();
        await Promise.resolve();

        expect(load_zone).toHaveBeenCalledTimes(1);
        expect(load_zone).toHaveBeenCalledWith('level-9');
        expect(
            component
                .selected_zones()
                .map((zone) => zone.display_name || zone.name),
        ).toEqual(['Building', 'Level 9']);
    });

    // Playlists of a building only reach displays that are in the building
    it('adds the ancestors of a chosen zone', async () => {
        const component = await make(signageSystem({}), []);

        await component.addZone(signageZone({ id: 'level-1' }));

        expect(zone_ids).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'level-1' }),
        );
        expect(component.model().zones).toEqual(['org', 'level-1']);
    });

    it('stays open and shows an error when saving fails', async () => {
        on_add.mockRejectedValue(new Error('Conflict'));
        const component = await make();
        component.model.update((model) => ({ ...model, name: 'Foyer' }));

        await component.saveDisplay();

        expect(dialog_ref.close).not.toHaveBeenCalled();
        expect(component.loading()).toBe(false);
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: i18n('SIGNAGE_MANAGER.SVC_DISPLAY_SAVE_ERROR'),
            }),
        );
    });

    describe('video wall', () => {
        const wall = signageZone({
            id: 'wall',
            display_name: 'Foyer wall',
            sign_layout: '111\n010\n111',
        });

        function serveWalls(walls: Zone[]) {
            query_video_walls.mockImplementation(() =>
                Promise.resolve({
                    data: walls,
                    total: walls.length,
                    next_offset: null,
                    next: null,
                }),
            );
        }

        it('saves the wall and the position of the display', async () => {
            serveWalls([wall]);
            const component = await make();
            await vi.waitFor(() =>
                expect(component.wall_options().map(({ id }) => id)).toEqual([
                    'wall',
                ]),
            );
            component.model.update((model) => ({
                ...model,
                name: 'Foyer 5',
                sign_sync_zone_id: 'wall',
            }));
            component.setWallIndex(6);

            await component.saveDisplay();

            expect(on_add).toHaveBeenCalledWith(
                expect.objectContaining({
                    sign_sync_zone_id: 'wall',
                    sign_sync_index: 6,
                }),
            );
        });

        it('does not save a position outside the wall layout', async () => {
            serveWalls([wall]);
            const component = await make();
            await vi.waitFor(() =>
                expect(component.wall_options().length).toBe(1),
            );
            component.model.update((model) => ({
                ...model,
                name: 'Foyer 8',
                sign_sync_zone_id: 'wall',
                sign_sync_index: 7,
            }));

            await component.saveDisplay();

            expect(component.index_invalid()).toBe(true);
            expect(on_add).not.toHaveBeenCalled();
        });

        it('loads the saved wall when the search leaves it out', async () => {
            const saved = signageZone({ id: 'wall-2', sign_layout: '11' });
            load_zone.mockImplementationOnce(async (id: string) =>
                id === 'wall-2' ? saved : null,
            );
            const component = await make(
                signageSystem({
                    id: 'display-1',
                    sign_sync_zone_id: 'wall-2',
                    sign_sync_index: 1,
                }),
            );

            await vi.waitFor(() =>
                expect(component.selected_wall()?.id).toBe('wall-2'),
            );
            expect(component.wall_options().map(({ id }) => id)).toEqual([
                'wall-2',
            ]);
            expect(component.model().sign_sync_index).toBe(1);
            expect(component.index_invalid()).toBe(false);
        });

        it('keeps a wall picked from a search, and its position when picked again', async () => {
            const far = signageZone({
                id: 'far',
                display_name: 'Far wall',
                sign_layout: '11',
            });
            query_video_walls.mockImplementation((search: string) => {
                const walls = search ? [far] : [wall];
                return Promise.resolve({
                    data: walls,
                    total: walls.length,
                    next_offset: null,
                    next: null,
                });
            });
            const component = await make(
                signageSystem({
                    id: 'display-1',
                    sign_sync_zone_id: 'wall',
                    sign_sync_index: 2,
                }),
            );
            component.wall_list.search.set('far');
            await vi.waitFor(() =>
                expect(component.wall_options().map(({ id }) => id)).toEqual([
                    'far',
                ]),
            );
            component.model.update((model) => ({
                ...model,
                sign_sync_zone_id: 'far',
            }));
            component.selectWall();
            // Another wall starts at its first position
            expect(component.model().sign_sync_index).toBe(0);
            component.setWallIndex(1);

            // Closing the select clears its search
            component.wall_list.search.set('');
            await vi.waitFor(() =>
                expect(component.wall_list.items().map(({ id }) => id)).toEqual(
                    ['wall'],
                ),
            );
            expect(component.selected_wall()?.id).toBe('far');
            component.selectWall();
            expect(component.model().sign_sync_index).toBe(1);
        });

        it('clears the position when the display leaves its wall', async () => {
            const component = await make(
                signageSystem({
                    id: 'display-1',
                    name: 'Foyer',
                    sign_sync_zone_id: 'wall',
                    sign_sync_index: 3,
                }),
            );
            component.model.update((model) => ({
                ...model,
                sign_sync_zone_id: '',
            }));

            await component.saveDisplay();

            expect(on_edit).toHaveBeenCalledWith(
                'display-1',
                expect.objectContaining({
                    sign_sync_zone_id: null,
                    sign_sync_index: 0,
                }),
            );
        });
    });

    it('does not save without a name', async () => {
        const component = await make();

        await component.saveDisplay();

        expect(on_add).not.toHaveBeenCalled();
        expect(on_edit).not.toHaveBeenCalled();
    });
});
