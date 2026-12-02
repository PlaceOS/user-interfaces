import { i18n, notifyError } from '@placeos/common';
import { getModule } from '@placeos/ts-client';
import { errorText } from './error-text';

/**
 * Run a command on a system module. A failure shows an error notice and does
 * not reject. Resolves `true` on success.
 */
export async function execCommand(
    system_id: string,
    mod: string,
    method: string,
    args: unknown[] = [],
) {
    try {
        await getModule(system_id, mod).execute(method, args);
        return true;
    } catch (error) {
        notifyError(
            i18n('APP.CONTROL.COMMAND_ERROR', { error: errorText(error) }),
        );
        return false;
    }
}
