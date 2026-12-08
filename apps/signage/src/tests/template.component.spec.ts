import { signal } from '@angular/core';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { SettingsService } from '@placeos/common';
import { mockData } from '@placeos/common/tests';
import * as ts_client from '@placeos/ts-client';
import {
    PlaylistItem,
    SignagePlugin,
    SignageTemplate,
    type SignageTemplateInput,
    SignageTemplateMapping,
    type SignageTemplateMappingInput,
} from '@placeos/ts-client';
import { MediaAnimation, mockPage, mockReply } from '@placeos/ts-client/compat';
import { MockProvider } from 'ng-mocks';

import { MediaCacheService } from '../app/media-cache.service';
import { SignageService } from '../app/signage.service';
import { SignageTemplateComponent } from '../app/template.component';

vi.mock('@placeos/ts-client', { spy: true });

const template = (value: SignageTemplateInput) =>
    mockData(SignageTemplate, value);
const templateMapping = (value: SignageTemplateMappingInput) =>
    mockData(SignageTemplateMapping, value);

describe('SignageTemplateComponent', () => {
    let spectator: SpectatorRouting<SignageTemplateComponent>;
    const debug = signal(false);
    const active_templates = signal<SignageTemplateMapping[]>([]);

    const create_component = createRoutingFactory({
        component: SignageTemplateComponent,
        shallow: true,
        providers: [
            MockProvider(SignageService, {
                playlist: signal([]),
                sync: signal(null),
                override_playlist: signal({ ends_at: 0, playlist: [] }),
                debug,
                active_templates,
                playing_id: signal(''),
                setDisplay: vi.fn(),
                clearPlaylistOverride: vi.fn(),
                storeMetricEvent: vi.fn(),
            }),
            MockProvider(SettingsService, { get: vi.fn() }),
            MockProvider(MediaCacheService, {
                requestFilesToCache: vi.fn().mockResolvedValue(false),
                getFile: vi.fn().mockResolvedValue(null),
                fetchFile: vi.fn().mockResolvedValue(null),
                directURL: vi.fn((url: string) => url),
                isLoadingFile: vi.fn(() => false),
                isCachedFile: vi.fn(() => false),
            }),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
        debug.set(false);
        active_templates.set([]);
        vi.mocked(ts_client.signage_templates.show).mockResolvedValue(
            mockReply(
                template({
                    id: 'template-1',
                    background_item_id: 'background-1',
                    layouts: [
                        {
                            position: 'top',
                            y_pos: 0.2,
                            plugin_id: 'plugin-1',
                            plugin_params: { title: 'Welcome' },
                        },
                        {
                            position: 'left',
                            x_pos: 0.25,
                            plugin_id: 'missing-plugin',
                            plugin_params: {},
                        },
                    ],
                }),
            ),
        );
        vi.mocked(ts_client.signage_plugins.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(SignagePlugin, {
                        id: 'plugin-1',
                        name: 'Header',
                        uri: 'https://plugins.test/header',
                        defaults: { colour: 'blue', title: 'Default' },
                    }),
                ],
            }),
        );
        vi.mocked(ts_client.playlist_media.show).mockResolvedValue(
            mockReply(
                mockData(PlaylistItem, {
                    id: 'background-1',
                    name: 'Background',
                    animation: MediaAnimation.Cut,
                    media_type: 'image',
                    media_uri: '/api/background',
                    start_time: 0,
                    play_time: 30_000,
                    video_length: 0,
                    valid_from: 0,
                    valid_until: 0,
                    plugin_id: '',
                    plugin_params: {},
                }),
            ),
        );
    });

    let shell_frame: HTMLIFrameElement | null = null;

    /** Embed the player in a stand-in manager preview, its parent frame */
    const embedInShell = () => {
        shell_frame = document.createElement('iframe');
        document.body.appendChild(shell_frame);
        const shell = shell_frame.contentWindow as Window;
        vi.spyOn(window, 'parent', 'get').mockReturnValue(shell);
        return shell;
    };

    const postLayouts = (layouts: unknown, source: Window) =>
        window.dispatchEvent(
            new MessageEvent('message', {
                data: { type: 'signage:template-layouts', layouts },
                source,
            }),
        );

    afterEach(() => {
        vi.restoreAllMocks();
        shell_frame?.remove();
        shell_frame = null;
    });

    it('plays the background from the server when the cache has no copy', async () => {
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });
        await vi.waitFor(() => {
            expect(spectator.component.background_playlist()).toHaveLength(1);
        });

        await expect(
            spectator.component.background_playlist()[0].getURL(),
        ).resolves.toBe('/api/background');
    });

    it('loads the template, background, and layout plugins', async () => {
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });

        await vi.waitFor(() => {
            expect(spectator.component.template()?.id).toBe('template-1');
        });

        expect(ts_client.signage_templates.show).toHaveBeenCalledWith({
            id: 'template-1',
            approved: true,
        });
        expect(ts_client.playlist_media.show).toHaveBeenCalledWith({
            id: 'background-1',
        });
        expect(spectator.component.background_playlist()[0]).toMatchObject({
            id: 'background-1',
            type: 'image',
        });
        expect(spectator.element.classList).toContain('bg-[var(--bg)]');
        expect(spectator.component.layout_items()).toHaveLength(1);
        expect(spectator.query('plugin-embed')?.classList).not.toContain(
            'pointer-events-none',
        );
        expect(spectator.component.layout_items()[0].config).toEqual({
            instance_id: 'template-1-layout-0',
            config: { colour: 'blue', title: 'Welcome' },
        });
        expect(spectator.component.player_rect()).toEqual({
            left: 25,
            top: 20,
            width: 75,
            height: 80,
        });
    });

    it('renders the media player full screen when no template is active', async () => {
        spectator = create_component({
            params: { system_id: 'display-1' },
        });

        await spectator.fixture.whenStable();

        expect(ts_client.signage_templates.show).not.toHaveBeenCalled();
        expect(spectator.query('signage-panel')).toBeTruthy();
        expect(spectator.component.player_rect()).toEqual({
            left: 0,
            top: 0,
            width: 100,
            height: 100,
        });
    });

    it('loads a template selected by the display schedule', async () => {
        spectator = create_component({
            params: { system_id: 'display-1' },
        });

        active_templates.set([templateMapping({ template_id: 'template-1' })]);
        await vi.waitFor(() => {
            expect(spectator.component.template()?.id).toBe('template-1');
        });

        expect(ts_client.signage_templates.show).toHaveBeenCalledWith({
            id: 'template-1',
            approved: true,
        });
        expect(spectator.query('signage-panel')).toBeTruthy();

        active_templates.set([]);
        await vi.waitFor(() => {
            expect(spectator.component.template()).toBeNull();
        });

        expect(spectator.component.background_playlist()).toEqual([]);
        expect(spectator.component.player_rect()).toEqual({
            left: 0,
            top: 0,
            width: 100,
            height: 100,
        });
    });

    it.each([
        { base_id: 'base-latest', non_merge: true },
        { base_id: 'merge-default', non_merge: false },
    ])(
        'merges active layouts into $base_id',
        async ({ base_id, non_merge }) => {
            const mergeTemplate = (id: string, merge: boolean) =>
                template({
                    id,
                    merge,
                    background_item_id: `${id}-background`,
                    layouts: [
                        {
                            position: 'top',
                            y_pos: 0.1,
                            plugin_id: id,
                            plugin_params: {},
                        },
                    ],
                });
            const templates = [
                ...(non_merge ? [mergeTemplate('base-default', false)] : []),
                mergeTemplate('merge-default', true),
                ...(non_merge ? [mergeTemplate('base-older', false)] : []),
                mergeTemplate('merge-early', true),
                ...(non_merge ? [mergeTemplate('base-latest', false)] : []),
                mergeTemplate('merge-late', true),
            ];
            vi.mocked(ts_client.signage_templates.show).mockImplementation(
                async ({ id }) =>
                    mockReply(templates.find((template) => template.id === id)),
            );
            const mappings = templates.map((template) =>
                templateMapping({
                    template_id: template.id,
                    schedule: template.id.endsWith('default')
                        ? null
                        : {
                              play_at: 1,
                              play_cron: '',
                              play_period: 60,
                              play_takeover: false,
                          },
                }),
            );
            active_templates.set(mappings);
            spectator = create_component({
                params: { system_id: 'display-1' },
            });

            await vi.waitFor(() => {
                expect(spectator.component.template()?.id).toBe(base_id);
            });
            expect(
                spectator.component
                    .template()
                    ?.layouts.map((layout) => layout.plugin_id),
            ).toEqual([
                ...(non_merge ? [base_id] : []),
                'merge-default',
                'merge-early',
                'merge-late',
            ]);
            expect(ts_client.playlist_media.show).toHaveBeenCalledWith({
                id: `${base_id}-background`,
            });
            expect(
                templates.find((template) => template.id === base_id)?.layouts,
            ).toHaveLength(1);

            // A merge schedule can end while the selected base stays the same.
            active_templates.set(
                mappings.filter(
                    (mapping) => mapping.template_id !== 'merge-late',
                ),
            );
            await vi.waitFor(() => {
                expect(
                    spectator.component
                        .template()
                        ?.layouts.map((layout) => layout.plugin_id),
                ).toEqual([
                    ...(non_merge ? [base_id] : []),
                    'merge-default',
                    'merge-early',
                ]);
            });
        },
    );

    it('uses the player background when the template has no background item', async () => {
        vi.mocked(ts_client.signage_templates.show).mockResolvedValue(
            mockReply(
                template({
                    id: 'template-1',
                    background_item_id: '',
                    layouts: [],
                }),
            ),
        );
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });

        await vi.waitFor(() => {
            expect(spectator.component.template()?.id).toBe('template-1');
        });

        expect(spectator.component.background_playlist()).toEqual([]);
        expect(spectator.element.classList).toContain('bg-[var(--bg)]');
        expect(ts_client.playlist_media.show).not.toHaveBeenCalled();
    });

    it('should not let a template overlay capture debug controls', async () => {
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });
        await vi.waitFor(() => {
            expect(spectator.component.layout_items()).toHaveLength(1);
        });

        debug.set(true);
        await spectator.fixture.whenStable();

        expect(spectator.query('plugin-embed')?.classList).toContain(
            'pointer-events-none',
        );
    });

    it('previews posted layouts only in debug mode', async () => {
        const shell = embedInShell();
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });
        await vi.waitFor(() => {
            expect(spectator.component.layout_items()).toHaveLength(1);
        });
        const post = (layouts: unknown) => postLayouts(layouts, shell);

        post([]);
        expect(spectator.component.layout_items()).toHaveLength(1);

        debug.set(true);
        post([
            { position: 'bottom', y_pos: 0.1, plugin_id: 'plugin-1' },
            { position: 'top', y_pos: 0.2, plugin_id: 'plugin-1' },
        ]);
        expect(spectator.component.layout_items()).toHaveLength(2);
        expect(spectator.component.player_rect()).toEqual({
            left: 0,
            top: 20,
            width: 100,
            height: 70,
        });

        post(null);
        expect(spectator.component.layout_items()).toHaveLength(1);
    });

    it('previews the pending version of an unapproved template in debug mode', async () => {
        const pending = template({ id: 'template-1', layouts: [] });
        vi.mocked(ts_client.signage_templates.show).mockImplementation(
            (input) =>
                input.approved
                    ? Promise.reject(new Error('Not found'))
                    : Promise.resolve(mockReply(pending)),
        );
        const shell = embedInShell();
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
            queryParams: { debug: 'true' },
        });
        await vi.waitFor(() => {
            expect(spectator.component.template()).toBe(pending);
        });
        expect(
            ts_client.signage_templates.show,
        ).toHaveBeenCalledExactlyOnceWith({ id: 'template-1' });

        postLayouts(
            [{ position: 'top', y_pos: 0.2, plugin_id: 'plugin-1' }],
            shell,
        );
        await spectator.fixture.whenStable();

        expect(spectator.query('plugin-embed')).toBeTruthy();
        expect(spectator.component.player_rect()).toEqual({
            left: 0,
            top: 20,
            width: 100,
            height: 80,
        });
    });

    it('ignores preview layouts from any window but the parent', async () => {
        embedInShell();
        debug.set(true);
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });
        await vi.waitFor(() => {
            expect(spectator.component.layout_items()).toHaveLength(1);
        });
        const content_frame = document.createElement('iframe');
        document.body.appendChild(content_frame);

        postLayouts([], content_frame.contentWindow as Window);
        postLayouts([], window);

        expect(spectator.component.layout_items()).toHaveLength(1);
        content_frame.remove();
    });

    it('does not ask the parent for preview layouts outside debug mode', async () => {
        const ask = vi.spyOn(embedInShell(), 'postMessage');
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
        });

        await vi.waitFor(() => {
            expect(spectator.component.template()?.id).toBe('template-1');
        });

        expect(ask).not.toHaveBeenCalled();
    });

    it('asks the parent for preview layouts in debug mode', async () => {
        const ask = vi.spyOn(embedInShell(), 'postMessage');
        spectator = create_component({
            params: { template_id: 'template-1', system_id: 'display-1' },
            queryParams: { debug: 'true' },
        });

        await vi.waitFor(() => {
            expect(ask).toHaveBeenCalledWith(
                { type: 'signage:template-preview-ready' },
                '*',
            );
        });
    });

    it('uses the stored display when opening a template without one', () => {
        localStorage.setItem('PlaceOS.SIGNAGE.display', 'display-2');
        spectator = create_component({ params: { template_id: 'template-1' } });
        const router = spectator.inject(Router);

        expect(router.navigate).toHaveBeenCalledWith(
            ['/template', 'template-1', 'display-2'],
            { replaceUrl: true },
        );
    });

    it('opens bootstrap when the template has no selected display', () => {
        spectator = create_component({ params: { template_id: 'template-1' } });
        const router = spectator.inject(Router);

        expect(router.navigate).toHaveBeenCalledWith(['/bootstrap'], {
            queryParams: { template: 'template-1' },
            replaceUrl: true,
        });
    });
    describe('when loading fails', () => {
        const mapping = (template_id: string) =>
            templateMapping({ template_id });
        const showTemplate = vi.mocked(ts_client.signage_templates.show);
        type ShowResult = Awaited<ReturnType<typeof showTemplate>>;

        /** A template request that the test settles by hand */
        const deferred = () => {
            let resolve: (result: ShowResult) => void = () => undefined;
            let reject: (error: Error) => void = () => undefined;
            const promise = new Promise<ShowResult>(
                (res, rej) => ((resolve = res), (reject = rej)),
            );
            return { promise, resolve, reject };
        };

        /** Settle the pending requests without reaching the retry delay */
        const flush = () => vi.advanceTimersByTimeAsync(10);

        beforeEach(() => vi.useFakeTimers());
        afterEach(() => vi.useRealTimers());

        it('tries a failed template load again after a delay', async () => {
            showTemplate.mockRejectedValueOnce(new Error('offline'));
            spectator = create_component({
                params: { template_id: 'template-1', system_id: 'display-1' },
            });
            await flush();
            expect(spectator.component.template()).toBeNull();

            await vi.advanceTimersByTimeAsync(15_000);

            expect(showTemplate).toHaveBeenCalledTimes(2);
            expect(spectator.component.template()?.id).toBe('template-1');
        });

        it('shows the templates that load when another fails', async () => {
            const base = await showTemplate({ id: 'template-1' });
            showTemplate.mockImplementation(async ({ id }) => {
                if (id === 'merge-1') throw new Error('server error');
                return base;
            });
            active_templates.set([mapping('template-1'), mapping('merge-1')]);
            spectator = create_component({
                params: { system_id: 'display-1' },
            });
            await flush();

            expect(spectator.component.template()?.id).toBe('template-1');
        });

        it('keeps the template on screen when a retry fails', async () => {
            const base = await showTemplate({ id: 'template-1' });
            showTemplate.mockImplementation(async ({ id }) => {
                if (id === 'merge-1') throw new Error('server error');
                return base;
            });
            active_templates.set([mapping('template-1'), mapping('merge-1')]);
            spectator = create_component({
                params: { system_id: 'display-1' },
            });
            await flush();
            expect(spectator.component.template()?.id).toBe('template-1');

            showTemplate.mockRejectedValue(new Error('offline'));
            await vi.advanceTimersByTimeAsync(15_000);

            expect(showTemplate).toHaveBeenCalledTimes(5);
            expect(spectator.component.template()?.id).toBe('template-1');
            expect(spectator.component.background_playlist()).toHaveLength(1);
        });

        it('keeps the background on screen when a retry cannot load it', async () => {
            vi.mocked(ts_client.signage_plugins.query).mockRejectedValueOnce(
                new Error('offline'),
            );
            spectator = create_component({
                params: { template_id: 'template-1', system_id: 'display-1' },
            });
            await flush();
            expect(spectator.component.background_playlist()).toHaveLength(1);

            vi.mocked(ts_client.playlist_media.show).mockRejectedValue(
                new Error('offline'),
            );
            await vi.advanceTimersByTimeAsync(15_000);

            expect(ts_client.playlist_media.show).toHaveBeenCalledTimes(2);
            expect(spectator.component.background_playlist()).toHaveLength(1);
        });

        it('clears a template that is no longer assigned when the new one fails', async () => {
            spectator = create_component({
                params: { system_id: 'display-1' },
            });
            active_templates.set([mapping('template-1')]);
            await flush();
            expect(spectator.component.template()?.id).toBe('template-1');

            showTemplate.mockRejectedValue(new Error('offline'));
            active_templates.set([mapping('template-2')]);
            await flush();

            expect(spectator.component.template()).toBeNull();
            expect(spectator.component.background_playlist()).toEqual([]);
        });

        it('clears the old background when the new template background fails', async () => {
            spectator = create_component({
                params: { system_id: 'display-1' },
            });
            active_templates.set([mapping('template-1')]);
            await flush();
            expect(spectator.component.background_playlist()[0]?.id).toBe(
                'background-1',
            );

            showTemplate.mockResolvedValue(
                mockReply(
                    template({
                        id: 'template-2',
                        background_item_id: 'background-2',
                        layouts: [],
                    }),
                ),
            );
            vi.mocked(ts_client.playlist_media.show).mockRejectedValue(
                new Error('offline'),
            );
            active_templates.set([mapping('template-2')]);
            await flush();

            expect(spectator.component.template()?.id).toBe('template-2');
            expect(spectator.component.background_playlist()).toEqual([]);
        });

        it('fills the plugin layout once a failed plugin query succeeds', async () => {
            vi.mocked(ts_client.signage_plugins.query).mockRejectedValueOnce(
                new Error('offline'),
            );
            spectator = create_component({
                params: { template_id: 'template-1', system_id: 'display-1' },
            });
            await flush();
            expect(spectator.component.template()?.id).toBe('template-1');
            expect(spectator.component.layout_items()).toHaveLength(0);

            await vi.advanceTimersByTimeAsync(15_000);

            expect(spectator.component.layout_items()).toHaveLength(1);
        });

        it('ignores a load that finishes after the mappings changed', async () => {
            const { promise, resolve } = deferred();
            const second = template({ id: 'template-2', layouts: [] });
            showTemplate.mockImplementation(({ id }) =>
                id === 'template-1'
                    ? promise
                    : Promise.resolve(mockReply(second)),
            );
            spectator = create_component({
                params: { system_id: 'display-1' },
            });
            active_templates.set([mapping('template-1')]);
            await flush();
            active_templates.set([mapping('template-2')]);
            await flush();

            resolve(mockReply(template({ id: 'template-1' })));
            await flush();

            expect(spectator.component.template()?.id).toBe('template-2');
        });

        it('does not try again after it is destroyed', async () => {
            const { promise, reject } = deferred();
            showTemplate.mockReturnValue(promise);
            spectator = create_component({
                params: { template_id: 'template-1', system_id: 'display-1' },
            });
            await flush();

            spectator.fixture.destroy();
            reject(new Error('offline'));
            await vi.advanceTimersByTimeAsync(10 * 60_000);

            expect(showTemplate).toHaveBeenCalledTimes(1);
        });
    });
});
