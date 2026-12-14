import { PushNotificationService } from '../lib/push-notification.service';

describe('PushNotificationService', () => {
    /** Fake browser Notification API with the given starting permission. */
    function stubNotifications(
        permission: NotificationPermission,
        request: () => Promise<NotificationPermission> = async () => permission,
    ) {
        const created: { title: string; options: NotificationOptions }[] = [];
        const instances: FakeNotification[] = [];
        class FakeNotification {
            static permission = permission;
            static requestPermission = vi.fn(request);
            onclick: (() => void) | null = null;
            close = vi.fn();
            constructor(title: string, options: NotificationOptions) {
                created.push({ title, options });
                instances.push(this);
            }
        }
        vi.stubGlobal('Notification', FakeNotification);
        return { created, instances, FakeNotification };
    }

    afterEach(() => vi.unstubAllGlobals());

    it('should not send notifications until permission is granted', async () => {
        const { created } = stubNotifications('default', async () => 'granted');
        const service = new PushNotificationService();

        expect(service.notify('Before')).toBe(false);
        expect(await service.requestPermission()).toBe(true);
        expect(service.enabled()).toBe(true);
        expect(service.notify('After', { tag: 'booking-1' })).toBe(true);
        expect(created).toEqual([
            { title: 'After', options: { tag: 'booking-1' } },
        ]);
    });

    it('should stay disabled when the user denies permission', async () => {
        stubNotifications('default', async () => 'denied');
        const service = new PushNotificationService();

        expect(await service.requestPermission()).toBe(false);
        expect(service.permission()).toBe('denied');
        expect(service.notify('Title')).toBe(false);
    });

    it('should report a failed permission request as not granted', async () => {
        stubNotifications('default', () =>
            Promise.reject(new Error('blocked')),
        );

        expect(await new PushNotificationService().requestPermission()).toBe(
            false,
        );
    });

    it('should focus the window and close the notification on click', () => {
        const { instances } = stubNotifications('granted');
        const focus = vi.spyOn(window, 'focus').mockImplementation(() => {});
        new PushNotificationService().notify('Title');
        const [notification] = instances;

        notification.onclick();

        expect(focus).toHaveBeenCalled();
        expect(notification.close).toHaveBeenCalled();
        focus.mockRestore();
    });

    describe('in a native app', () => {
        /** Fake Capacitor bridge with the LocalNotifications plugin. */
        function stubNative(display: string, requested = display) {
            const app_listeners: ((event: { isActive: boolean }) => void)[] =
                [];
            const plugin = {
                checkPermissions: vi.fn(async () => ({ display })),
                requestPermissions: vi.fn(async () => ({
                    display: requested,
                })),
                schedule: vi.fn(
                    async (_: {
                        notifications: {
                            id: number;
                            title: string;
                            body: string;
                        }[];
                    }) => ({}),
                ),
            };
            vi.stubGlobal('Capacitor', {
                isNativePlatform: () => true,
                isPluginAvailable: (name: string) =>
                    name === 'LocalNotifications',
                Plugins: {
                    LocalNotifications: plugin,
                    App: {
                        addListener: vi.fn(
                            (
                                _: string,
                                listener: (event: {
                                    isActive: boolean;
                                }) => void,
                            ) => {
                                app_listeners.push(listener);
                                return { remove: async () => undefined };
                            },
                        ),
                    },
                },
            });
            const setActive = (isActive: boolean) =>
                app_listeners.forEach((listener) => listener({ isActive }));
            return Object.assign(plugin, { setActive });
        }

        it('should load the permission the user gave the app', async () => {
            stubNative('granted');
            const service = new PushNotificationService();

            expect(service.native).toBe(true);
            expect(service.supported()).toBe(true);
            await vi.waitFor(() => expect(service.enabled()).toBe(true));
        });

        it('should read the permission again when the app becomes active', async () => {
            const plugin = stubNative('denied');
            const service = new PushNotificationService();
            await vi.waitFor(() => expect(service.permission()).toBe('denied'));

            plugin.checkPermissions.mockResolvedValue({ display: 'granted' });
            plugin.setActive(false);
            expect(service.enabled()).toBe(false);
            plugin.setActive(true);

            await vi.waitFor(() => expect(service.enabled()).toBe(true));
        });

        it('should ask the device for permission', async () => {
            const plugin = stubNative('prompt-with-rationale', 'granted');
            const service = new PushNotificationService();
            await vi.waitFor(() =>
                expect(plugin.checkPermissions).toHaveBeenCalled(),
            );
            expect(service.permission()).toBe('default');

            expect(await service.requestPermission()).toBe(true);
            expect(service.enabled()).toBe(true);
        });

        it('should wait for the user to answer the permission prompt', async () => {
            const plugin = stubNative('prompt');
            const service = new PushNotificationService();
            await vi.waitFor(() =>
                expect(plugin.checkPermissions).toHaveBeenCalled(),
            );
            vi.useFakeTimers();
            plugin.requestPermissions.mockImplementation(
                () =>
                    new Promise((resolve) =>
                        setTimeout(() => resolve({ display: 'denied' }), 30000),
                    ),
            );

            const request = service.requestPermission();
            await vi.advanceTimersByTimeAsync(30000);
            vi.useRealTimers();

            expect(await request).toBe(false);
            expect(service.permission()).toBe('denied');
        });

        it('should post an OS notification with the title and body', async () => {
            const plugin = stubNative('granted');
            const service = new PushNotificationService();
            await vi.waitFor(() => expect(service.enabled()).toBe(true));

            expect(service.notify('Title', { body: 'Body' })).toBe(true);
            expect(service.notify('Next', { body: 'More' })).toBe(true);

            const [[first], [second]] = plugin.schedule.mock.calls;
            expect(first.notifications).toEqual([
                {
                    id: expect.any(Number),
                    title: 'Title',
                    body: 'Body',
                    largeBody: 'Body',
                    isExactNotification: false,
                },
            ]);
            const [a, b] = [first, second].map((c) => c.notifications[0].id);
            expect(Number.isInteger(a) && a > 0 && a <= 2147483647).toBe(true);
            expect(b).not.toBe(a);
        });
    });
});
