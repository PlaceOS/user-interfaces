import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import { TranslatePipe } from '@placeos/components';
import { AssetManagerStateService } from './asset-manager-state.service';
import { AssetManagerTopbarComponent } from './asset-manager-topbar.component';

@Component({
    selector: 'asset-listing',
    template: `
        <asset-manager-topbar [active]="active()" />
        <div class="flex h-1/2 w-full flex-1 flex-col px-8">
            @if (!is_new || active() !== 'requests') {
                <nav class="tabs">
                    @if (!is_new) {
                        <a
                            class="tab"
                            ripple
                            [routerLink]="[base_route, 'list', 'requests']"
                            [class.active]="active() === 'requests'"
                            [attr.aria-current]="
                                active() === 'requests' ? 'page' : null
                            "
                        >
                            {{ 'APP.CONCIERGE.ASSETS_REQUESTS' | translate }}
                        </a>
                    }
                    <a
                        class="tab"
                        ripple
                        [routerLink]="[base_route, 'list', 'items']"
                        [class.active]="active() === 'items'"
                        [attr.aria-current]="
                            active() === 'items' ? 'page' : null
                        "
                    >
                        {{ 'APP.CONCIERGE.ASSETS_PRODUCTS' | translate }}
                    </a>
                    <a
                        class="tab"
                        ripple
                        [routerLink]="[base_route, 'list', 'purchase-orders']"
                        [class.active]="active() === 'purchase-orders'"
                        [attr.aria-current]="
                            active() === 'purchase-orders' ? 'page' : null
                        "
                    >
                        {{ 'APP.CONCIERGE.ASSETS_PO' | translate }}
                    </a>
                </nav>
            }
            <div class="h-1/2 w-full flex-1 overflow-visible">
                <router-outlet></router-outlet>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [RouterModule, TranslatePipe, AssetManagerTopbarComponent],
})
export class AssetListingComponent extends AsyncHandler implements OnInit {
    private _router = inject(Router);
    private _state = inject(AssetManagerStateService);

    public is_new = true;
    public readonly current_url = signal(this._router.url);
    public readonly active = computed(() =>
        this.current_url().includes('requests')
            ? 'requests'
            : this.current_url().includes('items')
              ? 'items'
              : 'purchase-orders',
    );

    public get base_route() {
        return this._state.base_route;
    }

    public ngOnInit() {
        this.subscription(
            'router',
            this._router.events.subscribe((event) => {
                if (event instanceof NavigationEnd) {
                    this.current_url.set(this._router.url);
                }
            }),
        );
    }
}
