import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OrganisationService } from '@placeos/common';
import { SignageZoneService } from '../../app/zones/signage-zone.service';
import { ZoneListComponent } from '../../app/zones/zone-list.component';

describe('ZoneListComponent', () => {
    const initialised = signal(true);
    const all_zones = signal<unknown[]>([]);
    const root_zones = signal<unknown[]>([]);
    const filtered_zones = signal<unknown[]>([]);
    const selected_zone = signal<any>(null);
    const zone_search_term = signal('');
    const zone_tree_expanded = signal<Record<string, boolean>>({});
    const zone_tree_children_cache = signal<Record<string, unknown[]>>({});
    const zone_children = vi.fn();
    const zones_loading = signal(false);
    const zones_error = signal(false);
    const reload_zones = vi.fn();
    const org_stub = { initialised };
    const zone_stub = {
        all_zones,
        root_zones,
        filtered_zones,
        selected_zone,
        zone_search_term,
        zone_tree_expanded,
        zone_tree_children_cache,
        zoneChildren: zone_children,
        zones_loading,
        zones_error,
        reloadZones: reload_zones,
    };

    async function make(render_template = false) {
        await TestBed.configureTestingModule({
            imports: [ZoneListComponent],
            providers: [
                provideRouter([]),
                { provide: SignageZoneService, useValue: zone_stub },
                { provide: OrganisationService, useValue: org_stub },
            ],
        })
            .overrideComponent(
                ZoneListComponent,
                render_template ? {} : { set: { template: '' } },
            )
            .compileComponents();
        const fixture = TestBed.createComponent(ZoneListComponent);
        fixture.detectChanges();
        TestBed.flushEffects();
        return fixture;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        initialised.set(true);
        all_zones.set([]);
        root_zones.set([]);
        filtered_zones.set([]);
        selected_zone.set(null);
        zone_search_term.set('');
        zone_tree_expanded.set({});
        zone_tree_children_cache.set({});
        zone_children.mockResolvedValue([]);
        zones_loading.set(false);
        zones_error.set(false);
    });

    it('shows that the zones are loading in place of the empty state', async () => {
        zones_loading.set(true);
        const element: HTMLElement = (await make(true)).nativeElement;

        expect(element.querySelector('[role="status"]')).not.toBeNull();
        expect(element.textContent).not.toContain('No zones');
    });

    it('offers a retry when the zones fail to load', async () => {
        zones_error.set(true);
        const element: HTMLElement = (await make(true)).nativeElement;

        expect(element.textContent).not.toContain('No zones');
        element.querySelector<HTMLButtonElement>('load-error button')?.click();
        expect(reload_zones).toHaveBeenCalledTimes(1);
    });

    it('offers a retry beside the zones that loaded when a list fails', async () => {
        root_zones.set([{ id: 'org-1', name: 'Organisation' }]);
        zones_error.set(true);
        const element: HTMLElement = (await make(true)).nativeElement;

        expect(element.textContent).toContain('Organisation');
        element.querySelector<HTMLButtonElement>('load-error button')?.click();
        expect(reload_zones).toHaveBeenCalledTimes(1);
    });

    it('marks video wall zones with their layout', async () => {
        root_zones.set([
            { id: 'wall', name: 'Foyer wall', sign_layout: '111\n111' },
            { id: 'room', name: 'Room' },
        ]);
        const element: HTMLElement = (await make(true)).nativeElement;
        const nodes = element.querySelectorAll('cdk-tree-node');

        const wall = nodes[0].querySelector('video-wall-layout');
        expect(wall?.querySelectorAll('[cell]').length).toBe(6);
        expect(nodes[0].getAttribute('aria-label')).toContain('Foyer wall, ');
        expect(nodes[1].querySelector('video-wall-layout')).toBeNull();
        expect(nodes[1].getAttribute('aria-label')).toBe('Room');
    });

    it('searches every zone until one is selected, then within it', async () => {
        const component = (await make()).componentInstance;
        expect(component.search_label().key).toBe(
            'SIGNAGE_MANAGER.SEARCH_ZONES',
        );
        expect(component.show_search_results()).toBe(false);

        zone_search_term.set('  lobby ');
        expect(component.show_search_results()).toBe(true);

        selected_zone.set({ id: 'r1', display_name: 'Root 1' });
        expect(component.search_label()).toEqual({
            key: 'SIGNAGE_MANAGER.SEARCH_IN_ZONE',
            params: { name: 'Root 1' },
        });
        expect(component.show_search_results()).toBe(true);
    });

    it('presents search results at the root when no zone is selected', async () => {
        zone_search_term.set('lobby');
        filtered_zones.set([
            { id: 'z1', parent_id: 'elsewhere', children_count: 2 },
        ]);
        const component = (await make()).componentInstance;

        expect(
            component
                .flat_tree_nodes()
                .map((node) => [node.zone.id, node.level]),
        ).toEqual([['z1', 0]]);
        expect(component.childCount(component.tree_nodes()[0])).toBe(2);
    });

    it('opens a matching root zone only on request', async () => {
        const child = { id: 'c1', parent_id: 'r1' };
        root_zones.set([{ id: 'r1', name: 'Root 1' }]);
        all_zones.set([{ id: 'r1' }, child]);
        zone_tree_children_cache.set({ r1: [child] });
        const component = (await make()).componentInstance;
        const ids = () =>
            component.flat_tree_nodes().map(({ zone }) => zone.id);
        expect(ids()).toEqual(['r1', 'c1']);

        zone_search_term.set('root');
        filtered_zones.set([{ id: 'r1', name: 'Root 1' }]);
        TestBed.flushEffects();

        expect(ids()).toEqual(['r1']);
        const root = component.flat_tree_nodes()[0];
        expect(component.canExpand(root)).toBe(true);

        component.onExpandedChange(root, true);

        expect(ids()).toEqual(['r1', 'c1']);
    });

    it('presents search results beneath the selected zone', async () => {
        selected_zone.set({ id: 'r1' });
        zone_search_term.set('lobby');
        filtered_zones.set([{ id: 'z1', parent_id: 'r1', children_count: 2 }]);
        const component = (await make()).componentInstance;

        expect(
            component
                .flat_tree_nodes()
                .map((node) => [node.zone.id, node.level]),
        ).toEqual([
            ['r1', 0],
            ['z1', 1],
        ]);
        expect(component.childCount(component.tree_nodes()[0])).toBe(1);
        expect(
            component.childCount(component.tree_nodes()[0].children[0]),
        ).toBe(2);
    });

    it('derives child counts and child lookups from the full zone list', async () => {
        all_zones.set([
            { id: 'r1' },
            { id: 'c1', parent_id: 'r1' },
            { id: 'c2', parent_id: 'r1' },
            { id: 'gc1', parent_id: 'c1' },
        ]);
        const component = (await make()).componentInstance;

        expect(component.child_count_lookup()).toEqual({ r1: 2, c1: 1 });
        expect(component.children_lookup()['r1'].map((z) => z.id)).toEqual([
            'c1',
            'c2',
        ]);
    });

    it('reports child count from the lookup for a known parent zone', async () => {
        all_zones.set([{ id: 'r1' }, { id: 'c1', parent_id: 'r1' }]);
        const component = (await make()).componentInstance;

        expect(component.childCount('r1')).toBe(1);
        expect(component.childCount('c1')).toBe(0);
    });

    it('falls back to a zone children_count when it has no lookup entry', async () => {
        const component = (await make()).componentInstance;
        expect(
            component.childCount({ id: 'x', children_count: 4 } as any),
        ).toBe(4);
    });

    it('builds root tree nodes from the service root zones', async () => {
        root_zones.set([{ id: 'r1', name: 'Root 1' }]);
        all_zones.set([{ id: 'r1' }, { id: 'c1', parent_id: 'r1' }]);
        const component = (await make()).componentInstance;

        const flat = component.flat_tree_nodes();
        expect(flat.map((n) => n.zone.id)).toEqual(['r1']);
        expect(flat[0].level).toBe(0);
    });

    it('selects a zone through the shared selection signal', async () => {
        zone_search_term.set('lobby');
        const component = (await make()).componentInstance;
        component.selectZone({ id: 'z9' } as any);
        expect(selected_zone()?.id).toBe('z9');
        expect(zone_search_term()).toBe('');
    });

    it('automatically expands the root and fetches its children', async () => {
        root_zones.set([{ id: 'r1', name: 'Root 1', children_count: 1 }]);
        all_zones.set([{ id: 'r1' }, { id: 'c1', parent_id: 'r1' }]);
        zone_children.mockResolvedValue([{ id: 'c1', parent_id: 'r1' }]);
        const component = (await make()).componentInstance;
        const node = component.tree_nodes()[0];

        expect(component.isExpanded(node)).toBe(true);
        expect(zone_children).toHaveBeenCalledWith('r1');
    });

    it('keeps a node unloaded with a retry when its children fail to load', async () => {
        root_zones.set([{ id: 'r1', name: 'Root 1', children_count: 1 }]);
        zone_children.mockRejectedValueOnce(new Error('Network'));
        const component = (await make()).componentInstance;
        await vi.waitFor(() =>
            expect(component.tree_nodes()[0].children_error).toBe(true),
        );
        const node = component.tree_nodes()[0];
        expect(node.children_loaded).toBe(false);
        expect(component.childCount(node)).toBe(1);
        TestBed.flushEffects();
        expect(zone_children).toHaveBeenCalledOnce();

        zone_children.mockResolvedValueOnce([{ id: 'c1', parent_id: 'r1' }]);
        component.retryChildren(node);

        await vi.waitFor(() =>
            expect(
                component.flat_tree_nodes().map(({ zone }) => zone.id),
            ).toEqual(['r1', 'c1']),
        );
        expect(component.tree_nodes()[0].children_error).toBe(false);
    });

    it('stops finding the path of a zone at a parent loop', async () => {
        root_zones.set([{ id: 'r1', name: 'Root 1' }]);
        all_zones.set([
            { id: 'a', parent_id: 'b' },
            { id: 'b', parent_id: 'a' },
        ]);
        const component = (await make()).componentInstance;

        expect(component['getZonePath']('a')).toEqual([]);
    });

    it('allows the automatically expanded root to be collapsed', async () => {
        root_zones.set([{ id: 'r1', name: 'Root 1', children_count: 1 }]);
        all_zones.set([{ id: 'r1' }, { id: 'c1', parent_id: 'r1' }]);
        const component = (await make()).componentInstance;
        const node = component.tree_nodes()[0];

        component.onExpandedChange(node, false);

        expect(component.isExpanded(node)).toBe(false);
        expect(zone_children).toHaveBeenCalledOnce();
    });
});
