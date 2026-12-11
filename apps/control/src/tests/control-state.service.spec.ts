import { effect, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { Calendar, clearToasts, toasts } from '@placeos/common';
import { CalendarService, SpacesService } from '@placeos/events';
import type { JsonValue } from '@placeos/ts-client';
import { NEVER, of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import { Router } from '@angular/router';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import {
    ControlStateService,
    RoomInput,
    RoomOutput,
} from '../app/control-state.service';
import { CONTROL_STORE_KEY } from '../app/control-store-key';

describe('ControlStateService', () => {
    let spectator: SpectatorService<ControlStateService>;
    let place: TestPlaceClient;
    /** Latest binding callback for each bound variable name */
    let bindings: Record<string, (value: unknown) => void>;
    /** Names of bindings that were released */
    let released: string[];
    /** Values read by `systemBinding` signals, by variable name */
    let status: Record<string, unknown>;
    const execute = vi.fn();
    const loadSpace = vi.fn();
    const calendar_list = signal<Calendar[]>([]);
    // Reads the list before awaiting, like CalendarService.loadCalendars
    const loadCalendars = vi.fn(async () => {
        if (calendar_list().length) return;
        await Promise.resolve();
        calendar_list.set([{ id: 'cal-1' } as Calendar]);
    });
    const createService = createServiceFactory({
        service: ControlStateService,
        providers: [
            { provide: Dialog, useValue: { open: vi.fn() } },
            {
                provide: CalendarService,
                useValue: { calendar_list, loadCalendars },
            },
            {
                provide: SpacesService,
                useValue: { loadSpaces: vi.fn(), loadSpace },
            },
        ],
    });

    /** Connect to `sys-1` and send the given status for its sources */
    const connect = (
        outputs: Partial<RoomOutput>[] = [],
        inputs: Partial<RoomInput>[] = [],
    ) => {
        spectator.service.setID('sys-1');
        TestBed.tick();
        bindings['available_outputs'](outputs.map((_) => _.id));
        bindings['inputs'](inputs.map((_) => _.id));
        TestBed.tick();
        for (const { id, ...data } of outputs) bindings[`output/${id}`](data);
        for (const { id, ...data } of inputs) bindings[`input/${id}`](data);
    };

    beforeEach(() => {
        loadSpace.mockReset().mockResolvedValue(null);
        execute.mockReset().mockResolvedValue(null);
        localStorage.clear();
        bindings = {};
        released = [];
        status = {};
        place = startTestPlaceClient();
        place.bind.mockImplementation((target, listener) => {
            const send = (value: unknown) =>
                // Test data of the app types, as the driver sends it in JSON
                listener({ kind: 'value', value: value as JsonValue });
            bindings[target.name] = send;
            // A known status value goes to the listener at once
            if (target.name in status) send(status[target.name]);
            return () => released.push(target.name);
        });
        place.useExecute(execute);
        spectator = createService();
        vi.mocked(spectator.inject(Dialog).open).mockReset();
    });

    afterEach(() => vi.useRealTimers());

    it('should ignore the volume status echo for a moment after setting it', () => {
        vi.useFakeTimers();
        connect([{ id: 'out-1', volume: 10 }]);
        spectator.service.setVolume(55.7);
        vi.advanceTimersByTime(100);
        expect(spectator.service.system().volume).toBe(55);
        expect(execute).toHaveBeenCalledWith('volume', [55, 'out-1']);
        // The driver echoes the old level before it applies the new one
        bindings['volume'](10);
        expect(spectator.service.system().volume).toBe(55);
        vi.advanceTimersByTime(500);
        bindings['volume'](60);
        expect(spectator.service.system().volume).toBe(60);
    });

    it('should keep the master volume when setting the volume of one output', () => {
        vi.useFakeTimers();
        connect([
            { id: 'out-1', volume: 10 },
            { id: 'out-2', volume: 20 },
        ]);
        bindings['volume'](30);
        spectator.service.setVolume(70, 'out-2');
        vi.advanceTimersByTime(100);
        expect(execute).toHaveBeenCalledWith('volume', [70, 'out-2']);
        expect(spectator.service.system().volume).toBe(30);
        const volumes = spectator.service.output_list().map((_) => _.volume);
        expect(volumes).toEqual([10, 70]);
    });

    it('should only list available inputs that are not hidden', () => {
        connect(
            [],
            [{ id: 'in-1' }, { id: 'in-2', hidden: true }, { id: 'in-3' }],
        );
        bindings['available_inputs'](['in-2', 'in-3']);
        expect(spectator.service.available_inputs().map((_) => _.id)).toEqual([
            'in-3',
        ]);
    });

    it('should present the selected input to all outputs when no input is given', () => {
        connect();
        bindings['selected_input']('in-1');
        spectator.service.routeToAll();
        expect(execute).toHaveBeenCalledWith('route_all', ['in-1']);
    });

    it('should open help with an item for each help entry', async () => {
        status['help'] = { wifi: { title: 'Wi-Fi', content: '# Join' } };
        connect();
        TestBed.tick();
        await spectator.service.viewHelp('wifi');
        expect(spectator.inject(Dialog).open).toHaveBeenCalledWith(
            expect.anything(),
            {
                data: {
                    items: [{ id: 'wifi', title: 'Wi-Fi', content: '# Join' }],
                    active_id: 'wifi',
                },
            },
        );
    });

    it('should mute the first output when no source is given', () => {
        connect([{ id: 'out-1', mute: false }, { id: 'out-2' }]);
        spectator.service.setMute(true);
        expect(execute).toHaveBeenCalledWith('mute', [true, 'out-1']);
        const out = spectator.service
            .output_list()
            .find((_) => _.id === 'out-1');
        expect(out.mute).toBe(true);
    });

    it('should show a notice and not reject when a power command fails', async () => {
        clearToasts();
        connect();
        execute.mockRejectedValue({ code: 3, msg: 'offline' });
        await expect(spectator.service.powerOn()).resolves.toBe(false);
        expect(execute).toHaveBeenCalledWith('power', [true]);
        expect(toasts()).toHaveLength(1);
    });

    it('should reject a failed route, so the caller shows its own message', async () => {
        clearToasts();
        connect();
        execute.mockRejectedValue({ code: 3, msg: 'offline' });
        await expect(
            spectator.service.setRoute('in-1', 'out-1'),
        ).rejects.toMatchObject({ msg: 'offline' });
        expect(toasts()).toEqual([]);
    });

    it('should not list hidden outputs', () => {
        connect([{ id: 'out-1' }, { id: 'out-2', hidden: true }]);
        expect(spectator.service.output_list().map((_) => _.id)).toEqual([
            'out-1',
        ]);
    });

    it('should hide outputs marked hide_on_join while rooms are joined', () => {
        status['join_modes'] = { combined: { room_ids: ['a', 'b'] } };
        status['joined'] = 'combined';
        connect([{ id: 'out-1' }, { id: 'out-2', hide_on_join: true }]);
        expect(spectator.service.output_list().map((_) => _.id)).toEqual([
            'out-1',
        ]);
    });

    it('should limit cameras to the available list when the system sends one', () => {
        const cams = [
            { id: 'cam-1', type: 'cam' },
            { id: 'cam-2', mod: 'Camera_2' },
            { id: 'mic-1', type: 'mic' },
        ];
        connect([], cams);
        const ids = () =>
            spectator.service.available_cameras().map((_) => _.id);
        expect(ids()).toEqual(['cam-1', 'cam-2']);

        status['available_cameras'] = ['cam-2'];
        spectator.service.setID('sys-2');
        TestBed.tick();
        bindings['inputs'](cams.map((_) => _.id));
        TestBed.tick();
        for (const { id, ...data } of cams) bindings[`input/${id}`](data);
        expect(ids()).toEqual(['cam-2']);
    });

    it('should route a chosen input to the active output, then clear it', async () => {
        connect([{ id: 'out-1', source: 'in-1' }]);
        spectator.service.setOutput('out-1');
        await spectator.service.setOutputSource('in-2');
        expect(execute).toHaveBeenCalledWith('route', ['in-2', 'out-1']);
        expect(spectator.service.active_output()).toBe('');
    });

    it('should not route an input that the active output already shows', async () => {
        connect([{ id: 'out-1', source: 'in-1' }]);
        spectator.service.setOutput('out-1');
        await spectator.service.setOutputSource('in-1');
        expect(execute).not.toHaveBeenCalledWith('route', expect.anything());
    });

    it('should route the selected input at once when an output is chosen', async () => {
        vi.useFakeTimers();
        connect([{ id: 'out-1', source: '' }]);
        bindings['selected_input']('in-1');
        spectator.service.setOutput('out-1');
        await vi.advanceTimersByTimeAsync(0);
        expect(execute).toHaveBeenCalledWith('route', ['in-1', 'out-1']);
        expect(spectator.service.active_output()).toBe('');
    });

    it('should return the route when an output is chosen, so a failure can show', async () => {
        connect([{ id: 'out-1', source: '' }]);
        bindings['selected_input']('in-1');
        execute.mockRejectedValue({ code: 3, msg: 'offline' });
        await expect(spectator.service.setOutput('out-1')).rejects.toEqual({
            code: 3,
            msg: 'offline',
        });
    });

    it('should not send the selected input again when it is already selected', () => {
        vi.useFakeTimers();
        connect();
        bindings['selected_input']('in-1');
        spectator.service.setSelectedInput('in-1');
        vi.advanceTimersByTime(50);
        expect(execute).not.toHaveBeenCalled();
        spectator.service.setSelectedInput('in-2');
        vi.advanceTimersByTime(50);
        expect(execute.mock.calls).toEqual([['selected_input', ['in-2']]]);
    });

    it('should bind the phone hook states when dial bindings arrive', () => {
        connect();
        bindings['qsc_dial_bindings']({
            offhook_id: 'hook-1',
            ringing_id: 'ring-1',
        });
        expect(place.bind).toHaveBeenCalledWith(
            expect.objectContaining({ sys: 'sys-1', mod: 'Mixer' }),
            expect.any(Function),
        );
        bindings['hook-1'](true);
        bindings['ring-1'](false);
        expect(spectator.service.system()).toMatchObject({
            dial_bindings: { offhook_id: 'hook-1', ringing_id: 'ring-1' },
            offhook: true,
            ringing: false,
        });
    });

    it('should only unroute outputs that show a source', async () => {
        connect([
            { id: 'out-1', source: 'in-1' },
            { id: 'out-2', source: '' },
        ]);
        await spectator.service.unrouteAll();
        expect(execute).toHaveBeenCalledTimes(1);
        expect(execute).toHaveBeenCalledWith('unroute', ['out-1']);
    });

    describe('changeRoom', () => {
        let navigate: ReturnType<typeof vi.fn>;
        const confirm = (done: boolean) =>
            vi.mocked(spectator.inject(Dialog).open).mockReturnValue({
                componentInstance: {
                    event: done ? of({ reason: 'done' }) : NEVER,
                },
                closed: done ? NEVER : of(undefined),
                close: vi.fn(),
            } as unknown as ReturnType<Dialog['open']>);

        beforeEach(() => {
            const router = spectator.inject(Router);
            navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
            localStorage.setItem(CONTROL_STORE_KEY, 'sys-1');
        });

        it('should forget the system and go to bootstrap when confirmed', async () => {
            confirm(true);
            await spectator.service.changeRoom();
            expect(localStorage.getItem(CONTROL_STORE_KEY)).toBeNull();
            expect(navigate).toHaveBeenCalledWith(['/bootstrap']);
        });

        it('should keep the system when the user dismisses the prompt', async () => {
            confirm(false);
            await spectator.service.changeRoom();
            expect(localStorage.getItem(CONTROL_STORE_KEY)).toBe('sys-1');
            expect(navigate).not.toHaveBeenCalled();
        });

        it('should not prompt on a fixed device', async () => {
            place.is_fixed_device.mockReturnValue(true);
            await spectator.service.changeRoom();
            expect(spectator.inject(Dialog).open).not.toHaveBeenCalled();
            expect(localStorage.getItem(CONTROL_STORE_KEY)).toBe('sys-1');
        });
    });

    it('should release source bindings that are no longer listed', () => {
        spectator.service.setID('sys-1');
        TestBed.tick();
        bindings['inputs'](['a', 'b']);
        TestBed.tick();
        expect(bindings['input/a']).toBeDefined();
        bindings['inputs'](['b']);
        TestBed.tick();
        expect(released).toContain('input/a');
    });

    it('should keep source bindings when the same list is sent again', () => {
        spectator.service.setID('sys-1');
        TestBed.tick();
        bindings['inputs'](['a', 'b']);
        TestBed.tick();
        // The server sends a new array with the same aliases on reconnect
        bindings['inputs'](['a', 'b']);
        TestBed.tick();
        expect(released).not.toContain('input/a');
    });

    it('should rebind sources for a new system with the same list', () => {
        spectator.service.setID('sys-1');
        TestBed.tick();
        bindings['inputs'](['a']);
        TestBed.tick();
        spectator.service.setID('sys-2');
        TestBed.tick();
        bindings['inputs'](['a']);
        TestBed.tick();
        expect(released).toContain('input/a');
        expect(place.bind).toHaveBeenCalledWith(
            expect.objectContaining({ sys: 'sys-2', mod: 'System' }),
            expect.any(Function),
        );
    });

    it('should return to bootstrap and forget the system when it does not exist', async () => {
        const router = spectator.inject(Router);
        const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
        localStorage.setItem(CONTROL_STORE_KEY, 'missing');
        loadSpace.mockRejectedValue({ status: 404 });
        spectator.service.setID('missing');
        await new Promise((r) => setTimeout(r));
        expect(navigate).toHaveBeenCalledWith(['/bootstrap']);
        expect(localStorage.getItem(CONTROL_STORE_KEY)).toBeNull();
    });

    it('should stay on the system when loading fails for another reason', async () => {
        const router = spectator.inject(Router);
        const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
        localStorage.setItem(CONTROL_STORE_KEY, 'sys-1');
        loadSpace.mockRejectedValue({ status: 500 });
        spectator.service.setID('sys-1');
        await new Promise((r) => setTimeout(r));
        expect(navigate).not.toHaveBeenCalled();
        expect(localStorage.getItem(CONTROL_STORE_KEY)).toBe('sys-1');
    });

    it('should ignore a missing system after the panel moved to another system', async () => {
        const router = spectator.inject(Router);
        const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
        localStorage.setItem(CONTROL_STORE_KEY, 'sys-2');
        let fail: (error: unknown) => void = () => undefined;
        loadSpace.mockImplementation(
            (id: string) =>
                new Promise((_, reject) => {
                    if (id === 'missing') fail = reject;
                }),
        );
        spectator.service.setID('missing');
        expect(loadSpace).toHaveBeenCalledWith('missing');
        spectator.service.setID('sys-2');
        fail({ status: 404 });
        await new Promise((r) => setTimeout(r));
        expect(navigate).not.toHaveBeenCalled();
        expect(localStorage.getItem(CONTROL_STORE_KEY)).toBe('sys-2');
    });

    it('should load calendars and pick the first when selecting a meeting', async () => {
        calendar_list.set([]);
        await spectator.service.selectMeeting();
        expect(loadCalendars).toHaveBeenCalled();
        expect(spectator.service.calendar()?.id).toBe('cal-1');
    });

    it('should not open the meeting list again when calendars load', async () => {
        const dialog = spectator.inject(Dialog);
        calendar_list.set([]);
        const ref = TestBed.runInInjectionContext(() =>
            effect(() => {
                spectator.service.selectMeeting();
            }),
        );
        TestBed.tick();
        await new Promise((r) => setTimeout(r));
        TestBed.tick();
        expect(dialog.open).toHaveBeenCalledTimes(1);
        ref.destroy();
    });
});
