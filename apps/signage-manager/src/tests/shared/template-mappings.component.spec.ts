import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TemplateMappingsComponent } from '../../app/shared/template-mappings.component';
import { SignageContextService } from '../../app/signage-context.service';
import { hydratedTemplateMapping } from '../../app/signage-template-mapping';
import { SignageTemplateService } from '../../app/templates/signage-template.service';
import { SignageZoneService } from '../../app/zones/signage-zone.service';

describe('TemplateMappingsComponent', () => {
    const mapping = hydratedTemplateMapping({
        id: 'mapping-1',
        template_id: 'template-1',
        control_system_id: 'display-1',
        zone_id: 'zone-1',
        schedule: {
            play_cron: '0 9 * * 1-5',
            play_period: 30,
            play_takeover: false,
        },
        template_details: {
            name: 'Welcome',
            background_media: {
                media_uri: '/api/engine/v2/uploads/background/url',
            },
            layouts: [
                {
                    position: 'top',
                    plugin_id: 'clock',
                    plugin_params: {},
                },
            ],
        },
    });
    const list_mappings = vi.fn();
    const edit_mapping = vi.fn();
    const remove_mapping = vi.fn();
    const context_stub = { can_update: signal(true) };
    const zone_stub = {
        all_zones: signal([
            { id: 'zone-1', name: 'Level 1', display_name: 'First floor' },
        ]),
    };
    const template_stub = {
        template_mapping_opening: signal(false),
        listTemplateMappings: list_mappings,
        editTemplateMapping: edit_mapping,
        removeTemplateMapping: remove_mapping,
    };

    async function setup(
        target_type: 'display' | 'zone',
        target_id: string,
        render_template = false,
    ) {
        let test_module = TestBed.configureTestingModule({
            imports: [TemplateMappingsComponent],
            providers: [
                provideRouter([]),
                { provide: SignageContextService, useValue: context_stub },
                { provide: SignageTemplateService, useValue: template_stub },
                { provide: SignageZoneService, useValue: zone_stub },
            ],
        });
        if (!render_template) {
            test_module = test_module.overrideComponent(
                TemplateMappingsComponent,
                {
                    set: { template: '', imports: [] },
                },
            );
        }
        await test_module.compileComponents();
        const fixture = TestBed.createComponent(TemplateMappingsComponent);
        fixture.componentRef.setInput('target_type', target_type);
        fixture.componentRef.setInput('target_id', target_id);
        await fixture.whenStable();
        return { fixture, component: fixture.componentInstance };
    }

    beforeEach(() => {
        vi.clearAllMocks();
        TestBed.resetTestingModule();
        list_mappings.mockResolvedValue([mapping]);
        edit_mapping.mockResolvedValue(true);
        remove_mapping.mockResolvedValue(true);
        template_stub.template_mapping_opening.set(false);
    });

    it('disables apply template while the template picker loads', async () => {
        template_stub.template_mapping_opening.set(true);
        const { fixture } = await setup('display', 'display-1', true);
        fixture.detectChanges();

        const add: HTMLButtonElement =
            fixture.nativeElement.querySelector('button');
        expect(add.disabled).toBe(true);
        expect(add.querySelector('app-spinner')).toBeTruthy();
    });

    it('loads mappings for a display and builds preview layout items', async () => {
        const { component } = await setup('display', 'display-1');

        expect(list_mappings).toHaveBeenCalledWith(
            { control_system_id: 'display-1' },
            { signal: expect.any(AbortSignal) },
        );
        expect(component.mapping_cards()[0].mapping).toBe(mapping);
        expect(component.mapping_cards()[0].layout_items[0]).toEqual(
            expect.objectContaining({ plugin_id: 'clock' }),
        );
        expect(component.backgroundUrl(mapping)).toBe(
            '/api/engine/v2/uploads/background/url',
        );
    });

    it('links inherited zone mappings without showing delete', async () => {
        const { fixture } = await setup('display', 'display-1', true);
        await fixture.whenStable();

        expect(fixture.nativeElement.querySelector('article')).toBeTruthy();
        expect(
            fixture.nativeElement.querySelector('[role="img"]'),
        ).toBeTruthy();
        expect(fixture.nativeElement.textContent).toContain('Welcome');
        const zone_link = fixture.nativeElement.querySelector(
            'a[href^="/zones/zone-1"]',
        );
        expect(zone_link?.textContent).toContain('First floor');
        expect(zone_link?.textContent).not.toContain('zone-1');
        expect(fixture.nativeElement.textContent).toContain(
            'Starts every weekday at',
        );
        expect(fixture.nativeElement.textContent).toContain('for 30 minutes');
        expect(fixture.nativeElement.querySelectorAll('button').length).toBe(2);
        expect(fixture.nativeElement.querySelector('button[error]')).toBeNull();
    });

    it('shows delete for a direct display mapping', async () => {
        list_mappings.mockResolvedValue([
            hydratedTemplateMapping({
                id: 'mapping-2',
                template_id: 'template-2',
                control_system_id: 'display-1',
                template_details: { name: 'Direct template' },
            }),
        ]);

        const { fixture } = await setup('display', 'display-1', true);
        await fixture.whenStable();

        expect(
            fixture.nativeElement.querySelector('button[error]'),
        ).toBeTruthy();
    });

    it('renders the error branch when mappings fail to load', async () => {
        list_mappings.mockRejectedValue(new Error('Forbidden'));

        const { fixture, component } = await setup(
            'display',
            'display-1',
            true,
        );
        await fixture.whenStable();
        fixture.detectChanges();

        expect(component.mappings()).toEqual([]);
        expect(fixture.nativeElement.textContent).toContain('(0)');
        expect(fixture.nativeElement.textContent).toContain(
            'Unable to load template mappings.',
        );
    });

    it('opens a new zone mapping and reloads after save', async () => {
        const { component } = await setup('zone', 'zone-1');
        const calls_before_edit = list_mappings.mock.calls.length;

        await component.editMapping();
        await vi.waitFor(() => {
            expect(list_mappings.mock.calls.length).toBeGreaterThan(
                calls_before_edit,
            );
        });

        expect(edit_mapping).toHaveBeenCalledWith({ zone_id: 'zone-1' }, null);
    });

    it('removes a mapping and reloads after confirmation', async () => {
        const { component } = await setup('display', 'display-1');
        const calls_before_remove = list_mappings.mock.calls.length;

        await component.removeMapping(mapping);
        await vi.waitFor(() => {
            expect(list_mappings.mock.calls.length).toBeGreaterThan(
                calls_before_remove,
            );
        });

        expect(remove_mapping).toHaveBeenCalledWith(mapping);
    });
});
