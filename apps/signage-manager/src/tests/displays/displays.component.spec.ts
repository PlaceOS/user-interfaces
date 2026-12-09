import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { clearToasts, toasts } from '@placeos/common';
import { TranslatePipe } from '@placeos/components';
import { systems } from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';
import { DisplaysSectionComponent } from '../../app/displays/displays.component';
import { SignageDisplayService } from '../../app/displays/signage-display.service';
import { SignagePlaylistService } from '../../app/playlists/signage-playlist.service';
import { SectionTabsComponent } from '../../app/shared/section-tabs.component';
import { SignageContextService } from '../../app/signage-context.service';
import { signageSystem } from '../../app/signage-models';
import { SignageVideoWallService } from '../../app/zones/signage-video-wall.service';

vi.mock('@placeos/ts-client', { spy: true });

describe('DisplaysSectionComponent', () => {
    const selected_display = signal<any>(null);
    const displays = signal<unknown[]>([]);
    const playlists = signal<unknown[]>([]);
    const selected_display_zones = signal<unknown[]>([]);
    const can_update = signal(false);
    const can_delete_displays = signal(false);
    const templates_enabled = signal(true);
    const can_manage_all_groups = signal(false);
    const playlists_loading = signal(false);
    const related_loading = signal(false);
    const template_mappings = signal<{ id: string }[]>([]);
    const template_mappings_loading = signal(false);
    const navigate = vi.fn();
    const edit_display = vi.fn();
    const remove_display = vi.fn();
    const context_stub = {
        can_update,
        can_delete_displays,
        templates_enabled,
        can_manage_all_groups,
    };
    const display_stub = {
        selected_display,
        displays,
        selected_display_zones,
        selected_display_zones_loading: related_loading,
        selected_display_template_mappings: template_mappings,
        selected_display_template_mappings_loading: template_mappings_loading,
        editDisplay: edit_display,
        removeDisplay: remove_display,
    };
    const playlist_stub = {
        playlistsById: (ids: readonly string[]) =>
            playlists().filter(({ id }) => ids.includes(id)),
        playlists_loading,
    };
    const router_stub = { navigate };

    async function make(
        render_template = false,
    ): Promise<
        [DisplaysSectionComponent, ComponentFixture<DisplaysSectionComponent>]
    > {
        await TestBed.configureTestingModule({
            imports: [DisplaysSectionComponent],
            providers: [
                { provide: SignageContextService, useValue: context_stub },
                { provide: SignageDisplayService, useValue: display_stub },
                { provide: SignagePlaylistService, useValue: playlist_stub },
                { provide: Router, useValue: router_stub },
                { provide: ActivatedRoute, useValue: {} },
            ],
        })
            .overrideComponent(DisplaysSectionComponent, {
                set: render_template
                    ? {
                          imports: [TranslatePipe, SectionTabsComponent],
                          schemas: [NO_ERRORS_SCHEMA],
                      }
                    : { template: '' },
            })
            .compileComponents();
        const fixture = TestBed.createComponent(DisplaysSectionComponent);
        return [fixture.componentInstance, fixture];
    }

    beforeEach(() => {
        vi.clearAllMocks();
        selected_display.set(null);
        displays.set([]);
        playlists.set([]);
        selected_display_zones.set([]);
        can_update.set(false);
        can_delete_displays.set(false);
        templates_enabled.set(true);
        can_manage_all_groups.set(false);
        playlists_loading.set(false);
        related_loading.set(false);
        template_mappings.set([]);
        template_mappings_loading.set(false);
        remove_display.mockResolvedValue(false);
    });

    it('shows question marks in count badges while data loads', async () => {
        selected_display.set({ id: 'target-1' });
        template_mappings_loading.set(true);
        playlists_loading.set(true);
        related_loading.set(true);
        const [, fixture] = await make(true);
        const element: HTMLElement = fixture.nativeElement;
        const badge = (tab: string) =>
            element.querySelector(`#display-${tab}-tab span`);

        await vi.waitFor(() => {
            for (const tab of ['templates', 'playlists', 'zones']) {
                // "?" is visual only; screen readers hear the loading text
                expect(
                    badge(tab)?.querySelector('[aria-hidden="true"]')
                        ?.textContent,
                ).toBe('?');
                expect(badge(tab)?.querySelector('.sr-only')).not.toBeNull();
            }
        });

        template_mappings_loading.set(false);
        playlists_loading.set(false);
        related_loading.set(false);
        await fixture.whenStable();
        for (const tab of ['templates', 'playlists', 'zones']) {
            expect(badge(tab)?.textContent?.trim()).toBe('0');
        }
    });

    it('shows the place of a video wall display in the header', async () => {
        const wall = { id: 'wall-1', name: 'Foyer', sign_layout: '11\n11' };
        TestBed.overrideProvider(SignageVideoWallService, {
            useValue: {
                load: vi.fn(),
                wall: (id: string) => (id === wall.id ? wall : undefined),
            },
        });
        selected_display.set({
            id: 'd1',
            sign_sync_zone_id: 'wall-1',
            sign_sync_index: 1,
        });
        const [, fixture] = await make(true);
        fixture.detectChanges();
        const icon = () =>
            fixture.nativeElement.querySelector('[header-wall-icon]');

        expect(icon()).not.toBeNull();

        selected_display.set({ id: 'd2' });
        fixture.detectChanges();
        expect(icon()).toBeNull();
    });

    it('counts the template mappings of the selected display', async () => {
        selected_display.set({ id: 'target-1' });
        template_mappings.set([{ id: 'm1' }, { id: 'm2' }]);
        const [component, fixture] = await make(true);
        await fixture.whenStable();

        expect(component.template_count()).toBe(2);
        const element: HTMLElement = fixture.nativeElement;
        const tab = element.querySelector('#display-templates-tab span');
        expect(tab?.textContent?.trim()).toBe('2');
    });

    it('counts the playlists and zones attached to the selected display', async () => {
        playlists.set([{ id: 'p1' }, { id: 'p2' }]);
        selected_display_zones.set([{ id: 'z2' }, { id: 'z3' }]);
        selected_display.set({
            id: 'd1',
            playlists: ['p1'],
            zones: ['z2', 'z3'],
        });
        const [component] = await make();

        expect(component.playlist_count()).toBe(1);
        expect(component.zone_count()).toBe(2);
    });

    it('builds a signage panel link for the selected display', async () => {
        selected_display.set({ id: 'd 1' });
        const [component] = await make();

        expect(component.panel_link()).toBe(
            '/signage/#/signage/d%201?debug=true',
        );
    });

    it('returns an empty panel link when nothing is selected', async () => {
        const [component] = await make();
        expect(component.panel_link()).toBe('');
    });

    it('selects the routed display once the list has loaded', async () => {
        displays.set([{ id: 'd1' }, { id: 'd2' }]);
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'd2');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(selected_display()?.id).toBe('d2');
    });

    it('loads a routed display that the loaded pages do not include', async () => {
        displays.set([{ id: 'd1' }]);
        const display = signageSystem({ id: 'd-far', name: 'Far' });
        vi.mocked(systems.show).mockResolvedValue(mockReply(display));
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'd-far');
        fixture.detectChanges();
        TestBed.flushEffects();

        await vi.waitFor(() => expect(selected_display()?.id).toBe('d-far'));
        expect(systems.show).toHaveBeenCalledExactlyOnceWith({
            sys_id: 'd-far',
        });
    });

    it('loads a linked display again after going back to it', async () => {
        displays.set([{ id: 'd1' }]);
        const far = signageSystem({ id: 'd-far', name: 'Far' });
        vi.mocked(systems.show).mockResolvedValue(mockReply(far));
        const [, fixture] = await make();
        const route = (id: string) => {
            fixture.componentRef.setInput('id', id);
            fixture.detectChanges();
            TestBed.flushEffects();
        };

        route('d-far');
        await vi.waitFor(() => expect(selected_display()?.id).toBe('d-far'));
        route('d1');
        expect(selected_display()?.id).toBe('d1');
        route('d-far');

        await vi.waitFor(() => expect(selected_display()?.id).toBe('d-far'));
        expect(systems.show).toHaveBeenCalledTimes(2);
    });

    it('shows an error when a linked display cannot be loaded', async () => {
        clearToasts();
        vi.mocked(systems.show).mockRejectedValue(new Error('Not found'));
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'd-gone');
        fixture.detectChanges();
        TestBed.flushEffects();

        await vi.waitFor(() =>
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    type: 'error',
                    message: expect.any(String),
                }),
            ),
        );
        expect(selected_display()).toBeNull();
    });

    it('clears the selection when navigating back to the list', async () => {
        displays.set([{ id: 'd1' }]);
        const [, fixture] = await make();
        fixture.componentRef.setInput('id', 'd1');
        fixture.detectChanges();
        TestBed.flushEffects();
        expect(selected_display()?.id).toBe('d1');

        fixture.componentRef.setInput('id', '');
        TestBed.flushEffects();
        expect(selected_display()).toBeNull();
    });

    it('syncs the active tab from the route query param', async () => {
        const [component, fixture] = await make();
        fixture.componentRef.setInput('tab', 'zones');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.view_tab()).toBe('zones');
    });

    it('opens the templates tab when template management is enabled', async () => {
        const [component, fixture] = await make();
        fixture.componentRef.setInput('tab', 'templates');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.view_tab()).toBe('templates');
    });

    it('shows the admin tab only to admin and support users', async () => {
        const [component, fixture] = await make();
        fixture.componentRef.setInput('tab', 'admin');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.tabs().map((_) => _.id)).not.toContain('admin');
        expect(component.view_tab()).toBe('schedule');

        can_manage_all_groups.set(true);
        fixture.componentRef.setInput('tab', null);
        fixture.componentRef.setInput('tab', 'admin');
        fixture.detectChanges();
        TestBed.flushEffects();

        expect(component.tabs().map((_) => _.id)).toContain('admin');
        expect(component.view_tab()).toBe('admin');
    });

    it('navigates and updates the tab when switching views', async () => {
        const [component] = await make();
        component.setViewTab('playlists');

        expect(component.view_tab()).toBe('playlists');
        expect(navigate).toHaveBeenCalledWith(
            [],
            expect.objectContaining({
                queryParams: { tab: 'playlists' },
                queryParamsHandling: 'merge',
            }),
        );
    });

    it('does not re-navigate when selecting the already active tab', async () => {
        const [component] = await make();
        component.setViewTab('schedule');
        expect(navigate).not.toHaveBeenCalled();
    });

    // The route sync clears the selection, inside the route transition
    it('returns to the display list and leaves the selection to the route', async () => {
        selected_display.set({ id: 'd1' });
        const [component] = await make();
        component.deselectDisplay();

        expect(navigate).toHaveBeenCalledWith(['/displays']);
        expect(selected_display()).toEqual({ id: 'd1' });
    });

    it('edits the selected display', async () => {
        const display = { id: 'd1' };
        selected_display.set(display);
        const [component] = await make();

        component.editDisplay();

        expect(edit_display).toHaveBeenCalledWith(display);
    });

    it('returns to the list after deleting the selected display', async () => {
        const display = { id: 'd1' };
        selected_display.set(display);
        remove_display.mockResolvedValue(true);
        const [component] = await make();

        await component.removeDisplay();

        expect(remove_display).toHaveBeenCalledWith(display);
        expect(navigate).toHaveBeenCalledWith(['/displays'], {});
    });
});
