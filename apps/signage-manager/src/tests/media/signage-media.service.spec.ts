import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    clearToasts,
    OrganisationService,
    SettingsService,
    toasts,
    UploadsService,
} from '@placeos/common';
import {
    assert,
    parseResponse,
    playlist,
    playlist_media,
    signage_plugins,
    Upload,
    uploads as uploads_v7,
} from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import { NEVER, of } from 'rxjs';
import { MAX_DOCUMENT_PAGES } from '../../app/media/document-import.util';
import { SignageMediaService } from '../../app/media/signage-media.service';
import { SignagePlaylistService } from '../../app/playlists/signage-playlist.service';
import type { BulkMediaUploadModalData } from '../../app/shared/bulk-media-upload-modal.component';
import {
    DocumentImportModalComponent,
    type DocumentImportModalData,
} from '../../app/shared/document-import-modal.component';
import { MediaEditModalComponent } from '../../app/shared/media-edit-modal.component';
import { MediaPreviewModalComponent } from '../../app/shared/media-preview-modal.component';
import { MediaTagModalComponent } from '../../app/shared/media-tag-modal.component';
import { MediaTagsModalComponent } from '../../app/shared/media-tags-modal.component';
import { PptxImportConfirmModalComponent } from '../../app/shared/pptx-import-confirm-modal.component';
import { SignageContextService } from '../../app/signage-context.service';
import {
    signageMedia,
    signagePlaylist,
    signagePlugin,
} from '../../app/signage-models';

type SignageMediaServiceTestAccess = SignageMediaService & Record<string, any>;

vi.mock('@placeos/ts-client', { spy: true });

