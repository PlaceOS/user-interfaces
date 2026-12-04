import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TEMPLATE_SIDEBAR_WIDTH_PC } from '@placeos/common';
import { SignageDisplayService } from '../../app/displays/signage-display.service';
import { SignageContextService } from '../../app/signage-context.service';
import { SignagePluginService } from '../../app/signage-plugin.service';
import { SignageTemplateService } from '../../app/templates/signage-template.service';
import { TemplateLayoutListComponent } from '../../app/templates/template-layout-list.component';
import { SignageZoneService } from '../../app/zones/signage-zone.service';

describe('TemplateLayoutListComponent', () => {
    const draft = signal<any[]>([]);
    const selected_index = signal<number | null>(null);
    const selected_template = signal<unknown>(null);
    const can_update = signal(true);
    const widgets = signal<any[]>([]);
    const displays = signal<unknown[]>([]);
    const zones = signal<unknown[]>([]);
    const save = vi.fn();
    const discard = vi.fn();
    const list_mappings = vi.fn();

    const context_stub = { can_update_templates: can_update };
    const display_stub = { displays };
    const plugin_stub = { widgets };
    const template_stub = {
        template_layout_draft: draft,
        selected_template_layout_index: selected_index,
        template_layout_dirty: signal(false),
        selected_template,
        listTemplateMappings: list_mappings,
        saveTemplateLayouts: save,
        discardTemplateLayoutDraft: discard,
    };
    const zone_stub = { all_zones: zones };

    async function make() {
        await TestBed.configureTestingModule({
            imports: [TemplateLayoutListComponent],
            providers: [
                { provide: SignageContextService, useValue: context_stub },
                { provide: SignageDisplayService, useValue: display_stub },
                { provide: SignagePluginService, useValue: plugin_stub },
                { provide: SignageTemplateService, useValue: template_stub },
                { provide: SignageZoneService, useValue: zone_stub },
            ],
        })
            .overrideComponent(TemplateLayoutListComponent, {
                set: { template: '' },
            })
            .compileComponents();
        return TestBed.createComponent(TemplateLayoutListComponent)
            .componentInstance;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        draft.set([]);
        selected_index.set(null);
        selected_template.set(null);
        can_update.set(true);
        widgets.set([]);
        displays.set([]);
        zones.set([]);
        list_mappings.mockResolvedValue([]);
    });

    it('appends and selects a new layout item', async () => {
        const component = await make();
        component.addLayout('bottom');
        expect(draft()).toEqual([
            {
                position: 'bottom',
                plugin_id: null,
                x_pos: null,
                y_pos: null,
                plugin_params: {},
            },
        ]);
        expect(selected_index()).toBe(0);
        expect(component.view_tab()).toBe('items');
    });

    it('expands a selected item in the layout items tab', async () => {
        draft.set([{ position: 'top', plugin_params: {} }]);
        const component = await make();

        component.selectLayout(0);
        expect(selected_index()).toBe(0);
        expect(component.view_tab()).toBe('items');

        component.selectLayout(0);
        expect(selected_index()).toBeNull();
    });

    it('does not reload mappings when a save replaces the same template', async () => {
        selected_template.set({ id: 'template-1' });
        const component = await make();
        component.setViewTab('details');
        await vi.waitFor(() => expect(list_mappings).toHaveBeenCalledOnce());

        selected_template.set({ id: 'template-1', name: 'Renamed' });
        TestBed.tick();
        await Promise.resolve();

        expect(list_mappings).toHaveBeenCalledOnce();
    });

    it('loads and labels mappings for the selected template', async () => {
        selected_template.set({
            id: 'template-draft',
            live_template_id: 'template-live',
        });
        displays.set([{ id: 'display-1', display_name: 'Reception display' }]);
        zones.set([{ id: 'zone-1', name: 'Sydney' }]);
        list_mappings.mockResolvedValue([
            {
                id: 'mapping-1',
                control_system_id: 'display-1',
                zone_id: '',
                schedule: null,
            },
            {
                id: 'mapping-2',
                control_system_id: '',
                zone_id: 'zone-1',
                schedule: null,
            },
        ]);
        const component = await make();
        expect(list_mappings).not.toHaveBeenCalled();
        component.setViewTab('details');

        await vi.waitFor(() => expect(component.mappings()).toHaveLength(2));

        expect(list_mappings).toHaveBeenCalledWith(
            { template_id: 'template-live' },
            { signal: expect.any(AbortSignal) },
        );
        expect(component.mappingTargetLabel(component.mappings()[0])).toBe(
            'Reception display',
        );
        expect(component.mappingRoute(component.mappings()[1])).toEqual([
            '/zones',
            'zone-1',
        ]);
        expect(component.mappingSchedule(component.mappings()[0])).toBe(
            'Default template',
        );
    });

    it('shifts the selection when an earlier item is removed', async () => {
        draft.set([
            { position: 'top', plugin_params: {} },
            { position: 'left', plugin_params: {} },
        ]);
        selected_index.set(1);
        const component = await make();
        component.removeLayout(new Event('click'), 0);
        expect(draft()).toEqual([{ position: 'left', plugin_params: {} }]);
        expect(selected_index()).toBe(0);
    });

    it('clears the selection when the selected item is removed', async () => {
        draft.set([{ position: 'top', plugin_params: {} }]);
        selected_index.set(0);
        const component = await make();
        component.removeLayout(new Event('click'), 0);
        expect(selected_index()).toBeNull();
    });

    it('keeps the selection on the moved item after a drop', async () => {
        draft.set([
            { position: 'top', plugin_params: {} },
            { position: 'left', plugin_params: {} },
            { position: 'bottom', plugin_params: {} },
        ]);
        selected_index.set(0);
        const component = await make();
        component.onDrop({ previousIndex: 0, currentIndex: 2 } as any);
        expect(draft().map((item) => item.position)).toEqual([
            'left',
            'bottom',
            'top',
        ]);
        expect(selected_index()).toBe(2);
    });

    it('ignores drops when the user cannot update', async () => {
        draft.set([
            { position: 'top', plugin_params: {} },
            { position: 'left', plugin_params: {} },
        ]);
        can_update.set(false);
        const component = await make();
        component.onDrop({ previousIndex: 0, currentIndex: 1 } as any);
        expect(draft()[0].position).toBe('top');
    });

    it('moves a layout item one place without dragging', async () => {
        draft.set([
            { position: 'top', plugin_params: {} },
            { position: 'left', plugin_params: {} },
        ]);
        const component = await make();
        component.moveLayout(0, 1);
        expect(draft().map((item) => item.position)).toEqual(['left', 'top']);
        // Past the end of the list does nothing
        component.moveLayout(1, 1);
        expect(draft().map((item) => item.position)).toEqual(['left', 'top']);
    });

    it('applies plugin and schema defaults to a layout', async () => {
        widgets.set([
            {
                id: 'plugin-1',
                name: 'Clock',
                plugin_type: 'widget',
                defaults: { size: 2 },
                params: {
                    type: 'object',
                    properties: {
                        format: { type: 'string', default: '24h' },
                    },
                },
            },
        ]);
        draft.set([{ position: 'top', plugin_params: {} }]);
        selected_index.set(0);
        const component = await make();
        component.setPlugin(0, 'plugin-1');
        expect(draft()[0]).toEqual({
            position: 'top',
            plugin_id: 'plugin-1',
            plugin_params: { size: 2, format: '24h' },
        });
    });

    it('replaces old params with defaults when switching plugin', async () => {
        widgets.set([
            {
                id: 'plugin-1',
                name: 'Clock',
                plugin_type: 'widget',
                defaults: { size: 2 },
            },
        ]);
        draft.set([
            {
                position: 'top',
                plugin_id: 'other',
                plugin_params: { size: 4, obsolete_setting: true },
                x_pos: 0.25,
            },
        ]);
        const component = await make();
        component.setPlugin(0, 'plugin-1');
        expect(draft()[0]).toEqual({
            position: 'top',
            plugin_id: 'plugin-1',
            plugin_params: { size: 2 },
            x_pos: 0.25,
        });
    });

    it('keeps edited params when selecting the same plugin', async () => {
        widgets.set([{ id: 'plugin-1', defaults: { size: 2 } }]);
        draft.set([
            {
                position: 'top',
                plugin_id: 'plugin-1',
                plugin_params: { size: 4 },
            },
        ]);
        const component = await make();

        component.setPlugin(0, 'plugin-1');

        expect(draft()[0].plugin_params).toEqual({ size: 4 });
    });

    it('clears params when removing the plugin', async () => {
        draft.set([
            {
                position: 'top',
                plugin_id: 'plugin-1',
                plugin_params: { size: 4 },
            },
        ]);
        const component = await make();

        component.setPlugin(0, '');

        expect(draft()[0]).toEqual({
            position: 'top',
            plugin_id: undefined,
            plugin_params: {},
        });
    });

    it('stores axis percentages as API ratios', async () => {
        draft.set([{ position: 'left', plugin_params: {} }]);
        const component = await make();

        component.setAxis(0, 'x_pos', 25);
        expect(draft()[0].x_pos).toBe(0.25);
        expect(component.axisPercentage(draft()[0], 'x_pos')).toBe(25);

        component.setAxis(0, 'x_pos', 150);
        expect(draft()[0].x_pos).toBe(1);

        component.setAxis(0, 'x_pos', null);
        expect(draft()[0].x_pos).toBeUndefined();
        expect(component.axisPercentage(draft()[0], 'x_pos')).toBe(
            TEMPLATE_SIDEBAR_WIDTH_PC,
        );
    });

    it('generates a schema from catalogue plugin params', async () => {
        widgets.set([
            {
                id: 'plugin-1',
                name: 'Clock',
                plugin_type: 'widget',
                params: {
                    format: {
                        type: 'string',
                        title: 'Format',
                        default: '24h',
                    },
                },
            },
        ]);
        draft.set([
            {
                position: 'top',
                plugin_id: 'plugin-1',
                plugin_params: {},
            },
        ]);
        selected_index.set(0);
        const component = await make();

        expect(component.selected_plugin_schema()).toEqual({
            type: 'object',
            properties: widgets()[0].params,
        });
    });

    it('only allows widget plugins in template layouts', async () => {
        widgets.set([{ id: 'widget-1', name: 'Clock', plugin_type: 'widget' }]);
        draft.set([{ position: 'top', plugin_params: {} }]);
        const component = await make();

        expect(component.widgets().map(({ id }) => id)).toEqual(['widget-1']);

        component.setPlugin(0, 'plugin-1');
        expect(draft()[0]).toEqual({ position: 'top', plugin_params: {} });

        component.setPlugin(0, 'widget-1');
        expect(draft()[0].plugin_id).toBe('widget-1');
    });

    it('applies generated field values to the selected layout', async () => {
        draft.set([{ position: 'top', plugin_params: {} }]);
        selected_index.set(0);
        const component = await make();
        component.setParams(0, { speed: 5 });
        expect(draft()[0].plugin_params).toEqual({ speed: 5 });
    });

    it('saves and discards through the service', async () => {
        let finishSave: () => void = () => undefined;
        save.mockReturnValue(
            new Promise<void>((resolve) => (finishSave = resolve)),
        );
        const component = await make();

        const saving = component.save();
        expect(component.saving()).toBe(true);
        await component.save();
        finishSave();
        await saving;
        component.discard();

        expect(component.saving()).toBe(false);
        expect(save).toHaveBeenCalledTimes(1);
        expect(discard).toHaveBeenCalledTimes(1);
    });

    it('validates every layout against its plugin schema before saving', async () => {
        widgets.set([
            {
                id: 'clock',
                params: {
                    type: 'object',
                    required: ['format'],
                    properties: { format: { type: 'string' } },
                },
            },
        ]);
        draft.set([
            {
                position: 'top',
                plugin_id: 'clock',
                plugin_params: { format: '24h' },
            },
            { position: 'left', plugin_id: 'clock', plugin_params: {} },
        ]);
        const component = await make();

        await component.save();

        expect(save).not.toHaveBeenCalled();
        expect(selected_index()).toBe(1);

        draft.update((layouts) => [
            layouts[0],
            { ...layouts[1], plugin_params: { format: '12h' } },
        ]);
        await component.save();

        expect(save).toHaveBeenCalledTimes(1);
    });

    it('opens a layout with an emptied panel size instead of saving', async () => {
        draft.set([
            { position: 'top', plugin_params: {} },
            { position: 'left', plugin_params: {} },
        ]);
        const component = await make();

        // An emptied counter emits 0, which the API rejects for edge panels
        component.setAxis(1, 'x_pos', 0);
        await component.save();

        expect(save).not.toHaveBeenCalled();
        expect(selected_index()).toBe(1);

        component.setAxis(1, 'x_pos', 25);
        await component.save();

        expect(save).toHaveBeenCalledTimes(1);
    });

    it('shows no mappings when they fail to load', async () => {
        selected_template.set({ id: 'template-1' });
        list_mappings.mockRejectedValue(new Error('Forbidden'));
        const component = await make();
        component.setViewTab('details');

        await vi.waitFor(() => expect(component.mappings_error()).toBeTruthy());

        expect(component.mappings()).toEqual([]);
    });
});
