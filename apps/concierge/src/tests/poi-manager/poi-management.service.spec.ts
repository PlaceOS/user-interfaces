import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { clearToasts, OrganisationService, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { NEVER, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import * as ts_client_mod from '@placeos/ts-client';
import { fromV1Mock, mockReply } from '@placeos/ts-client/compat';
import {
    POIManagementService,
    PointOfInterest,
} from '../../app/poi-manager/poi-management.service';
import { POIModalComponent } from '../../app/poi-manager/poi-modal.component';

vi.mock('@placeos/ts-client', { spy: true });

describe('POIManagementService', () => {
    let spectator: SpectatorService<POIManagementService>;
    let dialog_open: any;
    let active_building: any;

    const organisation_service: any = {
        organisation: { id: 'org-1' },
        levelsForBuilding: vi.fn(() => [{ id: 'lvl-1' }, { id: 'lvl-2' }]),
        get building() {
            return active_building();
        },
    };

    const createService = createServiceFactory({
        service: POIManagementService,
        providers: [
            MockProvider(OrganisationService, organisation_service),
            MockProvider(Dialog, {}),
        ],
    });

    beforeEach(() => {
        active_building = signal({ id: 'bld-1' });
        organisation_service.active_building = active_building;
        dialog_open = vi.fn(() => ({ closed: of(true) }));
        vi.clearAllMocks();
        clearToasts();
        (ts_client_mod.metadata.show as any).mockImplementation(
            fromV1Mock(
                () => ({
                    details: {},
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        (ts_client_mod.metadata.update as any).mockResolvedValue(
            mockReply({
                id: 'meta-1',
            }),
        );
        spectator = createService();
        (spectator.inject(Dialog) as any).open = dialog_open;
    });

    afterEach(() => clearToasts());

    const confirmRef = (reason: string) => {
        const close = vi.fn();
        dialog_open.mockReturnValue({
            componentInstance: { event: NEVER, loading: { set: vi.fn() } },
            closed: of({ reason }),
            close,
        });
        return close;
    };

    it('should load points of interest for the active building levels', async () => {
        (ts_client_mod.metadata.show as any).mockImplementation(
            fromV1Mock(
                () => ({
                    details: {
                        'lvl-1': [
                            { id: 'poi-1', name: 'Foyer', level_id: 'lvl-1' },
                        ],
                        'lvl-2': [
                            { id: 'poi-2', name: 'Cafe', level_id: 'lvl-2' },
                        ],
                    },
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );

        spectator = createService();
        TestBed.flushEffects();
        await new Promise((r) => setTimeout(r, 5));

        expect(spectator.service.filtered_features()).toHaveLength(2);
        expect(spectator.service.filtered_features()[0].id).toBe('poi-1');
    });

    it('should filter features by the search string', async () => {
        (ts_client_mod.metadata.show as any).mockImplementation(
            fromV1Mock(
                () => ({
                    details: {
                        'lvl-1': [
                            { id: 'poi-1', name: 'Foyer', level_id: 'lvl-1' },
                            { id: 'poi-2', name: 'Cafe', level_id: 'lvl-1' },
                        ],
                    },
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );

        spectator = createService();
        TestBed.flushEffects();
        await new Promise((r) => setTimeout(r, 5));

        spectator.service.setSearchString('caf');
        expect(spectator.service.filtered_features()).toEqual([
            expect.objectContaining({ id: 'poi-2' }),
        ]);
    });

    it('should open the POI modal when editing', () => {
        const poi = { id: 'poi-1', name: 'Foyer' } as PointOfInterest;
        spectator.service.editPointOfInterest(poi);
        expect(dialog_open).toHaveBeenCalledWith(POIModalComponent, {
            data: poi,
        });
    });

    it('should remove a point of interest from every level in the metadata', async () => {
        confirmRef('done');
        (ts_client_mod.metadata.show as any).mockImplementation(
            fromV1Mock(
                () => ({
                    details: {
                        'lvl-1': [{ id: 'poi-1' }, { id: 'poi-2' }],
                        'lvl-2': [{ id: 'poi-1' }],
                    },
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );

        await spectator.service.removePointOfInterest({
            id: 'poi-1',
            name: 'Foyer',
        } as PointOfInterest);

        expect(ts_client_mod.metadata.update).toHaveBeenCalledWith({
            id: 'org-1',
            body: expect.objectContaining({
                name: 'points-of-interest',
                details: {
                    'lvl-1': [{ id: 'poi-2' }],
                    'lvl-2': [],
                },
            }),
        });
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success' }),
        );
    });

    it('should not modify metadata when removal is cancelled', async () => {
        confirmRef('cancel');

        await spectator.service.removePointOfInterest({
            id: 'poi-1',
            name: 'Foyer',
        } as PointOfInterest);

        expect(ts_client_mod.metadata.update).not.toHaveBeenCalled();
    });
});
