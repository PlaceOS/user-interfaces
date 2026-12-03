vi.mock('@placeos/ts-client', { spy: true });

import { clearToasts, toasts } from '@placeos/common';
import * as client from '@placeos/ts-client';
import { execCommand } from '../app/exec-command';

describe('execCommand', () => {
    /** Make `getModule` return a module with the given `execute` */
    const useExecute = (execute: () => Promise<unknown>) =>
        vi
            .mocked(client.getModule)
            .mockReturnValue({ execute } as unknown as ReturnType<
                typeof client.getModule
            >);

    beforeEach(() => clearToasts());

    it('should run the command and resolve true', async () => {
        const execute = vi.fn(async () => null);
        useExecute(execute);

        await expect(
            execCommand('sys-1', 'IPTV', 'channel', ['bbc']),
        ).resolves.toBe(true);

        expect(client.getModule).toHaveBeenCalledWith('sys-1', 'IPTV');
        expect(execute).toHaveBeenCalledWith('channel', ['bbc']);
        expect(toasts()).toEqual([]);
    });

    it('should show a notice and not reject when the command fails', async () => {
        // Realtime error that a driver sends when the command fails
        useExecute(async () =>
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
