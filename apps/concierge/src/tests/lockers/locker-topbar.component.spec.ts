import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { OrganisationService, SettingsService } from '@placeos/common';
import { MockComponent, MockProvider } from 'ng-mocks';

import { Dialog } from '@angular/cdk/dialog';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { LockerStateService } from '../../app/lockers/locker-state.service';
import { LockersTopbarComponent } from '../../app/lockers/locker-topbar.component';
import { SearchbarComponent } from '../../app/ui/searchbar.component';

describe('LockersTopbarComponent', () => {
    let spectator: SpectatorRouting<LockersTopbarComponent>;

    const createComponent = createRoutingFactory({
        component: LockersTopbarComponent,
        declarations: [
            MockComponent(SearchbarComponent),
            MockComponent(DateOptionsComponent),
        ],
        providers: [
            MockProvider(LockerStateService, {
                levels: signal([]),
                bookable_levels: signal([]),
                filters: signal({}),
                search: signal(''),
                setFilters: vi.fn(),
                setSearch: vi.fn(),
                editLockerBank: vi.fn(),
                releaseAllLockers: vi.fn(),
            }),
            MockProvider(OrganisationService, {
                initialised: signal(true),
                active_settings_ready: signal(true),
                active_region: signal(null),
                active_building: signal({ id: 'bld-1', timezone: 'UTC' }),
                levelWithID: vi.fn(),
                buildings: [],
                building: { id: 'bld-1', timezone: 'UTC' },
                region: null,
            } as any),
            MockProvider(SettingsService, {
                get: vi.fn(() => false),
            } as any),
            MockProvider(Dialog, {
                open: vi.fn(),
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
        spectator = createComponent();
    });

    it('should be ready as soon as the building settings are', async () => {
        vi.useFakeTimers();
        try {
            void spectator.component.ngOnInit();
            // Only microtasks run, so a fixed wait would never end
            await vi.advanceTimersByTimeAsync(0);
            expect((spectator.component as any)._ready()).toBe(true);
        } finally {
            vi.useRealTimers();
        }
    });

    it('should clear search when switching locker views', () => {
        spectator.component.zones.set(['lvl-1']);
        (spectator.component as any)._previous_path = 'manage';
        Object.defineProperty(spectator.component, 'path', {
            value: () => 'events',
            configurable: true,
        });

        (spectator.component as any)._updatePath();

        expect(
            spectator.inject(LockerStateService).setSearch,
        ).toHaveBeenCalledWith('');
        expect(spectator.component.zones()).toEqual([]);
    });
});
