import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { SettingsService } from '@placeos/common';
import { createSettingsServiceMock } from '@placeos/common/tests';
import { addDays, startOfDay } from 'date-fns';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { DurationFieldComponent } from 'libs/form-fields/src/lib/duration-field.component';
import { MockComponent, MockProvider } from 'ng-mocks';

import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import {
    CateringOrderSelectFilters,
    CateringOrderStateService,
} from '../../lib/catering-order-modal/catering-order-state.service';
import { CateringItemFiltersComponent } from '../../lib/catering-select-modal/catering-item-filters.component';

describe('CateringItemFiltersComponent', () => {
    let spectator: Spectator<CateringItemFiltersComponent>;
    const base_date = startOfDay(new Date('2026-06-15T00:00:00')).valueOf();
    const filters = signal<CateringOrderSelectFilters>({
        date: base_date,
        duration: 120,
        search: '',
        tags: [],
        categories: [],
    });
    const setFilters = vi.fn((f: Partial<CateringOrderSelectFilters>) =>
        filters.set({ ...filters(), ...f }),
    );
    const getFilters = vi.fn(() => ({ ...filters() }));
    const categories = signal<string[]>(['Drinks', 'Snacks']);
    const caterers = signal<string[]>(['Cafe']);
    const settings = createSettingsServiceMock();

    const createComponent = createComponentFactory({
        component: CateringItemFiltersComponent,
        declarations: [
            MockComponent(IconComponent),
            MockComponent(SettingsToggleComponent),
            MockComponent(DurationFieldComponent),
        ],
        providers: [
            MockProvider(CateringOrderStateService, {
                filters,
                setFilters,
                getFilters,
                categories,
                caterers,
            }),
            MockProvider(SettingsService, settings),
        ],
        imports: [
            FormsModule,
            FormFieldComponent,
            SelectComponent,
            OptionComponent,
            TooltipDirective,
        ],
    });

    beforeEach(() => {
        filters.set({
            date: base_date,
            duration: 120,
            search: '',
            tags: [],
            categories: [],
        });
        setFilters.mockClear();
        getFilters.mockClear();
        settings.get.mockImplementation(() => undefined);
        spectator = createComponent();
    });

    it('should add a category when toggled on', () => {
        spectator.component.toggleCategory('Drinks');
        expect(setFilters).toHaveBeenCalledWith({ categories: ['Drinks'] });
    });

    it('should remove a category when toggled off', () => {
        filters.set({ ...filters(), categories: ['Drinks'] });
        spectator.component.toggleCategory('Drinks');
        expect(setFilters).toHaveBeenLastCalledWith({ categories: [] });
    });

    it('should add and remove tags', () => {
        spectator.component.toggleTag('Vegan');
        expect(setFilters).toHaveBeenLastCalledWith({ tags: ['Vegan'] });
        filters.set({ ...filters(), tags: ['Vegan'] });
        spectator.component.toggleTag('Vegan');
        expect(setFilters).toHaveBeenLastCalledWith({ tags: [] });
    });

    it('should not compute day options for events within a single day', () => {
        expect(spectator.component.day_options()).toEqual([]);
    });

    it('should offer each day of a multi-day event', () => {
        filters.set({ ...filters(), duration: 36 * 60 });
        spectator.component.ngOnInit();
        expect(spectator.component.day_options()).toEqual([
            { id: 0, value: base_date },
            { id: 1, value: addDays(base_date, 1).valueOf() },
        ]);
    });

    it('should compute the start of the selected offset day', () => {
        spectator.component.offset_day.set(2);
        expect(spectator.component.start_of_date()).toBe(
            startOfDay(addDays(base_date, 2)).valueOf(),
        );
    });

    it('should only apply the minimum offset on the first day', () => {
        settings.get.mockImplementation((key: string) =>
            key === 'app.catering.min_offset' ? 15 : undefined,
        );
        spectator.component.ngOnInit();
        expect(spectator.component.min_offset()).toBe(15);
        spectator.component.offset_day.set(1);
        expect(spectator.component.min_offset()).toBe(0);
    });

    it('should end delivery the end offset before the event ends', () => {
        settings.get.mockImplementation((key: string) =>
            key === 'app.catering.end_offset' ? 30 : undefined,
        );
        spectator.component.ngOnInit();
        expect(spectator.component.max_offset()).toBe(90);

        // Short events still allow 15 minutes
        filters.set({ ...filters(), duration: 30 });
        spectator.component.ngOnInit();
        expect(spectator.component.max_offset()).toBe(15);
    });
});
