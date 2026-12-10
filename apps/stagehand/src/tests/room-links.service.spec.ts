import { Dialog } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import {
    clearNativeApiKey,
    clearNativeDomain,
    clearToasts,
    setNativeApiKey,
    setNativeDomain,
    settingSignal,
    toasts,
} from '@placeos/common';
import {
    ConfirmModalComponent,
    FullscreenEmbedComponent,
} from '@placeos/components';
import { Subject } from 'rxjs';
import type { Mock } from 'vitest';

import { RoomLinksService } from '../app/room-links.service';

describe('RoomLinksService', () => {
    const native_window = window as typeof window & {
        Capacitor?: {
            isNativePlatform: () => boolean;
            Plugins?: Record<string, Record<string, Mock>>;
        };
    };
    const click = () => ({ preventDefault: vi.fn() }) as unknown as Event;
    const room = { id: 'sys-1' };
    let links: RoomLinksService;
    let dialog_open: Mock;
    let browser_open: Mock;

    const setNative = () => {
        native_window.Capacitor = {
            isNativePlatform: () => true,
            Plugins: { Browser: { open: browser_open } },
        };
        setNativeDomain('org.place.tech');
    };

    /** Answers the confirm dialog that `show()` opens */
    const answerConfirm = (confirm: boolean) => {
        const event = new Subject<{ reason: string }>();
        const closed = new Subject<unknown>();
        const close = vi.fn(() => closed.next(undefined));
        dialog_open.mockImplementation((component) => {
            if (component !== ConfirmModalComponent) return;
            queueMicrotask(() =>
                confirm ? event.next({ reason: 'done' }) : closed.next(null),
            );
            return { componentInstance: { event }, closed, close };
        });
        return close;
    };

    beforeEach(() => {
        dialog_open = vi.fn();
        browser_open = vi.fn().mockResolvedValue(undefined);
        TestBed.configureTestingModule({
            providers: [{ provide: Dialog, useValue: { open: dialog_open } }],
        });
        links = TestBed.inject(RoomLinksService);
    });

    afterEach(() => {
        vi.restoreAllMocks();
        clearToasts();
        delete native_window.Capacitor;
        clearNativeDomain();
        clearNativeApiKey();
        settingSignal('service_link').set('/control/');
        settingSignal('backoffice_link').set('/backoffice/');
    });

    it('should send relative room links to the PlaceOS server', () => {
        setNative();
        settingSignal('service_link').set('/av_control/');
        expect(links.controlUrl(room)).toBe(
            'https://org.place.tech/av_control/#/tabbed/sys-1',
        );
        expect(links.manageUrl(room)).toBe(
            'https://org.place.tech/backoffice/#/systems/sys-1/modules',
        );
        expect(
            links.controlUrl({ id: 'sys-1', support_url: '/panel/#/sys-1' }),
        ).toBe('https://org.place.tech/panel/#/sys-1');
    });

    it('should leave a room link to open a new tab on the web', () => {
        const event = click();
        links.openLink(event, links.controlUrl(room), 'Alpha');
        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(dialog_open).not.toHaveBeenCalled();
    });

    it('should show a server page in the native app, signed in with the app key', () => {
        setNative();
        setNativeApiKey('key-1');
        settingSignal('service_link').set('/av_control/');
        const event = click();
        links.openLink(event, links.controlUrl(room), 'Alpha');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(dialog_open).toHaveBeenCalledWith(
            FullscreenEmbedComponent,
            expect.objectContaining({
                data: {
                    url: 'https://org.place.tech/av_control/?x-api-key=key-1#/tabbed/sys-1',
                    title: 'Alpha',
                },
            }),
        );
    });

    it('should open a server page in the browser when the native app has no key', async () => {
        setNative();
        await links.show(links.controlUrl(room), 'Alpha');
        expect(dialog_open).not.toHaveBeenCalled();
        expect(browser_open).toHaveBeenCalledWith({
            url: 'https://org.place.tech/control/#/tabbed/sys-1',
        });
    });

    it('should open a page on another site in the browser after the user confirms', async () => {
        setNative();
        const close = answerConfirm(true);
        await links.show('https://vendor.example/room/1', 'Alpha');
        expect(dialog_open).not.toHaveBeenCalledWith(
            FullscreenEmbedComponent,
            expect.anything(),
        );
        expect(close).toHaveBeenCalled();
        expect(browser_open).toHaveBeenCalledWith({
            url: 'https://vendor.example/room/1',
        });
    });

    it('should not open a page on another site when the user cancels', async () => {
        setNative();
        answerConfirm(false);
        await links.show('https://vendor.example/room/1', 'Alpha');
        expect(browser_open).not.toHaveBeenCalled();
    });

    it('should not open an insecure page on another site', async () => {
        setNative();
        await links.show('http://vendor.example/room/1', 'Alpha');
        expect(dialog_open).not.toHaveBeenCalled();
        expect(browser_open).not.toHaveBeenCalled();
    });

    it('should open a page on another site in a new tab on the web after the user confirms', async () => {
        const window_open = vi.spyOn(window, 'open').mockReturnValue(null);
        const event = new Subject<{ reason: string }>();
        dialog_open.mockReturnValue({
            componentInstance: { event },
            closed: new Subject(),
            close: vi.fn(),
        });
        const shown = links.show('https://vendor.example/room/1', 'Alpha');
        await vi.waitFor(() =>
            expect(dialog_open).toHaveBeenCalledWith(
                ConfirmModalComponent,
                expect.anything(),
            ),
        );
        expect(window_open).not.toHaveBeenCalled();

        event.next({ reason: 'done' });
        await shown;
        expect(window_open).toHaveBeenCalledWith(
            'https://vendor.example/room/1',
            '_blank',
            'noopener',
        );
        expect(browser_open).not.toHaveBeenCalled();
    });

    it('should tell the user, and open nothing, for a link that is not valid', async () => {
        const window_open = vi.spyOn(window, 'open').mockReturnValue(null);
        await links.show('not a link', 'Alpha');
        expect(toasts()).toEqual([
            expect.objectContaining({
                type: 'error',
                message: 'This room link is not valid.',
            }),
        ]);
        expect(window_open).not.toHaveBeenCalled();
        expect(dialog_open).not.toHaveBeenCalled();
        expect(browser_open).not.toHaveBeenCalled();
    });
});
