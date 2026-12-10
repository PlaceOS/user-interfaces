import { DialogRef } from '@angular/cdk/dialog';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { User } from '@placeos/common';
import {
    PaymentDriverMethod,
    PaymentProduct,
    PaymentQuote,
    PaymentsService,
} from '@placeos/payments';
import { MockProvider } from 'ng-mocks';

import { InvoiceCreateModalComponent } from '../../app/payments/invoice-create-modal.component';

function product(id: string): PaymentProduct {
    return {
        id,
        name: `Product ${id}`,
        description: '',
        active: true,
        resource_type: 'desk',
        resource_ids: [],
        zone_ids: [],
        unit: 'day',
        unit_amount: 2000,
        currency: 'AUD',
        created_at: 1_800_000_000,
        updated_at: 1_800_000_000,
    };
}

const quote = (total: number): PaymentQuote => ({
    currency: 'AUD',
    items: [],
    subtotal: total,
    tax: 0,
    total,
});

describe('InvoiceCreateModalComponent', () => {
    let spectator: Spectator<InvoiceCreateModalComponent>;
    const call =
        vi.fn<
            (
                method: PaymentDriverMethod,
                ...args: unknown[]
            ) => Promise<unknown>
        >();

    const createComponent = createComponentFactory({
        component: InvoiceCreateModalComponent,
        providers: [
            MockProvider(PaymentsService, {
                call: call as unknown as PaymentsService['call'],
            }),
            MockProvider(DialogRef, { close: vi.fn(), disableClose: false }),
        ],
        // The template needs the user search field, so test the class only
        detectChanges: false,
    });

    /** Calls to the driver `method`, as their arguments */
    const callsTo = (method: PaymentDriverMethod) =>
        call.mock.calls.filter(([name]) => name === method).map(([, a]) => a);

    beforeEach(async () => {
        vi.useFakeTimers();
        call.mockReset();
        call.mockImplementation(async (method) => {
            if (method === 'list_products') return [product('p1')];
            if (method === 'quote') return quote(5000);
            return undefined;
        });
        spectator = createComponent();
        vi.mocked(spectator.inject(DialogRef).close).mockClear();
        await spectator.component.ngOnInit();
    });

    afterEach(() => vi.useRealTimers());

    it('should invoice only rows with a product and a positive quantity', () => {
        const modal = spectator.component;
        modal.updateRow(0, { product_id: 'p1', quantity: 2.7 });
        modal.addRow();
        modal.updateRow(1, { product_id: 'p1', quantity: 0 });
        modal.addRow();
        modal.updateRow(2, { product_id: 'unknown', quantity: 1 });

        expect(modal.items()).toEqual([
            { resource_type: 'desk', product_id: 'p1', quantity: 2 },
        ]);
    });

    it('should allow a save only after the driver prices the current items', async () => {
        const modal = spectator.component;
        modal.user.set(new User({ email: 'jane@x.com', name: 'Jane' }));
        modal.updateRow(0, { product_id: 'p1', quantity: 1 });
        await vi.advanceTimersByTimeAsync(200);
        modal.updateRow(0, { quantity: 4 });
        await vi.advanceTimersByTimeAsync(200);
        expect(callsTo('quote')).toEqual([]);
        expect(modal.valid()).toBe(false);

        // One quote for the items after the user stops editing
        await vi.advanceTimersByTimeAsync(100);
        expect(callsTo('quote')).toEqual([
            [{ resource_type: 'desk', product_id: 'p1', quantity: 4 }],
        ]);
        expect(modal.valid()).toBe(true);

        // A change clears the old total until the new quote loads
        modal.updateRow(0, { quantity: 3 });
        expect(modal.quote()).toBeNull();
        expect(modal.valid()).toBe(false);
    });

    it('should not allow a save when the total is zero', async () => {
        call.mockImplementation(async (method) =>
            method === 'quote' ? quote(0) : [product('p1')],
        );
        const modal = spectator.component;
        modal.user.set(new User({ email: 'jane@x.com', name: 'Jane' }));
        modal.updateRow(0, { product_id: 'p1', quantity: 1 });

        await vi.advanceTimersByTimeAsync(300);

        expect(modal.quote()?.total).toBe(0);
        expect(modal.valid()).toBe(false);
    });

    it('should skip a quote that loads after the items changed', async () => {
        let resolveQuote: (value: PaymentQuote) => void = () => undefined;
        call.mockImplementation((method) =>
            method === 'quote'
                ? new Promise((resolve) => (resolveQuote = resolve))
                : Promise.resolve([product('p1')]),
        );
        const modal = spectator.component;
        modal.updateRow(0, { product_id: 'p1', quantity: 1 });
        await vi.advanceTimersByTimeAsync(300);
        expect(callsTo('quote')).toHaveLength(1);

        modal.updateRow(0, { quantity: 2 });
        resolveQuote(quote(2000));
        await vi.advanceTimersByTimeAsync(0);

        expect(modal.quote()).toBeNull();
    });

    it('should save a draft invoice for the user and close', async () => {
        const modal = spectator.component;
        modal.user.set(new User({ email: 'jane@x.com', name: 'Jane' }));
        modal.updateRow(0, { product_id: 'p1', quantity: 2 });
        modal.due_days.set(7.5);
        modal.memo.set('March desks');
        modal.send.set(false);
        await vi.advanceTimersByTimeAsync(300);

        await modal.save();

        expect(callsTo('create_invoice')).toEqual([
            {
                user_email: 'jane@x.com',
                user_name: 'Jane',
                items: [
                    { resource_type: 'desk', product_id: 'p1', quantity: 2 },
                ],
                memo: 'March desks',
                due_days: 7,
                send: false,
            },
        ]);
        expect(spectator.inject(DialogRef).close).toHaveBeenCalledWith(true);
    });

    it('should stay open so the user can try again when the invoice fails', async () => {
        const modal = spectator.component;
        modal.user.set(new User({ email: 'jane@x.com', name: 'Jane' }));
        modal.updateRow(0, { product_id: 'p1', quantity: 1 });
        await vi.advanceTimersByTimeAsync(300);
        call.mockRejectedValueOnce(new Error('Card declined'));

        await modal.save();

        expect(callsTo('create_invoice')).toHaveLength(1);
        const ref = spectator.inject(DialogRef);
        expect(ref.close).not.toHaveBeenCalled();
        expect(ref.disableClose).toBe(false);
        expect(modal.saving()).toBe(false);
    });
});
