import { inject, Injector, signal } from '@angular/core';
import { ComponentFixtureAutoDetect } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { CateringOrderStateService } from '@placeos/catering';
import { setNotifyOutlet, SettingsService } from '@placeos/common';
import { EventFormService, generateEventForm } from '@placeos/events';
import { MockComponent, MockProvider } from 'ng-mocks';

import { MeetingFormDetailsComponent } from 'libs/events/src/lib/meeting-form-details.component';
import { EventBookModalComponent } from '../../app/day-view/event-book-modal.component';

describe('EventBookModalComponent', () => {
    let spectator: SpectatorRouting<EventBookModalComponent>;
    const settings_values: Record<string, any> = {};
    const charge_codes = signal<string[]>([]);
    const available_menu = signal<unknown[]>([]);
    let post_form: unknown;
    let new_form: unknown;

    const createComponent = createRoutingFactory({
        component: EventBookModalComponent,
        shallow: true,
        detectChanges: false,
        declarations: [MockComponent(MeetingFormDetailsComponent)],
        providers: [
            { provide: ComponentFixtureAutoDetect, useValue: false },
            MockProvider(MAT_DIALOG_DATA, { event: undefined }),
            MockProvider(MatDialogRef, { close: vi.fn() }),
            MockProvider(SettingsService, {
                get: vi.fn((key: string) => settings_values[key]),
                signal: vi.fn((key: string, default_value?: unknown) =>
                    signal(
                        key in settings_values
                            ? settings_values[key]
                            : default_value,
                    ),
                ),
            }),
            MockProvider(CateringOrderStateService, {
                charge_codes,
                available_menu,
            } as any),
            {
                provide: EventFormService,
                useFactory: () => {
                    const { model, form } = generateEventForm(
                        undefined,
                        undefined,
                        inject(Injector),
                    );
                    post_form = vi.fn(async () => ({ id: 'evt-1' }));
                    new_form = vi.fn();
                    return {
                        model,
                        form,
                        can_notify_new_attendees_only: signal(false),
                        notify_new_attendees_only: signal(false),
                        is_multiday: false,
                        newForm: new_form,
                        postForm: post_form,
                    };
                },
            },
        ],
    });

    beforeEach(() => {
        for (const key of Object.keys(settings_values))
            delete settings_values[key];
        charge_codes.set([]);
        available_menu.set([]);
        spectator = createComponent();
    });

    afterEach(() => setNotifyOutlet(null, true));

    it('should initialise the form on load', () => {
        spectator.component.ngOnInit();
        expect(new_form).toHaveBeenCalled();
    });

    it('should show the notification option beside attendee edits', () => {
        (spectator.component.can_notify_new_attendees_only as any).set(true);
        spectator.detectChanges();
        expect(spectator.query('[name="notify-new-attendees-only"]')).toExist();
    });

    it('should flag catering availability from the available menu', () => {
        expect(spectator.component.has_catering()).toBe(false);
        available_menu.set([{ id: 'item-1' }]);
        expect(spectator.component.has_catering()).toBe(true);
    });

    it('should flag charge code availability and filter them', () => {
        expect(spectator.component.has_codes()).toBe(false);
        charge_codes.set(['ALPHA', 'BETA']);
        expect(spectator.component.has_codes()).toBe(true);
        spectator.component.code_filter.set('al');
        expect(spectator.component.filtered_codes()).toEqual(['ALPHA']);
    });

    it('should sum the capacity of selected resources', () => {
        spectator.component.model.update((m) => ({
            ...m,
            resources: [{ capacity: 4 }, { capacity: 6 }],
        }));
        expect(spectator.component.total_capacity).toBe(10);
    });

    it('should post the form and close the dialog on save', async () => {
        spectator.component.model.update((m) => ({
            ...m,
            host: 'host@b.com',
        }));
        const emit = vi.spyOn(spectator.component.event, 'emit');
        await spectator.component.save();
        expect(post_form).toHaveBeenCalled();
        expect(emit).toHaveBeenCalledWith(
            expect.objectContaining({ reason: 'done' }),
        );
        expect(spectator.inject(MatDialogRef).close).toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });

    it('should show a save error and keep the dialog open', async () => {
        const snackbar = {
            open: vi.fn(() => ({
                dismiss: vi.fn(),
                onAction: () => ({ subscribe: vi.fn() }),
            })),
        };
        setNotifyOutlet(snackbar as any, true);
        // The service rejects validation failures with a string
        const error = 'External attendees require a space to be booked';
        (post_form as any).mockRejectedValueOnce(error);
        const close = vi.mocked(spectator.inject(MatDialogRef).close);
        close.mockClear();
        const emit = vi.spyOn(spectator.component.event, 'emit');
        await expect(spectator.component.save()).resolves.toBeUndefined();
        expect(snackbar.open).toHaveBeenCalledWith(
            error,
            'OK',
            expect.objectContaining({ panelClass: ['error'] }),
        );
        expect(emit).not.toHaveBeenCalled();
        expect(close).not.toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });
});
