import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
    continueTeamsSignIn,
    currentUser,
    PlaceOS_Service,
    setDefaultCreator,
    setMocks,
    settingSignal,
    teamsSignInRequired,
    UploadsService,
    watchUserGroupSync,
} from '@placeos/common';
import {
    GlobalBannerComponent,
    GlobalLoadingComponent,
    TranslatePipe,
} from '@placeos/components';
import { ChatComponent } from '@placeos/components/chat';
import { SettingsDebugPanelLauncherComponent } from '@placeos/components/settings-debug';
import { NavLayoutService } from './components/nav-layout.service';
import { SidebarComponent } from './components/sidebar.component';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        GlobalBannerComponent,
        GlobalLoadingComponent,
        SettingsDebugPanelLauncherComponent,
        ChatComponent,
        TranslatePipe,
        SidebarComponent,
    ],
    template: `
        <global-banner />
        <div class="relative flex h-1/2 w-full flex-1">
            @if (show_sidebar()) {
                <workplace-sidebar />
            }
            <!-- Cross-fades on page changes (styles.css) -->
            <div page-transition class="relative h-full w-1/2 flex-1">
                <router-outlet></router-outlet>
            </div>
        </div>
        @defer (when has_chat()) {
            <global-chat />
        } @error {
            <!-- Chat is optional. If its chunk fails to download (for
                 example while offline), show nothing and do not report
                 an uncaught NG0750 error. -->
        }
        <global-loading />
        @if (teams_sign_in_required()) {
            <div
                class="fixed inset-0 z-9999 flex items-center justify-center p-4"
            >
                <div
                    class="border-base-300 bg-base-100 w-[24rem] max-w-full rounded-lg border p-4 text-center text-sm shadow-sm"
                >
                    <p>{{ 'COMMON.SIGN_IN_PROMPT' | translate }}</p>
                    <button
                        btn
                        type="button"
                        class="mt-3 w-full"
                        (click)="signInWithTeams()"
                    >
                        {{ 'COMMON.SIGN_IN' | translate }}
                    </button>
                </div>
            </div>
        }
        @defer (on idle) {
            <settings-debug-panel-launcher
                [loadSchema]="load_settings_schema"
            />
        } @error {
            <!-- The launcher is optional. If its chunk fails to download
                 (for example while offline), show nothing and do not
                 report an uncaught NG0750 error. -->
        }
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
            }
        `,
    ],
})
export class AppComponent implements OnInit {
    private _placeos = inject(PlaceOS_Service);
    private _uploads = inject(UploadsService);

    public readonly has_chat = settingSignal('chat.enabled', false);
    /** The sidebar replaces the topbar with the `sidebar_nav` setting */
    public readonly show_sidebar = inject(NavLayoutService).show_sidebar;
    /** Set when a Teams or Microsoft 365 host needs a click to open sign in */
    public readonly teams_sign_in_required = teamsSignInRequired();
    public readonly load_settings_schema = () =>
        import('../environments/settings.schema.json');

    constructor() {
        watchUserGroupSync();
    }

    public async ngOnInit() {
        // Lazy load: mock data generation blocks startup when bundled eagerly
        setMocks(() =>
            import('@placeos/mocks').then(({ mocksInit }) => mocksInit()),
        );

        await this._placeos.init();
        if (this._placeos.has_uploads) this._uploads.init();

        setDefaultCreator(currentUser());
    }

    public signInWithTeams() {
        continueTeamsSignIn();
    }
}
