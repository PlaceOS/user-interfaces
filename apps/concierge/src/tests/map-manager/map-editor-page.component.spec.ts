import {
    ActivatedRoute,
    convertToParamMap,
    provideRouter,
} from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { BuildingLevel, OrganisationService } from '@placeos/common';
import {
    MapEditorAiPanelComponent,
    MapEditorSession,
} from '@placeos/map-editor';

import {
    mapEditorAiStrings,
    MapEditorPageComponent,
} from '../../app/map-manager/map-editor-page.component';
import { MapManagementService } from '../../app/map-manager/map-management.service';

import { Dialog } from '@angular/cdk/dialog';
import { startMockPlaceClient } from '@placeos/common/tests';
import { clearMockEndpoints } from '@placeos/ts-client/compat';
import { mockHttp, waitForMockHttp } from '../mock-http';

const MAP =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50">' +
    '<rect id="area-1.01-status" x="0" y="0" width="10" height="10"/>' +
    '</svg>';

const CAPABILITIES = {
    enabled: true,
    providers: [
        {
            id: 'provider-1',
            name: 'Signage Image Gen',
            provider: 'OPENAI',
            text_model: 'gpt-5.4-mini',
        },
    ],
    default_provider_id: 'provider-1',
    quota: { user_remaining_today: 39, domain_remaining_month: 980 },
    limits: {
        max_context_bytes: 200000,
        max_ops: 80,
        max_instruction_chars: 2000,
    },
};

