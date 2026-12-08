import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type Zone } from '@placeos/ts-client';
import { signageZone } from '../../app/signage-models';
import {
    ZoneEditModalComponent,
    ZoneEditModalData,
} from '../../app/zones/zone-edit-modal.component';

describe('ZoneEditModalComponent', () => {
    const roots = signal<Zone[]>([]);
    const zones = signal<Zone[]>([]);
    const query_zones = vi.fn();
    const on_save = vi.fn();
    const dialog_ref = { close: vi.fn(), disableClose: false };

    async function make(zone = signageZone({}), default_parent_id = '') {
        const data: ZoneEditModalData = {
            zone,
            default_parent_id,
            roots,
            zones,
            load_children: vi.fn().mockResolvedValue([]),
            query_zones,
            onSave: on_save,
        };
        await TestBed.configureTestingModule({
            imports: [ZoneEditModalComponent],
            providers: [
                { provide: DIALOG_DATA, useValue: data },
                { provide: DialogRef, useValue: dialog_ref },
            ],
        })
            .overrideComponent(ZoneEditModalComponent, {
                set: { template: '', imports: [] },
            })
            .compileComponents();
        return TestBed.createComponent(ZoneEditModalComponent)
            .componentInstance;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        query_zones.mockReturnValue(null);
        dialog_ref.disableClose = false;
        roots.set([signageZone({ id: 'org', name: 'Organisation' })]);
        zones.set([
            signageZone({ id: 'org', name: 'Organisation' }),
            signageZone({ id: 'building', name: 'Building' }),
        ]);
        on_save.mockResolvedValue(signageZone({ id: 'zone-new' }));
    });

    it('searches without a parent selection', async () => {
        const component = await make();
        component.selected_parent.set(null);
        TestBed.tick();
        component.zone_list.search.set('lobby');
        // wait out the search debounce, slow under parallel test load
        await vi.waitFor(() =>
            expect(query_zones).toHaveBeenCalledWith('lobby', '', {
                signal: expect.any(AbortSignal),
            }),
        );
    });

    it('creates a zone under the supplied default parent', async () => {
        const component = await make(signageZone({}), 'building');
        component.model.update((model) => ({
            ...model,
            name: 'SIGNAGE Reception',
            display_name: 'Reception',
            description: 'Reception displays',
        }));

        await component.saveZone();

        expect(on_save).toHaveBeenCalledWith(
            expect.objectContaining({ id: '' }),
            {
                name: 'SIGNAGE Reception',
                display_name: 'Reception',
                description: 'Reception displays',
                parent_id: 'building',
                sign_layout: '',
            },
        );
        expect(dialog_ref.close).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'zone-new' }),
        );
    });

    it('updates the parent selected from the accessible zone tree', async () => {
        const component = await make(signageZone({}), 'org');

        component.selectParent(signageZone({ id: 'building' }));

        expect(component.model().parent_id).toBe('building');
    });

    it('does not save without a name and parent zone', async () => {
        const component = await make();

        await component.saveZone();

        expect(on_save).not.toHaveBeenCalled();
        expect(dialog_ref.close).not.toHaveBeenCalled();
    });

    it('seeds edits from the existing zone', async () => {
        const component = await make(
            signageZone({
                id: 'zone-1',
                name: 'SIGNAGE Lobby',
                display_name: 'Lobby',
                description: 'Ground floor',
                parent_id: 'building',
                tags: ['signage'],
            }),
        );

        expect(component.model()).toEqual({
            name: 'SIGNAGE Lobby',
            display_name: 'Lobby',
            description: 'Ground floor',
            parent_id: 'building',
            sign_layout: '',
        });
        expect(component.selected_parent()?.id).toBe('building');
    });

    describe('video wall designer', () => {
        it('starts a new wall with two rows of two displays', async () => {
            const component = await make();
            expect(component.is_video_wall()).toBe(false);

            component.setVideoWall(true);

            expect(component.model().sign_layout).toBe('11\n11');
            expect(component.grid().displays).toBe(4);
        });

        it('keeps the saved layout of a wall', async () => {
            const component = await make(
                signageZone({ id: 'wall', sign_layout: '111\r\n010\n' }),
            );
            expect(component.model().sign_layout).toBe('111\n010');

            component.setVideoWall(false);
            expect(component.model().sign_layout).toBe('');
            component.setVideoWall(true);
            expect(component.model().sign_layout).toBe('111\n010');
        });

        it('resizes the wall, adding displays and keeping cells that fit', async () => {
            const component = await make(
                signageZone({ id: 'wall', sign_layout: '10\n01' }),
            );

            component.resize(3, 3);
            expect(component.model().sign_layout).toBe('101\n011\n111');

            component.resize(1, 2);
            expect(component.model().sign_layout).toBe('10');
        });

        it('keeps one display when a resize would leave none', async () => {
            const component = await make(
                signageZone({ id: 'wall', sign_layout: '01' }),
            );

            component.resize(1, 1);

            expect(component.model().sign_layout).toBe('1');
        });

        it('shows the size that the wall took in the size inputs', async () => {
            const component = await make(
                signageZone({ id: 'wall', sign_layout: '11' }),
            );
            const input = document.createElement('input');
            input.value = '99';

            component.setSize({ target: input } as unknown as Event, 'rows');

            expect(component.grid().rows).toBe(32);
            expect(input.value).toBe('32');
        });
    });
});
