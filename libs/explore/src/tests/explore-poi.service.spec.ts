import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { createServiceFactory, SpectatorService } from '@ngneat/spectator';
import { OrganisationService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { ExplorePointOfInterestModalComponent } from '../lib/explore-poi-modal.component';
import {
    ExplorePointOfInterestService,
    loadPointsOfInterest,
} from '../lib/explore-poi.service';
import { ExploreStateService } from '../lib/explore-state.service';

vi.mock('@placeos/ts-client', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock } from '@placeos/ts-client/compat';

describe('ExplorePointOfInterestService', () => {
    let spectator: SpectatorService<ExplorePointOfInterestService>;
    const createService = createServiceFactory({
        service: ExplorePointOfInterestService,
        providers: [
            MockProvider(ExploreStateService, {
                level: signal({ id: 'lvl-1' }) as any,
                setActions: vi.fn(),
                setFeatures: vi.fn(),
            }),
            MockProvider(OrganisationService, {
                organisation: { id: 'org-1' } as any,
                building: { id: 'bld-1' } as any,
                active_building: signal({ id: 'bld-1' }) as any,
                levelsForBuilding: vi.fn(() => [
                    { id: 'lvl-1' },
                    { id: 'lvl-2' },
                ]) as any,
            }),
            MockProvider(Dialog, { open: vi.fn() }),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {},
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        spectator = createService();
    });

    it('should share one request between concurrent loads', async () => {
        vi.mocked(ts_client.metadata.show).mockClear();
        await Promise.all([
            loadPointsOfInterest('org-2'),
            loadPointsOfInterest('org-2'),
        ]);
        expect(ts_client.metadata.show).toHaveBeenCalledTimes(1);
        await loadPointsOfInterest('org-2');
        expect(ts_client.metadata.show).toHaveBeenCalledTimes(2);
    });

    it('should register features and actions for valid points of interest', () => {
        const state = spectator.inject(ExploreStateService);
        const list = [
            {
                location: 'poi-1',
                name: 'Kitchen',
                zone_id: 'lvl-1',
                extra_details: [{ label: 'Info', value: 'Text' }],
            },
        ];
        (spectator.service as any)._updateMapDetails(list);
        // 4 actions per item (mousedown, touchstart, mouseup, touchend)
        expect(state.setActions).toHaveBeenCalledWith(
            'poi',
            expect.arrayContaining([
                expect.objectContaining({ id: 'poi-1', action: 'mousedown' }),
                expect.objectContaining({ id: 'poi-1', action: 'touchstart' }),
                expect.objectContaining({ id: 'poi-1', action: 'mouseup' }),
                expect.objectContaining({ id: 'poi-1', action: 'touchend' }),
            ]),
        );
        const [, actions] = vi.mocked(state.setActions).mock.calls[0];
        expect(actions.length).toBe(4);
        const [, features] = vi.mocked(state.setFeatures).mock.calls[0];
        expect(features.length).toBe(1);
        expect(features[0].location).toBe('poi-1');
    });

    it('should skip points of interest without a location', () => {
        const state = spectator.inject(ExploreStateService);
        (spectator.service as any)._updateMapDetails([
            { name: 'No location', extra_details: [{ label: 'a' }] },
        ]);
        const [, actions] = vi.mocked(state.setActions).mock.calls[0];
        const [, features] = vi.mocked(state.setFeatures).mock.calls[0];
        expect(actions.length).toBe(0);
        expect(features.length).toBe(0);
    });

    it('should skip points of interest without any details, image or media', () => {
        const state = spectator.inject(ExploreStateService);
        (spectator.service as any)._updateMapDetails([
            { location: 'poi-1', name: 'Empty' },
        ]);
        const [, actions] = vi.mocked(state.setActions).mock.calls[0];
        const [, features] = vi.mocked(state.setFeatures).mock.calls[0];
        expect(actions.length).toBe(0);
        expect(features.length).toBe(0);
    });

    it('should include points of interest with only an image', () => {
        const state = spectator.inject(ExploreStateService);
        (spectator.service as any)._updateMapDetails([
            { location: 'poi-1', name: 'Photo', image: 'http://img' },
        ]);
        const [, features] = vi.mocked(state.setFeatures).mock.calls[0];
        expect(features.length).toBe(1);
    });

    it('should open the modal via viewDetails', () => {
        const dialog = spectator.inject(Dialog);
        const item = { location: 'poi-1', name: 'Kitchen' } as any;
        spectator.service.viewDetails(item);
        expect(dialog.open).toHaveBeenCalledWith(
            ExplorePointOfInterestModalComponent,
            { data: { ...item, directions: true } },
        );
    });

    it('should open the modal when the mouseup action fires', () => {
        const dialog = spectator.inject(Dialog);
        const state = spectator.inject(ExploreStateService);
        const item = {
            location: 'poi-1',
            name: 'Kitchen',
            extra_details: [{ label: 'Info' }],
        };
        (spectator.service as any)._updateMapDetails([item]);
        const [, actions] = vi.mocked(state.setActions).mock.calls[0];
        const mouseup = actions.find((_) => _.action === 'mouseup');
        mouseup.callback(new Event('mouseup'));
        expect(dialog.open).toHaveBeenCalledWith(
            ExplorePointOfInterestModalComponent,
            { data: { ...item, directions: true } },
        );
    });

    it('should show the loaded points of interest of the active level only', async () => {
        const state = spectator.inject(ExploreStateService);
        const poi = (location: string) => ({ location, image: 'http://img' });
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {
                            'lvl-1': [poi('poi-1')],
                            'lvl-2': [poi('poi-2')],
                            // Levels outside the building are left out
                            'lvl-9': [poi('poi-9')],
                        },
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );

        await vi.waitFor(() => {
            TestBed.tick();
            const [, features] = vi.mocked(state.setFeatures).mock.calls.at(-1);
            expect(features.map((_) => _.location)).toEqual(['poi-1']);
        });
        expect(ts_client.metadata.show).toHaveBeenCalledWith({
            id: 'org-1',
            name: 'points-of-interest',
        });
    });

    it('should not open the modal when the press is held down', () => {
        vi.useFakeTimers();
        const dialog = spectator.inject(Dialog);
        const state = spectator.inject(ExploreStateService);
        (spectator.service as any)._updateMapDetails([
            { location: 'poi-1', image: 'http://img' },
        ]);
        const [, actions] = vi.mocked(state.setActions).mock.calls[0];
        const fire = (name: string) =>
            actions.find((_) => _.action === name).callback(new Event(name));

        fire('mousedown');
        vi.advanceTimersByTime(300);
        fire('mouseup');

        expect(dialog.open).not.toHaveBeenCalled();
        vi.useRealTimers();
    });
});
