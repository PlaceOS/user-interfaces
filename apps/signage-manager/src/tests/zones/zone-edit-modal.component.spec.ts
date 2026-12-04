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
        });
        expect(component.selected_parent()?.id).toBe('building');
    });
});
