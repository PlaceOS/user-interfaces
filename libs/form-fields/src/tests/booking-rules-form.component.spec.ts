import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';

import { OrganisationService, SettingsService } from '@placeos/common';
import { clearToasts, toasts } from 'libs/common/src/lib/notifications';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { BookingRulesFormComponent } from '../lib/booking-rules-form.component';
import { DateFieldComponent } from '../lib/date-field.component';
import { DurationFieldComponent } from '../lib/duration-field.component';
import { ItemListFieldComponent } from '../lib/item-list-field.component';

vi.mock('@placeos/ts-client', { spy: true });

import * as ts_client from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';

describe('BookingRulesFormComponent', () => {
    let spectator: Spectator<BookingRulesFormComponent>;
    const createComponent = createComponentFactory({
        component: BookingRulesFormComponent,
        declarations: [
            MockComponent(ItemListFieldComponent),
            MockComponent(DateFieldComponent),
            MockComponent(DurationFieldComponent),
            MockComponent(SettingsToggleComponent),
        ],
        providers: [
            MockProvider(OrganisationService, {
                active_building: signal(null),
                module: vi.fn(),
            }),
            MockProvider(SettingsService, {
                time_format_signal: signal('h:mm a'),
            }),
        ],
        imports: [FormFieldComponent, SelectComponent, OptionComponent],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(ts_client.zones.query).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        spectator = createComponent();
    });

    it('should populate the form and conditions from a ruleset input', () => {
        spectator.setInput('ruleset', {
            id: 'ruleset-1',
            zone: 'zone-1',
            name: 'My Rules',
            rules: { auto_approve: true, hidden: false },
            conditions: { groups: ['staff'], min_length: 30 },
        });
        spectator.detectChanges();

        expect(spectator.component.available_conditions()).toEqual([
            'groups',
            'min_length',
        ]);
        expect(spectator.component.form.getRawValue().name).toBe('My Rules');
        expect(spectator.component.form.getRawValue().zone).toBe('zone-1');
    });

    it('should not emit and should warn when the form is invalid', () => {
        const on_change = vi.fn();
        spectator.component.rulesetChange.subscribe(on_change);
        spectator.component.form.controls.name.setValue('');
        clearToasts();

        spectator.component.post();

        expect(on_change).not.toHaveBeenCalled();
        expect(toasts()).toEqual([expect.objectContaining({ type: 'error' })]);
        clearToasts();
    });

    it('should emit only the active conditions when posting a valid form', () => {
        const on_change = vi.fn();
        spectator.component.rulesetChange.subscribe(on_change);
        spectator.component.available_conditions.set(['groups']);
        spectator.component.form.patchValue({
            zone: 'zone-1',
            name: 'Valid Ruleset',
            conditions: { groups: ['a', 'a', 'b'] },
        });

        spectator.component.post();

        expect(on_change).toHaveBeenCalledTimes(1);
        const emitted = on_change.mock.calls[0][0];
        expect(Object.keys(emitted.conditions)).toEqual(['groups']);
        expect(emitted.conditions.groups).toEqual(['a', 'b']);
    });

    it('should order and clamp the between-hours condition', () => {
        spectator.component.setIsBetween(18, 6);
        expect(
            spectator.component.form.getRawValue().conditions.is_between,
        ).toEqual([18, 18.25]);
    });

    it('should allow midnight and keep the end within the day', () => {
        spectator.component.setIsBetween(0, 6);
        expect(
            spectator.component.form.getRawValue().conditions.is_between,
        ).toEqual([0, 6]);

        spectator.component.setIsBetween(23.75, 6);
        expect(
            spectator.component.form.getRawValue().conditions.is_between,
        ).toEqual([23.5, 23.75]);
    });

    it('should ignore incomplete between-hours values', () => {
        spectator.component.form.patchValue({
            conditions: { is_between: [8, 10] },
        });
        spectator.component.setIsBetween(undefined, 10);
        expect(
            spectator.component.form.getRawValue().conditions.is_between,
        ).toEqual([8, 10]);
    });

    it('should normalise a period to start and end of day', () => {
        const start = new Date(2026, 5, 10, 15, 0).valueOf();
        const end = new Date(2026, 5, 12, 9, 0).valueOf();
        spectator.component.setIsPeriod(start, end);
        expect(
            spectator.component.form.getRawValue().conditions.is_period,
        ).toEqual([
            new Date(2026, 5, 10).valueOf(),
            new Date(2026, 5, 12, 23, 59, 59, 999).valueOf(),
        ]);
    });

    it('should make a period that ends before it starts a single day', () => {
        spectator.component.setIsPeriod(
            new Date(2026, 5, 12, 9).valueOf(),
            new Date(2026, 5, 10, 15).valueOf(),
        );
        expect(
            spectator.component.form.getRawValue().conditions.is_period,
        ).toEqual([
            new Date(2026, 5, 12).valueOf(),
            new Date(2026, 5, 12, 23, 59, 59, 999).valueOf(),
        ]);
    });

    it('should emit the ruleset each time the save input toggles', () => {
        const on_change = vi.fn();
        spectator.component.rulesetChange.subscribe(on_change);
        spectator.component.form.patchValue({ name: 'Valid Ruleset' });

        // The first binding of the input does not save
        spectator.setInput('save', false);
        expect(on_change).not.toHaveBeenCalled();
        spectator.setInput('save', true);
        spectator.setInput('save', false);

        expect(on_change).toHaveBeenCalledTimes(2);
        expect(on_change).toHaveBeenLastCalledWith(
            expect.objectContaining({ name: 'Valid Ruleset' }),
        );
    });
});
