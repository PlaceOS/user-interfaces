import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SettingsService, themedLogo, userSignal } from '@placeos/common';
import {
    AuthenticatedImageDirective,
    UserAvatarComponent,
    UserControlsSidebarComponent,
} from '@placeos/components';
import { GlobalSearchComponent } from './global-search.component';
import { NavLayoutService } from './nav-layout.service';
import { TopMenuComponent } from './top-menu.component';

const EMPTY = [];

@Component({
    selector: 'topbar',
    template: `
        <!-- Stays still on page changes (styles.css) -->
        <div
            topbar
            style="view-transition-name: workplace-topbar"
            [class.sm:hidden]="sidebar_enabled()"
            class="border-base-200 bg-base-100 relative z-50 flex min-h-14 items-center justify-between border-b pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] shadow-sm"
        >
            <a
                name="nav-logo"
                class="flex h-full w-48 items-center p-2"
                [routerLink]="['/-']"
            >
                <img
                    auth
                    class="h-10 sm:block"
                    [class.hidden]="title"
                    alt="Logo"
                    [source]="logo()"
                />
                @if (title) {
                    <span>{{ title }}</span>
                }
            </a>
            <div
                class="relative hidden h-full w-1/2 flex-1 items-center justify-center sm:flex"
            >
                <top-menu />
            </div>
            <div class="flex w-48 items-center justify-end">
                @if (search) {
                    <global-search />
                }
                <user-controls-sidebar class="mr-2">
                    <a-user-avatar [user]="user()" />
                </user-controls-sidebar>
            </div>
        </div>
    `,
    styles: [
        `
            .flex-3 {
                flex: 3 3 0%;
            }
        `,
    ],
    imports: [
        GlobalSearchComponent,
        TopMenuComponent,
        AuthenticatedImageDirective,
        RouterModule,
        UserAvatarComponent,
        UserControlsSidebarComponent,
    ],
})
export class TopbarComponent {
    private _settings = inject(SettingsService);
    private _nav_layout = inject(NavLayoutService);

    /** The sidebar replaces the topbar on screens of `sm` width and more */
    public readonly sidebar_enabled = this._nav_layout.sidebar_enabled;

    constructor() {
        inject(DestroyRef).onDestroy(this._nav_layout.addTopbar());
    }

    public show_menu: boolean;
    public readonly user = userSignal();
    public readonly user_controls = viewChild(UserControlsSidebarComponent);

    public readonly logo = themedLogo();

    /** Text to display for page title */
    public get title(): string {
        return this._settings.value('page_title');
    }

    /** Text to display for page title */
    public get search(): boolean {
        return this._settings.get('app.global_search') !== false;
    }

    public get new_features(): boolean {
        return !!this._settings.get('app.new_features');
    }

    public get features(): string[] {
        return this._settings.get('app.features') || EMPTY;
    }
}
