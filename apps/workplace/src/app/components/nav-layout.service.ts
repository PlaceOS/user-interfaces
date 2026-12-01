import { computed, Injectable, signal } from '@angular/core';
import { settingSignal } from '@placeos/common';

/**
 * Time before a removed topbar counts as gone. On a page change the old page
 * goes before the new page adds its topbar, which can be a few renders later.
 * The delay keeps the sidebar, so it is not made again on each page change.
 * It is the length of the page transition.
 */
const TOPBAR_REMOVE_DELAY = 200;

/**
 * Selects the navigation layout. With the `sidebar_nav` setting, the app root
 * shows the sidebar on screens of `sm` width and more, and the topbar shows on
 * small screens only. Each topbar calls `addTopbar()`, so the sidebar shows
 * only on pages that have navigation.
 */
@Injectable({ providedIn: 'root' })
export class NavLayoutService {
    /** Number of topbars on the page. Two can exist during a navigation */
    private readonly _topbar_count = signal(0);

    public readonly sidebar_enabled = settingSignal('sidebar_nav', false);
    public readonly show_sidebar = computed(
        () => !!this.sidebar_enabled() && this._topbar_count() > 0,
    );

    /**
     * Record a topbar on the page. Call the returned function to remove it.
     * The removal applies after `TOPBAR_REMOVE_DELAY`.
     */
    public addTopbar(): () => void {
        this._topbar_count.update((count) => count + 1);
        let removed = false;
        return () => {
            if (removed) return;
            removed = true;
            setTimeout(
                () =>
                    this._topbar_count.update((count) =>
                        Math.max(0, count - 1),
                    ),
                TOPBAR_REMOVE_DELAY,
            );
        };
    }
}
