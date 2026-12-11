import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import {
    PaymentDriverMethod,
    PaymentProduct,
    PaymentsService,
} from '@placeos/payments';
import { MockProvider } from 'ng-mocks';

import { ProductModalComponent } from '../../app/payments/product-modal.component';

describe('ProductModalComponent', () => {
    let spectator: Spectator<ProductModalComponent>;
    const call =
        vi.fn<
            (
                method: PaymentDriverMethod,
                ...args: unknown[]
            ) => Promise<unknown>
        >();

    const createComponent = createComponentFactory({
        component: ProductModalComponent,
        providers: [
            MockProvider(PaymentsService, {
                call: call as unknown as PaymentsService['call'],
                currency: signal('AUD'),
            } as Partial<PaymentsService>),
            MockProvider(OrganisationService, {
                buildings: [],
                levels: [],
            } as Partial<OrganisationService>),
            MockProvider(DialogRef, { close: vi.fn(), disableClose: false }),
        ],
        detectChanges: false,
    });

    /** The product that each save sends to the driver */
    const saved = () =>
        call.mock.calls
            .filter(([method]) => method === 'save_product')
            .map(([, input]) => input);

    const setup = (product: PaymentProduct | null = null) => {
        spectator = createComponent({
            providers: [{ provide: DIALOG_DATA, useValue: product }],
        });
        vi.mocked(spectator.inject(DialogRef).close).mockClear();
        return spectator.component;
    };

    beforeEach(() => {
        call.mockReset();
        // The driver gives the saved product with its own ID
        call.mockImplementation(async (_, input) => ({
            ...(input as object),
            id: 'prod-saved',
        }));
    });

    it('should save a new product with the price in minor units', async () => {
        const modal = setup();
        modal.name.set('  Hot desk  ');
        modal.price.set(12.5);
        modal.resource_ids.set('desk-1, , desk-2 ');

        await modal.save();

        expect(saved()).toEqual([
            expect.objectContaining({
                id: undefined,
                name: 'Hot desk',
                unit_amount: 1250,
                currency: 'AUD',
                resource_ids: ['desk-1', 'desk-2'],
            }),
        ]);
        expect(spectator.inject(DialogRef).close).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'prod-saved', name: 'Hot desk' }),
        );
    });

    it('should keep the ID and currency of a product it edits', async () => {
        const modal = setup({
            id: 'prod-1',
            name: 'Room hour',
            description: '',
            active: false,
            resource_type: 'room',
            resource_ids: ['room-1'],
            zone_ids: ['bld-1'],
            unit: 'hour',
            unit_amount: 500,
            currency: 'JPY',
            created_at: 1_800_000_000,
            updated_at: 1_800_000_000,
        });
        // JPY has no minor unit
        expect(modal.price()).toBe(500);
        modal.price.set(800);

        await modal.save();

        expect(saved()).toEqual([
            expect.objectContaining({
                id: 'prod-1',
                active: false,
                unit_amount: 800,
                currency: 'JPY',
                resource_ids: ['room-1'],
                zone_ids: ['bld-1'],
            }),
        ]);
    });

    it.each([
        ['a blank name', '  ', 10],
        ['no price', 'Hot desk', null],
        ['a negative price', 'Hot desk', -1],
    ])('should not save a product with %s', async (_, name, price) => {
        const modal = setup();
        modal.name.set(name);
        modal.price.set(price);

        await modal.save();

        expect(saved()).toEqual([]);
    });

    it('should stay open so the user can try again when the save fails', async () => {
        const modal = setup();
        modal.name.set('Hot desk');
        modal.price.set(10);
        call.mockRejectedValueOnce(new Error('Driver offline'));

        await modal.save();

        expect(saved()).toHaveLength(1);
        const ref = spectator.inject(DialogRef);
        expect(ref.close).not.toHaveBeenCalled();
        expect(ref.disableClose).toBe(false);
        expect(modal.saving()).toBe(false);
    });
});
