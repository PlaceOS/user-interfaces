import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import { TranslatePipe } from '@placeos/components';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { PointsStateService } from './points-state.service';
import { PointsTopbarComponent } from './points-topbar.component';

@Component({
    selector: 'placeos-new-points',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <points-topbar class="relative z-10">
                    @if (page() === 'assets') {
                        <button
                            btn
                            ripple
                            class="w-40"
                            data-shortcut="new"
                            (click)="newAsset()"
                        >
                            {{ 'APP.CONCIERGE.POINTS_ASSETS_ADD' | translate }}
                        </button>
                    }
                </points-topbar>
                <div class="mb-4 px-8">
                    <div class="bg-base-200 overflow-hidden rounded-sm">
                        <nav class="tabs">
                            <a
                                class="tab"
                                ripple
                                [routerLink]="[
                                    '/points-management',
                                    'overview',
                                ]"
                                [class.active]="page() === 'overview'"
                                [attr.aria-current]="
                                    page() === 'overview' ? 'page' : null
                                "
                            >
                                {{
                                    'APP.CONCIERGE.POINTS_TAB_OVERVIEW'
                                        | translate
                                }}
                            </a>
                            <a
                                class="tab"
                                ripple
                                [routerLink]="['/points-management', 'assets']"
                                [class.active]="page() === 'assets'"
                                [attr.aria-current]="
                                    page() === 'assets' ? 'page' : null
                                "
                            >
                                {{
                                    'APP.CONCIERGE.POINTS_TAB_ASSETS'
                                        | translate
                                }}
                            </a>
                        </nav>
                    </div>
                </div>
                <div class="h-1/2 w-full flex-1 overflow-auto px-8">
                    <router-outlet></router-outlet>
                </div>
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
        `,
    ],
    imports: [
        RouterModule,
        ApplicationSidebarComponent,
        PointsTopbarComponent,
        TranslatePipe,
    ],
})
export class PointsComponent extends AsyncHandler {
    private _state = inject(PointsStateService);
    private _router = inject(Router);

    private readonly _url = signal<unknown>(null);

    /** Page being displayed */
    public readonly page = computed(() => {
        this._url();
        // The path only: a query, such as `?mock=true`, is not a page
        const path = this._router.url?.split('?')[0] || '';
        const url_parts = path.split('/');
        return url_parts[url_parts.length - 1];
    });

    public readonly newAsset = () => this._state.newAsset();

    constructor() {
        super();
        this.subscription(
            'router',
            this._router.events.subscribe((event) => this._url.set(event)),
        );
    }
}
