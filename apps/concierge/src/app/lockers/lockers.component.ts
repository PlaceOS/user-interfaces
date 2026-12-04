import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AsyncHandler } from '@placeos/common';
import { LockerStateService } from './locker-state.service';

import { ProgressBarComponent } from '@placeos/components';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { LockersTopbarComponent } from './locker-topbar.component';

@Component({
    selector: '[app-lockers]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="relative flex h-full w-1/2 min-w-0 flex-1 flex-col">
                <lockers-topbar class="w-full"></lockers-topbar>
                <!-- Each view fills this box, and its table scrolls itself -->
                <div class="relative h-1/2 w-full flex-1">
                    <router-outlet></router-outlet>
                </div>
                @if (path() === 'events') {
                    <!-- Keeps the space of the bar, so the content does not move -->
                    <div class="h-1 w-full">
                        @if (loading()) {
                            <app-progress-bar
                                class="w-full"
                                animate.enter="motion-fade-in"
                            ></app-progress-bar>
                        }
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
        `,
    ],
    imports: [
        ApplicationSidebarComponent,
        LockersTopbarComponent,
        RouterModule,
        ProgressBarComponent,
    ],
})
export class LockersComponent extends AsyncHandler implements OnInit {
    private _state = inject(LockerStateService);
    private _router = inject(Router);

    private readonly _url = signal<unknown>(null);

    public readonly loading = this._state.loading;
    public readonly path = computed(() => {
        this._url();
        const parts = this._router.url.split('/');
        return parts[parts.length - 1].split('?')[0];
    });

    constructor() {
        super();
        this.subscription(
            'router',
            this._router.events.subscribe((event) => this._url.set(event)),
        );
    }

    public ngOnInit() {
        this._state.refreshLoaded();
    }
}
