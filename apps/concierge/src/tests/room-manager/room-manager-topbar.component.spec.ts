import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { OrganisationService, SettingsService } from '@placeos/common';
import { MockComponent, MockProvider } from 'ng-mocks';
import { of, timer } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
} from '@placeos/components';
import { RoomManagementService } from '../../app/room-manager/room-management.service';
import { RoomManagerTopbarComponent } from '../../app/room-manager/room-manager-topbar.component';
import { BookingRulesModalComponent } from '../../app/ui/booking-rules-modal.component';
import { SearchbarComponent } from '../../app/ui/searchbar.component';

describe('RoomManagerTopbarComponent', () => {
    let spectator: SpectatorRouting<RoomManagerTopbarComponent>;
    let settings_map: Record<string, any>;

    const createComponent = createRoutingFactory({
        component: RoomManagerTopbarComponent,
        declarations: [MockComponent(SearchbarComponent)],
        providers: [
            MockProvider(RoomManagementService, {
                options: signal({}),
                setFilters: vi.fn(),
                setSearchString: vi.fn(),
                editRoom: vi.fn(),
            }),
            MockProvider(OrganisationService, {
                active_building: signal({ id: 'bld-1' }),
                active_region: signal({ id: 'region-1' }),
                levelsForBuilding: vi.fn(() => [{ id: 'lvl-1' }]),
                levelsForRegion: vi.fn(() => []),
                waitUntilInitialised: vi.fn(() => Promise.resolve()),
                building: { id: 'bld-1' },
                region: { id: 'region-1' },
            } as any),
            MockProvider(SettingsService, {
                get: (name: string) => settings_map[name],
            }),
            MockProvider(Dialog, {
                open: vi.fn(() => ({ closed: of() }) as any),
            }),
        ],
        imports: [
            FormFieldComponent,
            SelectComponent,
            OptionComponent,
            FormsModule,
        ],
    });

    beforeEach(() => {
        settings_map = { 'app.use_region': false };
        spectator = createComponent();
    });

    it('should open a new room modal', () => {
        spectator.component.newRoom();
        expect(
            spectator.inject(RoomManagementService).editRoom,
        ).toHaveBeenCalledWith();
    });

    it('should apply zone_ids from the query params once initialised', async () => {
        spectator.setRouteQueryParam('zone_ids', 'lvl-1,lvl-2');
        spectator.detectChanges();
        await timer(5).toPromise();
        expect(
            spectator.inject(RoomManagementService).setFilters,
        ).toHaveBeenCalledWith({ zones: ['lvl-1', 'lvl-2'] });
    });

    it('should open the booking rules modal for rooms', () => {
        spectator.component.manageRestrictions();
        expect(spectator.inject(Dialog).open).toHaveBeenCalledWith(
            BookingRulesModalComponent,
            { data: { type: 'room' } },
        );
    });

    it('should list building levels when regions are disabled', () => {
        expect(spectator.component.levels()).toEqual([{ id: 'lvl-1' }]);
        expect(
            spectator.inject(OrganisationService).levelsForBuilding,
        ).toHaveBeenCalled();
    });
});
