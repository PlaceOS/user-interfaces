import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { addMinutes, format, startOfDay } from 'date-fns';
import { MockComponent } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TimeFieldComponent } from '../lib/time-field.component';

describe('TimeFieldComponent', () => {
    let spectator: Spectator<TimeFieldComponent>;
    const createComponent = createComponentFactory({
        component: TimeFieldComponent,
        declarations: [MockComponent(IconComponent)],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger, FormFieldComponent],
    });

    beforeEach(() => (spectator = createComponent()));

    it('should show a written off-step time without rounding it', () => {
        spectator.setInput({ no_past_times: false });
        const date = startOfDay(Date.now()).valueOf() + (9 * 60 + 3) * 60_000;
        spectator.component.writeValue(date);
        expect(spectator.component.time()).toBe('09:03');
        expect(spectator.component.active_time()).toBe(date);
    });

    it.each([
        ['Asia/Tokyo', '2027-03-13T17:00Z', '02:00'],
        ['America/Santiago', '2027-09-05T04:00Z', '01:00'],
    ])(
        'keeps the first available time in %s when clocks skip an hour',
        (timezone, instant, time) => {
            const date = Date.parse(instant);
            spectator.setInput({
                timezone,
                from: 0,
                no_past_times: false,
                range: { start: timezone === 'Asia/Tokyo' ? 2 : 0, end: 17 },
            });
            spectator.component.writeValue(date);
            expect(spectator.component.time_options()[0]).toEqual({
                id: time,
                date,
            });
            expect(spectator.component.time()).toBe(time);
            const on_change = vi.fn();
            spectator.component.registerOnChange(on_change);
            spectator.component.setValue(time);
            expect(on_change).toHaveBeenCalledWith(date);
        },
    );

    it('should accept a typed time within the allowed hours', () => {
        const on_change = vi.fn();
        spectator.setInput({
            allow_time_entry: true,
            no_past_times: false,
            range: { start: 9, end: 17 },
        });
        spectator.component.registerOnChange(on_change);
        spectator.component.setTypedTime('10:07');
        expect(on_change).toHaveBeenCalledTimes(1);
        expect(format(on_change.mock.calls[0][0], 'HH:mm')).toBe('10:07');
        expect(spectator.component.time_entry_error()).toBe(false);
    });

    it('should show the picked time after a rejected typed time', () => {
        spectator.setInput({
            allow_time_entry: true,
            no_past_times: false,
            range: { start: 9, end: 17 },
        });
        spectator.component.setValue('10:00');
        spectator.detectChanges();
        const input = spectator.query('input[type="time"]') as HTMLInputElement;
        input.value = '18:30';
        spectator.component.setTypedTime('18:30');
        spectator.component.setValue('10:00');
        expect(input.value).toBe('10:00');
    });

    it('should reject a typed time outside the allowed hours', () => {
        const on_change = vi.fn();
        spectator.setInput({
            allow_time_entry: true,
            no_past_times: false,
            range: { start: 9, end: 17 },
        });
        spectator.component.registerOnChange(on_change);
        spectator.component.setTypedTime('18:30');
        spectator.detectChanges();
        expect(on_change).not.toHaveBeenCalled();
        expect(spectator.query('[role="alert"]')).toExist();
    });

    it('should not submit a parent form when opened', () => {
        expect('button[time-field]').toHaveAttribute('type', 'button');
    });

    it('should send the date of the time option the user picks', () => {
        const on_change = vi.fn();
        // A day that is not today, with no daylight saving change
        const day = new Date(2030, 0, 15).valueOf();
        spectator.setInput({ no_past_times: false, from: day });
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(day);
        spectator.detectChanges();
        spectator.click('button[time-field]');

        document
            .querySelector('[cdkMenuItem][data-time="00:30"]')
            .dispatchEvent(new Event('click'));

        expect(on_change).toHaveBeenCalledTimes(1);
        expect(on_change).toHaveBeenCalledWith(
            new Date(2030, 0, 15, 0, 30).valueOf(),
        );
        expect(spectator.component.time()).toBe('00:30');
    });

    it('should disable the field when no time is left to pick', () => {
        spectator.setInput({ no_past_times: false });
        spectator.detectChanges();
        expect('button[time-field]').not.toBeDisabled();

        // The minimum duration does not fit in the allowed hours
        spectator.setInput({ range: { start: 9, end: 10 }, min_duration: 90 });
        spectator.detectChanges();

        expect(spectator.component.time_options()).toEqual([]);
        expect('button[time-field]').toBeDisabled();
    });

    it('should allow customising the step between time options', () => {
        spectator.setInput({ step: 5, no_past_times: false });
        expect(spectator.component._time_options()[1].id).toBe('00:05');
        spectator.setInput({ step: 20 });
        expect(
            spectator.component
                ._time_options()
                .slice(0, 4)
                .map((_) => _.id),
        ).toEqual(['00:00', '00:20', '00:40', '01:00']);
    });

    it('should leave room for the minimum duration before the range end', () => {
        // A fixed day with no daylight saving change
        const date = new Date(2026, 0, 1).valueOf();
        const on_change = vi.fn();
        spectator.setInput({
            allow_time_entry: true,
            no_past_times: false,
            from: date,
            range: { start: 9, end: 11 },
            min_duration: 60,
            step: 30,
        });
        spectator.component.registerOnChange(on_change);
        spectator.component.writeValue(addMinutes(date, 9 * 60).valueOf());
        expect(spectator.component.time_options().map((_) => _.id)).toEqual([
            '09:00',
            '09:30',
            '10:00',
        ]);
        spectator.component.setTypedTime('10:15');
        expect(spectator.component.time_entry_error()).toBe(true);
        expect(on_change).not.toHaveBeenCalled();
    });

    it('should space time options by a step above 30 minutes', () => {
        spectator.setInput({ step: 45, no_past_times: false });
        spectator.detectChanges();
        const ids = spectator.component._time_options().map((_) => _.id);
        expect(ids.slice(0, 3)).toEqual(['00:00', '00:45', '01:30']);
        expect(ids.at(-1)).toBe('23:15');
    });

    it('should allow the current time as an option', () => {
        const current_time = addMinutes(startOfDay(new Date()), 35);
        const date_str = format(current_time, 'HH:mm');
        spectator.setInput({ no_past_times: false });
        spectator.component.writeValue(current_time.valueOf());
        spectator.detectChanges();
        const option = spectator.component
            .time_options()
            .find((block) => block.id === date_str);
        expect(option).toBeTruthy();
    });

    it('should only offer times from now on when past times are not allowed', () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date(2026, 0, 1, 10, 7));
        spectator = createComponent({ props: { no_past_times: true } });
        vi.useRealTimers();
        const ids = spectator.component._time_options().map((_) => _.id);
        expect(ids[0]).toBe('10:15');
        expect(ids.at(-1)).toBe('23:45');
    });

    it('should allow limiting selectable times by time of day', () => {
        const date = startOfDay(new Date()).valueOf();
        spectator.setInput({
            no_past_times: false,
            from: date,
            range: { start: 1, end: 1.75 },
        });
        spectator.component.writeValue(date);
        spectator.detectChanges();
        expect(spectator.component.time_options().map((_) => _.id)).toEqual([
            '01:00',
            '01:15',
            '01:30',
            '01:45',
        ]);
    });

    it('should ignore a time range with blank or empty bounds', () => {
        const date = startOfDay(new Date()).valueOf();
        for (const range of [
            { start: null, end: null },
            { start: '', end: '' },
            { start: 9, end: 9 },
            {},
        ] as unknown[]) {
            spectator.setInput({ no_past_times: false, from: date, range });
            spectator.component.writeValue(date);
            spectator.detectChanges();
            const options = spectator.component.time_options();
            expect(options.length).toBe(96);
            expect(options[0].id).toBe('00:00');
            expect(options[options.length - 1].id).toBe('23:45');
        }
    });

    it('should not include custom times outside the time range', () => {
        const date = startOfDay(new Date()).valueOf();
        spectator.setInput({
            no_past_times: false,
            from: date,
            range: { start: 1, end: 2 },
        });
        spectator.component.writeValue(addMinutes(date, 35).valueOf());
        spectator.detectChanges();
        expect(spectator.component.time_options().map((_) => _.id)).toEqual([
            '01:00',
            '01:15',
            '01:30',
            '01:45',
            '02:00',
        ]);
    });
});
