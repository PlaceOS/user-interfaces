import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@placeos/components';
import { zones } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { SignageDisplayService } from '../../app/displays/signage-display.service';
import { SignagePlaylistService } from '../../app/playlists/signage-playlist.service';
import { SectionTabsComponent } from '../../app/shared/section-tabs.component';
import { SignageContextService } from '../../app/signage-context.service';
import { signageZone } from '../../app/signage-models';
import { SignageTemplateService } from '../../app/templates/signage-template.service';
import { SignageZoneService } from '../../app/zones/signage-zone.service';
import { ZonesSectionComponent } from '../../app/zones/zones.component';

vi.mock('@placeos/ts-client', { spy: true });

describe('ZonesSectionComponent', () => {
    const selected_zone = signal<any>(null);
    const all_zones = signal<unknown[]>([]);
    const playlists = signal<unknown[]>([]);
    const selected_zone_displays = signal<unknown[]>([]);
    const templates_enabled = signal(true);
    const playlists_loading = signal(false);
    const related_loading = signal(false);
    const template_mappings_revision = signal(0);
    const list_template_mappings = vi.fn();
    const can_manage_zones = signal(false);
    const edit_zone = vi.fn();
    const remove_zone = vi.fn();
    const navigate = vi.fn();
    const context_stub = { templates_enabled, can_manage_zones };
    const display_stub = {
        selected_zone_displays,
        selected_zone_displays_loading: related_loading,
    };
    const playlist_stub = {
        playlistsById: (ids: readonly string[]) =>
            playlists().filter(({ id }) => ids.includes(id)),
        playlists_loading,
    };
    const template_stub = {
        template_mappings_revision,
        listTemplateMappings: list_template_mappings,
    };
    const zone_stub = {
        selected_zone,
        all_zones,
        editZone: edit_zone,
        removeZone: remove_zone,
    };
    const router_stub = { navigate };

    async function make(
        render_template = false,
    ): Promise<
        [ZonesSectionComponent, ComponentFixture<ZonesSectionComponent>]
    > {
        await TestBed.configureTestingModule({
            imports: [ZonesSectionComponent],
            providers: [
                { provide: SignageContextService, useValue: context_stub },
                { provide: SignageDisplayService, useValue: display_stub },
                { provide: SignagePlaylistService, useValue: playlist_stub },
                { provide: SignageTemplateService, useValue: template_stub },
                { provide: SignageZoneService, useValue: zone_stub },
                { provide: Router, useValue: router_stub },
                { provide: ActivatedRoute, useValue: {} },
            ],
        })
            .overrideComponent(ZonesSectionComponent, {
                set: render_template
                    ? {
                          imports: [TranslatePipe, SectionTabsComponent],
                          schemas: [NO_ERRORS_SCHEMA],
                      }
                    : { template: '' },
            })
            .compileComponents();
        const fixture = TestBed.createComponent(ZonesSectionComponent);
        return [fixture.componentInstance, fixture];
    }

    beforeEach(() => {
        vi.clearAllMocks();
        selected_zone.set(null);
        all_zones.set([]);
        playlists.set([]);
        selected_zone_displays.set([]);
        templates_enabled.set(true);
        playlists_loading.set(false);
        related_loading.set(false);
        template_mappings_revision.set(0);
        list_template_mappings.mockResolvedValue([]);
        can_manage_zones.set(false);
        remove_zone.mockResolvedValue(false);
    });

    it('shows question marks in count badges while data loads', async () => {
        selected_zone.set({ id: 'target-1' });
        let finish_loading!: (value: []) => void;
        list_template_mappings.mockReturnValue(
            new Promise<[]>((resolve) => {
                finish_loading = resolve;
            }),
        );
        playlists_loading.set(true);
        related_loading.set(true);
        const [, fixture] = await make(true);
        const element: HTMLElement = fixture.nativeElement;
        const badge = (tab: string) =>
            element.querySelector(`#zone-${tab}-tab span`);

        await vi.waitFor(() => {
            for (const tab of ['templates', 'playlists', 'displays']) {
                // "?" is visual only; screen readers hear the loading text
                expect(
                    badge(tab)?.querySelector('[aria-hidden="true"]')
                        ?.textContent,
                ).toBe('?');
                expect(badge(tab)?.querySelector('.sr-only')).not.toBeNull();
            }
        });

        finish_loading([]);
        playlists_loading.set(false);
        related_loading.set(false);
        await fixture.whenStable();
        for (const tab of ['templates', 'playlists', 'displays']) {
            expect(badge(tab)?.textContent?.trim()).toBe('0');
        }
    });

    it('counts template mappings and refreshes after assignment changes', async () => {
        selected_zone.set({ id: 'target-1' });
        list_template_mappings.mockResolvedValue([{ id: 'm1' }, { id: 'm2' }]);
        const [component, fixture] = await make(true);
        await fixture.whenStable();

        expect(list_template_mappings).toHaveBeenCalledWith(
            { zone_id: 'target-1' },
            { signal: expect.any(AbortSignal) },
        );
        expect(component.template_count()).toBe(2);
        const element: HTMLElement = fixture.nativeElement;
        const tab = element.querySelector('#zone-templates-tab span');
        expect(tab?.textContent?.trim()).toBe('2');

        list_template_mappings.mockResolvedValue([{ id: 'm1' }]);
        template_mappings_revision.update((value) => value + 1);
        await fixture.whenStable();
        expect(component.template_count()).toBe(1);
        expect(tab?.textContent?.trim()).toBe('1');

        selected_zone.set({ id: 'target-2' });
        list_template_mappings.mockResolvedValue([]);
        await fixture.whenStable();
        expect(list_template_mappings).toHaveBeenLastCalledWith(
            { zone_id: 'target-2' },
            { signal: expect.any(AbortSignal) },
        );
        expect(component.template_count()).toBe(0);
        expect(tab?.textContent?.trim()).toBe('0');
    });

    it('counts playlists on the zone and displays that reference it', async () => {
        playlists.set([{ id: 'p1' }, { id: 'p2' }]);
        selected_zone_displays.set([{ id: 'd1', zones: ['z1'] }]);
        selected_zone.set({ id: 'z1', playlists: ['p1', 'p2'] });
        const [component] = await make();

        expect(component.playlist_count()).toBe(2);
        expect(component.display_count()).toBe(1);
    });

    it('selects the routed zone once the zone list has loaded', async () => {
        all_zones.set([{ id: 'z1' }, { id: 'z2' }]);
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'z2');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(selected_zone()?.id).toBe('z2');
    });

    it('loads a routed zone that the zone list does not include', async () => {
        all_zones.set([{ id: 'z1' }]);
        vi.mocked(zones.show).mockResolvedValue(
            mockReply(signageZone({ id: 'z-far', name: 'R&amp;D' })),
        );
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'z-far');
        fixture.detectChanges();
        TestBed.flushEffects();

        await vi.waitFor(() => expect(selected_zone()?.id).toBe('z-far'));
        expect(selected_zone().name).toBe('R&D');
        expect(zones.show).toHaveBeenCalledExactlyOnceWith({ id: 'z-far' });
    });

    it('loads a linked zone again after going back to it', async () => {
        all_zones.set([{ id: 'z1' }]);
        vi.mocked(zones.show).mockResolvedValue(
            mockReply(signageZone({ id: 'z-far', name: 'Far' })),
        );
        const [, fixture] = await make();
        const route = (id: string) => {
            fixture.componentRef.setInput('id', id);
            fixture.detectChanges();
            TestBed.flushEffects();
        };

        route('z-far');
        await vi.waitFor(() => expect(selected_zone()?.id).toBe('z-far'));
        route('z1');
        expect(selected_zone()?.id).toBe('z1');
        route('z-far');

        await vi.waitFor(() => expect(selected_zone()?.id).toBe('z-far'));
        expect(zones.show).toHaveBeenCalledTimes(2);
    });

    it('clears the selection when navigating back to the list', async () => {
        all_zones.set([{ id: 'z1' }]);
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'z1');
        fixture.detectChanges();
        TestBed.flushEffects();
        expect(selected_zone()?.id).toBe('z1');

        fixture.componentRef.setInput('id', '');
        TestBed.flushEffects();
        expect(selected_zone()).toBeNull();
    });

    it('clears a search result selected before its route on the way back', async () => {
        const [, fixture] = await make();
        selected_zone.set({ id: 'found' });
        fixture.componentRef.setInput('id', 'found');
        fixture.detectChanges();
        TestBed.flushEffects();

        fixture.componentRef.setInput('id', '');
        TestBed.flushEffects();
        expect(selected_zone()).toBeNull();
    });

    it('syncs the active tab from the route query param', async () => {
        const [component, fixture] = await make();
        fixture.componentRef.setInput('tab', 'displays');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.view_tab()).toBe('displays');
    });

    it('opens the templates tab when template management is enabled', async () => {
        const [component, fixture] = await make();
        fixture.componentRef.setInput('tab', 'templates');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.view_tab()).toBe('templates');
    });

    it('navigates and updates the tab when switching views', async () => {
        const [component] = await make();
        component.setViewTab('displays');

        expect(component.view_tab()).toBe('displays');
        expect(navigate).toHaveBeenCalledWith(
            [],
            expect.objectContaining({
                queryParams: { tab: 'displays' },
                queryParamsHandling: 'merge',
            }),
        );
    });

    it('does not re-navigate when selecting the already active tab', async () => {
        const [component] = await make();
        component.setViewTab('playlists');
        expect(navigate).not.toHaveBeenCalled();
    });

    // The route sync clears the selection, inside the route transition
    it('returns to the zone list and leaves the selection to the route', async () => {
        selected_zone.set({ id: 'z1' });
        const [component] = await make();
        component.deselectZone();

        expect(navigate).toHaveBeenCalledWith(['/zones']);
        expect(selected_zone()).toEqual({ id: 'z1' });
    });

    it('shows the layout of a video wall zone', async () => {
        selected_zone.set({ id: 'wall', sign_layout: '11\n01' });
        const [component, fixture] = await make(true);
        fixture.detectChanges();
        const details = () =>
            fixture.nativeElement.querySelector('[video-wall-details]');

        expect(component.wall_displays()).toBe(3);
        expect(details()).not.toBeNull();

        selected_zone.set({ id: 'room' });
        fixture.detectChanges();
        expect(component.wall_displays()).toBe(0);
        expect(details()).toBeNull();
    });

    it('allows managers to edit only signage-tagged zones', async () => {
        can_manage_zones.set(true);
        const [component] = await make();

        selected_zone.set({ id: 'parent', tags: [] });
        expect(component.can_manage_selected_zone()).toBe(false);

        const zone = { id: 'signage', tags: ['signage'] };
        selected_zone.set(zone);
        expect(component.can_manage_selected_zone()).toBe(true);

        component.editZone();
        expect(edit_zone).toHaveBeenCalledWith(zone);
    });

    it('returns to the list after deleting a signage zone', async () => {
        const zone = { id: 'signage', tags: ['signage'] };
        selected_zone.set(zone);
        remove_zone.mockResolvedValue(true);
        const [component] = await make();

        await component.removeZone();

        expect(remove_zone).toHaveBeenCalledWith(zone);
        expect(navigate).toHaveBeenCalledWith(['/zones'], {});
    });
});
