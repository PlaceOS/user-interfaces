import { CallFailed } from '@placeos/ts-client/compat';
import {
    clearToasts,
    dismissToast,
    MAX_TOASTS,
    notify,
    notifyError,
    notifyInfo,
    notifySuccess,
    notifyWarn,
    setNotifyFilter,
    setNotifyLogging,
    TOAST_DURATION_MS,
    toasts,
} from '../lib/notifications';

describe('notifications', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        clearToasts();
    });

    afterEach(() => {
        clearToasts();
        setNotifyFilter(null);
        setNotifyLogging(false);
        vi.useRealTimers();
    });

    it('should add a toast with the given type, message and action', () => {
        notify('success', 'Job done');
        expect(toasts()).toEqual([
            expect.objectContaining({
                type: 'success',
                message: 'Job done',
                action: 'OK',
            }),
        ]);
    });

    it('should remove a toast after the default duration', () => {
        notify('info', 'Message');
        vi.advanceTimersByTime(TOAST_DURATION_MS - 1);
        expect(toasts()).toHaveLength(1);
        vi.advanceTimersByTime(1);
        expect(toasts()).toHaveLength(0);
    });

    it('should use the given duration', () => {
        notify('info', 'Message', 'OK', undefined, { duration: 100 });
        vi.advanceTimersByTime(100);
        expect(toasts()).toHaveLength(0);
    });

    it('should keep a toast with a duration of 0 until it is dismissed', () => {
        notify('info', 'Message', 'OK', undefined, { duration: 0 });
        vi.advanceTimersByTime(TOAST_DURATION_MS * 10);
        expect(toasts()).toHaveLength(1);
        dismissToast(toasts()[0].id);
        expect(toasts()).toHaveLength(0);
    });

    it(`should keep only the newest ${MAX_TOASTS} toasts`, () => {
        for (let i = 0; i <= MAX_TOASTS; i++) notifyInfo(`Message ${i}`);
        expect(toasts().map((_) => _.message)).toEqual(
            Array.from({ length: MAX_TOASTS }, (_, i) => `Message ${i + 1}`),
        );
    });

    it('should call the action callback when the action is triggered', () => {
        const callback = vi.fn();
        notify('info', 'Message', 'Undo', callback);
        toasts()[0].on_action();
        expect(callback).toHaveBeenCalled();
    });

    it('should dismiss the toast when no action callback is given', () => {
        notify('info', 'Message');
        toasts()[0].on_action();
        expect(toasts()).toHaveLength(0);
    });

    it('should show no action button for an empty action', () => {
        notify('info', 'Message', '');
        expect(toasts()[0].action).toBe('');
    });

    it('should remove all toasts on clear', () => {
        notifyInfo('First');
        notifyInfo('Second');
        clearToasts();
        expect(toasts()).toHaveLength(0);
    });

    it('should suppress notifications the filter rejects', () => {
        setNotifyFilter((type) => type !== 'error');
        notifyError('Hidden');
        expect(toasts()).toHaveLength(0);
        notifySuccess('Shown');
        expect(toasts()).toEqual([
            expect.objectContaining({ type: 'success', message: 'Shown' }),
        ]);
    });

    it('should show everything again once the filter is removed', () => {
        setNotifyFilter(() => false);
        notifyError('Hidden');
        setNotifyFilter(null);
        notifyError('Shown');
        expect(toasts().map((_) => _.message)).toEqual(['Shown']);
    });

    it('should map helper functions to notification types', () => {
        notifySuccess('Success');
        notifyError('Error');
        notifyWarn('Warn');
        expect(toasts().map((_) => _.type)).toEqual([
            'success',
            'error',
            'warn',
        ]);
        clearToasts();
        notifyInfo('Info');
        expect(toasts()[0].type).toBe('info');
    });

    it('should extract error messages from non-string errors', () => {
        notifyError({ message: 'Broken' } as unknown as string);
        notifyError({} as unknown as string);
        expect(toasts().map((_) => _.message)).toEqual([
            'Broken',
            'An error occurred',
        ]);
    });

    it('should show and log only the text of a failed 7.x call', () => {
        const log = vi.spyOn(console, 'debug').mockImplementation(() => null);
        setNotifyLogging(true);
        // A failed 7.x call has an object as its `error`
        notifyError(
            new CallFailed({
                kind: 'http',
                status: 403,
                message: 'Forbidden',
                body: null,
                text: null,
            }) as unknown as string,
        );
        notifyError({ error: '', message: 'Fallback' } as unknown as string);
        expect(toasts().map((_) => _.message)).toEqual([
            'HTTP 403: Forbidden',
            'Fallback',
        ]);
        // The log gets the text, not the error with the response body
        expect(log).toHaveBeenNthCalledWith(1, 'HTTP 403: Forbidden');
        log.mockRestore();
    });

    it('should log notifications only while logging is on', () => {
        const log = vi.spyOn(console, 'debug').mockImplementation(() => null);
        notifyInfo('Quiet');
        expect(log).not.toHaveBeenCalled();
        setNotifyLogging(true);
        notifyInfo('Loud');
        expect(log).toHaveBeenCalledWith('Loud');
        log.mockRestore();
    });
});
