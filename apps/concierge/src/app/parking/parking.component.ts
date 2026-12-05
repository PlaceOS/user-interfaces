import { Component, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { AsyncHandler, SettingsService } from '@placeos/common';
import { TranslatePipe } from '@placeos/components';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { ParkingStateService } from './parking-state.service';
import { ParkingTopbarComponent } from './parking-topbar.component';

@Component({
    selector: 'app-parking',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="relative flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <parking-topbar></parking-topbar>
                @if (section() === 'manage') {
                    <div class="px-8 pb-2">
                        <nav
                            class="tabs bg-base-200 overflow-hidden rounded-sm"
                        >
                            <a
                                class="tab"
                                ripple
                                [routerLink]="[
                                    '/book',
                                    'parking',
                                    'manage',
                                    'spaces',
                                ]"
                                [class.active]="view() === 'spaces'"
                                [attr.aria-current]="
                                    view() === 'spaces' ? 'page' : null
                                "
                            >
                                {{
                                    'APP.CONCIERGE.PARKING_TAB_SPACES'
                                        | translate
                                }}
                            </a>
                            @if (!hide_users) {
                                <a
                                    class="tab"
                                    ripple
                                    [routerLink]="[
                                        '/book',
                                        'parking',
                                        'manage',
                                        'users',
                                    ]"
                                    [class.active]="view() === 'users'"
                                    [attr.aria-current]="
                                        view() === 'users' ? 'page' : null
                                    "
                                >
                                    {{
                                        'APP.CONCIERGE.PARKING_TAB_USERS'
                                            | translate
                                    }}
                                </a>
                            }
                            @if (!hide_vehicles) {
                                <a
                                    class="tab"
                                    ripple
                                    [routerLink]="[
                                        '/book',
                                        'parking',
                                        'manage',
                                        'fleet',
                                    ]"
                                    [class.active]="view() === 'fleet'"
                                    [attr.aria-current]="
                                        view() === 'fleet' ? 'page' : null
                                    "
                                >
                                    {{
                                        'APP.CONCIERGE.PARKING_TAB_FLEET'
                                            | translate
                                    }}
                                </a>
                            }
                            <a
                                class="tab"
                                ripple
                                [routerLink]="[
                                    '/book',
                                    'parking',
                                    'manage',
                                    'map',
                                ]"
                                [class.active]="view() === 'map'"
                                [attr.aria-current]="
                                    view() === 'map' ? 'page' : null
                                "
                            >
                                {{ 'COMMON.MAP' | translate }}
                            </a>
                        </nav>
                    </div>
                }
                <div class="relative h-1/2 w-full flex-1 overflow-auto">
                    <router-outlet></router-outlet>
                </div>
                <!-- Cached org data can be stale until the refresh ends. -->
                @if (
                    org_initialised() && !org_refreshing() && !levels().length
                ) {
                    <div
                        class="absolute inset-0 z-50 flex flex-col items-center justify-center"
                    >
                        <div
                            class="bg-base-100 absolute inset-0 z-0 opacity-80"
                        ></div>
                        <p class="z-10 opacity-70">
                            {{
                                'APP.CONCIERGE.PARKING_UNAVAILABLE' | translate
                            }}
                        </p>
                    </div>
                }
            </main>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }

            sidebar {
                height: 100%;
            }

            main {
                display: flex;
                flex-direction: column;
                flex: 1;
                min-width: 50%;
                height: 100%;
            }
        `,
    ],
    imports: [
        ApplicationSidebarComponent,
        RouterModule,
        ParkingTopbarComponent,
        TranslatePipe,
    ],
})
export class ParkingComponent extends AsyncHandler implements OnInit {
    private _state = inject(ParkingStateService);
    private _router = inject(Router);
    private _settings = inject(SettingsService);

    /** List of levels for the active building */
    public readonly levels = this._state.levels;
    /** Whether the organisation data has finished loading */
    public readonly org_initialised = this._state.org_initialised;
    public readonly org_refreshing = this._state.org_refreshing;

    public readonly section = signal<'events' | 'manage'>('events');
    public readonly view = signal<
        'bookings' | 'fleet' | 'list' | 'map' | 'requests' | 'spaces' | 'users'
    >('list');

    public get hide_users_and_vehicles() {
        return !!this._settings.get('app.parking.hide_users_and_vehicles');
    }

    public get hide_users() {
        return (
            this.hide_users_and_vehicles ||
            !!this._settings.get('app.parking.hide_users')
        );
    }

    public get hide_vehicles() {
        return (
            this.hide_users_and_vehicles ||
            !!this._settings.get('app.parking.hide_vehicles')
        );
    }

    public get can_view_requests() {
        return this._state.can_view_requests;
    }

    public ngOnInit() {
        this.subscription(
            'router.events',
            this._router.events.subscribe((e) => {
                if (e instanceof NavigationEnd) this._updatePath();
            }),
        );
        this._updatePath();
    }

    private _updatePath() {
        const parts = this._router.url?.split('/') || [''];
        const [section = 'events', view = 'list'] = parts.slice(-2);
        const current_view = view.split('?')[0] as any;
        this.section.set(section as any);
        if (
            section === 'manage' &&
            ((current_view === 'users' && this.hide_users) ||
                (current_view === 'fleet' && this.hide_vehicles))
        ) {
            this.view.set('spaces');
            void this._router.navigate(
                ['/book', 'parking', 'manage', 'spaces'],
                { replaceUrl: true },
            );
            return;
        }
        if (section === 'events' && current_view === 'requests') {
            if (!this.can_view_requests) {
                this._state.setOptions({ request_filter: 'bookings' });
                this.view.set('list');
                void this._router.navigate(
                    ['/book', 'parking', 'events', 'list'],
                    { replaceUrl: true },
                );
                return;
            }
            this._state.setOptions({ request_filter: 'requests' });
            this.view.set('list');
            void this._router.navigate(['/book', 'parking', 'events', 'list'], {
                replaceUrl: true,
            });
            return;
        }
        if (section === 'events' && current_view === 'bookings') {
            this._state.setOptions({ request_filter: 'bookings' });
            this.view.set('list');
            void this._router.navigate(['/book', 'parking', 'events', 'list'], {
                replaceUrl: true,
            });
            return;
        }
        if (section === 'events' && !this.can_view_requests) {
            this._state.setOptions({ request_filter: 'bookings' });
        }
        this.view.set(current_view === 'list' ? 'list' : current_view);
    }
}
