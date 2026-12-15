import { FormsModule, NgControl } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { toZonedTime } from 'date-fns-tz';
import { MockComponent, MockProvider } from 'ng-mocks';

import { getTimeInTimezone, getTimezoneOffsetInMinutes } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { DateFieldComponent } from '../lib/date-field.component';

describe('DateFieldComponent', () => {
    let spectator: Spectator<DateFieldComponent>;
    const reference_date = new Date('2026-04-12T12:00:00.000Z');
    const createComponent = createComponentFactory({
        component: DateFieldComponent,
        declarations: [
            MockComponent(IconComponent),
            mockComponent(CustomTooltipComponent),
        ],
        providers: [MockProvider(NgControl)],
        imports: [FormFieldComponent, FormsModule],
    });

    beforeEach(() => (spectator = createComponent()));

    const pickTimezoneBehindLocal = () => {
        const local_timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const local_offset = getTimezoneOffsetInMinutes(
            local_timezone,
            reference_date,
        );
        const supported_timezones = (Intl.supportedValuesOf?.(
            'timeZone',
        ) as string[]) || [
            'Pacific/Pago_Pago',
            'Pacific/Honolulu',
            'America/Adak',
            'America/Anchorage',
            'America/Los_Angeles',
            'America/New_York',
            'UTC',
        ];
        return supported_timezones
            .filter((timezone) => {
                try {
                    return (
                        getTimezoneOffsetInMinutes(timezone, reference_date) <
                        local_offset
                    );
                } catch {
                    return false;
                }
            })
            .sort(
                (left, right) =>
                    getTimezoneOffsetInMinutes(left, reference_date) -
                    getTimezoneOffsetInMinutes(right, reference_date),
            )[0];
    };

    const expectPreservedDateAndTime = (
        result: number,
        previous_date: number,
        selected_date: number,
        timezone: string,
    ) => {
        expect(getTimeInTimezone(result, timezone)).toEqual(
            getTimeInTimezone(previous_date, timezone),
        );
        const zoned_result = toZonedTime(result, timezone);
        const expected_date = new Date(selected_date);
        expect(zoned_result.getFullYear()).toEqual(expected_date.getFullYear());
        expect(zoned_result.getMonth()).toEqual(expected_date.getMonth());
        expect(zoned_result.getDate()).toEqual(expected_date.getDate());
    };

    it('should be able to be disabled', () => {
        expect('button').not.toBeDisabled();
        spectator.component.setDisabledState(true);
        spectator.detectChanges();
        expect('button').toBeDisabled();
    });

    it('should use a non-submit trigger button', () => {
        expect(spectator.query('button')).toHaveAttribute('type', 'button');
    });

    it('should show a date written by the form', () => {
        const date = new Date(2030, 3, 12, 10).valueOf();
        spectator.component.writeValue(date);
        spectator.detectChanges();
        expect(spectator.query('button')).toContainText('April 12, 2030');
    });

    it('shows the booking day in both the label and the calendar across timezones', () => {
        const date = Date.parse('2035-05-18T21:00:00Z');
        spectator.component.writeValue(date);
        for (const [timezone, day] of [
            ['Pacific/Auckland', 19],
            ['America/Los_Angeles', 18],
        ] as const) {
            spectator.setInput('timezone', timezone);
            expect(spectator.query('button')).toContainText(`May ${day}, 2035`);
            expect(
                new Date(spectator.component.calendar_date()).getDate(),
            ).toBe(day);
        }
    });

    it('should clear the selected date and tell the form', () => {
        const on_change = vi.fn();
        const on_touch = vi.fn();
        spectator.setInput('clear', true);
        spectator.component.registerOnChange(on_change);
        spectator.component.registerOnTouched(on_touch);
        spectator.component.writeValue(Date.now());
        spectator.detectChanges();

        spectator.click('button[icon]');
        spectator.detectChanges();

        expect(spectator.component.date()).toBeNull();
        expect(on_change).toHaveBeenCalledWith(null);
        expect(on_touch).toHaveBeenCalledWith(null);
        expect(spectator.query('button[icon]')).toBeDisabled();
    });

    it('allows the first and last local calendar days of a zoned date range', () => {
        spectator.setInput({
            timezone: 'America/Los_Angeles',
            from: Date.parse('2035-05-20T00:00:00Z'),
            to: Date.parse('2035-05-21T01:00:00Z'),
        });
        expect(spectator.component.calendar_from()).toBe(
            new Date(2035, 4, 19).valueOf(),
        );
        expect(spectator.component.calendar_until()).toBe(
            new Date(2035, 4, 20).valueOf(),
        );
    });

    it('clamps a late time on the last selectable day to the exact maximum', () => {
        const to = Date.parse('2035-05-21T01:00:00Z');
        const on_change = vi.fn();
        spectator.setInput({ timezone: 'America/Los_Angeles', to });
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(Date.parse('2035-05-20T03:00:00Z'));
        spectator.component.setValue(new Date(2035, 4, 20).valueOf());
        expect(on_change).toHaveBeenCalledWith(to);
        expect(spectator.component.date()).toBe(to);
    });

    it('starts the calendar at the first valid instant when Santiago skips midnight', () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        try {
            vi.setSystemTime(Date.parse('2027-09-05T16:00:00Z'));
            spectator = createComponent();
            spectator.setInput('timezone', 'America/Santiago');
            const first = Date.parse('2027-09-05T04:00:00Z');
            expect(spectator.component.from().valueOf()).toBe(first);
            expect(spectator.component.calendar_from()).toBe(
                new Date(2027, 8, 5).valueOf(),
            );
            spectator.component.setValue(new Date(2027, 8, 4).valueOf());
            expect(spectator.component.date()).toBe(first);
        } finally {
            vi.useRealTimers();
        }
    });

    it('should not set a date before the minimum', () => {
        const from = new Date(2030, 3, 10, 12).valueOf();
        const on_change = vi.fn();
        spectator.setInput('from', from);
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(new Date(2030, 3, 12, 9).valueOf());

        spectator.component.setValue(new Date(2030, 3, 10).valueOf());

        expect(on_change).toHaveBeenCalledWith(from);
        expect(spectator.component.date()).toBe(from);
    });

    it('should preserve wall-clock time in the configured timezone', () => {
        const timezone = 'UTC';

        const old_date = new Date('2030-04-08T15:30:00.000Z').valueOf();
        const new_date = new Date(2030, 3, 12).valueOf();
        const on_change = vi.fn();
        spectator.setInput('timezone', timezone);
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(old_date);

        spectator.component.setValue(new_date);

        expectPreservedDateAndTime(
            on_change.mock.calls[0][0],
            old_date,
            new_date,
            timezone,
        );
    });

    it('should keep a past date that the minimum allows', () => {
        const timezone = 'UTC';
        const old_date = new Date('2020-04-08T15:30:00.000Z').valueOf();
        const new_date = new Date(2020, 3, 12).valueOf();
        const on_change = vi.fn();
        spectator.setInput('from', 1);
        spectator.setInput('timezone', timezone);
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(old_date);

        spectator.component.setValue(new_date);

        expectPreservedDateAndTime(
            on_change.mock.calls[0][0],
            old_date,
            new_date,
            timezone,
        );
    });

    it('should preserve the selected calendar day in the configured timezone', () => {
        const timezone = pickTimezoneBehindLocal();
        expect(timezone).toBeTruthy();

        const old_date = new Date('2030-04-08T15:30:00.000Z').valueOf();
        const new_date = new Date(2030, 3, 12).valueOf();
        const on_change = vi.fn();
        spectator.setInput('timezone', timezone);
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(old_date);

        spectator.component.setValue(new_date);

        expectPreservedDateAndTime(
            on_change.mock.calls[0][0],
            old_date,
            new_date,
            timezone,
        );
    });
});
