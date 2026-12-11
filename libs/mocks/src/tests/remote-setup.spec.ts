import {
    REMOTE_SETUP_MOCK_SYSTEM,
    REMOTE_SETUP_MODULE,
    remoteSetupCommandBinding,
} from '@placeos/common';
import { mockSystem, type MockModule } from '@placeos/ts-client/compat';

import { createRemoteSetupSystem } from '../lib/realtime/remote-setup';

describe('mock RemoteSetup driver', () => {
    /** The registered module. Its functions take JSON, as from the app */
    let mod: MockModule;

    beforeEach(() => {
        createRemoteSetupSystem([]);
        mod = mockSystem(REMOTE_SETUP_MOCK_SYSTEM)[REMOTE_SETUP_MODULE][0];
    });

    it('should set the command of a device and clear it when the device completes it', () => {
        const device_id = 'DEV-TEST00000001';
        const binding = remoteSetupCommandBinding(device_id);
        const config = { system_id: 'sys-1' };

        const id = mod.$configure(device_id, config);
        expect(mod[binding]).toMatchObject({ id, config });

        mod.$complete(device_id, id, 'control');
        expect(mod[binding]).toBeNull();
        expect(mod.devices[device_id]).toMatchObject({
            app: 'control',
            config,
            last_command: id,
        });
    });
});
