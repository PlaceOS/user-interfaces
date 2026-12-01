import { signal } from '@angular/core';
import { Router } from '@angular/router';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';

import { clearToasts, OrganisationService, toasts } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import { IconComponent } from '@placeos/components';
import { MockProvider } from 'ng-mocks';

import { CheckinStateService } from '../../app/checkin/checkin-state.service';
import { CheckoutComponent } from '../../app/checkin/checkout.component';

describe('CheckoutComponent', () => {
    let spectator: SpectatorRouting<CheckoutComponent>;
    const event = signal<unknown>({ id: 'booking-1' });
    const createComponent = createRoutingFactory({
        component: CheckoutComponent,
        detectChanges: false,
        declarations: [mockComponent(IconComponent)],
        providers: [
            {
                provide: CheckinStateService,
                useValue: {
                    event,
                    checkinGuest: vi.fn(async () => null),
                },
            },
            MockProvider(OrganisationService, {
                waitUntilInitialised: async () => null,
            }),
        ],
    });

    beforeEach(() => {
        // The state mock is shared, so clear calls from earlier tests
        vi.clearAllMocks();
        clearToasts();
        spectator = createComponent();
        event.set({
            id: 'booking-1',
        });
    });

    describe('ngOnInit', () => {
        it('redirects to checkout when there is no event', async () => {
            event.set(null);
            await spectator.component.ngOnInit();
            expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
                '/checkout',
            ]);
        });

        it('stays on the page when an event is present', async () => {
            await spectator.component.ngOnInit();
            expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
        });
    });

    describe('checkout', () => {
        it('checks out the guest and returns to welcome on success', async () => {
            const state = spectator.inject(CheckinStateService);
            await spectator.component.checkout();
            expect(state.checkinGuest).toHaveBeenCalledWith(false);
            expect(spectator.component.loading()).toBe(false);
            expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([
                '/welcome',
            ]);
            expect(toasts()).toContainEqual(
                expect.objectContaining({ type: 'success' }),
            );
        });

        it('does not navigate when checkout fails', async () => {
            const state = spectator.inject(CheckinStateService);
            state.checkinGuest.mockRejectedValueOnce(new Error('failed'));
            await spectator.component.checkout();
            expect(spectator.component.loading()).toBe(false);
            expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
            expect(toasts()).toHaveLength(0);
        });
    });

    describe('template interactions', () => {
        it('checks out the guest when the checkout button is clicked', async () => {
            await spectator.component.ngOnInit();
            spectator.detectChanges();
            await spectator.fixture.whenStable();
            // The first button is cancel
            spectator.click('button[btn]:not(.inverse)');
            expect(
                spectator.inject(CheckinStateService).checkinGuest,
            ).toHaveBeenCalledWith(false);
        });
    });
});
