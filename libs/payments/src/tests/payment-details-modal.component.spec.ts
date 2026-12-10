import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockProvider } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { setCurrentUser, StaffUser } from '@placeos/common';
import { clearToasts, toasts } from 'libs/common/src/lib/notifications';
import {
    PaymentDetailsData,
    PaymentDetailsModalComponent,
} from '../lib/payment-details-modal.component';
import { PaymentStatusComponent } from '../lib/payment-status.component';
import type { Invoice, Payment, PaymentCapability } from '../lib/payment.types';
import { PaymentsService } from '../lib/payments.service';

describe('PaymentDetailsModalComponent', () => {
    let spectator: Spectator<PaymentDetailsModalComponent>;
    let data: PaymentDetailsData;
    /** Responses of the driver by method name */
    let driver: Record<
        string,
        ReturnType<typeof vi.fn<(...args: unknown[]) => unknown>>
    >;
    const privileged = signal(true);
    const capabilities: PaymentCapability[] = ['invoices'];
    const capture = vi.fn();
    const complete_payment = vi.fn();
    const open_window = vi.fn();

    const payment = (changes: Partial<Payment> = {}) =>
        ({
            id: 'pay-1',
            status: 'succeeded',
            amount: 2500,
            amount_refunded: 0,
            currency: 'AUD',
            description: 'Desk 1',
            items: [],
            user_email: 'payer@test.com',
            user_name: 'Payer',
            created_at: 0,
            ...changes,
        }) as Payment;
    const invoice = (status: Invoice['status']) =>
        ({ id: 'inv-1', number: '', status, created_at: 0 }) as Invoice;

    const createComponent = createComponentFactory({
        component: PaymentDetailsModalComponent,
        providers: [
            { provide: DIALOG_DATA, useFactory: () => data },
            { provide: DialogRef, useValue: { disableClose: false } },
            MockProvider(PaymentsService, {
                privileged,
                hasCapability: (capability: PaymentCapability) =>
                    capabilities.includes(capability),
                call: ((method: string, ...args: unknown[]) =>
                    Promise.resolve(
                        driver[method](...args),
                    )) as unknown as PaymentsService['call'],
                capture: capture as unknown as PaymentsService['capture'],
                completePayment:
                    complete_payment as unknown as PaymentsService['completePayment'],
                openWindow:
                    open_window as unknown as PaymentsService['openWindow'],
            }),
        ],
        detectChanges: false,
    });

    beforeEach(() => {
        setCurrentUser(
            new StaffUser({ email: 'staff@test.com', name: 'Staff' }),
        );
        privileged.set(true);
        capabilities.splice(0, capabilities.length, 'invoices');
        capture.mockReset();
        complete_payment.mockReset();
        open_window.mockReset();
        clearToasts();
        driver = { list_invoices: vi.fn(() => ({ items: [] })) };
    });

    it('keeps a failed refund fixed for a retry, and loads the payment before a new refund', async () => {
        capabilities.push('refunds');
        data = { payment: payment() };
        const partly_refunded = payment({
            status: 'partially_refunded',
            amount_refunded: 500,
        });
        driver.refund_payment = vi
            .fn()
            .mockRejectedValueOnce('Timeout')
            .mockRejectedValueOnce('Timeout')
            .mockReturnValue(partly_refunded);
        driver.get_payment = vi.fn(() => partly_refunded);
        spectator = createComponent();
        spectator.detectChanges();
        const settle = async () => {
            await new Promise((resolve) => setTimeout(resolve));
            spectator.detectChanges();
        };
        const submit = async () => {
            spectator.click('button[name="submit-refund"]');
            await settle();
        };
        const amountInput = () =>
            spectator.query<HTMLInputElement>('input[type="number"]');

        spectator.click('button[name="refund"]');
        await settle();
        await submit();
        await settle();
        expect(amountInput()?.disabled).toBe(true);
        await submit();
        // Staff go back, then start a new refund
        spectator.component.view.set('details');
        spectator.detectChanges();
        // A double click loads the payment once
        spectator.click('button[name="refund"]');
        void spectator.component.openRefund();
        await settle();
        await settle();
        expect(driver.get_payment).toHaveBeenCalledTimes(1);
        expect(driver.get_payment).toHaveBeenCalledWith('pay-1');
        expect(amountInput()?.disabled).toBe(false);
        await submit();

        const ids = driver.refund_payment.mock.calls.map((args) => args[3]);
        expect(ids[0]).toEqual(expect.any(String));
        expect(ids[1]).toBe(ids[0]);
        expect(ids[2]).not.toBe(ids[0]);
    });

    it('lets staff take an authorized payment for the event of the row', async () => {
        const reference = { type: 'event' as const, id: 'event-1' };
        data = {
            payment: payment({ status: 'authorized' }),
            reference,
            exclude_resource_ids: ['room-2'],
        };
        capture.mockResolvedValue(payment({ reference }));
        spectator = createComponent();
        spectator.detectChanges();

        spectator.click('button[name="capture-payment"]');
        await spectator.fixture.whenStable();

        expect(capture).toHaveBeenCalledWith(data.payment, reference, [
            'room-2',
        ]);
        expect(spectator.component.payment().status).toBe('succeeded');
    });

    it.each([
        ['without the booking of the row', { status: 'authorized' }, false],
        ['for a payment that has a reference', { status: 'authorized' }, true],
        ['for a payment that is not authorized', { status: 'pending' }, true],
    ] as const)('does not offer to take a payment %s', (_, changes, row) => {
        const reference = { type: 'booking' as const, id: 'booking-1' };
        data = {
            payment: payment({
                ...changes,
                reference:
                    row && changes.status === 'authorized'
                        ? reference
                        : undefined,
            }),
            reference: row ? reference : undefined,
        };
        spectator = createComponent();
        spectator.detectChanges();
        expect(spectator.query('button[name="capture-payment"]')).toBeFalsy();
    });

    it('sends the same invoice again when the send fails, with no new request', async () => {
        data = { payment: payment() };
        driver.request_invoice = vi.fn(() => invoice('requested'));
        driver.send_invoice = vi
            .fn()
            .mockRejectedValueOnce('Mail error')
            .mockReturnValue(invoice('open'));
        spectator = createComponent();
        spectator.detectChanges();
        await spectator.fixture.whenStable();

        // Staff bill the payer of the payment
        expect(spectator.component.billing_name()).toBe('Payer');
        spectator.component.billing_email.set('billing@test.com');
        await spectator.component.requestInvoice();
        spectator.detectChanges();
        spectator.click('button[name="send-invoice"]');
        await spectator.fixture.whenStable();

        expect(driver.request_invoice).toHaveBeenCalledTimes(1);
        expect(driver.send_invoice.mock.calls).toEqual([
            ['inv-1', 'billing@test.com'],
            // `null` keeps the billing address of the invoice
            ['inv-1', null],
        ]);
        expect(spectator.component.invoice()?.status).toBe('open');
    });
    it.each([
        ['offers a refund to privileged users', true, ['refunds'], {}, true],
        [
            'does not offer a refund to users that are not privileged',
            false,
            ['refunds'],
            {},
            false,
        ],
        [
            'does not offer a refund without the refunds capability',
            true,
            [],
            {},
            false,
        ],
        [
            'does not offer a refund for a payment that is refunded in full',
            true,
            ['refunds'],
            { status: 'partially_refunded', amount_refunded: 2500 },
            false,
        ],
        [
            'does not offer a refund for a payment that is not taken',
            true,
            ['refunds'],
            { status: 'authorized' },
            false,
        ],
    ] as const)('%s', (_, is_privileged, extra, changes, shown) => {
        privileged.set(is_privileged);
        capabilities.push(...extra);
        data = { payment: payment(changes) };
        spectator = createComponent();
        spectator.detectChanges();
        expect(!!spectator.query('button[name="refund"]')).toBe(shown);
    });

    it('refunds the amount in the minor unit, up to the amount that is not refunded', async () => {
        capabilities.push('refunds');
        // 20.00 AUD is not refunded yet
        data = {
            payment: payment({
                status: 'partially_refunded',
                amount_refunded: 500,
            }),
        };
        driver.refund_payment = vi.fn(() =>
            payment({ status: 'partially_refunded', amount_refunded: 1225 }),
        );
        spectator = createComponent();
        spectator.detectChanges();
        spectator.click('button[name="refund"]');
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        const submit = () =>
            spectator.query<HTMLButtonElement>('button[name="submit-refund"]');

        for (const amount of ['20.01', '0']) {
            spectator.typeInElement(amount, 'input[type="number"]');
            spectator.detectChanges();
            expect(submit()?.disabled).toBe(true);
        }
        // The full amount that is not refunded yet
        spectator.typeInElement('20', 'input[type="number"]');
        spectator.detectChanges();
        expect(submit()?.disabled).toBe(false);
        spectator.typeInElement('7.25', 'input[type="number"]');
        spectator.detectChanges();
        spectator.click(submit()!);
        await spectator.fixture.whenStable();

        expect(driver.refund_payment).toHaveBeenCalledWith(
            'pay-1',
            725,
            '',
            expect.any(String),
        );
        expect(spectator.component.payment().amount_refunded).toBe(1225);
    });

    it('requests an invoice for a user that is not privileged, and does not send it', async () => {
        privileged.set(false);
        setCurrentUser(
            new StaffUser({ email: 'payer@test.com', name: 'Pat Payer' }),
        );
        data = { payment: payment() };
        driver.request_invoice = vi.fn(() => invoice('requested'));
        driver.send_invoice = vi.fn();
        spectator = createComponent();
        spectator.detectChanges();
        await spectator.fixture.whenStable();

        spectator.click('button[name="request-invoice"]');
        spectator.detectChanges();
        // The payer gets the name of their profile
        expect(spectator.component.billing_name()).toBe('Pat Payer');
        spectator.click('button[name="submit-invoice"]');
        await spectator.fixture.whenStable();
        spectator.detectChanges();

        expect(driver.request_invoice).toHaveBeenCalledWith(
            'pay-1',
            expect.objectContaining({
                name: 'Pat Payer',
                email: 'payer@test.com',
            }),
        );
        expect(driver.send_invoice).not.toHaveBeenCalled();
        expect(spectator.query('button[name="send-invoice"]')).toBeFalsy();
    });

    it.each([
        ['offers the payer to complete their open payment', {}, true],
        [
            'offers the payer to complete a payment that needs an action',
            { status: 'requires_action' },
            true,
        ],
        [
            'does not offer to complete a payment of another user',
            { user_email: 'other@test.com' },
            false,
        ],
        [
            'does not offer to complete a payment with no reference',
            { reference: undefined },
            false,
        ],
        [
            'does not offer to complete a payment that is authorized',
            { status: 'authorized' },
            false,
        ],
    ] as const)('%s', (_, changes, shown) => {
        setCurrentUser(new StaffUser({ email: 'payer@test.com' }));
        data = {
            payment: payment({
                status: 'pending',
                reference: { type: 'booking', id: 'booking-1' },
                ...changes,
            }),
        };
        spectator = createComponent();
        spectator.detectChanges();
        expect(!!spectator.query('button[name="complete-payment"]')).toBe(
            shown,
        );
    });

    it('completes an open payment in a payment window and shows the result', async () => {
        setCurrentUser(new StaffUser({ email: 'payer@test.com' }));
        const reference = { type: 'booking' as const, id: 'booking-1' };
        data = { payment: payment({ status: 'pending', reference }) };
        const window_ref = {} as Window;
        open_window.mockReturnValue(window_ref);
        complete_payment.mockResolvedValue(
            payment({ status: 'succeeded', reference }),
        );
        spectator = createComponent();
        spectator.detectChanges();

        spectator.click('button[name="complete-payment"]');
        await spectator.fixture.whenStable();

        spectator.detectChanges();

        expect(complete_payment).toHaveBeenCalledWith(data.payment, window_ref);
        expect(spectator.query(PaymentStatusComponent)?.status()).toBe(
            'succeeded',
        );
    });

    it('shows the error and keeps the payment when an action fails', async () => {
        const reference = { type: 'booking' as const, id: 'booking-1' };
        data = { payment: payment({ status: 'authorized' }), reference };
        capture.mockRejectedValue('Authorization expired');
        spectator = createComponent();
        spectator.detectChanges();

        spectator.click('button[name="capture-payment"]');
        await spectator.fixture.whenStable();
        // The error toast shows after the rejection settles
        await new Promise((resolve) => setTimeout(resolve));

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'Authorization expired',
            }),
        );
        expect(spectator.component.payment()).toBe(data.payment);
        expect(spectator.component.loading()).toBe('');
    });
});