describe('MapEditorPageComponent', () => {
    let spectator: Spectator<MapEditorPageComponent>;
    let manager: Record<string, ReturnType<typeof vi.fn>>;
    const level = new BuildingLevel({
        id: 'l1',
        parent_id: 'b1',
        name: 'Level 1',
        display_name: 'L1',
        map_id: '/maps/l1.svg',
    });

    const createComponent = createComponentFactory({
        component: MapEditorPageComponent,
        detectChanges: false,
        providers: [
            provideRouter([]),
            {
                provide: ActivatedRoute,
                useValue: {
                    snapshot: {
                        paramMap: convertToParamMap({ level_id: 'l1' }),
                    },
                },
            },
            { provide: Dialog, useValue: { open: vi.fn() } },
            {
                provide: OrganisationService,
                useValue: {
                    waitUntilInitialised: vi.fn(async () => undefined),
                },
            },
            { provide: MapManagementService, useValue: {} },
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        manager = {
            level: vi.fn(() => level),
            building: vi.fn(() => undefined),
            loadMapText: vi.fn(async () => MAP),
            protectedIdSources: vi.fn(() => ({})),
            uploadMapSnapshot: vi.fn(async () => 'upload-1'),
            studioUrl: vi.fn(() => '/map-studio/'),
            currentMapId: vi.fn(async () => level.map_id),
            saveLevelMap: vi.fn(),
        };
    });

    afterEach(() => {
        clearMockEndpoints();
        spectator?.fixture.destroy();
    });

    async function settle(rounds = 8) {
        for (let i = 0; i < rounds; i++) {
            spectator.detectChanges();
            await spectator.fixture.whenStable();
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        spectator.detectChanges();
    }

    async function mount(capabilities: () => Promise<unknown>) {
        // Other requests get a 404 from the mock endpoints
        startMockPlaceClient();
        mockHttp('GET', '/api/engine/v2/maps/ai/capabilities', () =>
            capabilities(),
        );
        spectator = createComponent({
            providers: [{ provide: MapManagementService, useValue: manager }],
        });
        spectator.detectChanges();
        await settle();
        await waitForMockHttp();
        await settle();
    }

    it('does not save when it cannot check the map on the server', async () => {
        await mount(async () => CAPABILITIES);
        const session = spectator.component.session()!;
        vi.spyOn(session, 'dirty').mockReturnValue(true);
        manager['currentMapId'].mockRejectedValue(new Error('offline'));
        await spectator.component.save();
        expect(manager['saveLevelMap']).not.toHaveBeenCalled();
        expect(spectator.component.saving()).toBe('');
    });

    it('asks before a save that removes the 3D view of the map', async () => {
        manager['loadMapText'].mockResolvedValue(
            MAP.replace('<svg ', '<svg data-3d-unit="20" '),
        );
        await mount(async () => CAPABILITIES);
        const session = spectator.component.session()!;
        vi.spyOn(session, 'dirty').mockReturnValue(true);
        vi.spyOn(session.render_check, 'check').mockResolvedValue({ ok: true });
        manager['saveLevelMap'].mockResolvedValue({ map_id: '/maps/l1-2.svg' });
        const confirm = vi
            .spyOn(spectator.component as any, '_confirm')
            .mockResolvedValue(false);

        // The 3D view is still on the map: nothing to ask
        await spectator.component.save();
        expect(confirm).not.toHaveBeenCalled();
        expect(manager['saveLevelMap']).toHaveBeenCalledTimes(1);

        manager['currentMapId'].mockResolvedValue('/maps/l1-2.svg');
        session.doc.root.removeAttribute('data-3d-unit');
        await spectator.component.save();
        expect(confirm).toHaveBeenCalledTimes(1);
        expect(manager['saveLevelMap']).toHaveBeenCalledTimes(1);

        confirm.mockResolvedValue(true);
        await spectator.component.save();
        expect(manager['saveLevelMap']).toHaveBeenCalledTimes(2);
    });

    describe('with an old draft', () => {
        let confirm: ReturnType<typeof vi.spyOn>;

        beforeEach(() => {
            vi.spyOn(MapEditorSession.prototype, 'loadDraft').mockResolvedValue(
                MAP.replace('<rect ', '<rect fill="red" '),
            );
            vi.spyOn(
                MapEditorSession.prototype,
                'clearDraft',
            ).mockResolvedValue();
            confirm = vi
                .spyOn(MapEditorPageComponent.prototype as any, '_confirm')
                .mockResolvedValue(false);
        });

        afterEach(() => vi.restoreAllMocks());

        it('offers to restore it', async () => {
            await mount(async () => CAPABILITIES);
            expect(confirm).toHaveBeenCalledTimes(1);
            expect(confirm.mock.calls[0][1]).not.toContain('MAPS_DRAFT_3D_MSG');
        });

        it('warns that restoring it removes the 3D view of the map', async () => {
            manager['loadMapText'].mockResolvedValue(
                MAP.replace('<svg ', '<svg data-3d-unit="20" '),
            );
            await mount(async () => CAPABILITIES);
            expect(confirm).toHaveBeenCalledTimes(1);
            expect(confirm.mock.calls[0][1]).toContain('MAPS_DRAFT_3D_MSG');
        });
    });

    it('mounts the AI panel in the editor on the level session', async () => {
        await mount(async () => CAPABILITIES);
        const session = spectator.component.session();
        expect(session).toBeTruthy();
        const panel = spectator.query(MapEditorAiPanelComponent);
        expect(panel).toBeTruthy();
        expect(panel?.session()).toBe(session);
        expect(panel?.zone_id()).toBe('l1');
        expect(panel?.upload()).toBe(spectator.component.upload_port);
        expect(panel?.strings()).toBe(spectator.component.ai_strings);
        expect(
            spectator.query('map-editor .panel map-editor-ai-panel'),
        ).toBeTruthy();
        expect(spectator.query('map-editor-ai-panel textarea')).toBeTruthy();
        expect(spectator.component.ai_hidden()).toBe(false);
    });

    it('drops the panel when the server has no map AI', async () => {
        await mount(() =>
            Promise.reject({ status: 404, message: 'Not found' }),
        );
        expect(spectator.component.session()).toBeTruthy();
        expect(spectator.component.ai_hidden()).toBe(true);
        expect(spectator.query('map-editor-ai-panel')).toBeNull();
        expect(spectator.query('map-editor .panel')?.children.length).toBe(0);
    });

    it('keeps the panel, with its note, when the feature is off', async () => {
        await mount(async () => ({
            ...CAPABILITIES,
            enabled: false,
            reason: 'no AI provider is configured for this domain',
        }));
        expect(spectator.component.ai_hidden()).toBe(false);
        expect(
            spectator.query('map-editor-ai-panel [unavailable]')?.textContent,
        ).toContain('no AI provider is configured for this domain');
    });

    it('stores the AI snapshot through the management service', async () => {
        await mount(async () => CAPABILITIES);
        const blob = new Blob(['png'], { type: 'image/png' });
        await expect(
            spectator.component.upload_port(blob, 'map-snapshot.png'),
        ).resolves.toBe('upload-1');
        expect(manager.uploadMapSnapshot).toHaveBeenCalledWith(
            blob,
            'map-snapshot.png',
        );
    });
});

describe('mapEditorAiStrings', () => {
    it('reads MAP_EDITOR.AI.* keys and keeps the English default elsewhere', () => {
        const translations: Record<string, string> = {
            'MAP_EDITOR.AI.TITLE': 'Edit with the assistant',
            'MAP_EDITOR.AI.REASONS.TOO_MUCH': 'Overdone',
            'MAP_EDITOR.AI.KINDS.SET_ATTR': 'Alter',
        };
        const strings = mapEditorAiStrings((key) => translations[key] ?? key);
        expect(strings.title).toBe('Edit with the assistant');
        expect(strings.reasons?.too_much).toBe('Overdone');
        expect(strings.reasons?.other).toBe('Other');
        expect(strings.kinds?.set_attr).toBe('Alter');
        expect(strings.kinds?.delete).toBe('Delete');
        expect(strings.states?.quota).toBe(
            'The AI edit allowance has been used up.',
        );
    });

    it('falls back to the default when the lookup answers with the key or nothing', () => {
        const strings = mapEditorAiStrings((key) =>
            key === 'MAP_EDITOR.AI.SEND' ? '' : key,
        );
        expect(strings.send).toBe('Send');
        expect(strings.keep).toBe('Keep');
    });
});
