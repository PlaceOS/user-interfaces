import { Dialog } from '@angular/cdk/dialog';
import { computed, inject, Injectable } from '@angular/core';
import {
    getNativeApiKey,
    isNativeApp,
    nativeEmbedUrl,
    notifyError,
    openNativeBrowser,
    serverOrigin,
    serverUrl,
    settingSignal,
} from '@placeos/common';
import {
    FullscreenEmbedComponent,
    FullscreenEmbedData,
    openConfirmModal,
} from '@placeos/components';
import { backofficeLink } from './ui/sidebar.component';

/** The fields of a room that its links use */
export interface LinkRoom {
    id: string;
    support_url?: string;
}

/**
 * Links to the control and backoffice pages of a room, and how they open.
 * Remote Support, Alerts and the room code scanner use it.
 */
@Injectable({ providedIn: 'root' })
export class RoomLinksService {
    private readonly _dialog = inject(Dialog);
    private readonly _backoffice_link = backofficeLink();
    private readonly _service_link = settingSignal('service_link', '/control/');
    /** Base address of the room control application */
    public readonly service_link = computed(() =>
        serverUrl(this._service_link() || '/control/'),
    );

    /** Address of the room control application for a room */
    public controlUrl(room: LinkRoom) {
        if (room.support_url) return serverUrl(room.support_url);
        return `${this.service_link()}#/tabbed/${room.id}`;
    }

    /** Address of the backoffice page of a room */
    public manageUrl(room: LinkRoom) {
        return `${this._backoffice_link()}#/systems/${room.id}/modules`;
    }

    /**
     * Click handler of a room link. On the web the link opens in a new tab.
     * The native app has no browser tabs, and a new tab would take the user
     * out of the app, so there the page shows with `show()`.
     */
    public openLink(event: Event, url: string, title: string) {
        if (!isNativeApp()) return;
        event.preventDefault();
        void this.show(url, title);
    }

    /**
     * Shows a page of a room over the app.
     * - A page on the PlaceOS server shows full screen in a frame. In the
     *   native app it gets the app's API key to sign in. A native app that
     *   signed in without a key opens the page in the browser, as sign in
     *   pages do not work in a frame.
     * - A page on another site opens in the browser after the user confirms.
     *   Other sites usually block frames, which would show a blank page.
     * - Other links, such as `http:` links to another site, do not open.
     */
    public async show(url: string, title: string) {
        let link: URL;
        try {
            link = new URL(url);
        } catch {
            notifyError('This room link is not valid.');
            return;
        }
        if (link.origin === serverOrigin()) {
            if (isNativeApp() && !getNativeApiKey()) {
                await openNativeBrowser(link.href);
                return;
            }
            const data: FullscreenEmbedData = {
                url: nativeEmbedUrl(link.href),
                title,
            };
            this._dialog.open(FullscreenEmbedComponent, {
                data,
                width: '100vw',
                height: '100dvh',
                maxWidth: '100vw',
                maxHeight: '100dvh',
            });
            return;
        }
        if (link.protocol !== 'https:') {
            notifyError('This room link is not secure, so it does not open.');
            return;
        }
        const result = await openConfirmModal(
            {
                title: 'Open another site?',
                content: `<p>This page is on <b>${link.host}</b>, not on the PlaceOS server. It opens in the browser.</p>`,
                confirm_text: 'Open',
                icon: { type: 'icon', content: 'open_in_new' },
            },
            this._dialog,
        );
        if (result.reason !== 'done') return;
        result.close();
        if (isNativeApp()) await openNativeBrowser(link.href);
        else window.open(link.href, '_blank', 'noopener');
    }
}
