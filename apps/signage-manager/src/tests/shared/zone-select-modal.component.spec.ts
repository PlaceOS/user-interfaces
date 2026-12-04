import { DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ZoneSelectModalComponent } from '../../app/shared/zone-select-modal.component';
import { SignageZoneService } from '../../app/zones/signage-zone.service';

describe('ZoneSelectModalComponent', () => {
    const flush = () => new Promise((resolve) => setTimeout(resolve));
    const querySelectableZones = vi.fn();
    const zoneChildren = vi.fn();
    const root_zones = signal<unknown[]>([]);
    const service = { querySelectableZones, root_zones, zoneChildren };
    const dialog_ref = { close: vi.fn() };

    beforeEach(async () => {
        vi.clearAllMocks();
        root_zones.set([
            { id: 'z2', name: 'Rooftop' },
            { id: 'z1', name: 'level-1', display_name: 'Level 1' },
        ]);
        querySelectableZones.mockReturnValue(
            Promise.resolve({
                data: [],
                total: 0,
                next: null,
            }),
        );
        zoneChildren.mockResolvedValue([]);
        await TestBed.configureTestingModule({
            imports: [ZoneSelectModalComponent],
            providers: [
                { provide: SignageZoneService, useValue: service },
                { provide: DialogRef, useValue: dialog_ref },
            ],
        })
            .overrideComponent(ZoneSelectModalComponent, {
                set: { template: '', imports: [] },
            })
            .compileComponents();
    });

    it('uses the same roots and child loader as the zones sidebar', async () => {
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);
        fixture.detectChanges();
        await flush();

        expect(fixture.componentInstance.roots()).toEqual(root_zones());
        expect(querySelectableZones).not.toHaveBeenCalled();

        await fixture.componentInstance.loadChildren('z1');

        expect(zoneChildren).toHaveBeenCalledWith('z1');
    });

    // The root is the organisation, so a default would assign to every display
    it('starts with no zone selected', async () => {
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);

        await fixture.whenStable();
        fixture.componentInstance.addZone();

        expect(fixture.componentInstance.selected_zone()).toBeNull();
        expect(dialog_ref.close).not.toHaveBeenCalled();
    });

    it('queries within the selected zone', async () => {
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);
        fixture.detectChanges();
        fixture.componentInstance.selected_zone.set({ id: 'z1' } as any);
        fixture.componentInstance.list.search.set(' lobby ');
        // wait out the search debounce, slow under parallel test load
        await vi.waitFor(() =>
            expect(querySelectableZones).toHaveBeenCalledWith(
                ' lobby ',
                'z1',
                undefined,
                { signal: expect.any(AbortSignal) },
            ),
        );
    });

    it('searches without selecting a zone first', async () => {
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);
        fixture.detectChanges();
        fixture.componentInstance.list.search.set(' lobby ');
        // wait out the search debounce, slow under parallel test load
        await vi.waitFor(() =>
            expect(querySelectableZones).toHaveBeenCalledWith(
                ' lobby ',
                '',
                undefined,
                { signal: expect.any(AbortSignal) },
            ),
        );
    });

    it('keeps the picker empty after a failed search', async () => {
        querySelectableZones.mockRejectedValue(new Error('403'));
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);
        fixture.detectChanges();
        fixture.componentInstance.list.search.set('lobby');
        // wait out the search debounce, slow under parallel test load
        await vi.waitFor(() =>
            expect(querySelectableZones).toHaveBeenCalledWith(
                'lobby',
                '',
                undefined,
                { signal: expect.any(AbortSignal) },
            ),
        );
        expect(fixture.componentInstance.list.items()).toEqual([]);
    });

    it('closes with the confirmed zone id', () => {
        const fixture = TestBed.createComponent(ZoneSelectModalComponent);
        fixture.componentInstance.selected_zone.set({ id: 'z1' } as any);

        fixture.componentInstance.addZone();

        expect(dialog_ref.close).toHaveBeenCalledWith('z1');
    });
});
