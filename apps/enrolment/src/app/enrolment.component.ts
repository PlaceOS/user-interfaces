import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute } from '@angular/router';
import {
    AsyncHandler,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import {
    AuthenticatedImageDirective,
    IconComponent,
} from '@placeos/components';
import { EnrolmentErrorComponent } from './enrolment-error.component';
import { EnrolmentEventDetailsComponent } from './enrolment-event-details.component';
import { EnrolmentGuestConfirmComponent } from './enrolment-guest-confirm.component';
import { EnrolmentStateService } from './enrolment-state.service';
import { EnrolmentVipGuestConfirmComponent } from './enrolment-vip-guest-confirm.component';

@Component({
    selector: 'app-enrolment',
    template: `
        <div class="bg-base-200 absolute inset-0 flex flex-col">
            <div
                class="bg-secondary text-secondary-content z-20 h-16 w-full p-2 shadow-sm"
            >
                @let logo_path = logo()?.src || logo();
                <img
                    auth
                    class="h-12"
                    alt="Logo"
                    [src]="logo_path"
                    [source]="logo_path"
                />
            </div>
            <div
                class="relative z-10 flex h-1/2 w-full flex-1 flex-col items-center overflow-auto"
            >
                @if (!loading()) {
                    @switch (view()) {
                        @case ('event') {
                            <enrolment-event-details></enrolment-event-details>
                        }
                        @case ('guest') {
                            <enrolment-guest-confirm></enrolment-guest-confirm>
                        }
                        @case ('vip-guest') {
                            <enrolment-vip-guest-confirm></enrolment-vip-guest-confirm>
                        }
                        @case ('complete') {
                            <div
                                class="border-base-200 bg-base-100 m-4 rounded-sm border p-4 shadow-sm"
                            >
                                <icon class="text-success text-7xl">done</icon>
                                @if (is_vip()) {
                                    <p>Your VIP visit is confirmed.</p>
                                } @else {
                                    <p>
                                        You are now checked in. See you
                                        {{
                                            event()?.date
                                                ? 'at ' +
                                                  (event()?.date
                                                      | date: 'shortTime')
                                                : 'soon'
                                        }}
                                    </p>
                                }
                            </div>
                        }
                        @default {
                            <enrolment-error></enrolment-error>
                        }
                    }
                } @else {
                    <div
                        class="flex h-full w-full flex-col items-center justify-center space-y-2 p-16"
                    >
                        <mat-spinner [diameter]="32"></mat-spinner>
                        <p>{{ loading() }}</p>
                    </div>
                }
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        MatProgressSpinnerModule,
        EnrolmentErrorComponent,
        EnrolmentGuestConfirmComponent,
        EnrolmentVipGuestConfirmComponent,
        EnrolmentEventDetailsComponent,
        AuthenticatedImageDirective,
        IconComponent,
    ],
})
export class EnrolmentComponent extends AsyncHandler {
    private _state = inject(EnrolmentStateService);
    private _settings = inject(SettingsService);
    private _route = inject(ActivatedRoute);
    private _org = inject(OrganisationService);

    public readonly loading = this._state.loading;
    public readonly view = this._state.view;
    public readonly event = this._state.event;
    public readonly is_vip = this._state.is_vip;

    public readonly logo = computed(() => {
        // Recompute when the active building changes
        this._org.active_building();
        return (
            (this._settings.theme === 'dark'
                ? this._settings.get('app.logo_light')
                : this._settings.get('app.logo_dark')) || {}
        );
    });

    public ngOnInit() {
        this.subscription(
            'route.params',
            this._route.paramMap.subscribe((params) => {
                if (params.has('view')) {
                    this._state.setView(params.get('view') as any);
                }
            }),
        );
        this.timeout('check', () => this._state.setError('guest'), 5000);
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) => {
                if (params.has('uid')) {
                    const token = params.get('uid')!;
                    this._state.handleUserToken(token);
                    this.clearTimeout('check');
                }
            }),
        );
    }
}
