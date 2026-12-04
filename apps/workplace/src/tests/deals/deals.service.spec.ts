import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

vi.mock('@placeos/ts-client', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';
import { DealDetailsModalComponent } from '../../app/deals/deal-details-modal.component';
import { DealsService } from '../../app/deals/deals.service';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('DealsService', () => {
    let spectator: SpectatorService<DealsService>;
    const active_building = signal<unknown>(null);
    const createService = createServiceFactory({
        service: DealsService,
        providers: [
            MockProvider(Dialog, { open: vi.fn() }),
            MockProvider(OrganisationService, {
                active_building,
            } as any),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        active_building.set(null);
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: [],
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        spectator = createService();
    });

    it('should clear deals and not query metadata without an active building', () => {
        TestBed.flushEffects();

        expect(ts_client.metadata.show).not.toHaveBeenCalled();
        expect(spectator.service.deals()).toEqual([]);
    });

    it('should load deals metadata for the active building', async () => {
        const deals = [{ id: 'a', name: 'Deal A' }];
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: deals,
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        active_building.set({ id: 'bld-1' });

        TestBed.flushEffects();
        await wait(10);

        expect(ts_client.metadata.show).toHaveBeenCalledWith(
            { id: 'bld-1', name: 'deals-n-offers' },
            { signal: expect.any(AbortSignal) },
        );
        expect(spectator.service.deals()).toEqual(deals);
        expect(spectator.service.loading()).toBe(false);
    });

    it('should fall back to an empty list when metadata is not an array', async () => {
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: null,
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        active_building.set({ id: 'bld-1' });

        TestBed.flushEffects();
        await wait(10);

        expect(spectator.service.deals()).toEqual([]);
    });

    it('should end the load with no deals when the building has no deals metadata', async () => {
        // The reply has no entry for the name
        vi.mocked(ts_client.metadata.show).mockResolvedValue(
            mockReply({}) as never,
        );
        active_building.set({ id: 'bld-1' });

        TestBed.flushEffects();
        await wait(10);

        expect(spectator.service.deals()).toEqual([]);
        expect(spectator.service.failed()).toBe(false);
        expect(spectator.service.loading()).toBe(false);
    });

    it('should flag a failed load and clear the flag when a reload succeeds', async () => {
        vi.mocked(ts_client.metadata.show).mockRejectedValueOnce(
            new Error('nope'),
        );
        active_building.set({ id: 'bld-1' });

        TestBed.flushEffects();
        await wait(10);

        expect(spectator.service.deals()).toEqual([]);
        expect(spectator.service.failed()).toBe(true);
        expect(spectator.service.loading()).toBe(false);

        const deals = [{ id: 'a', name: 'Deal A' }];
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: deals,
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        spectator.service.reload();
        TestBed.flushEffects();
        await wait(10);

        expect(spectator.service.failed()).toBe(false);
        expect(spectator.service.deals()).toEqual(deals);
    });

    it('should not show the deals of a building that is no longer active', async () => {
        let resolveOld: (value: unknown) => void = () => undefined;
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                ((id: string) =>
                    id === 'bld-old'
                        ? new Promise((resolve) => (resolveOld = resolve))
                        : Promise.resolve({ details: [{ id: 'new' }] })) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        active_building.set({ id: 'bld-old' });
        TestBed.flushEffects();
        active_building.set({ id: 'bld-new' });
        TestBed.flushEffects();
        await wait(10);

        resolveOld({ details: [{ id: 'old' }] });
        await wait(10);

        expect(spectator.service.deals()).toEqual([{ id: 'new' }]);
        expect(spectator.service.loading()).toBe(false);
    });

    it('should open the details modal with the deal as data when viewing', () => {
        const dialog = spectator.inject(Dialog);
        const deal: any = { id: 'x', name: 'View me' };

        spectator.service.viewDeal(deal);

        expect(dialog.open).toHaveBeenCalledWith(DealDetailsModalComponent, {
            data: deal,
        });
    });
});
