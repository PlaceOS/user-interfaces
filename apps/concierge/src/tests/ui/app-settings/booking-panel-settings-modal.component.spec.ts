import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { clearToasts, toasts, UploadsService } from '@placeos/common';
import { mockComponent, mockData } from '@placeos/common/tests';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    SettingsToggleComponent,
} from '@placeos/components';
import { DurationFieldComponent } from '@placeos/form-fields';
import { MockProvider } from 'ng-mocks';
import { Subject } from 'rxjs';
import { parse as parseYaml } from 'yaml';

import { BookingPanelSettingsModalComponent } from '../../../app/ui/app-settings/booking-panel-settings-modal.component';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { mockPage, mockReply } from '@placeos/ts-client/compat';

vi.mock('@placeos/ts-client', { spy: true });

describe('BookingPanelSettingsModalComponent', () => {
    let spectator: Spectator<BookingPanelSettingsModalComponent>;

    const mock_zone = {
        id: 'zone-1',
        name: 'Test Zone',
        display_name: 'Test Panel Zone',
        parent_id: 'zone-parent',
    };

    const MOCK_SETTINGS_STRING = 'min_duration: 15\nmax_duration: 60\n';

    const createComponent = createComponentFactory({
        component: BookingPanelSettingsModalComponent,
        declarations: [
            mockComponent(FullscreenModalShellComponent),
            mockComponent(IconComponent),
            mockComponent(SettingsToggleComponent),
            mockComponent(DurationFieldComponent),
        ],
        providers: [
            MockProvider(DIALOG_DATA, { zone: mock_zone }),
            MockProvider(DialogRef, {
                close: vi.fn(),
                disableClose: false,
            }),
            MockProvider(UploadsService, {
                uploadFileWithProgress: vi.fn(),
            }),
        ],
        imports: [
            NoopAnimationsModule,
            ReactiveFormsModule,
            FormFieldComponent,
        ],
    });

    beforeEach(() => {
        clearToasts();
        vi.clearAllMocks();
        vi.mocked(ts_client.settings.query).mockResolvedValue(
            mockPage({
                data: [],
            } as never),
        );
        vi.mocked(ts_client.settings.create).mockResolvedValue(
            mockReply({} as never),
        );
        vi.mocked(ts_client.settings.update).mockResolvedValue(
            mockReply({} as never),
        );
        spectator = createComponent();
    });

    afterEach(() => {
        clearToasts();
        vi.restoreAllMocks();
    });

    it('should not submit the form natively when Enter is pressed', async () => {
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        const form = spectator.query('form');
        const submit = new Event('submit', { cancelable: true });

        form.dispatchEvent(submit);

        expect(submit.defaultPrevented).toBe(true);
        for (const button of spectator.queryAll('form button')) {
            expect(button.getAttribute('type')).toBe('button');
        }
    });

    it('should have correct default model values', () => {
        const model = spectator.component.model();
        expect(model.min_duration).toBe(15);
        expect(model.max_duration).toBe(480);
        expect(model.pending_before).toBe(5);
        expect(model.pending_period).toBe(15);
        expect(model.show_qr_code).toBe(true);
        expect(model.disable_book_now_host).toBe(true);
    });

    it('should load settings on init', async () => {
        await spectator.component.ngOnInit();
        expect(ts_client.settings.query).toHaveBeenCalledWith({
            parent_id: ['zone-1'],
        });
        expect(spectator.component.loading()).toBe('');
    });

    it('should show error and return early when zone id is missing', async () => {
        // Override _data to have empty zone
        (spectator.component as any)._data = { zone: {} };
        (spectator.component as any).zone = {};
        await spectator.component.ngOnInit();
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message:
                    'Opened booking panel settings modal with invalid zone',
            }),
        );
    });

    /** The settings that a create or update call saved, parsed from YAML */
    const savedSettings = (body: { settings_string?: string }) =>
        parseYaml(body.settings_string ?? '');

    it('should create the panel settings of the zone when it has none', async () => {
        await spectator.component.ngOnInit();
        spectator.component.model.update((m) => ({ ...m, min_duration: 30 }));

        await spectator.component.save();

        const [{ body }] = vi.mocked(ts_client.settings.create).mock.calls[0];
        expect(body).toEqual(
            expect.objectContaining({
                parent_id: 'zone-1',
                encryption_level: 0,
            }),
        );
        expect(savedSettings(body)).toEqual(
            expect.objectContaining({ min_duration: 30, max_duration: 480 }),
        );
        expect(ts_client.settings.update).not.toHaveBeenCalled();
        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
    });

    it('should update the existing settings with the form changes and keep keys the form does not show', async () => {
        const settingsPage = (settings_string: string) =>
            mockPage({
                data: [
                    mockData(ts_client.Settings, {
                        id: 'setting-1',
                        encryption_level: 0,
                        settings_string,
                    }),
                ],
            });
        vi.mocked(ts_client.settings.query).mockResolvedValue(
            settingsPage(MOCK_SETTINGS_STRING),
        );
        await spectator.component.ngOnInit();
        expect(spectator.component.model().max_duration).toBe(60);
        spectator.component.model.update((m) => ({ ...m, pending_before: 10 }));
        // Another user adds a key while the modal is open
        vi.mocked(ts_client.settings.query).mockResolvedValue(
            settingsPage(`${MOCK_SETTINGS_STRING}custom_key: kept\n`),
        );

        await spectator.component.save();

        const [{ id, body }] = vi.mocked(ts_client.settings.update).mock
            .calls[0];
        expect(id).toBe('setting-1');
        expect(savedSettings(body)).toEqual(
            expect.objectContaining({
                custom_key: 'kept',
                pending_before: 10,
                max_duration: 60,
            }),
        );
        expect(ts_client.settings.create).not.toHaveBeenCalled();
        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
    });

    it('should round the minimum duration down to 15 minutes when the maximum is over an hour', async () => {
        await spectator.component.ngOnInit();
        TestBed.flushEffects();
        spectator.component.model.update((m) => ({
            ...m,
            min_duration: 55,
            max_duration: 60,
        }));
        TestBed.flushEffects();
        expect(spectator.component.model().min_duration).toBe(55);

        // 75 minutes is the first step over an hour
        spectator.component.model.update((m) => ({ ...m, max_duration: 75 }));
        TestBed.flushEffects();

        expect(spectator.component.model().min_duration).toBe(45);
    });

    it('should show error when save fails', async () => {
        (ts_client.settings.query as any).mockResolvedValue(
            mockPage({
                data: [
                    {
                        id: 'setting-1',
                        encryption_level: 0,
                        settings_string: MOCK_SETTINGS_STRING,
                    },
                ],
            }),
        );
        (ts_client.settings.update as any).mockRejectedValueOnce(
            new Error('Save failed') as never,
        );
        await spectator.component.ngOnInit();
        await spectator.component.save().catch(() => {});
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error' }),
        );
    });

    it('should handle image upload', () => {
        const upload_subject = new Subject();
        const uploads = spectator.inject(UploadsService);
        (uploads.uploadFileWithProgress as any).mockReturnValue(
            upload_subject.asObservable(),
        );
        const file = new File(['test'], 'test.png', { type: 'image/png' });
        const event = {
            target: {
                files: [file],
            } as any,
        } as Event;

        spectator.component.uploadImage(event, 'room_image');
        expect(uploads.uploadFileWithProgress).toHaveBeenCalledWith(file);
    });

    it('should reject non-image files for upload', () => {
        const file = new File(['test'], 'test.txt', { type: 'text/plain' });
        const event = {
            target: {
                files: [file],
            } as any,
        } as Event;

        spectator.component.uploadImage(event, 'room_image');
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'File is not an image',
            }),
        );
    });

    it('should do nothing when no files selected for upload', () => {
        const uploads = spectator.inject(UploadsService);
        uploads.uploadFileWithProgress.mockClear();

        const event = {
            target: {
                files: [],
            } as any,
        } as Event;

        spectator.component.uploadImage(event, 'room_image');
        expect(uploads.uploadFileWithProgress).not.toHaveBeenCalled();
    });
});
