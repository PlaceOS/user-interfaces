import { computed, Injectable, signal } from '@angular/core';
import { settingSignal } from '@placeos/common';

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

    /** Record a topbar on the page. Call the returned function to remove it */
    public addTopbar(): () => void {
        this._topbar_count.update((count) => count + 1);
        let removed = false;
        return () => {
            if (removed) return;
            removed = true;
            this._topbar_count.update((count) => Math.max(0, count - 1));
        };
    }
}
