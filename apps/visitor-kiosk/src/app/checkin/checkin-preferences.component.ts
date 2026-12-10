import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { queryCateringItems } from '@placeos/assets';

import { FormsModule } from '@angular/forms';
import {
    CateringItem,
    i18n,
    log,
    notifyError,
    notifySuccess,
    OrganisationService,
    parseJWT,
    settingSignal,
    setToken,
} from '@placeos/common';
import {
    AnnounceDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { getGuestCateringItem, setGuestCateringItem } from '@placeos/users';
import { PageHeadingDirective } from '../components/page-heading.directive';
import { CheckinStateService } from './checkin-state.service';
import { parseTokenFromUrl } from './token-from-url';

@Component({
    selector: 'checkin-preferences',
    template: `
        @if (!loading()) {
            <div
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex w-xl flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
            >
                <h1
                    pageHeading
                    id="checkin-preferences-title"
                    class="mb-2 w-full text-xl"
                >
                    {{ 'APP.VISITOR_KIOSK.BEVERAGE_MSG' | translate }}
                </h1>
                <div class="w-full">
                    <app-form-field class="w-full">
                        <app-select
                            aria-labelledby="checkin-preferences-title"
                            [(ngModel)]="beverage"
                            [placeholder]="
                                'APP.VISITOR_KIOSK.BEVERAGE_SELECT' | translate
                            "
                        >
                            @for (item of menu(); track item) {
                                <app-option [value]="item">
                                    {{ item.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                @if (has_beverage()) {
                    <div
                        animate.enter="motion-fade-in"
                        class="bg-warning text-warning-content rounded-sm px-2 py-1"
                    >
                        You have already selected a beverage.
                    </div>
                }
                <div class="flex w-full items-center justify-end">
                    <button
                        btn
                        ripple
                        class="w-32"
                        [disabled]="has_beverage()"
                        (click)="update()"
                    >
                        {{
                            (beverage()
                                ? 'COMMON.SAVE'
                                : 'APP.VISITOR_KIOSK.CONTINUE'
                            ) | translate
                        }}
                    </button>
                </div>
                <a
                    icon
                    ripple
                    class="absolute top-2 right-2"
                    [routerLink]="['/welcome']"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon>close</icon>
                </a>
            </div>
        } @else {
            <div
                step-card
                animate.enter="motion-fade-in"
                class="bg-base-100 relative flex h-80 w-md flex-col items-center justify-center space-y-2 overflow-hidden rounded-sm p-8 shadow-sm"
            >
                <app-spinner [diameter]="32" aria-hidden="true"></app-spinner>
                <div announce>
                    {{
                        (type() === 'menu'
                            ? 'APP.VISITOR_KIOSK.BEVERAGE_MENU_LOADING'
                            : 'APP.VISITOR_KIOSK.BEVERAGE_LOADING'
                        ) | translate
                    }}
                </div>
            </div>
        }
    `,
    styles: [
        `
            :host > div {
                max-width: calc(100vw - 2rem);
            }
        `,
    ],
    imports: [
        PageHeadingDirective,
        AnnounceDirective,
        FormsModule,
        TranslatePipe,
        IconComponent,
        SpinnerComponent,
        RouterModule,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
    ],
})
export class CheckinPreferencesComponent implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _checkin = inject(CheckinStateService);
    private _org = inject(OrganisationService);
    private _last_jwt = '';

    public readonly saving = signal(false);
    /** Whether the visitor and their saved beverage have loaded */
    private readonly _visitor_ready = signal(false);
    public type = signal<'save' | 'menu'>('menu');
    public existing_beverage = signal<CateringItem>(null);
    public beverage = signal<CateringItem>(null);
    public has_beverage = computed(() => !!this.existing_beverage());
    public readonly event = this._checkin.event;
    /** Building zone from the link token */
    private readonly _link_bld_id = signal('');
    /** Building of the menu. The building in the link has priority */
    public readonly bld_id = computed(
        () => this._link_bld_id() || this._org.active_building()?.id || '',
    );
    public readonly menu = signal<CateringItem[]>([]);
    /** Keep the form locked until all of its data has loaded */
    public readonly loading = computed(
        () => this.saving() || !this.menu().length || !this._visitor_ready(),
    );
    public readonly allow_standalone = settingSignal(
        'standalone_visitor_location',
        '',
    );
    private readonly _load_menu = effect(async (onCleanup) => {
        const bld = this.bld_id();
        // Abort the request after a newer load starts or the page closes
        const controller = new AbortController();
        onCleanup(() => controller.abort());
        if (!bld) {
            this.menu.set([]);
            return;
        }
        const menu = await queryCateringItems(bld, {
            signal: controller.signal,
        }).catch(() => [] as CateringItem[]);
        if (controller.signal.aborted) return;
        const drinks = menu.filter((_) =>
            (_.tags || []).find(
                (_) =>
                    _.toLowerCase() === 'drink' ||
                    _.toLowerCase() === 'drinks' ||
                    _.toLowerCase() === 'beverage',
            ),
        );
        this.menu.set(drinks);
        if (drinks.length) return;
        notifyError('No menu available');
        this.next();
    });

    public ngOnInit(): void {
        this.type.set('menu');
        // Read the existing beverage after the visitor lookup completes.
        // A failed lookup already shows the error page.
        this.loadJwtFromRoute()
            .then(() => this.loadExistingBeverage())
            .then(() => this._visitor_ready.set(true))
            .catch(() => undefined);
    }

    public async update() {
        this.type.set('save');
        if (!this.beverage()) return this.next();
        const booking = this._checkin.event();
        if (!booking) return notifyError(i18n('APP.VISITOR_KIOSK.LOAD_ERROR'));
        this.saving.set(true);
        const email = booking.asset_id;
        const catering_item = new CateringItem({
            ...this.beverage(),
            quantity: 1,
        });
        const saved = await setGuestCateringItem(
            email,
            catering_item,
            booking.id,
        )
            .then(() => true)
            .catch((err) => {
                // Show visitors a plain message. Keep the details for staff.
                console.error('Error saving beverage.', err);
                notifyError('Error saving beverage');
                return false;
            });
        this.saving.set(false);
        if (!saved) return;
        notifySuccess(i18n('APP.VISITOR_KIOSK.BEVERAGE_SUCCESS'));
        this.next();
    }

    public next() {
        this._router.navigate(['/welcome']);
    }

    private handleError(message: any) {
        this._checkin.setError(message?.statusText || message);
        this._router.navigate(['/checkin', 'error']);
    }

    private async loadJwtFromRoute() {
        const params = this._route.snapshot.queryParamMap;
        const jwt =
            params.get('jwt') ||
            params.get('token') ||
            parseTokenFromUrl(window.location.href);
        if (!jwt || jwt === this._last_jwt) return;
        this._last_jwt = jwt;
        setToken(jwt);
        const data = parseJWT(jwt);
        const user = data.u;
        if (!user) return;
        const email = user.e;
        const [event_id, , bld_zone] = user.r || [];
        this._link_bld_id.set(bld_zone || '');

        await this._checkin.loadGuestAndEvent(email, event_id).catch((err) => {
            this.handleError(
                'Unable to find visitor or a meeting associated with the given email address.',
            );
            throw err;
        });
    }

    private async loadExistingBeverage() {
        const event = this.event();
        if (!event) return this.next();
        if (!event.linked_event && !this.allow_standalone()) {
            log(
                'CHECKIN',
                'Visitor booking does not support catering.',
                undefined,
                'info',
            );
        }
        const existing = await getGuestCateringItem(
            event.asset_id,
            event.id,
        ).catch(() => null);
        if (existing) {
            this.existing_beverage.set(existing);
            this.beverage.set(existing);
        }
    }
}
