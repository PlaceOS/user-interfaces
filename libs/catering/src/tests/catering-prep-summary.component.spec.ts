import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    CateringOrder,
    clearToasts,
    OrganisationService,
    SettingsService,
    toasts,
} from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { CateringOrdersService } from '../lib/catering-orders.service';
import { CateringPrepSummaryComponent } from '../lib/catering-prep-summary.component';

describe('CateringPrepSummaryComponent', () => {
    let spectator: Spectator<CateringPrepSummaryComponent>;
    const updateStatus = vi.fn();
    const createComponent = createComponentFactory({
        component: CateringPrepSummaryComponent,
        providers: [
            MockProvider(CateringOrdersService, {
                matching: signal<CateringOrder[]>([]),
                updateStatus,
            }),
            MockProvider(OrganisationService, { levelWithID: vi.fn() }),
            MockProvider(SettingsService, {
                time_format_signal: signal('h:mm a'),
            }),
        ],
    });

    beforeEach(() => {
        updateStatus.mockReset();
        clearToasts();
        spectator = createComponent();
    });

    it('should try every order in a run and show an error if one fails', async () => {
        const orders = ['1', '2'].map((id) => new CateringOrder({ id }));
        updateStatus
            .mockRejectedValueOnce(new Error('offline'))
            .mockResolvedValueOnce(undefined);

        await spectator.component.markDelivered(orders);

        expect(updateStatus.mock.calls).toEqual([
            [orders[0], 'delivered'],
            [orders[1], 'delivered'],
        ]);
        expect(toasts()).toEqual([
            expect.objectContaining({
                message: 'CATERING.ORDERS_STATUS_ERROR',
            }),
        ]);
    });

    it('should show success when every order in a run is delivered', async () => {
        updateStatus.mockResolvedValue(undefined);

        await spectator.component.markDelivered([new CateringOrder()]);

        expect(toasts()[0]).toEqual(
            expect.objectContaining({
                message: 'CATERING.DELIVERY_RUN_DELIVERED',
            }),
        );
    });
});
