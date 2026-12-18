import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { mockComponent, mockDirective } from '@placeos/common/tests';

import {
    BindingDirective,
    CustomTooltipData,
    IconComponent,
} from '@placeos/components';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import { ControlStateService } from '../../app/control-state.service';
import { MicrophoneTooltipComponent } from '../../app/ui/microphone-tooltip.component';

describe('MicrophoneTooltipComponent', () => {
    let place: TestPlaceClient;
    let spectator: Spectator<MicrophoneTooltipComponent>;
    const mic_list = signal<unknown[]>([]);
    const microphones = signal<unknown[]>([]);
    const execute = vi.fn();
    const createComponent = createComponentFactory({
        component: MicrophoneTooltipComponent,
        declarations: [
            mockDirective(BindingDirective),
            mockComponent(IconComponent),
        ],
        providers: [
            {
                provide: ControlStateService,
                useValue: { id: 'sys-1', mic_list, microphones },
            },
            {
                provide: CustomTooltipData,
                useValue: { close: vi.fn() },
            },
        ],
        imports: [FormsModule],
    });

    beforeEach(() => {
        place = startTestPlaceClient();
        mic_list.set([]);
        microphones.set([]);
        execute.mockReset();
        place.useExecute(execute);
        spectator = createComponent();
    });

    it('should list microphones available', () => {
        expect('p').toExist();
        mic_list.set([
            { id: 'mic1', name: 'Microphone 1' },
            { id: 'mic2', name: 'Microphone 2' },
        ]);
        spectator.detectChanges();
        expect('p').not.toExist();
        expect(spectator.element).toContainText('Microphone 1');
        expect(`[name="mic1"] button[mute]`).toExist();
        expect(`[name="mic1"] input[type=range]`).toExist();
    });

    it('should show a muted microphone at zero and unmute it when its level moves', async () => {
        mic_list.set([{ id: 'mic1', name: 'Microphone 1' }]);
        spectator.component.volume['mic1'] = 40;
        spectator.detectChanges();
        const slider = () =>
            spectator.query<HTMLInputElement>('[name="mic1"] input');
        spectator.click('[name="mic1"] button[mute]');
        // ngModel writes its value after a microtask
        await spectator.fixture.whenStable();
        expect('[name="mic1"] button[mute]').toHaveAttribute(
            'aria-pressed',
            'true',
        );
        expect(slider().value).toBe('0');

        slider().value = '30';
        spectator.dispatchFakeEvent(slider(), 'input');
        await spectator.fixture.whenStable();
        expect('[name="mic1"] button[mute]').toHaveAttribute(
            'aria-pressed',
            'false',
        );
        expect(spectator.component.volume['mic1']).toBe(30);
    });

    it('should disable mixer controls that have no mixer ID', async () => {
        microphones.set([
            { name: 'Lectern', mute_id: 'm1', level_id: 'l1' },
            { name: 'Ceiling' },
        ]);
        spectator.detectChanges();
        // ngModel sets the disabled state after a microtask
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        expect('[name="Lectern"] button[mute]').not.toBeDisabled();
        expect('[name="Lectern"] input').not.toBeDisabled();
        expect('[name="Ceiling"] button[mute]').toBeDisabled();
        expect('[name="Ceiling"] input').toBeDisabled();
    });

    it('should mute a microphone in a room when its toggle is turned off', async () => {
        microphones.set([
            {
                name: 'Lectern',
                falsy_value: 'off',
                rooms: [{ name: 'Room A', state: 'on' }],
            },
        ]);
        spectator.detectChanges();
        // ngModel writes its value after a microtask
        await spectator.fixture.whenStable();
        spectator.detectChanges();
        expect('settings-toggle button').toHaveAttribute(
            'aria-checked',
            'true',
        );
        spectator.click('settings-toggle button');
        expect(execute).toHaveBeenCalledWith('mic_room_selection', [
            'Lectern',
            'Room A',
            true,
        ]);
    });

    /** Module calls as `Module_index.method` and their arguments, in order */
    const calls = () =>
        place.exec.mock.calls.map(([target, args]) => [
            `${target.mod}_${target.index}.${target.name}`,
            args,
        ]);

    it('should show one control for microphones that have the same name', () => {
        mic_list.set([
            { id: 'mic1', name: 'Lectern', mod: 'Microphone_1' },
            { id: 'mic2', name: 'Lectern', mod: 'Microphone_2' },
            { id: 'mic3', name: 'Ceiling', mod: 'Microphone_3' },
        ]);
        microphones.set([
            { name: 'Handheld', module_id: 'Mixer_1', level_id: ['l1'] },
            { name: 'Handheld', module_id: 'Mixer_1', level_id: ['l2'] },
        ]);
        spectator.detectChanges();

        expect(spectator.queryAll('input[type=range]')).toHaveLength(3);
        // The control binds to the first microphone that has the name
        expect('[name="mic1"]').toExist();
        expect('[name="mic2"]').not.toExist();
    });

    it('should group the microphones again when the list changes', () => {
        mic_list.set([
            { id: 'mic1', name: 'Lectern', mod: 'Microphone_1' },
            { id: 'mic2', name: 'Lectern', mod: 'Microphone_2' },
        ]);
        spectator.detectChanges();
        expect(spectator.queryAll('input[type=range]')).toHaveLength(1);

        mic_list.set([
            { id: 'mic2', name: 'Lectern', mod: 'Microphone_2' },
            { id: 'mic3', name: 'Ceiling', mod: 'Microphone_3' },
            { id: 'mic4', name: 'Ceiling', mod: 'Microphone_4' },
        ]);
        spectator.detectChanges();

        expect(spectator.queryAll('input[type=range]')).toHaveLength(2);
        expect('[name="mic1"]').not.toExist();
        expect('[name="mic2"]').toExist();
        expect('[name="mic3"]').toExist();
    });

    it('should send level and mute changes to the other inputs that have the name', async () => {
        mic_list.set([
            { id: 'mic1', name: 'Lectern', mod: 'Microphone_1' },
            { id: 'mic2', name: 'Lectern', mod: 'Microphone_2' },
            { id: 'mic3', name: 'Lectern', mod: 'Microphone_3' },
            { id: 'mic4', name: 'Ceiling', mod: 'Microphone_4' },
        ]);
        spectator.detectChanges();
        const slider = spectator.query<HTMLInputElement>('[name="mic1"] input');

        // Changes of one drag send once, with the last level
        slider.value = '30';
        spectator.dispatchFakeEvent(slider, 'input');
        slider.value = '60';
        spectator.dispatchFakeEvent(slider, 'input');
        // The binding of the first microphone is a mock here
        await vi.waitFor(() =>
            expect(calls()).toEqual([
                ['Microphone_2.volume', [60]],
                ['Microphone_3.volume', [60]],
            ]),
        );

        place.exec.mockClear();
        spectator.click('[name="mic1"] button[mute]');
        await vi.waitFor(() =>
            expect(calls()).toEqual([
                ['Microphone_2.mute', [true]],
                ['Microphone_3.mute', [true]],
            ]),
        );
    });

    it('should send mixer changes to the other channels that have the name', async () => {
        microphones.set([
            {
                name: 'Handheld',
                module_id: 'Mixer_1',
                level_id: ['l1'],
                mute_id: ['m1'],
            },
            {
                name: 'Handheld',
                module_id: 'Mixer_2',
                level_id: ['l2'],
                mute_id: ['m2'],
            },
            // No mute ID, so it cannot mute
            { name: 'Handheld', module_id: 'Mixer_2', level_id: ['l3'] },
        ]);
        spectator.detectChanges();
        await spectator.fixture.whenStable();
        const slider = spectator.query<HTMLInputElement>(
            '[name="Handheld"] input',
        );

        slider.value = '45';
        spectator.dispatchFakeEvent(slider, 'input');
        await vi.waitFor(() =>
            expect(calls()).toEqual([
                ['Mixer_2.fader', [['l2'], 45]],
                ['Mixer_2.fader', [['l3'], 45]],
            ]),
        );

        place.exec.mockClear();
        spectator.click('[name="Handheld"] button[mute]');
        await vi.waitFor(() =>
            expect(calls()).toEqual([['Mixer_2.mute', [['m2'], true]]]),
        );
    });

    it('should send a change to the microphones that share the control when it sends', async () => {
        mic_list.set([
            { id: 'mic1', name: 'Lectern', mod: 'Microphone_1' },
            { id: 'mic2', name: 'Lectern', mod: 'Microphone_2' },
        ]);
        spectator.detectChanges();
        spectator.click('[name="mic1"] button[mute]');
        // The list changes before the change sends
        mic_list.set([
            { id: 'mic1', name: 'Lectern', mod: 'Microphone_1' },
            { id: 'mic5', name: 'Lectern', mod: 'Microphone_5' },
        ]);

        await vi.waitFor(() =>
            expect(calls()).toEqual([['Microphone_5.mute', [true]]]),
        );
    });
});
