import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { clearToasts, toasts, UploadsService } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    SettingsToggleComponent,
} from '@placeos/components';
import { DurationFieldComponent } from '@placeos/form-fields';
import { MockProvider } from 'ng-mocks';
import { Subject } from 'rxjs';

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

    it('should save new settings via addSettings when no existing settings', async () => {
        // querySettings returns empty on both init load and save load
        (ts_client.settings.query as any).mockResolvedValueOnce(
            mockPage({
                data: [],
            }),
        );
        await spectator.component.ngOnInit();
        await spectator.component.save();
        expect(ts_client.settings.create).toHaveBeenCalled();
    });

    it('should save existing settings via updateSettings when settings exist', async () => {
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
        await spectator.component.ngOnInit();
        await spectator.component.save();
        expect(ts_client.settings.update).toHaveBeenCalled();
    });

    it('should close dialog after save with existing settings', async () => {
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
        await spectator.component.ngOnInit();
        await spectator.component.save();
        const dialog_ref = spectator.inject(DialogRef);
        expect(dialog_ref.close).toHaveBeenCalled();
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
