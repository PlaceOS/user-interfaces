import {
    Component,
    computed,
    effect,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import {
    AsyncHandler,
    autoConfirmNativeDomain,
    getLoadingMessage,
    initialisationComplete,
    initialisationFailure,
    nativeDomainError,
    needsNativeDomain,
    PlaceOS_Service,
    retryInitialisation,
} from '@placeos/common';
import { authority, onlineState } from '@placeos/ts-client';

import { ProgressBarComponent } from './controls/progress-bar.component';
import { NativeDomainOverlayComponent } from './native-domain-overlay.component';
import { ServiceWorkerUpdateCardComponent } from './service-worker-update-card.component';
import { TranslatePipe } from './translate.pipe';

/**
 * Class on the root element that pauses the animated page background.
 * `shared/styles/application.css` reads it.
 */
export const BACKGROUND_SETTLED_CLASS = 'background-settled';
/** Time after the loading screen hides before the page background pauses */
const BACKGROUND_SETTLE_DELAY_MS = 3000;
/** Local storage key for the last gradient, so a reload has no colour change */
const GRADIENT_CACHE_KEY = 'PLACEOS.loading_gradient';
/** Hex, named and functional CSS colours. No `url()` or other CSS values */
const CSS_COLOUR =
    /^(#[0-9a-f]{3,8}|[a-z]+|(rgba?|hsla?|oklch|oklab)\([\w\s.,%/-]+\))$/i;

/**
 * CSS gradient for a list of two or more CSS colours.
 * Returns an empty string when the list is not valid.
 */
export function loadingGradient(colours: unknown): string {
    if (!Array.isArray(colours) || colours.length < 2) return '';
    const valid = colours.every(
        (colour) =>
            typeof colour === 'string' && CSS_COLOUR.test(colour.trim()),
    );
    return valid ? `linear-gradient(to right, ${colours.join(', ')})` : '';
}

/**
 * Shows the native domain form when the app needs a domain. Only native apps
 * without a domain need it, so its form fields load on demand. The
 * defer block lives here so `GlobalLoadingComponent` stays easy to mock.
 */
@Component({
    selector: 'native-domain-overlay-loader',
    template: `
        @if (show()) {
            @defer (on immediate) {
                <native-domain-overlay
                    [serverError]="domain_error()"
                    [autoAccept]="auto_confirm()"
                    (domainSet)="onDomainSet()"
                ></native-domain-overlay>
            }
        }
    `,
    imports: [NativeDomainOverlayComponent],
})
export class NativeDomainOverlayLoaderComponent {
    private _placeos = inject(PlaceOS_Service);

    public readonly show = needsNativeDomain();
    public readonly domain_error = nativeDomainError();
    public readonly auto_confirm = autoConfirmNativeDomain();

    public onDomainSet(): void {
        this._placeos.onNativeDomainSet();
    }
}

@Component({
    selector: 'global-loading',
    template: `
        <native-domain-overlay-loader />
        @if (show_server_down()) {
            <div
                role="alert"
                class="bg-error fixed top-2 left-1/2 z-9999 -translate-x-1/2 rounded-3xl px-4 py-2 text-xs text-white shadow-sm"
            >
                {{ 'COMMON.SERVER_DOWN' | translate }}
            </div>
        }
        @if (visible()) {
            <div
                loader
                class="bg-base-300 pointer-events-auto fixed inset-0 z-9998 flex flex-col items-center justify-end space-y-2 p-4"
                [style.background-image]="gradient() || null"
            >
                @if (initialisation_error()) {
                    <div
                        class="border-base-300 bg-base-100 w-[24rem] max-w-[calc(100vw-2rem)] rounded-lg border p-4 text-center text-xs shadow-sm"
                    >
                        <p initialisation-error role="alert">
                            {{ initialisation_error() }}
                        </p>
                        <button
                            type="button"
                            class="bg-primary text-primary-content mt-3 rounded px-4 py-2"
                            (click)="retry()"
                        >
                            Try again
                        </button>
                    </div>
                } @else {
                    <div
                        class="border-base-300 bg-base-100 w-[24rem] max-w-[calc(100vw-2rem)] rounded-lg border p-2 text-center text-xs shadow-sm"
                    >
                        <p role="status" class="text-center font-mono">
                            {{ message() }}
                        </p>
                    </div>
                    <div
                        class="border-base-300 w-[24rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-full border shadow-sm"
                    >
                        <app-progress-bar
                            class="scale-150 rounded-sm"
                            [attr.aria-label]="'COMMON.LOADING' | translate"
                        ></app-progress-bar>
                    </div>
                }
            </div>
        }
        <placeos-service-worker-update-card />
    `,
    styles: [
        `
            :host {
                pointer-events: none;
            }

            [loader] {
                background-image: linear-gradient(
                    to right,
                    #0d47a1 0%,
                    #2196f3 100%
                );
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        NativeDomainOverlayLoaderComponent,
        ServiceWorkerUpdateCardComponent,
        TranslatePipe,
    ],
})
export class GlobalLoadingComponent extends AsyncHandler implements OnInit {
    public readonly online = signal(true);
    public readonly connection_checked = signal(false);
    /** Native apps with no server yet have nothing to reach, so no warning */
    private readonly _needs_domain = needsNativeDomain();
    public readonly show_server_down = computed(
        () =>
            this.connection_checked() &&
            !this.online() &&
            !this._needs_domain(),
    );
    public readonly message = getLoadingMessage();
    public readonly initialisation_error = initialisationFailure();
    public readonly initialisation_complete = initialisationComplete();
    public readonly loading = computed(() => !this.initialisation_complete());
    /** Whether the loading screen shows */
    public readonly visible = computed(
        () => this.loading() || !!this.initialisation_error(),
    );
    /**
     * Background of the loading screen, from the `loading_gradient` list of
     * colours in the domain config. Empty for the default gradient.
     */
    public readonly gradient = signal(
        localStorage.getItem(GRADIENT_CACHE_KEY) || '',
    );

    /**
     * The animated page background repaints the page on every frame. Pause it
     * a short time after the loading screen hides, and run it again while
     * the loading screen shows.
     */
    private readonly _settle_background = effect(() => {
        const root = document.documentElement;
        if (this.visible()) {
            this.clearTimeout('settle-background');
            root.classList.remove(BACKGROUND_SETTLED_CLASS);
            return;
        }
        this.timeout(
            'settle-background',
            () => root.classList.add(BACKGROUND_SETTLED_CLASS),
            BACKGROUND_SETTLE_DELAY_MS,
        );
    });

    public retry(): void {
        retryInitialisation();
    }

    public ngOnInit() {
        const online_state = onlineState();
        // The client reports offline while the first authority request is pending.
        this.timeout(
            'initial-connection',
            () => {
                this.online.set(online_state());
                this.connection_checked.set(true);
            },
            5000,
        );
        // Settings load after this screen shows, so the colours come from
        // the domain. Keep the last known gradient until the domain loads.
        const update_gradient = () => {
            const domain = authority();
            if (!domain) return;
            const gradient = loadingGradient(domain.config?.loading_gradient);
            if (gradient === this.gradient()) return;
            this.gradient.set(gradient);
            localStorage.setItem(GRADIENT_CACHE_KEY, gradient);
        };
        // The client loads the domain before it reports online, so one
        // listener updates both. It runs now and on each online change.
        this.subscription(
            'online',
            online_state.subscribe((is_online) => {
                this.online.set(is_online);
                if (is_online) {
                    this.connection_checked.set(true);
                    this.clearTimeout('initial-connection');
                }
                update_gradient();
            }),
        );
    }
}
