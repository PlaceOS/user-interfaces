import { clearToasts, toasts } from '@placeos/common';
import {
    startTestPlaceClient,
    type TestPlaceClient,
} from 'libs/components/src/tests/test-place-client';
import { execCommand } from '../app/exec-command';

describe('execCommand', () => {
    let place: TestPlaceClient;

    beforeEach(() => {
        place = startTestPlaceClient();
        clearToasts();
    });

    it('should run the command and resolve true', async () => {
        const execute = vi.fn(async () => null);
        place.useExecute(execute);

        await expect(
            execCommand('sys-1', 'IPTV', 'channel', ['bbc']),
        ).resolves.toBe(true);

        expect(place.modules()).toEqual(['sys-1|IPTV_1']);
        expect(execute).toHaveBeenCalledWith('channel', ['bbc']);
        expect(toasts()).toEqual([]);
    });

    it('should show a notice and not reject when the command fails', async () => {
        // Realtime error that a driver sends when the command fails
        place.useExecute(async () =>
            Promise.reject({ id: 12, type: 'error', code: 3, msg: 'offline' }),
        );

        await expect(
            execCommand('sys-1', 'System', 'accessory_exec', [
                'Blinds',
                'Open',
            ]),
        ).resolves.toBe(false);

        expect(toasts()).toContainEqual(
            expect.objectContaining({
                type: 'error',
                message: 'APP.CONTROL.COMMAND_ERROR',
            }),
        );
    });
});
