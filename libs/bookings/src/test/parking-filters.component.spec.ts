import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Spectator, createComponentFactory } from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import { createSettingsServiceMock } from '@placeos/common/tests';
import { MockComponent, MockPipe } from 'ng-mocks';
import type { Mock } from 'vitest';

import { SettingsService } from '@placeos/common';
import { BuildingPipe } from 'libs/components/src/lib/building.pipe';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { DateFieldComponent } from 'libs/form-fields/src/lib/date-field.component';
import { DurationFieldComponent } from 'libs/form-fields/src/lib/duration-field.component';
import { TimeFieldComponent } from 'libs/form-fields/src/lib/time-field.component';
import { BookingFormService } from '../lib/booking-form.service';
import { ParkingFiltersComponent } from '../lib/parking-select-modal/parking-filters.component';

describe('ParkingFiltersComponent', () => {
    let spectator: Spectator<ParkingFiltersComponent>;
    const options = signal<unknown>({
        zone_id: 'lvl-a',
        show_fav: false,
        features: [],
    });
    const features = signal<string[]>(['EV', 'Accessible']);
    const model = signal<unknown>({
        date: new Date(2026, 5, 15, 9, 0, 0, 0).valueOf(),
        duration: 120,
        all_day: false,
    });
    const setOptions = vi.fn();
    const setFeature = vi.fn();
    const state_mock = {
        options,
        features,
        model,
        form: { date: () => ({ disabled: () => false }) },
        setOptions,
        setFeature,
    };

    const levels = [
        {
            id: 'lvl-b',
            parent_id: 'bld-1',
            display_name: 'B',
            name: 'B',
            tags: ['parking'],
        },
        {
            id: 'lvl-a',
            parent_id: 'bld-1',
            display_name: 'A',
            name: 'A',
            tags: ['parking'],
        },
        {
            id: 'lvl-c',
            parent_id: 'bld-1',
            display_name: 'C',
            name: 'C',
            tags: ['desks'],
        },
    ];
    const org_mock = {
        active_buildings: signal([
            { id: 'bld-1', display_name: 'Building One', name: 'bld-1' },
            { id: 'bld-2', display_name: 'Building Two', name: 'bld-2' },
        ]),
        active_building: signal({
            id: 'bld-1',
            display_name: 'Building One',
            name: 'bld-1',
        }),
        region_list: signal([
            { id: 'reg-1', display_name: 'Region One', name: 'reg-1' },
        ]),
        active_region: signal({
            id: 'reg-1',
            display_name: 'Region One',
            name: 'reg-1',
        }),
        levelsForRegion: vi.fn(() => levels),
        levelsForBuilding: vi.fn(() => levels),
        building: null as unknown,
        region: null as unknown,
    };

    const createComponent = createComponentFactory({
        component: ParkingFiltersComponent,
        providers: [
            { provide: BookingFormService, useValue: state_mock },
            { provide: OrganisationService, useValue: org_mock },
            // A new mock for each test, so a setting does not leak to the next test
            {
                provide: SettingsService,
                useFactory: () => createSettingsServiceMock(),
            },
        ],
        declarations: [
            MockComponent(SettingsToggleComponent),
            MockComponent(DateFieldComponent),
            MockComponent(TimeFieldComponent),
            MockComponent(DurationFieldComponent),
            MockPipe(TranslatePipe, (v) => v),
            MockPipe(BuildingPipe, (v) => ({ display_name: v }) as any),
        ],
        imports: [
            FormsModule,
            MockComponent(FormFieldComponent),
            MockComponent(SelectComponent),
            MockComponent(OptionComponent),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        org_mock.building = null;
        org_mock.region = null;
        options.set({ zone_id: 'lvl-a', show_fav: false, features: [] });
        features.set(['EV', 'Accessible']);
        spectator = createComponent();
    });

    it('should show the building selector when there are multiple buildings', () => {
        expect(spectator.query('app-select[name="building"]')).toExist();
        expect(spectator.query('app-select[name="region"]')).not.toExist();
    });

    it('should show the region selector when regions are used', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((key: string) =>
            key === 'app.use_region' ? true : undefined,
        );
        spectator.detectChanges();
        expect(spectator.query('app-select[name="region"]')).toExist();
        expect(spectator.query('app-select[name="building"]')).not.toExist();

        spectator.triggerEventHandler(
            'app-select[name="region"]',
            'ngModelChange',
            { id: 'reg-2' },
        );
        expect(org_mock.region).toEqual({ id: 'reg-2' });
    });

    it('should set the active building from the building selector', () => {
        spectator.triggerEventHandler(
            'app-select[name="building"]',
            'ngModelChange',
            { id: 'bld-2' },
        );
        expect(org_mock.building).toEqual({ id: 'bld-2' });
    });

    it('should set the feature of the checkbox that changes', () => {
        spectator.click('input[aria-label="Accessible"]');
        expect(setFeature).toHaveBeenCalledWith('Accessible', true);
    });

    it('should show the level selector by default', () => {
        expect(spectator.query('app-select[name="location"]')).toExist();
    });

    it('should only list parking levels sorted by building and name', () => {
        const result = spectator.component.levels();
        expect(result.map((_) => _.id)).toEqual(['lvl-a', 'lvl-b']);
    });

    it('should render favourites and feature sections by default', () => {
        expect(spectator.query('section[favs]')).toExist();
        expect(spectator.query('section[features]')).toExist();
        expect(
            spectator.queryAll('section[features] input[type=checkbox]').length,
        ).toBe(2);
    });

    it('should hide level, favourite and feature sections when levels are hidden', () => {
        spectator.setInput('hide_levels', true);
        spectator.detectChanges();
        expect(spectator.query('app-select[name="location"]')).not.toExist();
        expect(spectator.query('section[favs]')).not.toExist();
        expect(spectator.query('section[features]')).not.toExist();
    });

    it('should only show the apply button when it can close', () => {
        expect(
            spectator.query('button[name="apply-parking-filters"]'),
        ).not.toExist();
        spectator.component.can_close.set(true);
        spectator.detectChanges();
        expect(
            spectator.query('button[name="apply-parking-filters"]'),
        ).toExist();
    });

    it('should let an explicit parking all-day value override the bookings value', () => {
        const settings = spectator.inject(SettingsService);
        const values: Record<string, boolean> = {
            'app.bookings.allow_all_day': true,
        };
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.allow_all_day()).toBe(true);
        values['app.parking.allow_all_day'] = false;
        (settings.get as Mock).mockImplementation((key: string) => values[key]);
        expect(spectator.component.allow_all_day()).toBe(false);
    });
});

describe('ParkingFiltersComponent timezone', () => {
    let spectator: Spectator<ParkingFiltersComponent>;
    // The real settings service caches setting signals, as on a building switch
    const createComponent = createComponentFactory({
        component: ParkingFiltersComponent,
        providers: [
            { provide: BookingFormService, useValue: {} },
            {
                provide: OrganisationService,
                useValue: { building: { timezone: 'Australia/Sydney' } },
            },
        ],
        overrideComponents: [
            [ParkingFiltersComponent, { set: { template: '' } }],
        ],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should use the bookings value after the parking value becomes unset', () => {
        const settings = spectator.inject(SettingsService);
        settings.setOverrides([
            {
                parking: { use_building_timezone: false },
                bookings: { use_building_timezone: true },
            },
        ]);
        expect(spectator.component.timezone()).toBe('');
        settings.setOverrides([{ bookings: { use_building_timezone: true } }]);
        expect(spectator.component.timezone()).toBe('Australia/Sydney');
    });
});
