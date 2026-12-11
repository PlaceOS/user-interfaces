import { TestBed } from '@angular/core/testing';
import { clearToasts, i18n, toasts, UploadsService } from '@placeos/common';
import {
    assert,
    Metadata,
    metadata as metadata_v7,
    parseResponse,
    signage_ai,
    SignageAiCapabilities,
    type SignageAiCapabilitiesInput,
    SignageAiJobResponse,
    type SignageAiJobResponseInput,
    uploads,
} from '@placeos/ts-client';
import { mockReply } from '@placeos/ts-client/compat';

import {
    ImageGenService,
    MAX_JOB_WAIT_MS,
} from '../../app/image-gen/image-gen.service';
import {
    ImageGenBrandKit,
    ImageGenJob,
} from '../../app/image-gen/image-gen.types';

function runningJob(id = 'job-1'): ImageGenJob {
    return {
        id,
        state: 'running',
        kind: 'generate',
        candidates: 1,
        images_produced: 0,
        version: 1,
        images: [null],
    };
}

vi.mock('@placeos/ts-client', { spy: true });

/** A job as the API sends it, from the fields a test sets */
function apiJob(job: SignageAiJobResponseInput) {
    const result = parseResponse(SignageAiJobResponse, job, {
        missing_fields: 'zero',
    });
    assert(result.ok, 'the test job matches the schema');
    return mockReply(result.value);
}

/** Capabilities with the fields a test sets, and empty values for the others */
function capabilitiesOf(capabilities: SignageAiCapabilitiesInput) {
    const result = parseResponse(SignageAiCapabilities, capabilities, {
        missing_fields: 'zero',
    });
    assert(result.ok, 'the test capabilities match the schema');
    return result.value;
}

/** Capabilities as the API sends them, from the fields a test sets */
function apiCapabilities(capabilities: SignageAiCapabilitiesInput) {
    return mockReply(capabilitiesOf(capabilities));
}

/** The reply of a metadata write */
function metadataReply() {
    const result = parseResponse(Metadata, {}, { missing_fields: 'zero' });
    assert(result.ok, 'the test metadata matches the schema');
    return mockReply(result.value);
}
/**
 * A service with a stored kit it can write to. jsdom cannot draw, so a
 * flipped logo is stood in for by an upload named after its slot.
 */
function kitService(kit: ImageGenBrandKit = {}) {
    const service = TestBed.inject(ImageGenService);
    Object.assign(service, {
        _org_zone: 'org-1',
        _flip: async (_source: File | string, target: string) =>
            `flipped:${target}`,
    });
    service.brand_kit.set(kit);
    service.brand_kit_read.set('ok');
    return service;
}

/** the details of each brand kit write, in order */
function writtenKits() {
    return vi
        .mocked(metadata_v7.update)
        .mock.calls.map(([input]) => input.body.details);
}

