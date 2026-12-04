import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    clearToasts,
    OrganisationService,
    setCurrentUser,
    SettingsService,
    StaffUser,
    toasts,
} from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
} from '@placeos/components';
import { MockProvider } from 'ng-mocks';
import { ConciergeSettingsFormModalComponent } from '../../../app/ui/app-settings/concierge-settings-form-modal.component';
import { UploadButtonComponent } from '../../../app/ui/app-settings/upload-button.component';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

vi.mock('@placeos/ts-client', { spy: true });

describe('ConciergeSettingsFormModalComponent', () => {
    let spectator: Spectator<ConciergeSettingsFormModalComponent>;

    const mock_zone = {
        id: 'zone-1',
        name: 'Test Zone',
        display_name: 'Test Zone Display',
        parent_id: 'zone-parent',
    };

    /** Return the given metadata details for each zone ID. */
    const mockMetadata = (details: Record<string, Record<string, unknown>>) =>
        vi
            .mocked(ts_client.metadata.show)
            .mockImplementation(
                fromV1Mock(
                    async (id: string) =>
                        ({ details: details[id] || {} }) as never,
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            );

    const createComponent = createComponentFactory({
        component: ConciergeSettingsFormModalComponent,
        declarations: [
            mockComponent(FullscreenModalShellComponent),
            mockComponent(IconComponent),
            mockComponent(SettingsToggleComponent),
            mockComponent(UploadButtonComponent),
        ],
        providers: [
            MockProvider(DIALOG_DATA, { zone: mock_zone }),
            MockProvider(DialogRef, { close: vi.fn() }),
            MockProvider(SettingsService, {
                get: vi.fn(() => 'concierge_app'),
            } as any),
            MockProvider(OrganisationService, {
                organisation: { id: 'org-1' },
            } as any),
        ],
        imports: [
            NoopAnimationsModule,
            FormsModule,
            ReactiveFormsModule,
            FormFieldComponent,
            SelectComponent,
            OptionComponent,
        ],
    });

    beforeEach(() => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {},
                    }) as never,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        vi.mocked(ts_client.metadata.update).mockResolvedValue(
            mockReply({} as never),
        );
        clearToasts();
        setCurrentUser(
            new StaffUser({
                id: 'user-1',
                name: 'Test User',
                email: 'test@example.com',
                groups: ['placeos_admin'],
            }),
        );
        spectator = createComponent();
    });

    afterEach(() => {
        clearToasts();
        setCurrentUser(null);
        vi.restoreAllMocks();
    });

    it('should toggle section groups', () => {
        expect(spectator.component.shown_group()).toBe('');
        spectator.component.toggleGroup('spaces');
        expect(spectator.component.shown_group()).toBe('spaces');
        spectator.component.toggleGroup('spaces');
        expect(spectator.component.shown_group()).toBe('');
        spectator.component.toggleGroup('visitors');
        expect(spectator.component.shown_group()).toBe('visitors');
        spectator.component.toggleGroup('parking');
        expect(spectator.component.shown_group()).toBe('parking');
    });

    it('should close with an error when existing settings fail to load', async () => {
        vi.mocked(ts_client.metadata.show).mockRejectedValue('offline');

        await spectator.component.ngOnInit();

        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
        expect(spectator.component.loading()).toBe('');
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: expect.stringContaining('offline'),
            }),
        );
    });

    it('should load metadata from org, parent, and zone', async () => {
        await spectator.component.ngOnInit();
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'org-1',
                name: 'concierge_app',
            },
            expect.anything(),
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'zone-parent',
                name: 'concierge_app',
            },
            expect.anything(),
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'zone-1',
                name: 'concierge_app',
            },
            expect.anything(),
        );
        expect(spectator.component.loading()).toBe('');
    });

    it('should not save inherited values as overrides', async () => {
        mockMetadata({
            'org-1': { visitors: { allow_pass_number: true } },
            'zone-parent': { visitors: { allow_printing_label: true } },
        });

        await spectator.component.ngOnInit();
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save a locker period that differs from the inherited booking period', async () => {
        mockMetadata({ 'org-1': { bookings: { available_period: 30 } } });

        await spectator.component.ngOnInit();
        // Locker readers fall back to `bookings.available_period`
        expect(spectator.component.model().lockers.available_period).toBe(30);
        spectator.component.form.lockers.available_period().value.set(7);
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    lockers: { available_period: 7 },
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save a booking period chosen from unset', async () => {
        await spectator.component.ngOnInit();
        expect(spectator.component.model().bookings.available_period).toBe(
            null,
        );
        spectator.component.form.bookings.available_period().value.set(7);
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    bookings: { available_period: 7 },
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save only stored settings when nothing changed', async () => {
        mockMetadata({
            'org-1': { bookings: { available_period: 30 } },
            'zone-1': {
                default_route: '/visitors',
                lockers: { max_duration: 240 },
            },
        });

        await spectator.component.ngOnInit();
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    default_route: '/visitors',
                    lockers: { max_duration: 240 },
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save a toggle turned on from an unset default', async () => {
        await spectator.component.ngOnInit();
        // Room bookings treat an unset `events.allow_edit` as off
        spectator.component.model.update((m) => ({
            ...m,
            events: { ...m.events, allow_edit: true },
        }));
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    events: { allow_edit: true },
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save settings via updateMetadata', async () => {
        await spectator.component.ngOnInit();
        spectator.component.model.update((m) => ({
            ...m,
            default_route: '/custom-route',
        }));
        await spectator.component.save();
        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                name: 'concierge_app',
            }),
        });
    });

    it('should close dialog after successful save', async () => {
        await spectator.component.ngOnInit();
        await spectator.component.save();
        const dialog_ref = spectator.inject(DialogRef);
        expect(dialog_ref.close).toHaveBeenCalled();
    });

    it('should show success notification after save', async () => {
        await spectator.component.ngOnInit();
        await spectator.component.save();
        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'success',
                message: 'Successfully saved concierge app settings',
            }),
        );
    });

    it('should show error notification when save fails', async () => {
        (ts_client.metadata.update as any).mockRejectedValueOnce({
            message: 'Network error',
        } as never);
        await spectator.component.ngOnInit();
        await spectator.component.save().catch(() => {});
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'error' }),
        );
    });

    it('should set loading state during save', async () => {
        let resolve_save: (v?: unknown) => void;
        vi.mocked(ts_client.metadata.update).mockImplementation(
            fromV1Mock(
                () =>
                    new Promise<any>((res) => {
                        resolve_save = res;
                    }) as any,
                ['id', 'body'],
            ),
        );
        await spectator.component.ngOnInit();
        const save_promise = spectator.component.save();
        expect(spectator.component.loading()).toBe('Saving settings...');
        resolve_save();
        await save_promise.catch(() => {});
    });
});
