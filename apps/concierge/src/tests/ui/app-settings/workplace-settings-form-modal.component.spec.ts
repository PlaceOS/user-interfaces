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
import { UploadButtonComponent } from '../../../app/ui/app-settings/upload-button.component';
import { WorkplaceSettingsFormModalComponent } from '../../../app/ui/app-settings/workplace-settings-form-modal.component';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';

vi.mock('@placeos/ts-client', { spy: true });

describe('WorkplaceSettingsFormModalComponent', () => {
    let spectator: Spectator<WorkplaceSettingsFormModalComponent>;

    const mock_zone = {
        id: 'zone-1',
        name: 'Test Zone',
        display_name: 'Test Zone Display',
        parent_id: 'zone-parent',
    };

    const createComponent = createComponentFactory({
        component: WorkplaceSettingsFormModalComponent,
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
                get: vi.fn(() => 'workplace_app'),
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

    beforeEach(async () => {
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
        // The component loads the settings when it starts. Wait for that
        // load, so that it does not use the mocks of the test.
        await vi.waitFor(() => expect(spectator.component.loading()).toBe(''));
        await new Promise((resolve) => setTimeout(resolve));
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
        spectator.component.toggleGroup('desks');
        expect(spectator.component.shown_group()).toBe('desks');
    });

    it('should load settings on init', async () => {
        await spectator.component.ngOnInit();
        expect(ts_client.metadata.show).toHaveBeenCalled();
        expect(spectator.component.loading()).toBe('');
    });

    it('should load metadata from org, parent, and zone', async () => {
        await spectator.component.ngOnInit();
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'org-1',
                name: 'workplace_app',
            },
            expect.anything(),
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'zone-parent',
                name: 'workplace_app',
            },
            expect.anything(),
        );
        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            {
                id: 'zone-1',
                name: 'workplace_app',
            },
            expect.anything(),
        );
    });

    it('should hide devices and sensors on the explore map by default', () => {
        const explore = spectator.component.model().explore;
        expect(explore.hide_devices).toBe(true);
        expect(explore.hide_sensors).toBe(true);
    });

    it('should merge groups and replace atomic setting values', async () => {
        (ts_client.metadata.show as any)
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({
                        details: {
                            events: {
                                allow_all_day: true,
                                bookable_hours: { start: 8, end: 17 },
                            },
                        },
                    }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            )
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({
                        details: {
                            events: {
                                hide_notes: true,
                                bookable_hours: { start: 9, end: 18 },
                            },
                        },
                    }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            )
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({ details: {} }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            );

        await spectator.component.ngOnInit();

        expect(spectator.component.model().events.bookable_hours).toEqual({
            start: 9,
            end: 18,
        });
        expect(spectator.component.model().events.allow_all_day).toBe(true);
        expect(spectator.component.model().events.hide_notes).toBe(true);
        expect(spectator.component.model().events.force_host).toBe('');
    });

    it('should only save settings that override the inherited values', async () => {
        (ts_client.metadata.show as any)
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({
                        details: { events: { allow_all_day: true } },
                    }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            )
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({
                        details: { events: { hide_notes: true } },
                    }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            )
            .mockImplementationOnce(
                fromV1Mock(
                    () => ({
                        details: { events: { allow_all_day: false } },
                    }),
                    ['id', 'name'],
                    'data',
                    'name',
                ),
            );

        await spectator.component.ngOnInit();
        await spectator.component.save();

        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                details: {
                    events: { allow_all_day: false },
                    edited_by: expect.any(Object),
                },
            }),
        });
    });

    it('should save settings via updateMetadata', async () => {
        await spectator.component.ngOnInit();
        await spectator.component.save();
        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'zone-1',
            body: expect.objectContaining({
                name: 'workplace_app',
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
                message: 'Successfully saved workplace app settings',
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

    it('should add legend item', () => {
        spectator.component.model.update((m) => ({
            ...m,
            explore: { ...m.explore, legend: [] },
        }));
        spectator.component.addLegend();
        const legend = spectator.component.model().explore.legend;
        expect(legend.length).toBe(1);
        expect(legend[0]).toEqual(['', '#1E88E5']);
    });

    it('should remove legend item', () => {
        spectator.component.model.update((m) => ({
            ...m,
            explore: {
                ...m.explore,
                legend: [
                    ['a', '#000'],
                    ['b', '#fff'],
                ],
            },
        }));
        spectator.component.removeLegend(0);
        expect(spectator.component.model().explore.legend.length).toBe(1);
    });

    it('should not remove legend item at invalid index', () => {
        spectator.component.model.update((m) => ({
            ...m,
            explore: { ...m.explore, legend: [['a', '#000']] },
        }));
        spectator.component.removeLegend(5);
        expect(spectator.component.model().explore.legend.length).toBe(1);
    });
});