describe('ImageGenService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        TestBed.configureTestingModule({
            providers: [
                ImageGenService,
                {
                    provide: UploadsService,
                    // each file is stored under its own name
                    useValue: {
                        uploadFileToCompletion: vi.fn(
                            async (file: File) => `upload:${file.name}`,
                        ),
                    },
                },
            ],
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        clearToasts();
    });

    beforeEach(() => {
        vi.mocked(metadata_v7.update).mockResolvedValue(metadataReply());
    });

    it('reuses a key only when the complete request is unchanged', () => {
        const service = TestBed.inject(ImageGenService);
        const first = service.intentKey('generate', {
            prompt: 'A summer party',
            aspect_ratio: '16:9',
            candidates: 2,
            group_id: 'group-1',
        });

        expect(
            service.intentKey('generate', {
                prompt: 'A summer party',
                aspect_ratio: '16:9',
                candidates: 2,
                group_id: 'group-1',
            }),
        ).toBe(first);
        expect(
            service.intentKey('generate', {
                prompt: 'A summer party',
                aspect_ratio: '1:1',
                candidates: 2,
                group_id: 'group-1',
            }),
        ).not.toBe(first);
        expect(
            service.intentKey('generate', {
                prompt: 'A summer party',
                aspect_ratio: '16:9',
                candidates: 2,
                group_id: 'group-2',
            }),
        ).not.toBe(first);
    });

    it('keeps a key to retry a failed submit, and drops it once a job comes back', async () => {
        vi.useFakeTimers();
        const service = TestBed.inject(ImageGenService);
        const request = { prompt: 'A summer party', aspect_ratio: '16:9' };
        const first = service.intentKey('generate', request);

        vi.mocked(signage_ai.generate).mockRejectedValueOnce(
            new Error('offline'),
        );
        await expect(
            service.generate({ ...request, idempotency_key: first }),
        ).rejects.toThrow('offline');
        expect(service.intentKey('generate', request)).toBe(first);

        vi.mocked(signage_ai.generate).mockResolvedValueOnce(
            apiJob({ ...runningJob(), state: 'cancelled' }),
        );
        await service.generate({ ...request, idempotency_key: first });

        expect(service.intentKey('generate', request)).not.toBe(first);
    });

    it('reads the capabilities again after a failed read', async () => {
        vi.useFakeTimers();
        vi.mocked(signage_ai.capabilities)
            .mockRejectedValueOnce(new Error('offline'))
            .mockResolvedValueOnce(
                apiCapabilities({ enabled: true, providers: [] }),
            );
        const service = TestBed.inject(ImageGenService);

        await service.load();
        expect(service.enabled()).toBe(false);

        await vi.advanceTimersByTimeAsync(5_000);

        expect(service.enabled()).toBe(true);
        expect(signage_ai.capabilities).toHaveBeenCalledTimes(2);
    });

    it('gives up on a job that runs past the deadline', async () => {
        vi.useFakeTimers();
        const service = TestBed.inject(ImageGenService);
        const job = runningJob();
        service.jobs.set({ [job.id]: job });
        service.watch(job.id);
        vi.setSystemTime(Date.now() + MAX_JOB_WAIT_MS);

        await (
            service as unknown as { _poll: (id: string) => Promise<void> }
        )._poll(job.id);

        expect(signage_ai.showJob).not.toHaveBeenCalled();
        expect(service.jobs()[job.id].state).toBe('failed');
    });

    it('tries a failed claim three times before it rejects', async () => {
        vi.useFakeTimers();
        vi.mocked(signage_ai.claim).mockRejectedValue(
            new Error('claim failed'),
        );
        const service = TestBed.inject(ImageGenService);
        const claim = expect(
            service.claim('job-1', 'upload-1', 'media-1'),
        ).rejects.toThrow('claim failed');

        await Promise.all([claim, vi.runAllTimersAsync()]);
        expect(signage_ai.claim).toHaveBeenCalledTimes(3);
    });

    it('resolves with the job when a retried claim succeeds', async () => {
        vi.useFakeTimers();
        vi.mocked(signage_ai.claim)
            .mockRejectedValueOnce(new Error('busy'))
            .mockResolvedValueOnce(apiJob({ ...runningJob(), state: 'done' }));
        const service = TestBed.inject(ImageGenService);
        const claim = expect(
            service.claim('job-1', 'upload-1', 'media-1'),
        ).resolves.toMatchObject({ id: 'job-1', state: 'done' });

        await Promise.all([claim, vi.runAllTimersAsync()]);
    });

    it('marks a job failed when status polling exhausts its retries', async () => {
        vi.mocked(signage_ai.showJob).mockRejectedValue(
            new Error('network unavailable'),
        );
        const service = TestBed.inject(ImageGenService);
        const job = runningJob();
        service.jobs.set({ [job.id]: job });
        service.watch(job.id);
        const test_service = service as unknown as {
            _poll: (id: string) => Promise<void>;
        };

        for (let attempt = 0; attempt < 10; attempt++) {
            await test_service._poll(job.id);
        }

        expect(service.jobs()[job.id].state).toBe('failed');
    });

    it('writes brand kit changes one at a time, each on top of the last', async () => {
        const service = kitService({ organisation: 'Acme' });
        let first_done: () => void = () => undefined;
        vi.mocked(metadata_v7.update).mockImplementationOnce(
            () =>
                new Promise((resolve) => {
                    first_done = () => resolve(metadataReply());
                }),
        );

        const palette = service.saveBrandKit({ palette: { primary: '#111' } });
        const logo = service.saveBrandKit({ logo_upload_id: 'logo-1' });
        await Promise.resolve();
        expect(metadata_v7.update).toHaveBeenCalledTimes(1);
        first_done();
        await Promise.all([palette, logo]);

        expect(writtenKits()[1]).toEqual({
            organisation: 'Acme',
            palette: { primary: '#111' },
            logo_upload_id: 'logo-1',
        });
    });

    it('uploads nothing when the brand kit cannot be saved', async () => {
        const service = kitService();
        service.brand_kit_read.set('failed');
        const uploads = TestBed.inject(UploadsService);

        await expect(
            service.replaceBrandLogo(
                'on_light',
                new File([], 'logo.png'),
                true,
            ),
        ).rejects.toThrow();

        expect(uploads.uploadFileToCompletion).not.toHaveBeenCalled();
    });

    it('makes the missing version of a logo from the one uploaded', async () => {
        const service = kitService();

        await service.replaceBrandLogo(
            'on_light',
            new File([], 'logo.png'),
            true,
        );

        expect(writtenKits()[0]).toEqual({
            logo_upload_id: 'upload:logo.png',
            logo_dark_upload_id: 'flipped:on_dark',
            logo_derived: 'on_dark',
        });
    });

    it('replaces a made version, but not an uploaded one', async () => {
        const made = kitService({
            logo_upload_id: 'old-light',
            logo_dark_upload_id: 'old-dark',
            logo_derived: 'on_dark',
        });
        await made.replaceBrandLogo('on_light', new File([], 'logo.png'), true);
        expect(writtenKits()[0]).toMatchObject({
            logo_dark_upload_id: 'flipped:on_dark',
            logo_derived: 'on_dark',
        });

        made.brand_kit.set({
            logo_upload_id: 'old-light',
            logo_dark_upload_id: 'old-dark',
        });
        await made.replaceBrandLogo('on_light', new File([], 'logo.png'), true);
        expect(writtenKits()[1]).toEqual({
            logo_upload_id: 'upload:logo.png',
            logo_dark_upload_id: 'old-dark',
        });
    });

    it('makes one logo slot from the other on request', async () => {
        const service = kitService({ logo_upload_id: 'light' });
        vi.spyOn(service, 'loadImage').mockResolvedValue('blob:light');

        await service.deriveBrandLogo('on_dark');

        expect(service.loadImage).toHaveBeenCalledWith(
            expect.stringContaining('light'),
        );
        expect(writtenKits()[0]).toEqual({
            logo_upload_id: 'light',
            logo_dark_upload_id: 'flipped:on_dark',
            logo_derived: 'on_dark',
        });
    });

    it('cannot make a logo slot before the other slot has a logo', async () => {
        const service = kitService({});

        await expect(service.deriveBrandLogo('on_light')).rejects.toThrow(
            i18n('SIGNAGE_MANAGER.IMAGE_GEN_NO_LOGO_YET'),
        );
        expect(metadata_v7.update).not.toHaveBeenCalled();
    });

    it('picks the configured provider and model, or the first of each', () => {
        const service = TestBed.inject(ImageGenService);
        const model = (id: string, generate: boolean, edit: boolean) => ({
            id,
            generate,
            edit,
        });
        const capabilities = capabilitiesOf({
            enabled: true,
            providers: [
                {
                    id: 'first',
                    default_model: 'removed',
                    models: [model('fast', true, false)],
                },
                {
                    id: 'chosen',
                    default_model: 'editor',
                    models: [
                        model('other', true, true),
                        model('editor', false, true),
                    ],
                },
            ],
            default_provider_id: 'chosen',
        });

        service.capabilities.set(capabilities);
        expect(service.default_model()?.id).toBe('editor');
        expect(service.can_generate()).toBe(false);
        expect(service.can_edit()).toBe(true);

        service.capabilities.set({
            ...capabilities,
            default_provider_id: 'removed',
        });
        expect(service.default_provider()?.id).toBe('first');
        expect(service.default_model()?.id).toBe('fast');
        expect(service.can_generate()).toBe(true);

        service.capabilities.set({ ...capabilities, enabled: false });
        expect(service.default_provider()).toBeNull();
        expect(service.can_generate()).toBe(false);
    });

    it('stops calling a slot made once a file is uploaded into it', async () => {
        const service = kitService({
            logo_upload_id: 'light',
            logo_dark_upload_id: 'made-dark',
            logo_derived: 'on_dark',
        });

        await service.replaceBrandLogo('on_dark', new File([], 'dark.png'));

        expect(writtenKits()[0]).toEqual({
            logo_upload_id: 'light',
            logo_dark_upload_id: 'upload:dark.png',
        });
    });

    it('does not announce a finished job that an open screen shows', async () => {
        clearToasts();
        const done = { ...runningJob(), state: 'done' as const, version: 2 };
        vi.mocked(signage_ai.showJob).mockResolvedValue(
            apiJob({ ...done, images_produced: 1 }),
        );
        const service = TestBed.inject(ImageGenService);
        service.jobs.set({ [done.id]: runningJob() });
        service.setJobOnScreen(done.id, true);
        service.watch(done.id);

        await (
            service as unknown as { _poll: (id: string) => Promise<void> }
        )._poll(done.id);

        expect(service.jobs()[done.id].state).toBe('done');
        expect(toasts()).not.toContainEqual(
            expect.objectContaining({
                message: i18n('SIGNAGE_MANAGER.IMAGE_GEN_JOB_DONE'),
            }),
        );
    });

    it('keeps watching a job it could not cancel, then clears it quietly', async () => {
        vi.useFakeTimers();
        clearToasts();
        vi.mocked(signage_ai.cancel).mockRejectedValue(
            new Error('cancel refused'),
        );
        vi.mocked(uploads.destroy).mockResolvedValue(mockReply(''));
        const service = TestBed.inject(ImageGenService);
        const job = runningJob();
        service.jobs.set({ [job.id]: job });
        service.watch(job.id);

        await service.abandon(job.id, ['inc-1']);
        vi.mocked(signage_ai.showJob).mockResolvedValue(
            apiJob({ ...job, state: 'done', images_produced: 1, version: 2 }),
        );
        await (
            service as unknown as { _poll: (id: string) => Promise<void> }
        )._poll(job.id);

        expect(uploads.destroy).toHaveBeenCalledWith({ id: 'inc-1' });
        expect(toasts()).toEqual([]);
    });

    it('ignores a check that comes back after the job is unwatched', async () => {
        clearToasts();
        const job = runningJob();
        let answer: (value: ImageGenJob) => void = () => undefined;
        vi.mocked(signage_ai.showJob).mockImplementation(
            () =>
                new Promise((resolve) => {
                    answer = (value) => resolve(apiJob(value));
                }),
        );
        const service = TestBed.inject(ImageGenService);
        service.jobs.set({ [job.id]: job });
        service.watch(job.id);

        const check = (
            service as unknown as { _poll: (id: string) => Promise<void> }
        )._poll(job.id);
        service.unwatch(job.id);
        answer({ ...job, state: 'done', images_produced: 1, version: 2 });
        await check;

        expect(toasts()).toEqual([]);
    });
});
