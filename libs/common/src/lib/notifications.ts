import { signal } from '@angular/core';

/** Notification shown by the toast outlet that `provideControls()` sets up */
export interface Toast {
    id: number;
    /** CSS class of the toast, e.g. `success` or `error` */
    type: string;
    message: string;
    /** Text of the action button. No button shows when it is empty */
    action: string;
    on_action: () => void;
}

/** Options for one notification */
export interface NotifyConfig {
    /** Time on screen in milliseconds. 0 keeps it until it is dismissed */
    duration?: number;
}

/** Decides whether a notification is shown. Return false to suppress it. */
export type NotifyFilter = (type: string, message: string) => boolean;

/** Most toasts on screen at once. Older toasts are removed first */
export const MAX_TOASTS = 3;
/** Default time a toast stays on screen */
export const TOAST_DURATION_MS = 5000;

let next_id = 0;
let _logging = true;
let _filter: NotifyFilter | null = null;
const _toasts = signal<Toast[]>([]);
const _timers = new Map<number, ReturnType<typeof setTimeout>>();

/** Toasts on screen, oldest first */
export const toasts = _toasts.asReadonly();

/** Remove a toast from the screen */
export function dismissToast(id: number) {
    clearTimeout(_timers.get(id));
    _timers.delete(id);
    _toasts.update((list) => list.filter((toast) => toast.id !== id));
}

/** Remove all toasts, e.g. between tests */
export function clearToasts() {
    for (const timer of _timers.values()) clearTimeout(timer);
    _timers.clear();
    _toasts.set([]);
}

/** Turn the console log of each notification on or off, e.g. in tests */
export function setNotifyLogging(enabled: boolean) {
    _logging = enabled;
}

/**
 * Restrict which notifications reach the screen. An unattended display has no
 * one to read a popup and nothing it can do about one, so it can hide them
 * unless someone is debugging it. Pass null to show everything again.
 */
export function setNotifyFilter(filter: NotifyFilter | null) {
    _filter = filter;
}

/**
 * Create notification popup
 * @param type CSS Class to add to the notification
 * @param message Message to display on the notificaiton
 * @param action Display text for the callback action
 * @param on_action Callback of action on the notification. It defaults to closing it
 * @param config Time on screen of the notification
 */
export function notify(
    type: string,
    message: string,
    action = 'OK',
    on_action?: () => void,
    config: NotifyConfig = {},
): void {
    if (_filter && !_filter(type, message)) {
        _logging && console.debug(`Suppressed ${type}: ${message}`);
        return;
    }
    const id = next_id++;
    const toast: Toast = {
        id,
        type,
        message,
        action: action || '',
        on_action: on_action || (() => dismissToast(id)),
    };
    const list = [..._toasts(), toast];
    for (const old of list.slice(0, -MAX_TOASTS)) dismissToast(old.id);
    _toasts.update((current) => [...current, toast]);
    const duration = config.duration ?? TOAST_DURATION_MS;
    if (duration > 0) {
        _timers.set(
            id,
            setTimeout(() => dismissToast(id), duration),
        );
    }
}

/**
 * Create success notification popup
 * @param msg Message to display on the notificaiton
 * @param action Display text for the callback action
 * @param on_action Callback of action on the notification
 * @param config Time on screen of the notification
 */
export function notifySuccess(
    msg: string,
    action?: string,
    on_action?: () => void,
    config: NotifyConfig = {},
): void {
    _logging && console.debug(msg);
    if (typeof msg !== 'string') msg = 'Success';
    notify('success', msg, action, on_action, config);
}

/**
 * Create error notification popup
 * @param msg Message to display on the notificaiton
 * @param action Display text for the callback action
 * @param on_action Callback of action on the notification
 * @param config Time on screen of the notification
 */
export function notifyError(
    msg: string,
    action?: string,
    on_action?: () => void,
    config: NotifyConfig = {},
): void {
    if (typeof msg !== 'string') {
        // The `error` of a 7.x `CallFailed` is an object, so use only text
        const value: { error?: unknown; message?: unknown } | null = msg;
        const text = [value?.error, value?.message].find(
            (_): _ is string => typeof _ === 'string' && _.length > 0,
        );
        msg = text || 'An error occurred';
    }
    // Only the text: an error object can hold the body of a response
    _logging && console.debug(msg);
    notify('error', msg, action, on_action, config);
}

/**
 * Create warning notification popup
 * @param msg Message to display on the notificaiton
 * @param action Display text for the callback action
 * @param on_action Callback of action on the notification
 * @param config Time on screen of the notification
 */
export function notifyWarn(
    msg: string,
    action?: string,
    on_action?: () => void,
    config: NotifyConfig = {},
): void {
    _logging && console.debug(msg);
    notify('warn', msg, action, on_action, config);
}

/**
 * Create info notification popup
 * @param msg Message to display on the notificaiton
 * @param action Display text for the callback action
 * @param on_action Callback of action on the notification
 * @param config Time on screen of the notification
 */
export function notifyInfo(
    msg: string,
    action?: string,
    on_action?: () => void,
    config: NotifyConfig = {},
): void {
    _logging && console.debug(msg);
    notify('info', msg, action, on_action, config);
}
