import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OrganisationService, SettingsService } from '@placeos/common';
import { signage_plugins } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { SignageContextService } from '../app/signage-context.service';
import { SignageGroupFeatures } from '../app/signage-features';
import { signagePlugin } from '../app/signage-models';
import { SignagePluginService } from '../app/signage-plugin.service';

vi.mock('@placeos/ts-client', { spy: true });

describe('SignagePluginService', () => {
    const settings = {
        get: vi.fn(),
        signal: (_name: string, default_value?: unknown) =>
            signal(default_value),
    };
    const org = {
        initialised: signal(true),
        organisation: { id: 'org-1' },
    };
    const dialog = {
        open: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        settings.get.mockReturnValue(false);
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({
                data: [],
            }),
        );
        TestBed.configureTestingModule({
            providers: [
                { provide: SettingsService, useValue: settings },
                { provide: OrganisationService, useValue: org },
                { provide: Dialog, useValue: dialog },
            ],
        });
    });

    function createService() {
        return TestBed.inject(SignagePluginService);
    }

    it('requests plugins and widgets separately', async () => {
        vi.mocked(signage_plugins.query).mockImplementation(async (input) => {
            const plugin_type = input?.plugin_type || 'plugin';
            return mockPage({
                data: [
                    signagePlugin({
                        id: `${plugin_type}-1`,
                        name: plugin_type,
                        plugin_type,
                    }),
                ],
            });
        });
        const service = createService();
        // Plugins load once the user can query the "All groups" view
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'can_manage_all_groups',
            { value: () => true },
        );
        TestBed.flushEffects();

        await vi.waitFor(() => {
            expect(service.plugins()[0]?.id).toBe('plugin-1');
            expect(service.widgets()[0]?.id).toBe('widget-1');
        });
        expect(signage_plugins.query).toHaveBeenCalledWith(
            expect.objectContaining({ plugin_type: 'plugin' }),
            { signal: expect.any(AbortSignal) },
        );
        expect(signage_plugins.query).toHaveBeenCalledWith(
            expect.objectContaining({ plugin_type: 'widget' }),
            { signal: expect.any(AbortSignal) },
        );
    });

    it('limits plugins to the ones the group makes available', async () => {
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({
                data: ['plugin-1', 'plugin-2'].map((id) =>
                    signagePlugin({
                        id,
                        name: id,
                        plugin_type: 'plugin',
                        enabled: true,
                    }),
                ),
            }),
        );
        const service = createService();
        const context = TestBed.inject(SignageContextService);
        const group = signal<SignageGroupFeatures>({});
        Object.defineProperty(context, 'group_features', { value: group });
        Object.defineProperty(context, 'can_manage_all_groups', {
            value: () => true,
        });
        TestBed.flushEffects();

        await vi.waitFor(() =>
            expect(service.plugins().map(({ id }) => id)).toEqual([
                'plugin-1',
                'plugin-2',
            ]),
        );
        group.set({ available_plugins: ['plugin-2'] });
        expect(service.plugins().map(({ id }) => id)).toEqual(['plugin-2']);
        expect(service.all_plugins()).toHaveLength(2);
    });

    it('resolves a loaded plugin without querying again', async () => {
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({
                data: [
                    signagePlugin({
                        id: 'plugin-1',
                        name: 'Clock',
                        plugin_type: 'plugin',
                        enabled: true,
                    }),
                ],
            }),
        );
        const service = createService();
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'can_manage_all_groups',
            { value: () => true },
        );
        TestBed.flushEffects();
        await vi.waitFor(() => expect(service.all_plugins()).toHaveLength(1));
        const calls = vi.mocked(signage_plugins.query).mock.calls.length;

        const plugin = await service.resolvePlugin('plugin-1');

        expect(plugin?.name).toBe('Clock');
        expect(signage_plugins.query).toHaveBeenCalledTimes(calls);
        expect(await service.resolvePlugin('plugin-2')).toBeUndefined();
        expect(signage_plugins.query).toHaveBeenCalledTimes(calls + 1);
    });
});
