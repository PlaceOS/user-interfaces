import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
    SpectatorRouting,
    createRoutingFactory,
} from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';

import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { MockProvider } from 'ng-mocks';
import { ExploreMapControlComponent } from '../lib/explore-map-control.component';
import { ExploreStateService } from '../lib/explore-state.service';

describe('ExploreMapControlComponent', () => {
    let spectator: SpectatorRouting<ExploreMapControlComponent>;
    const createComponent = createRoutingFactory({
        component: ExploreMapControlComponent,
        providers: [
            MockProvider(OrganisationService, {
                initialised: signal(true),
                active_buildings: signal([]),
                active_building: signal(null),
                active_levels: signal([]),
            }),
            MockProvider(ExploreStateService, {
                level: signal(null),
                setLevel: vi.fn(),
                setFeatures: vi.fn(),
            }),
            MockProvider(Router, { navigate: vi.fn() }),
        ],
        imports: [
            FormFieldComponent,
            SelectComponent,
            OptionComponent,
            FormsModule,
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should show dropdowns for buildings and levels', () => {
        expect('[buildings]').not.toExist();
        expect('[levels]').not.toExist();
        const buildings =
            spectator.inject(OrganisationService).active_buildings;
        const levels = spectator.inject(OrganisationService).active_levels;
        (levels as any).set([
            { id: 'lvl-1', name: 'Level 1' },
            { id: 'lvl-2', name: 'Level 2' },
        ]);
        spectator.detectChanges();
        expect('[buildings]').not.toExist();
        expect('[levels]').toExist();
        (buildings as any).set([
            { id: 'bld-1', name: 'Building 1' },
            { id: 'bld-2', name: 'Building 2' },
        ]);
        spectator.detectChanges();
        expect('[buildings]').toExist();
        expect('[levels]').toExist();
    });

    it('should allow switching buildings', () => {
        const buildings =
            spectator.inject(OrganisationService).active_buildings;
        (buildings as any).set([
            { id: 'bld-1', name: 'Building 1' },
            { id: 'bld-2', name: 'Building 2' },
        ]);
        (spectator.inject(OrganisationService).active_building as any).set({
            id: 'bld-1',
            name: 'Building 1',
        });
        spectator.detectChanges();
        expect('[buildings]').toExist();
        spectator.click('[buildings] app-select');
        spectator.detectChanges();
        spectator.click(document.querySelectorAll('app-option')[1]);
        expect(spectator.inject(OrganisationService).building).toEqual({
            id: 'bld-2',
            name: 'Building 2',
        });
    });

    it('should allow switching levels', async () => {
        const levels = spectator.inject(OrganisationService).active_levels;
        (levels as any).set([
            { id: 'lvl-1', name: 'Level 1' },
            { id: 'lvl-2', name: 'Level 2' },
        ]);
        spectator.detectChanges();
        expect('[levels]').toExist();
        const spy = vi.spyOn(spectator.component, 'setLevel');
        spectator.click('[levels] app-select');
        spectator.detectChanges();
        spectator.click(document.querySelector('app-option'));
        expect(spy).toHaveBeenCalledWith({ id: 'lvl-1', name: 'Level 1' });
        await new Promise((resolve) => setTimeout(resolve, 300));
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith([], {
            relativeTo: spectator.inject(ActivatedRoute),
            queryParams: { zone: 'lvl-1' },
        });
    });

    it('should handle routing changes', () => {
        const state = spectator.inject(ExploreStateService);
        expect(state.setLevel).not.toHaveBeenCalled();
        spectator.setRouteQueryParam('zone', 'lvl-1');
        spectator.detectChanges();
        expect(state.setLevel).toHaveBeenCalledWith('lvl-1');
    });
});
