import { signal } from '@angular/core';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { BookingFormService } from '@placeos/bookings';
import { clearToasts, OrganisationService, toasts } from '@placeos/common';
import { BottomSheet } from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';
import { of } from 'rxjs';
import { BookLockerFlowFormComponent } from '../../../app/book/locker-flow/locker-flow-form.component';
import { LockerFormDetailsComponent } from '../../../app/book/locker-flow/locker-form-details.component';

describe('BookLockerFlowFormComponent', () => {
    let spectator: SpectatorRouting<BookLockerFlowFormComponent>;
    let model: ReturnType<typeof signal<Record<string, unknown>>>;
    let form_valid: boolean;
    let after_dismissed_value: unknown;
    let sheet_open: any;
    let show_close: ReturnType<typeof signal<boolean>>;

    const createComponent = createRoutingFactory({
        component: BookLockerFlowFormComponent,
        detectChanges: false,
        declarations: [MockComponent(LockerFormDetailsComponent)],
        providers: [
            MockProvider(OrganisationService, {
                building: { id: 'bld-1' },
                waitUntilInitialised: vi.fn(() => Promise.resolve()),
                active_levels: signal([{ id: 'lvl-1' }]),
                levelsForBuilding: vi.fn(() => []),
            } as any),
            MockProvider(Router, { navigate: vi.fn() }),
        ],
    });

    beforeEach(() => {
        clearToasts();
        model = signal<Record<string, unknown>>({
            id: '',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
        });
        form_valid = true;
        after_dismissed_value = true;
        show_close = signal(false);
        sheet_open = vi.fn(() => ({
            componentInstance: { show_close },
            closed: of(after_dismissed_value),
        }));
        spectator = createComponent({
            providers: [
                MockProvider(BookingFormService, {
                    form: () => ({
                        valid: () => form_valid,
                        markAsTouched: vi.fn(),
                    }),
                    model,
                    setView: vi.fn(),
                } as any),
                MockProvider(BottomSheet, { open: sheet_open }),
            ],
        });
    });

    afterEach(() => clearToasts());

    it('should open the confirm sheet when the form is valid', () => {
        spectator.component.viewConfirm();
        expect(sheet_open).toHaveBeenCalled();
        expect(show_close()).toBe(true);
        expect(toasts()).toHaveLength(0);
    });

    it('should block confirmation and notify when the form is invalid', () => {
        form_valid = false;
        spectator.component.viewConfirm();
        expect(toasts().length).toBeGreaterThan(0);
        expect(sheet_open).not.toHaveBeenCalled();
    });

    it('should navigate to success and set the view after dismissal with a value', () => {
        spectator.component.viewConfirm();
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
            '/book',
            'locker',
            'success',
        ]);
        expect(
            spectator.inject(BookingFormService).setView,
        ).toHaveBeenCalledWith('success');
    });

    it('should not navigate when the sheet is dismissed without a value', () => {
        after_dismissed_value = undefined;
        spectator.component.viewConfirm();
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
    });
});