describe('SignageMediaService', () => {
    const uploads = {
        uploadFileToCompletion: vi.fn(),
    };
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
        clearToasts();
        uploads.uploadFileToCompletion.mockResolvedValue('thumbnail-upload-1');
        settings.get.mockReturnValue(false);
        vi.mocked(playlist_media.create).mockImplementation(async (input) =>
            mockReply(signageMedia({ id: 'media-1', ...input.body })),
        );
        (playlist.media as any).mockResolvedValue(
            mockReply({
                items: [],
                media: [],
            }),
        );
        (playlist.scheduleMedia as any).mockResolvedValue(mockReply({}));
        vi.mocked(uploads_v7.destroy).mockResolvedValue(mockReply(''));
        (playlist_media.destroy as any).mockResolvedValue(mockReply({}));
        vi.mocked(playlist_media.show).mockResolvedValue(
            mockReply(signageMedia({})),
        );
        vi.mocked(signage_plugins.query).mockResolvedValue(
            mockPage({
                data: [],
            }),
        );
        dialog.open.mockReturnValue({
            closed: {
                subscribe: (handler: (value?: unknown) => void) => {
                    Promise.resolve().then(() => handler(undefined));
                    return { unsubscribe: vi.fn() };
                },
            },
        });
        TestBed.configureTestingModule({
            providers: [
                { provide: UploadsService, useValue: uploads },
                { provide: SettingsService, useValue: settings },
                { provide: OrganisationService, useValue: org },
                { provide: Dialog, useValue: dialog },
            ],
        });
    });

    function createService() {
        const service = TestBed.inject(SignageMediaService);
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        vi.spyOn(
            TestBed.inject(SignageContextService),
            'requirePermission',
        ).mockReturnValue(true);
        test_service['_generateThumbnail'] = vi.fn().mockResolvedValue('');
        return service;
    }

    function confirmNextDialog() {
        dialog.open.mockReturnValue({
            componentInstance: {
                event: of({ reason: 'done' }),
                loading: { set: vi.fn() },
            },
            closed: NEVER,
            close: vi.fn(),
        });
    }

    function closeNextDialogWith(value: unknown) {
        dialog.open.mockReturnValue({
            closed: {
                subscribe: (handler: (result: unknown) => void) => {
                    Promise.resolve().then(() => handler(value));
                    return { unsubscribe: vi.fn() };
                },
            },
        });
    }

    function selectApiGroup(group_id: string) {
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'api_group_id',
            { value: () => group_id },
        );
    }

    /** Stub how the playlist service takes deleted media out of playlists */
    function stubRemoveMediaFromPlaylists(
        implementation: () => Promise<void> = async () => undefined,
    ) {
        return vi
            .spyOn(
                TestBed.inject(SignagePlaylistService),
                'removeMediaFromPlaylists',
            )
            .mockImplementation(implementation);
    }

    it('applies saved changes to the open tag folder in place', () => {
        const service = createService();
        const test_service = service as SignageMediaServiceTestAccess;
        const item = (id: string, tags: string[], created_at = 1) =>
            signageMedia({ id, name: id, tags, created_at });
        service.folder_tag.set('news');
        test_service['_folder_list'].update(() => [
            item('a', ['news']),
            item('b', ['news']),
        ]);

        // A delete, an edit that drops the tag and an upload with the tag
        test_service['_removeMediaFromList'](['a']);
        test_service['_syncFolderList']([item('b', ['lobby'])]);
        test_service['_addMediaToList'](item('c', ['news'], 2), false);

        expect(service.folder_media().map(({ id }) => id)).toEqual(['c']);
    });

    it('rejects widget plugins when adding media', async () => {
        const service = createService();
        const edit_media = vi.spyOn(service, 'editMedia');

        await service.addMediaFromPlugin(
            signagePlugin({ id: 'widget-1', plugin_type: 'widget' }),
        );

        expect(edit_media).not.toHaveBeenCalled();
    });

    it('does not create signage media when the media upload fails', async () => {
        uploads.uploadFileToCompletion.mockRejectedValue({
            error: 'Upload failed',
        });
        const service = createService();

        await expect(
            service.addMedia(
                new File(['image'], 'poster.png', { type: 'image/png' }),
                signageMedia({ name: 'Poster' }),
                {
                    is_landscape: true,
                    duration: 0,
                    width: 1920,
                    height: 1080,
                },
            ),
        ).rejects.toMatchObject({ error: 'Upload failed' });

        expect(playlist_media.create).not.toHaveBeenCalled();
    });

    it('saves media without a thumbnail when the thumbnail upload fails', async () => {
        const service = createService();
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        (test_service['_generateThumbnail'] as any).mockResolvedValue(
            'data:image/jpeg;base64,aW1hZ2U=',
        );
        // The media file stores, then its thumbnail fails
        uploads.uploadFileToCompletion
            .mockResolvedValueOnce('media-upload-1')
            .mockRejectedValueOnce({ error: 'Thumbnail failed' });

        await service.addMedia(
            new File(['image'], 'poster.png', { type: 'image/png' }),
            signageMedia({ name: 'Poster' }),
            {
                is_landscape: true,
                duration: 0,
                width: 1920,
                height: 1080,
            },
        );

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'warn',
                message:
                    'Media uploaded, but its thumbnail could not be saved.',
            }),
        );
        expect(playlist_media.create).toHaveBeenCalledWith({
            body: expect.not.objectContaining({
                thumbnail_id: expect.anything(),
            }),
        });
    });

    describe('media from a stored upload', () => {
        function createUploadService(fetch_upload: () => Promise<Blob>) {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_fetchUpload'] = vi.fn(fetch_upload);
            (test_service['_generateThumbnail'] as any).mockResolvedValue(
                'data:image/jpeg;base64,dGh1bWI=',
            );
            return service;
        }

        it('points the media at the upload and uploads only a thumbnail', async () => {
            const service = createUploadService(
                async () => new Blob(['png'], { type: 'image/png' }),
            );

            await service.addMediaFromUpload('upload-9', { name: 'Poster' });

            expect(uploads.uploadFileToCompletion).toHaveBeenCalledOnce();
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    name: 'Poster',
                    media_id: 'upload-9',
                    media_uri: expect.stringContaining('upload-9'),
                    media_type: 'image',
                    orientation: 'landscape',
                    thumbnail_id: 'thumbnail-upload-1',
                }),
            });
        });

        it('still creates the media when the upload cannot be read back', async () => {
            const service = createUploadService(async () => {
                throw new Error('Forbidden');
            });

            await service.addMediaFromUpload('upload-9');

            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    type: 'warn',
                    message:
                        'Could not generate a thumbnail from the selected image.',
                }),
            );
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({ media_id: 'upload-9' }),
            });
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.not.objectContaining({
                    thumbnail_id: expect.anything(),
                }),
            });
        });

        it('rejects without creating media when the user cannot create it', async () => {
            const service = createUploadService(
                async () => new Blob(['png'], { type: 'image/png' }),
            );
            vi.mocked(
                TestBed.inject(SignageContextService).requirePermission,
            ).mockReturnValue(false);

            await expect(
                service.addMediaFromUpload('upload-9'),
            ).rejects.toThrow('Permission denied');
            expect(playlist_media.create).not.toHaveBeenCalled();
        });
    });

    it('adds tags to media without replacing existing tags', async () => {
        dialog.open.mockReturnValue({
            closed: {
                subscribe: (handler: (value: string[]) => void) => {
                    Promise.resolve().then(() => handler(['news', 'lobby']));
                    return { unsubscribe: vi.fn() };
                },
            },
        });
        (playlist_media.update as any).mockResolvedValue(mockReply({}));
        const service = createService();

        await service.addMediaTags([
            signageMedia({ id: 'media-1', tags: ['existing', 'news'] }),
            signageMedia({ id: 'media-2', tags: [] }),
        ]);

        expect(dialog.open).toHaveBeenCalledWith(MediaTagsModalComponent, {
            data: { tags: [] },
            width: 'min(28rem, calc(100vw - 2rem))',
        });
        expect(playlist_media.update).toHaveBeenCalledWith({
            id: 'media-1',
            body: {
                tags: ['existing', 'news', 'lobby'],
            },
        });
        expect(playlist_media.update).toHaveBeenCalledWith({
            id: 'media-2',
            body: {
                tags: ['news', 'lobby'],
            },
        });
    });

    it('renames a media tag in the selected group', async () => {
        closeNextDialogWith({ action: 'rename', new_tag: 'updates' });
        (playlist_media.renameTag as any).mockResolvedValue(
            mockReply(undefined),
        );
        const service = createService();
        selectApiGroup('group-1');

        const renamed = await service.renameMediaTag('news', 4);

        expect(dialog.open).toHaveBeenCalledWith(MediaTagModalComponent, {
            data: {
                action: 'rename',
                tag: 'news',
                count: 4,
                can_delete_media: false,
            },
            width: 'min(28rem, calc(100vw - 2rem))',
        });
        expect(playlist_media.renameTag).toHaveBeenCalledWith({
            current_tag: 'news',
            new_tag: 'updates',
            group_id: 'group-1',
        });
        expect(renamed).toBe(true);
    });

    it('renames a media tag across all groups without a group option', async () => {
        closeNextDialogWith({ action: 'rename', new_tag: 'company news' });
        (playlist_media.renameTag as any).mockResolvedValue(
            mockReply(undefined),
        );
        const service = createService();
        selectApiGroup('');
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'can_update_media_tags',
            { value: () => true },
        );

        const renamed = await service.renameMediaTag('news', 4);

        expect(playlist_media.renameTag).toHaveBeenCalledWith({
            current_tag: 'news',
            new_tag: 'company news',
        });
        expect(renamed).toBe(true);
    });

    it('shows the API permission error when an expanded tag rename is denied', async () => {
        const message = 'Missing Update permission on some of the tagged media';
        closeNextDialogWith({ action: 'rename', new_tag: 'updates' });
        vi.mocked(playlist_media.renameTag).mockRejectedValue(
            new Response(JSON.stringify({ error: message }), {
                status: 403,
                headers: { 'content-type': 'application/json' },
            }),
        );
        const service = createService();
        selectApiGroup('group-1');
        TestBed.inject(SignageContextService).setIncludeChildData(true);

        await expect(service.renameMediaTag('news', 4)).resolves.toBe(false);

        expect(playlist_media.renameTag).toHaveBeenCalledWith({
            current_tag: 'news',
            new_tag: 'updates',
            group_id: 'group-1',
            include_child_data: true,
        });
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: expect.stringContaining(message),
            }),
        );
    });

    it('removes a media tag and its media in the selected group', async () => {
        closeNextDialogWith({ action: 'remove', remove_media: true });
        (playlist_media.removeTag as any).mockResolvedValue(
            mockReply(undefined),
        );
        const service = createService();
        selectApiGroup('group-1');
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'can_delete_tagged_media',
            { value: () => true },
        );

        const removed = await service.removeMediaTag('news', 4);

        expect(dialog.open).toHaveBeenCalledWith(MediaTagModalComponent, {
            data: {
                action: 'remove',
                tag: 'news',
                count: 4,
                can_delete_media: true,
            },
            width: 'min(28rem, calc(100vw - 2rem))',
        });
        expect(playlist_media.removeTag).toHaveBeenCalledWith({
            tag: 'news',
            remove_media: true,
            group_id: 'group-1',
        });
        expect(removed).toBe(true);
    });

    it('removes a media tag across all groups without deleting media', async () => {
        closeNextDialogWith({ action: 'remove', remove_media: false });
        (playlist_media.removeTag as any).mockResolvedValue(
            mockReply(undefined),
        );
        const service = createService();
        selectApiGroup('');
        Object.defineProperty(
            TestBed.inject(SignageContextService),
            'can_update_media_tags',
            { value: () => true },
        );

        const removed = await service.removeMediaTag('news', 4);

        expect(playlist_media.removeTag).toHaveBeenCalledWith({ tag: 'news' });
        expect(removed).toBe(true);
    });

    it('waits for the upload to commit before creating the media record', async () => {
        const service = createService();
        let settle_upload: (id: string) => void;
        const progress: number[] = [];
        uploads.uploadFileToCompletion.mockImplementation(
            (_file, _pub, _permissions, on_progress) => {
                // Report a completed transfer, but do not resolve: the commit
                // has not happened yet.
                on_progress?.(100);
                return new Promise<string>((resolve) => {
                    settle_upload = resolve;
                });
            },
        );

        const pending = service.addMedia(
            new File(['image'], 'poster.png', { type: 'image/png' }),
            signageMedia({ name: 'Poster' }),
            { is_landscape: true, duration: 0, width: 1920, height: 1080 },
            { on_progress: (p) => progress.push(p) },
        );
        // Let the file validation and thumbnail steps settle
        for (
            let i = 0;
            i < 20 && !uploads.uploadFileToCompletion.mock.calls.length;
            i++
        ) {
            await new Promise((resolve) => setTimeout(resolve));
        }

        expect(progress).toContain(100);
        expect(playlist_media.create).not.toHaveBeenCalled();

        settle_upload('media-upload-1');
        await pending;

        expect(playlist_media.create).toHaveBeenCalled();
    });

    it('reports a commit failure instead of creating the media record', async () => {
        const service = createService();
        uploads.uploadFileToCompletion.mockRejectedValue(
            new Error('Committing upload up-1 failed with status 401'),
        );

        await expect(
            service.addMedia(
                new File(['image'], 'poster.png', { type: 'image/png' }),
                signageMedia({ name: 'Poster' }),
                { is_landscape: true, duration: 0, width: 1920, height: 1080 },
                {},
            ),
        ).rejects.toThrow(/status 401/);

        expect(playlist_media.create).not.toHaveBeenCalled();
    });

    it('adds the created media to the library from the create response', async () => {
        const service = createService();
        (playlist_media.create as any).mockResolvedValue(
            mockReply(
                signageMedia({
                    id: 'media-new',
                    name: 'Poster',
                    created_at: 200,
                }),
            ),
        );
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        test_service['_media_list'].update(() => [
            signageMedia({ id: 'media-old', name: 'Old', created_at: 100 }),
        ]);
        test_service['_media_list'].adjustTotal(223);

        await service.addMedia(
            new File(['image'], 'poster.png', { type: 'image/png' }),
            signageMedia({ name: 'Poster' }),
            { is_landscape: true, duration: 0, width: 1920, height: 1080 },
        );

        expect(service.media().map((item) => item.id)).toEqual([
            'media-new',
            'media-old',
        ]);
        expect(service.media_total()).toBe(224);
    });

    describe('creating the media record', () => {
        const addMediaFor = (service: SignageMediaService) =>
            service.addMedia(
                new File(['image'], 'poster.png', { type: 'image/png' }),
                signageMedia({ name: 'Poster' }),
                { is_landscape: true, duration: 0, width: 1920, height: 1080 },
            );

        it('retries a status that means the server did not process it', async () => {
            vi.useFakeTimers();
            const service = createService();
            (playlist_media.create as any)
                .mockRejectedValueOnce({ status: 429 })
                .mockRejectedValueOnce({ status: 503 })
                .mockResolvedValueOnce(
                    mockReply(signageMedia({ id: 'media-retried' })),
                );

            const pending = addMediaFor(service);
            await vi.runAllTimersAsync();
            const result = await pending;

            expect(playlist_media.create).toHaveBeenCalledTimes(3);
            expect(result.id).toBe('media-retried');
            vi.useRealTimers();
        });

        // The record can be committed before these fail, so a retry could
        // create a duplicate
        it.each([
            ['a gateway timeout', { status: 504 }],
            ['a server error', { status: 500 }],
            ['a dropped connection', new TypeError('Failed to fetch')],
        ])('does not retry %s', async (_name, error) => {
            const service = createService();
            (playlist_media.create as any).mockRejectedValue(error);

            await expect(addMediaFor(service)).rejects.toBe(error);
            expect(playlist_media.create).toHaveBeenCalledTimes(1);
        });

        it('gives up after exhausting the retries', async () => {
            vi.useFakeTimers();
            const service = createService();
            (playlist_media.create as any).mockRejectedValue({ status: 503 });

            const pending = addMediaFor(service);
            pending.catch(() => null);
            await vi.runAllTimersAsync();

            await expect(pending).rejects.toMatchObject({ status: 503 });
            // Initial attempt plus one per backoff delay
            expect(playlist_media.create).toHaveBeenCalledTimes(4);
            vi.useRealTimers();
        });

        it('does not retry a client error', async () => {
            const service = createService();
            (playlist_media.create as any).mockRejectedValue({ status: 422 });

            await expect(addMediaFor(service)).rejects.toMatchObject({
                status: 422,
            });
            expect(playlist_media.create).toHaveBeenCalledTimes(1);
        });

        it('leaves a 401 to the api client rather than retrying again', async () => {
            const service = createService();
            (playlist_media.create as any).mockRejectedValue({ status: 401 });

            await expect(addMediaFor(service)).rejects.toMatchObject({
                status: 401,
            });
            expect(playlist_media.create).toHaveBeenCalledTimes(1);
        });
    });

    describe('screenshot thumbnails', () => {
        const screenshot_post = vi.mocked(uploads_v7.screenshot);
        /** The reply of a stored screenshot */
        const screenshotReply = (id: string) => {
            const result = parseResponse(
                Upload,
                { id },
                {
                    missing_fields: 'zero',
                },
            );
            assert(result.ok, 'the test upload matches the schema');
            return mockReply(result.value);
        };
        const createObjectURL = URL.createObjectURL;
        let screenshot_count = 0;

        beforeEach(() => {
            screenshot_count += 1;
            screenshot_post.mockResolvedValue(
                screenshotReply(`screenshot-${screenshot_count}`),
            );
            vi.stubGlobal(
                'fetch',
                vi.fn().mockResolvedValue({
                    ok: true,
                    blob: () =>
                        Promise.resolve(
                            new Blob(['jpeg'], { type: 'image/jpeg' }),
                        ),
                }),
            );
            URL.createObjectURL = vi.fn(() => 'blob:screenshot');
        });

        afterEach(() => {
            vi.unstubAllGlobals();
            URL.createObjectURL = createObjectURL;
        });

        const addLinkMedia = (
            service: SignageMediaService,
            media_uri: string,
            thumbnail?: string,
            media_type: 'webpage' | 'plugin' = 'webpage',
            fallback_thumbnail?: () => Promise<string>,
        ) => {
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_generateThumbnail'] = vi
                .fn()
                .mockResolvedValue('data:image/jpeg;base64,dGh1bWI=');
            return test_service['_addMedia'](
                undefined,
                signageMedia({
                    name: 'Dashboard',
                    media_type,
                    media_uri,
                }),
                undefined,
                thumbnail,
                undefined,
                fallback_thumbnail,
            );
        };

        it('stores a scaled screenshot as the thumbnail and deletes the original', async () => {
            const service = createService();

            await addLinkMedia(service, 'https://example.com/dashboard');

            expect(screenshot_post).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    url: 'https://example.com/dashboard',
                    width: 1920,
                    height: 1080,
                }),
            });
            expect(uploads.uploadFileToCompletion).toHaveBeenCalledTimes(1);
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    thumbnail_id: 'thumbnail-upload-1',
                    media_uri: 'https://example.com/dashboard',
                }),
            });
            expect(
                vi.mocked(playlist_media.create).mock.calls[0][0].body,
            ).not.toHaveProperty('media_id');
            expect(uploads_v7.destroy).toHaveBeenCalledWith({
                id: `screenshot-${screenshot_count}`,
            });
        });

        it('captures the plugin URI for a plugin item', async () => {
            const service = createService();
            const fallback_thumbnail = vi.fn();

            await addLinkMedia(
                service,
                'https://plugins.example.com/clock/',
                undefined,
                'plugin',
                fallback_thumbnail,
            );

            expect(fallback_thumbnail).not.toHaveBeenCalled();

            expect(screenshot_post).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    url: 'https://plugins.example.com/clock/',
                }),
            });
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    thumbnail_id: 'thumbnail-upload-1',
                }),
            });
        });

        it('uses the fallback thumbnail when the screenshot fails', async () => {
            const service = createService();
            screenshot_post.mockRejectedValue({ status: 504 });

            await addLinkMedia(
                service,
                'https://plugins.example.com/clock/',
                undefined,
                'plugin',
                () => Promise.resolve('data:image/png;base64,cGx1Z2lu'),
            );

            expect(uploads.uploadFileToCompletion).toHaveBeenCalledTimes(1);
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    thumbnail_id: 'thumbnail-upload-1',
                }),
            });
        });

        it('deletes the screenshot when the thumbnail cannot be made', async () => {
            const service = createService();
            vi.mocked(fetch).mockRejectedValue(
                new TypeError('Failed to fetch'),
            );

            await addLinkMedia(service, 'https://example.com/dashboard');

            expect(uploads.uploadFileToCompletion).not.toHaveBeenCalled();
            expect(uploads_v7.destroy).toHaveBeenCalledWith({
                id: `screenshot-${screenshot_count}`,
            });
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.not.objectContaining({
                    thumbnail_id: expect.anything(),
                }),
            });
        });

        it('uses a supplied thumbnail instead of a screenshot', async () => {
            const service = createService();

            await addLinkMedia(
                service,
                'https://example.com/dashboard',
                'data:image/jpeg;base64,cGlja2Vk',
            );

            expect(screenshot_post).not.toHaveBeenCalled();
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    thumbnail_id: 'thumbnail-upload-1',
                }),
            });
        });

        it('does not ask for a screenshot of a page that is not https', async () => {
            const service = createService();

            await addLinkMedia(service, 'http://example.com/dashboard');

            expect(screenshot_post).not.toHaveBeenCalled();
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.not.objectContaining({
                    thumbnail_id: expect.anything(),
                }),
            });
        });

        it('still saves the media when the screenshot fails', async () => {
            const service = createService();
            screenshot_post.mockRejectedValue({ status: 504 });

            const result = await addLinkMedia(
                service,
                'https://example.com/slow',
            );

            expect(result.id).toBe('media-1');
            expect(uploads.uploadFileToCompletion).not.toHaveBeenCalled();
            expect(uploads_v7.destroy).not.toHaveBeenCalled();
        });
    });

    it('updates the displayed media item after editing it', async () => {
        const media = signageMedia({ id: 'media-1', name: 'Old name' });
        const updated_media = signageMedia({
            id: 'media-1',
            name: 'New name',
        });
        (playlist_media.update as any).mockResolvedValue(
            mockReply(updated_media),
        );
        dialog.open.mockImplementation((_component, config) => ({
            closed: {
                subscribe: (handler: (value?: unknown) => void) => {
                    Promise.resolve()
                        .then(() => config.data.onEdit(media.id, updated_media))
                        .then(() => handler(undefined));
                    return { unsubscribe: vi.fn() };
                },
            },
        }));
        const service = createService();
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        TestBed.flushEffects();
        test_service['_media_list'].update(() => [media]);

        await service.editMedia(media);

        expect(media.name).toBe('New name');
        expect(service.media()[0].name).toBe('New name');
    });

    it('loads the open playlist again when it holds the edited media', async () => {
        const media = signageMedia({ id: 'media-1', name: 'Clip' });
        (playlist_media.update as any).mockResolvedValue(
            mockReply(signageMedia({ id: 'media-1', valid_until: 1 })),
        );
        dialog.open.mockImplementation((_component, config) => ({
            closed: {
                subscribe: (handler: (value?: unknown) => void) => {
                    Promise.resolve()
                        .then(() => config.data.onEdit(media.id, {}))
                        .then(() => handler(undefined));
                    return { unsubscribe: vi.fn() };
                },
            },
        }));
        const service = createService();
        const playlists = TestBed.inject(SignagePlaylistService);
        const open_items = signal([media]);
        Object.defineProperty(playlists, 'playlist_media_items', {
            value: open_items,
        });
        const reload = vi
            .spyOn(playlists, 'reloadPlaylistMedia')
            .mockImplementation(() => undefined);

        await service.editMedia(media);
        expect(reload).toHaveBeenCalledTimes(1);

        open_items.set([signageMedia({ id: 'other' })]);
        await service.editMedia(media);
        expect(reload).toHaveBeenCalledTimes(1);
    });

    describe('a single file upload', () => {
        const metadata = {
            is_landscape: true,
            duration: 12.5,
            width: 1920,
            height: 1080,
        };
        const poster = () =>
            new File(['image'], 'poster.png', { type: 'image/png' });

        it('opens the edit modal when no thumbnail can be made of the file', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_generateThumbnail'] = vi
                .fn()
                .mockRejectedValue(new Error('Timed out'));

            await service.editMedia(signageMedia({}), poster(), metadata);

            expect(dialog.open).toHaveBeenCalledWith(
                MediaEditModalComponent,
                expect.anything(),
            );
            const { data } = dialog.open.mock.calls.at(-1)[1];
            await expect(data.file_thumbnail).resolves.toBe('');
        });

        // A video frame can take up to the 15 second timeout
        it('opens the edit modal before the thumbnail of the file renders', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_generateThumbnail'] = vi.fn(
                () => new Promise<string>(() => undefined),
            );

            void service.editMedia(signageMedia({}), poster(), metadata);

            await vi.waitFor(() =>
                expect(dialog.open).toHaveBeenCalledWith(
                    MediaEditModalComponent,
                    expect.anything(),
                ),
            );
        });

        it('uploads the thumbnail that rendered for the edit modal', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_generateThumbnail'] = vi
                .fn()
                .mockResolvedValue('data:image/jpeg;base64,aW1hZ2U=');
            uploads.uploadFileToCompletion
                .mockResolvedValueOnce('media-upload-1')
                .mockResolvedValueOnce('thumbnail-upload-1');

            await service.editMedia(signageMedia({}), poster(), metadata);
            const { data } = dialog.open.mock.calls.at(-1)[1];
            await data.onAdd(poster(), signageMedia({}), metadata);

            expect(test_service['_generateThumbnail']).toHaveBeenCalledOnce();
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    thumbnail_id: 'thumbnail-upload-1',
                }),
            });
        });

        it('gives the new media the video length of the file', async () => {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_getMediaMetadata'] = vi
                .fn()
                .mockResolvedValue(metadata);

            await service.previewFiles([poster()]);

            const { data } = dialog.open.mock.calls.at(-1)[1];
            expect(data.media.video_length).toBe(12500);
        });

        it('uploads a file from the edit modal without file permissions', async () => {
            const service = createService();

            await service.editMedia(signageMedia({}), poster(), metadata);
            const { data } = dialog.open.mock.calls.at(-1)[1];
            const file = poster();
            await data.onAdd(
                file,
                signageMedia({ name: 'Poster' }),
                metadata,
                '',
                undefined,
            );

            expect(uploads.uploadFileToCompletion).toHaveBeenCalledWith(
                file,
                false,
                'none',
                undefined,
            );
        });
    });

    it('passes the selected group to the media preview', async () => {
        const service = createService();
        selectApiGroup('group-1');
        const media = signageMedia({ id: 'media-1', media_type: 'image' });

        await service.previewMedia(media);

        expect(dialog.open).toHaveBeenCalledWith(MediaPreviewModalComponent, {
            data: { media, plugin: undefined, group_id: 'group-1' },
            panelClass: 'fullscreen-dialog',
        });
    });

    it('unshares deleted media from the selected group', async () => {
        confirmNextDialog();
        const service = createService();
        selectApiGroup('group-1');
        stubRemoveMediaFromPlaylists();

        await service.removeMedia(
            signageMedia({ id: 'media-1', name: 'Poster' }),
        );

        expect(playlist_media.destroy).toHaveBeenCalledWith({
            id: 'media-1',
            group_id: 'group-1',
        });
    });

    it('unshares each bulk-deleted media item from the selected group', async () => {
        confirmNextDialog();
        const service = createService();
        selectApiGroup('group-1');
        stubRemoveMediaFromPlaylists();

        await service.removeMediaItems([
            signageMedia({ id: 'media-1' }),
            signageMedia({ id: 'media-2' }),
        ]);

        expect(playlist_media.destroy).toHaveBeenCalledWith({
            id: 'media-1',
            group_id: 'group-1',
        });
        expect(playlist_media.destroy).toHaveBeenCalledWith({
            id: 'media-2',
            group_id: 'group-1',
        });
    });

    it('lists the playlists that use media in the delete confirmation', async () => {
        confirmNextDialog();
        vi.mocked(playlist_media.show).mockResolvedValue(
            mockReply(
                signageMedia({
                    id: 'media-1',
                    playlists: [
                        signagePlaylist({ id: 'pl-1', name: 'Lobby' }),
                        signagePlaylist({ id: 'pl-2', name: 'Cafe' }),
                    ],
                }),
            ),
        );
        const service = createService();
        const remove_from_playlists = stubRemoveMediaFromPlaylists();

        await service.removeMedia(
            signageMedia({ id: 'media-1', name: 'Poster' }),
        );

        const content = dialog.open.mock.calls.at(-1)[1].data.content;
        expect(content).toContain('Lobby, Cafe');
        expect(content).toContain('Deleting it removes it');
        expect(remove_from_playlists).toHaveBeenCalledWith(
            ['media-1'],
            ['pl-1', 'pl-2'],
        );
    });

    it('still lists the playlists of the lookups that succeed', async () => {
        confirmNextDialog();
        vi.mocked(playlist_media.show).mockImplementation(
            fromV1Mock(
                async (id) => {
                    if (id === 'media-gone') throw { status: 404 };
                    return signageMedia({
                        id,
                        playlists: [
                            signagePlaylist({ id: 'pl-1', name: 'Lobby' }),
                        ],
                    });
                },
                ['id', '...'],
            ),
        );
        const service = createService();
        stubRemoveMediaFromPlaylists();

        await service.removeMediaItems([
            signageMedia({ id: 'media-1' }),
            signageMedia({ id: 'media-gone' }),
        ]);

        const content = dialog.open.mock.calls.at(-1)[1].data.content;
        expect(content).toContain('Lobby');
        // Two items are selected, so the usage text is plural
        expect(content).toContain('Deleting them removes them');
    });

    it('looks up the playlists of at most 4 media items at once', async () => {
        confirmNextDialog();
        let active = 0;
        let most_active = 0;
        vi.mocked(playlist_media.show).mockImplementation(
            fromV1Mock(
                async (id) => {
                    active += 1;
                    most_active = Math.max(most_active, active);
                    await new Promise((resolve) => setTimeout(resolve));
                    active -= 1;
                    return signageMedia({ id });
                },
                ['id', '...'],
            ),
        );
        const service = createService();
        stubRemoveMediaFromPlaylists();

        await service.removeMediaItems(
            Array.from({ length: 10 }, (_, index) =>
                signageMedia({ id: `media-${index}` }),
            ),
        );

        expect(playlist_media.show).toHaveBeenCalledTimes(10);
        expect(most_active).toBe(4);
    });

    it('deletes the media before it edits the playlists', async () => {
        confirmNextDialog();
        const service = createService();
        const steps: string[] = [];
        vi.mocked(playlist_media.destroy).mockImplementation(
            fromV1Mock(async () => {
                steps.push('delete');
                return {};
            }, ['id', '...']),
        );
        stubRemoveMediaFromPlaylists(async () => {
            steps.push('playlists');
        });

        await service.removeMedia(
            signageMedia({ id: 'media-1', name: 'Poster' }),
        );

        expect(steps).toEqual(['delete', 'playlists']);
    });

    // The search index can still return deleted media, so no refetch
    it('removes deleted media from the list and its total in place', async () => {
        confirmNextDialog();
        const service = createService();
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        stubRemoveMediaFromPlaylists();
        TestBed.flushEffects();
        test_service['_media_list'].update(() => [
            signageMedia({ id: 'media-1' }),
            signageMedia({ id: 'media-2' }),
        ]);
        test_service['_media_list'].adjustTotal(10);
        const changed = vi.spyOn(
            TestBed.inject(SignageContextService),
            'changed',
        );

        await service.removeMediaItems(service.media());
        TestBed.flushEffects();

        expect(service.media()).toEqual([]);
        expect(service.media_total()).toBe(8);
        expect(changed).not.toHaveBeenCalled();
    });

    it('closes the confirmation with an error when the delete fails', async () => {
        confirmNextDialog();
        vi.mocked(playlist_media.destroy).mockRejectedValue({ status: 500 });
        const service = createService();
        const remove_from_playlists = stubRemoveMediaFromPlaylists();
        const changed = vi.spyOn(
            TestBed.inject(SignageContextService),
            'changed',
        );

        await service.removeMedia(
            signageMedia({ id: 'media-1', name: 'Poster' }),
        );

        const confirm_ref = dialog.open.mock.results.at(-1).value;
        expect(confirm_ref.componentInstance.loading.set).toHaveBeenCalledWith(
            'Removing media...',
        );
        expect(confirm_ref.close).toHaveBeenCalled();
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Error removing media',
            }),
        );
        expect(remove_from_playlists).not.toHaveBeenCalled();
        expect(changed).not.toHaveBeenCalled();
    });

    it('keeps the tags that saved and reports the items that failed', async () => {
        closeNextDialogWith(['lobby']);
        vi.mocked(playlist_media.update).mockImplementation(
            fromV1Mock(
                async (id) => {
                    if (id === 'media-2') throw { status: 500 };
                    return signageMedia({ id });
                },
                ['id', 'body'],
            ),
        );
        const service = createService();
        const test_service =
            service as unknown as SignageMediaServiceTestAccess;
        TestBed.flushEffects();
        test_service['_media_list'].update(() => [
            signageMedia({ id: 'media-1', tags: [] }),
            signageMedia({ id: 'media-2', tags: [] }),
        ]);
        const tagsOf = (id: string) =>
            service.media().find((item) => item.id === id)?.tags;

        const saved = await service.addMediaTags(service.media());

        expect(saved).toBe(false);
        expect(tagsOf('media-1')).toEqual(['lobby']);
        expect(tagsOf('media-2')).toEqual([]);
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Could not add tags to 1 media item.',
            }),
        );
    });

    describe('bulk upload', () => {
        const pickedFiles = () => [
            new File(['one'], 'one.png', { type: 'image/png' }),
            new File(['two'], 'two.png', { type: 'image/png' }),
        ];

        function createBulkService() {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_getMediaMetadata'] = vi.fn().mockResolvedValue({
                is_landscape: true,
                duration: 0,
                width: 1920,
                height: 1080,
            });
            return service;
        }

        beforeEach(() => {
            let created = 0;
            vi.mocked(playlist_media.create).mockImplementation(
                async (input) => {
                    created += 1;
                    return mockReply(
                        signageMedia({
                            ...input.body,
                            id: `media-new-${created}`,
                            created_at: 200 + created,
                        }),
                    );
                },
            );
        });

        // The search index lags new records, so a refetch would drop them
        it('keeps the uploaded items in the list after the modal closes', async () => {
            dialog.open.mockImplementation((_component, config) => ({
                closed: {
                    subscribe: (handler: (value?: unknown) => void) => {
                        const data: BulkMediaUploadModalData = config.data;
                        (async () => {
                            for (const item of data.items) {
                                await data.onUpload(item, () => {});
                            }
                            handler(data.items.length);
                        })();
                        return { unsubscribe: vi.fn() };
                    },
                },
            }));
            const service = createBulkService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            TestBed.flushEffects();
            test_service['_media_list'].update(() => [
                signageMedia({ id: 'media-old', created_at: 100 }),
            ]);
            const changed = vi.spyOn(
                TestBed.inject(SignageContextService),
                'changed',
            );

            await service.bulkUploadMedia(pickedFiles());
            TestBed.flushEffects();

            expect(changed).not.toHaveBeenCalled();
            expect(service.media().map((item) => item.id)).toEqual([
                'media-new-2',
                'media-new-1',
                'media-old',
            ]);
        });

        /** Open the bulk modal and return the items it was given */
        async function bulkItems(service: SignageMediaService, files: File[]) {
            let data: BulkMediaUploadModalData | undefined;
            dialog.open.mockImplementation((_component, config) => {
                data = config.data;
                return { closed: NEVER };
            });
            void service.bulkUploadMedia(files);
            await vi.waitFor(() => expect(data).toBeDefined());
            return data.items;
        }

        it('leaves out a file it cannot read and keeps the others', async () => {
            const service = createBulkService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_getMediaMetadata'] = vi.fn(async (file: File) => {
                if (file.name === 'one.png') throw new Error('broken');
                return { is_landscape: true, duration: 0, width: 1, height: 1 };
            });

            const items = await bulkItems(service, pickedFiles());

            expect(items.map(({ file }) => file.name)).toEqual(['two.png']);
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    type: 'error',
                    message: expect.stringContaining('Could not read one.png'),
                }),
            );
        });

        it('warns about a file larger than 4K', async () => {
            const service = createBulkService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_getMediaMetadata'] = vi.fn().mockResolvedValue({
                is_landscape: true,
                duration: 0,
                width: 7680,
                height: 4320,
            });

            const items = await bulkItems(service, pickedFiles());

            expect(items).toHaveLength(2);
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    message: expect.stringMatching(
                        /^one\.png, two\.png: Maximum supported resolution/,
                    ),
                }),
            );
        });

        it('retries only the record create when that step failed', async () => {
            uploads.uploadFileToCompletion.mockResolvedValue('upload-1');
            vi.mocked(playlist_media.create).mockRejectedValueOnce({
                status: 422,
            });
            let data: BulkMediaUploadModalData | undefined;
            dialog.open.mockImplementation((_component, config) => {
                data = config.data;
                return { closed: NEVER };
            });
            const service = createBulkService();

            void service.bulkUploadMedia(pickedFiles());
            await vi.waitFor(() => expect(data).toBeDefined());
            const [item] = data.items;
            await expect(data.onUpload(item, () => {})).rejects.toMatchObject({
                status: 422,
            });
            await data.onUpload(item, () => {});

            expect(uploads.uploadFileToCompletion).toHaveBeenCalledOnce();
            expect(playlist_media.create).toHaveBeenCalledTimes(2);
            expect(playlist_media.create).toHaveBeenLastCalledWith({
                body: expect.objectContaining({ media_id: 'upload-1' }),
            });
        });

        describe('dropped onto a playlist', () => {
            /** Close the next upload modal once it has added `count` files */
            function uploadInModal(count = Infinity) {
                dialog.open.mockImplementation((_component, config) => ({
                    closed: {
                        subscribe: (handler: (value?: unknown) => void) => {
                            (async () => {
                                // Closes after the caller subscribes
                                await Promise.resolve();
                                if (config.data.onAdd) {
                                    await config.data.onAdd(
                                        config.data.file,
                                        signageMedia({}),
                                        config.data.file_metadata,
                                    );
                                } else {
                                    const data: BulkMediaUploadModalData =
                                        config.data;
                                    for (const item of data.items.slice(
                                        0,
                                        count,
                                    )) {
                                        await data.onUpload(item, () => {});
                                    }
                                }
                                handler();
                            })();
                            return { unsubscribe: vi.fn() };
                        },
                    },
                }));
            }

            function stubAddToPlaylist() {
                return vi
                    .spyOn(
                        TestBed.inject(SignagePlaylistService),
                        'addMediaItemsToPlaylist',
                    )
                    .mockResolvedValue(true);
            }

            it('adds the uploaded files to the playlist, in upload order', async () => {
                uploadInModal();
                const add = stubAddToPlaylist();
                const service = createBulkService();

                await expect(
                    service.uploadFilesToPlaylist('playlist-1', pickedFiles()),
                ).resolves.toBe(true);

                expect(add).toHaveBeenCalledWith(
                    'playlist-1',
                    ['media-new-1', 'media-new-2'],
                    [
                        expect.objectContaining({ id: 'media-new-1' }),
                        expect.objectContaining({ id: 'media-new-2' }),
                    ],
                );
            });

            it('adds a single file once its edit modal saves it', async () => {
                uploadInModal();
                const add = stubAddToPlaylist();
                const service = createBulkService();

                await service.uploadFilesToPlaylist('playlist-1', [
                    pickedFiles()[0],
                ]);

                expect(dialog.open).toHaveBeenCalledWith(
                    MediaEditModalComponent,
                    expect.anything(),
                );
                expect(add).toHaveBeenCalledWith(
                    'playlist-1',
                    ['media-new-1'],
                    [expect.objectContaining({ id: 'media-new-1' })],
                );
            });

            it('adds only the files that uploaded', async () => {
                uploadInModal(1);
                const add = stubAddToPlaylist();
                const service = createBulkService();

                await service.uploadFilesToPlaylist(
                    'playlist-1',
                    pickedFiles(),
                );

                expect(add).toHaveBeenCalledWith(
                    'playlist-1',
                    ['media-new-1'],
                    expect.anything(),
                );
            });

            it('leaves the playlist alone when nothing uploads', async () => {
                uploadInModal(0);
                const add = stubAddToPlaylist();
                const service = createBulkService();

                await expect(
                    service.uploadFilesToPlaylist('playlist-1', pickedFiles()),
                ).resolves.toBe(false);

                expect(add).not.toHaveBeenCalled();
            });

            it('uploads nothing when the user cannot change playlists', async () => {
                const add = stubAddToPlaylist();
                const service = createBulkService();
                vi.mocked(
                    TestBed.inject(SignageContextService).requirePermission,
                ).mockImplementation(
                    (_allowed, key) =>
                        key !== 'SIGNAGE_MANAGER.SVC_NO_UPDATE_PLAYLISTS',
                );

                await expect(
                    service.uploadFilesToPlaylist('playlist-1', pickedFiles()),
                ).resolves.toBe(false);

                expect(dialog.open).not.toHaveBeenCalled();
                expect(add).not.toHaveBeenCalled();
            });
        });
    });

    describe('Document upload', () => {
        const pdfFile = (name = 'deck.pdf') =>
            new File(['%PDF-1.7'], name, { type: 'application/pdf' });
        const photo = () =>
            new File(['photo'], 'photo.png', { type: 'image/png' });

        /** Rendered page, as the document import modal closes with it */
        function pageItem(base: string, page: number) {
            return {
                file: new File(['page'], `${base} - page ${page}.webp`, {
                    type: 'image/webp',
                }),
                media_type: 'image' as const,
                name: `${base} - page ${page}`,
                tags: [base],
                metadata: {
                    is_landscape: true,
                    duration: 0,
                    width: 3840,
                    height: 2160,
                },
            };
        }

        function fakeDocument() {
            return {
                page_count: 2,
                pageSize: vi.fn(),
                renderLayer: vi.fn(),
                destroy: vi.fn().mockResolvedValue(undefined),
            };
        }

        function createDocumentService(open_document = vi.fn()) {
            const service = createService();
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            test_service['_getMediaMetadata'] = vi.fn().mockResolvedValue({
                is_landscape: true,
                duration: 0,
                width: 1920,
                height: 1080,
            });
            test_service['_openDocument'] = open_document;
            return service;
        }

        /** A dialog that closes with `result` once the caller subscribes */
        function closesWith(result: unknown) {
            return {
                closed: {
                    subscribe: (handler: (value: unknown) => void) => {
                        Promise.resolve().then(() => handler(result));
                        return { unsubscribe: vi.fn() };
                    },
                },
            };
        }

        /**
         * Close each document import modal with the next result, answer each
         * PowerPoint confirm with the next answer, and keep the bulk upload
         * modal open. Resolves with what each modal was given.
         */
        function stubDialogs(
            document_results: unknown[],
            confirm_answers = [true],
        ) {
            const opened: {
                documents: DocumentImportModalData[];
                confirm: string[];
                bulk?: BulkMediaUploadModalData;
            } = { documents: [], confirm: [] };
            dialog.open.mockImplementation((component, config) => {
                if (component === PptxImportConfirmModalComponent) {
                    opened.confirm.push(config.data.file_name);
                    return closesWith(confirm_answers.shift() || undefined);
                }
                if (component === DocumentImportModalComponent) {
                    opened.documents.push(config.data);
                    return closesWith(document_results.shift());
                }
                opened.bulk = config.data;
                return { closed: NEVER };
            });
            return opened;
        }

        beforeEach(() => {
            vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
                'data:image/webp;base64,',
            );
        });

        afterEach(() =>
            vi.mocked(HTMLCanvasElement.prototype.toDataURL).mockRestore(),
        );

        it('uploads the pages of a PDF with the other files', async () => {
            const pdf = fakeDocument();
            const open_document = vi.fn().mockResolvedValue(pdf);
            const service = createDocumentService(open_document);
            const opened = stubDialogs([
                [pageItem('deck', 1), pageItem('deck', 2)],
            ]);

            void service.previewFiles([pdfFile(), photo()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            expect(open_document).toHaveBeenCalledWith(
                expect.objectContaining({ name: 'deck.pdf' }),
            );
            expect(opened.documents).toHaveLength(1);
            expect(opened.documents[0]).toMatchObject({
                file_name: 'deck.pdf',
                webp_supported: true,
                position: undefined,
            });
            await expect(opened.documents[0].document).resolves.toBe(pdf);
            expect(opened.confirm).toEqual([]);
            expect(
                opened.bulk.items.map((item) => item.name || item.file.name),
            ).toEqual(['deck - page 1', 'deck - page 2', 'photo.png']);
            // Import confirmed the upload, so the bulk modal only shows progress
            expect(opened.bulk.auto_start).toBe(true);
            // Pages render as they upload, so the PDF stays open meanwhile
            expect(pdf.destroy).not.toHaveBeenCalled();
        });

        it('confirms a PowerPoint file before its import modal opens', async () => {
            const open_document = vi.fn().mockResolvedValue(fakeDocument());
            const service = createDocumentService(open_document);
            const opened = stubDialogs([[pageItem('deck', 1)], undefined]);

            void service.previewFiles([
                new File(['PK'], 'deck.pptx'),
                pdfFile(),
            ]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            expect(opened.confirm).toEqual(['deck.pptx']);
            expect(dialog.open.mock.calls[0][0]).toBe(
                PptxImportConfirmModalComponent,
            );
            expect(opened.documents.map((data) => data.file_name)).toEqual([
                'deck.pptx',
                'deck.pdf',
            ]);
        });

        it('skips a PowerPoint file that is not confirmed', async () => {
            const open_document = vi.fn().mockResolvedValue(fakeDocument());
            const service = createDocumentService(open_document);
            const opened = stubDialogs([[pageItem('deck', 1)]], [false]);

            void service.previewFiles([
                new File(['PK'], 'deck.pptx'),
                pdfFile(),
            ]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            expect(open_document).toHaveBeenCalledOnce();
            expect(open_document).toHaveBeenCalledWith(
                expect.objectContaining({ name: 'deck.pdf' }),
            );
            expect(opened.documents.map((data) => data.file_name)).toEqual([
                'deck.pdf',
            ]);
        });

        it('opens a single PDF in the import modal, not the edit modal', async () => {
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const opened = stubDialogs([[pageItem('deck', 1)]]);

            void service.previewFiles([pdfFile()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            expect(dialog.open).not.toHaveBeenCalledWith(
                MediaEditModalComponent,
                expect.anything(),
            );
            expect(opened.bulk.items).toHaveLength(1);
        });

        it('creates each page with its name and tag', async () => {
            uploads.uploadFileToCompletion.mockResolvedValue('upload-1');
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const opened = stubDialogs([[pageItem('deck', 1)]]);

            void service.previewFiles([pdfFile()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());
            await opened.bulk.onUpload(opened.bulk.items[0], () => {});

            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    name: 'deck - page 1',
                    tags: ['deck'],
                    media_type: 'image',
                    media_id: 'upload-1',
                    orientation: 'landscape',
                }),
            });
        });

        it('renders a page when it uploads, not before', async () => {
            uploads.uploadFileToCompletion.mockResolvedValue('upload-1');
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const rendered = new File(['page'], 'deck - page 1.webp', {
                type: 'image/webp',
            });
            const { file: _file, ...page } = pageItem('deck', 1);
            const loadFile = vi.fn().mockResolvedValue(rendered);
            const opened = stubDialogs([[{ ...page, loadFile }]]);

            void service.previewFiles([pdfFile()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());
            expect(loadFile).not.toHaveBeenCalled();

            await opened.bulk.onUpload(opened.bulk.items[0], () => {});

            expect(loadFile).toHaveBeenCalledOnce();
            expect(uploads.uploadFileToCompletion).toHaveBeenCalledWith(
                rendered,
                false,
                'none',
                expect.any(Function),
            );
            expect(playlist_media.create).toHaveBeenCalledWith({
                body: expect.objectContaining({ name: 'deck - page 1' }),
            });
        });

        it('does not render a stored page again to retry its record', async () => {
            uploads.uploadFileToCompletion.mockResolvedValue('upload-1');
            vi.mocked(playlist_media.create).mockRejectedValueOnce({
                status: 422,
            });
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const { file: _file, ...page } = pageItem('deck', 1);
            const loadFile = vi
                .fn()
                .mockResolvedValue(new File(['page'], 'deck - page 1.webp'));
            const opened = stubDialogs([[{ ...page, loadFile }]]);

            void service.previewFiles([pdfFile()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());
            const [item] = opened.bulk.items;
            await expect(
                opened.bulk.onUpload(item, () => {}),
            ).rejects.toMatchObject({ status: 422 });
            await opened.bulk.onUpload(item, () => {});

            expect(loadFile).toHaveBeenCalledOnce();
            expect(uploads.uploadFileToCompletion).toHaveBeenCalledOnce();
            expect(playlist_media.create).toHaveBeenLastCalledWith({
                body: expect.objectContaining({
                    name: 'deck - page 1',
                    tags: ['deck'],
                    media_id: 'upload-1',
                    media_type: 'image',
                    orientation: 'landscape',
                }),
            });
        });

        it('closes the PDFs already imported when a later one fails', async () => {
            const first = fakeDocument();
            const service = createDocumentService(
                vi
                    .fn()
                    .mockResolvedValueOnce(first)
                    .mockResolvedValueOnce(fakeDocument()),
            );
            stubDialogs([[pageItem('one', 1)]]);
            const open = dialog.open.getMockImplementation();
            dialog.open
                .mockImplementationOnce(open)
                .mockImplementationOnce(() => {
                    throw new Error('dialog failed');
                });

            await expect(
                service.previewFiles([pdfFile('one.pdf'), pdfFile('two.pdf')]),
            ).rejects.toThrow('dialog failed');

            expect(first.destroy).toHaveBeenCalledOnce();
        });

        it('closes the PDFs once the upload closes', async () => {
            const pdf = fakeDocument();
            let close_bulk: (value: unknown) => void = () => {};
            const document_results = [[pageItem('deck', 1)]];
            dialog.open.mockImplementation((component) => ({
                closed: {
                    subscribe: (handler: (value: unknown) => void) => {
                        if (component === DocumentImportModalComponent) {
                            Promise.resolve().then(() =>
                                handler(document_results.shift()),
                            );
                        } else {
                            close_bulk = handler;
                        }
                        return { unsubscribe: vi.fn() };
                    },
                },
            }));
            const service = createDocumentService(
                vi.fn().mockResolvedValue(pdf),
            );

            const done = service.previewFiles([pdfFile()]);
            await vi.waitFor(() =>
                expect(dialog.open).toHaveBeenCalledTimes(2),
            );
            expect(pdf.destroy).not.toHaveBeenCalled();

            close_bulk(1);
            await done;
            expect(pdf.destroy).toHaveBeenCalledOnce();
        });

        it('closes a PDF straight away when it is cancelled', async () => {
            const pdf = fakeDocument();
            const service = createDocumentService(
                vi.fn().mockResolvedValue(pdf),
            );
            stubDialogs([undefined]);

            await service.previewFiles([pdfFile()]);

            expect(pdf.destroy).toHaveBeenCalledOnce();
        });

        it('does not wait for a document cancelled while it opens', async () => {
            const slow = fakeDocument();
            let open_slow: (value: typeof slow) => void = () => {};
            const open_document = vi
                .fn()
                .mockReturnValueOnce(
                    new Promise((resolve) => (open_slow = resolve)),
                )
                .mockResolvedValueOnce(fakeDocument());
            const service = createDocumentService(open_document);
            const opened = stubDialogs([undefined, [pageItem('two', 1)]]);

            void service.previewFiles([pdfFile('one.pdf'), pdfFile('two.pdf')]);
            // The next file imports while the first still opens
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());
            expect(opened.bulk.items.map((item) => item.name)).toEqual([
                'two - page 1',
            ]);

            open_slow(slow);
            await vi.waitFor(() => expect(slow.destroy).toHaveBeenCalledOnce());
        });

        it('imports several PDFs in turn and skips one that is cancelled', async () => {
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const opened = stubDialogs([undefined, [pageItem('two', 1)]]);

            void service.previewFiles([pdfFile('one.pdf'), pdfFile('two.pdf')]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            expect(opened.documents.map((item) => item.position)).toEqual([
                { current: 1, total: 2 },
                { current: 2, total: 2 },
            ]);
            expect(opened.bulk.items.map((item) => item.name)).toEqual([
                'two - page 1',
            ]);
        });

        it.each([
            [
                'password',
                { reason: 'password' },
                'deck.pdf is password protected.',
            ],
            ['invalid', { reason: 'invalid' }, 'Could not read deck.pdf.'],
            [
                'pdf.js did not load',
                new Error('Failed to fetch dynamically imported module'),
                'Could not load the file reader for deck.pdf.',
            ],
        ])(
            'names a PDF it cannot open (%s) and keeps the other files',
            async (_name, error, message) => {
                const service = createDocumentService(
                    vi.fn().mockRejectedValue(error),
                );
                const opened = stubDialogs([]);

                void service.previewFiles([pdfFile(), photo()]);
                await vi.waitFor(() => expect(opened.bulk).toBeDefined());

                await expect(opened.documents[0].document).rejects.toBe(error);
                expect(toasts()).toContainEqual(
                    expect.objectContaining({
                        type: 'error',
                        message: expect.stringContaining(message),
                    }),
                );
                expect(
                    opened.bulk.items.map((item) => item.file?.name),
                ).toEqual(['photo.png']);
            },
        );

        it('closes a PDF with too many pages before it can be imported', async () => {
            const pdf = {
                ...fakeDocument(),
                page_count: MAX_DOCUMENT_PAGES + 1,
            };
            const service = createDocumentService(
                vi.fn().mockResolvedValue(pdf),
            );
            const opened = stubDialogs([]);

            void service.previewFiles([pdfFile(), photo()]);
            await vi.waitFor(() => expect(opened.bulk).toBeDefined());

            await expect(opened.documents[0].document).rejects.toMatchObject({
                reason: 'too_many_pages',
            });
            expect(pdf.destroy).toHaveBeenCalledOnce();
            expect(toasts()).toContainEqual(
                expect.objectContaining({
                    type: 'error',
                    message: expect.stringContaining(
                        `deck.pdf has more than ${MAX_DOCUMENT_PAGES} pages.`,
                    ),
                }),
            );
            expect(opened.bulk.items.map((item) => item.file?.name)).toEqual([
                'photo.png',
            ]);
        });

        it('opens no upload when every PDF is cancelled', async () => {
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const opened = stubDialogs([undefined]);

            await service.previewFiles([pdfFile()]);

            expect(opened.documents).toHaveLength(1);
            expect(opened.bulk).toBeUndefined();
        });

        it('reloads the tag counts once, after the upload', async () => {
            let close_bulk: (value: unknown) => void = () => {};
            const document_results = [
                [pageItem('deck', 1), pageItem('deck', 2)],
            ];
            let bulk: BulkMediaUploadModalData | undefined;
            dialog.open.mockImplementation((component, config) => {
                const is_import = component === DocumentImportModalComponent;
                if (!is_import) bulk = config.data;
                return {
                    closed: {
                        subscribe: (handler: (value: unknown) => void) => {
                            if (is_import) {
                                Promise.resolve().then(() =>
                                    handler(document_results.shift()),
                                );
                            } else {
                                close_bulk = handler;
                            }
                            return { unsubscribe: vi.fn() };
                        },
                    },
                };
            });
            const service = createDocumentService(
                vi.fn().mockResolvedValue(fakeDocument()),
            );
            const test_service =
                service as unknown as SignageMediaServiceTestAccess;
            const reload = vi.spyOn(test_service['_media_tags'], 'reload');

            const done = service.previewFiles([pdfFile()]);
            await vi.waitFor(() => expect(bulk).toBeDefined());
            for (const item of bulk.items) {
                await bulk.onUpload(item, () => {});
            }
            expect(reload).not.toHaveBeenCalled();

            close_bulk(2);
            await done;
            expect(reload).toHaveBeenCalledOnce();
        });
    });

    it.each([
        ['reloads the lists after a save', signageMedia({ id: 'm1' }), 1],
        ['does not reload the lists after a cancel', undefined, 0],
    ])('image generation %s', async (_name, result, reloads) => {
        const service = createService();
        const context = TestBed.inject(SignageContextService);
        Object.defineProperty(context, 'can_create', {
            value: () => true,
        });
        Object.defineProperty(context, 'features', {
            value: () => ['ai-generation'],
        });
        const changed = vi.spyOn(context, 'changed');
        closeNextDialogWith(result);

        await service.generateMediaWithImageGen();

        expect(changed).toHaveBeenCalledTimes(reloads);
    });

    it.each([
        ['generation', {}, ['ai-editing']],
        ['editing', { source_upload_id: 'upload-1' }, ['ai-generation']],
    ])(
        'does not open the image generation modal when image %s is off',
        async (_name, options, features) => {
            const service = createService();
            const context = TestBed.inject(SignageContextService);
            vi.spyOn(context, 'requirePermission').mockImplementation(
                (allowed: boolean) => allowed,
            );
            Object.defineProperty(context, 'can_create', {
                value: () => true,
            });
            Object.defineProperty(context, 'features', {
                value: () => features,
            });

            await service.generateMediaWithImageGen(options);

            expect(dialog.open).not.toHaveBeenCalled();
        },
    );
});
