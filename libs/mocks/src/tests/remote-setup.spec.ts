import {
    REMOTE_SETUP_MOCK_SYSTEM,
    REMOTE_SETUP_MODULE,
    remoteSetupCommandBinding,
    RemoteSetupDevice,
    RemoteSetupSystemClear,
} from '@placeos/common';
import { mockSystem, type MockModule } from '@placeos/ts-client/compat';

import { createRemoteSetupSystem } from '../lib/realtime/remote-setup';

describe('mock RemoteSetup driver', () => {
    /** The registered module. Its functions run with it as `this` */
    let mod: MockModule;
    const devices = () => mod['devices'] as Record<string, RemoteSetupDevice>;
    const clear_list = () => mod['clear_list'] as string[];
    const clear_systems = () =>
        mod['clear_systems'] as RemoteSetupSystemClear[];

    beforeEach(() => {
        vi.useFakeTimers();
        // The seeded control device shows `sys-a`
        createRemoteSetupSystem(['sys-a']);
        mod = mockSystem(REMOTE_SETUP_MOCK_SYSTEM)[REMOTE_SETUP_MODULE][0];
    });

    afterEach(() => vi.useRealTimers());

    it('should take a device that registers off the clear list', () => {
        mod.$clear('DEV-TEST0001');
        mod.$clear('DEV-TEST0002');
        expect(clear_list()).toEqual(['DEV-TEST0001', 'DEV-TEST0002']);

        mod.$register('DEV-TEST0001', 'control');

        expect(devices()['DEV-TEST0001']).toMatchObject({
            app: 'control',
            config: null,
        });
        expect(clear_list()).toEqual(['DEV-TEST0002']);
    });

    it('should register a cleared seeded device again after a delay', () => {
        mod.$clear('DEV-MOCK0002');
        expect(devices()['DEV-MOCK0002'].config).toEqual({
            system_id: 'sys-a',
        });

        vi.advanceTimersByTime(1500);

        expect(devices()['DEV-MOCK0002']).toMatchObject({
            app: 'control',
            config: null,
        });
        expect(clear_list()).toEqual([]);
    });

    it('should clear the seeded devices of a system, and drop old system clears', () => {
        mod.$clear_system('control', 'sys-a');
        expect(clear_systems()).toEqual([
            expect.objectContaining({ app: 'control', system_id: 'sys-a' }),
        ]);

        vi.advanceTimersByTime(1500);
        expect(devices()['DEV-MOCK0002'].config).toBeNull();

        // The driver keeps a system clear for 15 minutes
        vi.advanceTimersByTime(14 * 60 * 1000 - 1500);
        mod.$clear_system('signage', 'sys-b');
        expect(clear_systems().map((entry) => entry.system_id)).toEqual([
            'sys-a',
            'sys-b',
        ]);
        vi.advanceTimersByTime(60 * 1000);
        mod.$clear_system('signage', 'sys-c');
        expect(clear_systems().map((entry) => entry.system_id)).toEqual([
            'sys-b',
            'sys-c',
        ]);
    });

    it('should keep the 1,000 devices seen last', () => {
        // Three seeded devices. The signage device was seen a day ago.
        for (let i = 0; i < 998; i++) {
            mod.$register(`DEV-NEW${i}`, 'control');
        }

        expect(Object.keys(devices())).toHaveLength(1000);
        expect(devices()['DEV-MOCK0003']).toBeUndefined();
        expect(devices()['DEV-MOCK0002']).toBeDefined();
    });

    it('should set the command of a device and clear it when the device completes it', () => {
        const device_id = 'DEV-TEST00000001';
        const binding = remoteSetupCommandBinding(device_id);
        const config = { system_id: 'sys-1' };

        const id = mod.$configure(device_id, config);
        expect(mod[binding]).toMatchObject({ id, config });

        mod.$complete(device_id, id, 'control');
        expect(mod[binding]).toBeNull();
        expect(devices()[device_id]).toMatchObject({
            app: 'control',
            config,
            last_command: id,
        });
    });
});
