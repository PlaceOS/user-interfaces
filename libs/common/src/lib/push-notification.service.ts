import { computed, Injectable, signal } from '@angular/core';
import { log } from './general';
import {
    checkNativeNotificationPermission,
    hasNativePlugin,
    onNativeAppActive,
    requestNativeNotificationPermission,
    showNativeNotification,
} from './native-app';

export interface PushNotificationOptions extends NotificationOptions {
    /** Whether notification requires user interaction to dismiss */
    requireInteraction?: boolean;
}

/**
 * Shows alert notifications to the user.
 * In a native app with the `LocalNotifications` plugin it posts OS
 * notifications. In a browser it uses the Notification API.
 */
@Injectable({
    providedIn: 'root',
})
export class PushNotificationService {
    /** Whether notifications go through the native app, not the browser */
    public readonly native = hasNativePlugin('LocalNotifications');

    /** Whether this platform can show notifications */
    public readonly supported = signal(this.native || 'Notification' in window);

    /** Current permission status */
    public readonly permission = signal<NotificationPermission>(
        this.supported() && !this.native ? Notification.permission : 'default',
    );

    /** Whether notifications are enabled (permission granted) */
    public readonly enabled = computed(() => this.permission() === 'granted');

    constructor() {
        if (this.native) {
            void this._loadNativePermission();
            // The user can change the permission in the device settings
            onNativeAppActive(() => void this._loadNativePermission());
        }
        log(
            'PushNotification',
            `Service initialized. Native: ${this.native}, Supported: ${this.supported()}, Permission: ${this.permission()}, Enabled: ${this.enabled()}`,
        );
    }

    /** Request notification permission from user */
    public async requestPermission(): Promise<boolean> {
        if (!this.supported()) {
            log(
                'PushNotification',
                'Notifications not supported in this browser',
            );
            return false;
        }

        try {
            const result = this.native
                ? await requestNativeNotificationPermission()
                : await Notification.requestPermission();
            this.permission.set(result);
            log(
                'PushNotification',
                `Permission ${result}, enabled: ${this.enabled()}`,
            );
            return result === 'granted';
        } catch (e) {
            log('PushNotification', 'Failed to request permission', e);
            return false;
        }
    }

    /**
     * Send a push notification
     * @param title Notification title
     * @param options Notification options (body, icon, tag, etc.).
     * Native notifications use only the body.
     * @returns Whether the notification was sent. In a native app, whether
     * it was handed to the native plugin.
     */
    public notify(
        title: string,
        options: PushNotificationOptions = {},
    ): boolean {
        if (!this.enabled()) {
            log('PushNotification', 'Notification skipped - not enabled');
            return false;
        }

        if (this.native) {
            showNativeNotification(title, options.body || '').then(
                () => log('PushNotification', `Notification sent: ${title}`),
                (e) =>
                    log('PushNotification', 'Failed to send notification', e),
            );
            return true;
        }

        try {
            const notification = new Notification(title, {
                ...options,
                tag: options.tag || `notification-${Date.now()}`,
            });

            notification.onclick = () => {
                window.focus();
                notification.close();
            };

            log('PushNotification', `Notification sent: ${title}`);
            return true;
        } catch (e) {
            log('PushNotification', 'Failed to send notification', e);
            return false;
        }
    }

    /** Read the permission that the user gave the native app */
    private async _loadNativePermission(): Promise<void> {
        try {
            this.permission.set(await checkNativeNotificationPermission());
        } catch (e) {
            log('PushNotification', 'Failed to read native permission', e);
        }
    }
}
