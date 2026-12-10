import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import {
    CateringOrder,
    clearToasts,
    PushNotificationService,
    toasts,
} from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { Subject } from 'rxjs';

import { CateringOrderAlertsService } from '../lib/catering-order-alerts.service';
import { OrderChanges } from '../lib/catering-order-tools';
import { CateringOrdersService } from '../lib/catering-orders.service';

describe('CateringOrderAlertsService', () => {
    let spectator: SpectatorService<CateringOrderAlertsService>;
    const order_changes = new Subject<OrderChanges>();
    const createService = createServiceFactory({
        service: CateringOrderAlertsService,
        providers: [
            MockProvider(CateringOrdersService, { order_changes }),
            MockProvider(PushNotificationService, {
                notify: vi.fn(),
                requestPermission: vi.fn().mockResolvedValue(true),
            }),
        ],
    });
    const changes = { added: [new CateringOrder()], cancelled: [] };
    const setHidden = (hidden: boolean) => {
        Object.defineProperty(document, 'hidden', {
            configurable: true,
            get: () => hidden,
        });
        document.dispatchEvent(new Event('visibilitychange'));
    };

    beforeEach(() => {
        localStorage.removeItem('PLACEOS.catering.alerts');
        document.title = 'Catering';
        clearToasts();
        spectator = createService();
        vi.mocked(spectator.inject(PushNotificationService).notify).mockClear();
    });

    afterEach(() => {
        setHidden(false);
    });

    it('should stay quiet when alerts are off', () => {
        order_changes.next(changes);
        expect(toasts()).toEqual([]);
    });

    it('should count unseen changes in the tab title while hidden', async () => {
        await spectator.service.setEnabled(true);
        setHidden(true);

        order_changes.next(changes);
        order_changes.next(changes);

        expect(toasts().length).toBeGreaterThan(0);
        expect(document.title).toBe('(2) Catering');
        expect(
            spectator.inject(PushNotificationService).notify,
        ).toHaveBeenCalled();

        setHidden(false);
        expect(document.title).toBe('Catering');
    });

    it('should only show a message while the tab is visible', async () => {
        await spectator.service.setEnabled(true);

        order_changes.next({
            added: [new CateringOrder()],
            cancelled: [new CateringOrder()],
        });

        expect(toasts()).toEqual([
            expect.objectContaining({
                message: 'CATERING.ALERT_NEW CATERING.ALERT_CANCELLED',
                action: 'OK',
            }),
        ]);
        expect(
            spectator.inject(PushNotificationService).notify,
        ).not.toHaveBeenCalled();
        expect(document.title).toBe('Catering');
    });

    it('should remember the setting on this device', async () => {
        expect(spectator.service.enabled()).toBe(false);
        await spectator.service.setEnabled(true);

        // A new page load makes a new service, which reads the setting
        const next = TestBed.runInInjectionContext(
            () => new CateringOrderAlertsService(),
        );
        try {
            expect(next.enabled()).toBe(true);
        } finally {
            next.ngOnDestroy();
        }
    });
});
