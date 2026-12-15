import { inject, Injector, signal } from '@angular/core';
import { createComponentFactory } from '@ngneat/spectator/vitest';
import { BookingFormService, generateBookingForm } from '@placeos/bookings';
import { clearToasts, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DeskBookModalComponent } from '../../app/desks/desk-book-modal.component';

describe('DeskBookModalComponent', () => {
    const newForm = vi.fn();
    const postForm = vi.fn(async (): Promise<unknown> => null);
    const createComponent = createComponentFactory({
        component: DeskBookModalComponent,
        shallow: true,
        providers: [
            { provide: DIALOG_DATA, useValue: { date: 1900000000000 } },
            {
                provide: BookingFormService,
                useFactory: () => {
                    const ref = generateBookingForm(
                        undefined,
                        inject(Injector),
                    );
                    return {
                        model: ref.model,
                        form: ref.form,
                        newForm,
                        options: signal({ type: 'desk' }),
                        postForm,
                    };
                },
            },
            MockProvider(DialogRef, { close: vi.fn() }),
        ],
    });

    beforeEach(() => {
        newForm.mockClear();
        postForm.mockReset();
        clearToasts();
    });

    afterEach(() => clearToasts());

    it('should initialise a desk booking form', () => {
        createComponent();

        expect(newForm).toHaveBeenCalledWith(
            'desk',
            expect.objectContaining({ date: 1900000000000 }),
        );
    });

    it('should show invalid fields without rejecting or closing', async () => {
        postForm.mockRejectedValue('Some fields are invalid. [Desk]');
        const spectator = createComponent();
        const dialog_ref = spectator.inject(DialogRef);

        await expect(spectator.component.save()).resolves.toBeUndefined();

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Some fields are invalid. [Desk]',
            }),
        );
        expect(dialog_ref.close).not.toHaveBeenCalled();
        expect(spectator.component.loading()).toBe(false);
    });
});
