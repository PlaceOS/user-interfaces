import { Dialog } from '@angular/cdk/dialog';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Overlay } from '@angular/cdk/overlay';
import { NgTemplateOutlet } from '@angular/common';
import {
    afterEveryRender,
    Component,
    computed,
    ElementRef,
    inject,
    signal,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterModule } from '@angular/router';
import {
    i18n,
    settingSignal,
    SettingsService,
    themedLogo,
    userSignal,
} from '@placeos/common';
import {
    AuthenticatedImageDirective,
    IconComponent,
    TooltipDirective,
    TranslatePipe,
    UserAvatarComponent,
    UserControlsSidebarComponent,
} from '@placeos/components';
import { map } from 'rxjs/operators';
import { navRoutes } from './nav-routes';
import {
    openSearchPalette,
    SEARCH_SHORTCUT,
    searchPaletteOpen,
} from './search-palette.component';

/** Place of the highlight behind the active link in the nav */
interface IndicatorPlace {
    top: number;
    height: number;
    visible: boolean;
    /** False for the first place, so the highlight does not slide in from the top */
    animate: boolean;
}

/** Media query of the width that shows the link names */
const WIDE_QUERY = '(min-width: 1024px)';

/**
 * Navigation at the left side of the app. The app root shows it in place of
 * the topbar when the `sidebar_nav` setting is on. It shows icons only below
 * the `lg` width, and it is hidden below the `sm` width.
 */
@Component({
    selector: 'workplace-sidebar',
    host: {
        class: 'border-base-200 bg-base-100 relative z-50 hidden h-full w-16 shrink-0 flex-col border-r pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] shadow-sm sm:flex lg:w-60',
    },
    template: `
        <a
            name="nav-logo"
            class="flex min-h-14 items-center gap-2 px-3 py-2"
            [routerLink]="['/-']"
        >
            <img
                auth
                class="max-h-10 max-w-full object-contain lg:max-w-36"
                alt="Logo"
                [source]="logo()"
            />
            @if (title()) {
                <span class="hidden truncate lg:block">{{ title() }}</span>
            }
        </a>
        @if (search()) {
            <div class="px-2 pb-1">
                <button
                    ripple
                    type="button"
                    name="global-search"
                    aria-haspopup="dialog"
                    class="flex h-10 w-full items-center justify-center gap-2 rounded-lg lg:justify-start lg:px-3"
                    [class.bg-base-200]="!search_active()"
                    [class.hover:bg-base-300]="!search_active()"
                    [class.bg-secondary]="search_active()"
                    [class.text-secondary-content]="search_active()"
                    [attr.aria-expanded]="search_active()"
                    [attr.aria-label]="
                        'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate
                    "
                    [appTooltip]="search_tooltip()"
                    [appTooltipDisabled]="wide()"
                    appTooltipPosition="right"
                    (click)="openSearch()"
                >
                    <icon class="text-xl opacity-70" aria-hidden="true"
                        >search</icon
                    >
                    <span
                        class="hidden flex-1 text-left text-sm opacity-60 lg:block"
                        >{{ 'APP.WORKPLACE.SEARCH_OPEN' | translate }}</span
                    >
                    <kbd
                        class="hidden rounded border border-current px-1.5 text-xs opacity-60 lg:block"
                        >{{ shortcut }}</kbd
                    >
                </button>
            </div>
        }
        <nav
            #nav
            class="relative isolate flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-2"
            [attr.aria-label]="menu_label()"
        >
            <!-- Slides behind the links to the active link. It stays when no
                 link is active, so it can slide from where it was. -->
            <span
                nav-indicator
                aria-hidden="true"
                [style.transform]="'translateY(' + indicator().top + 'px)'"
                [style.height.px]="indicator().height"
                [style.opacity]="indicator().visible ? 1 : 0"
                [style.transition]="indicator().animate ? null : 'none'"
            ></span>
            @for (route of visible_routes(); track route.id) {
                @if (route.external) {
                    <a
                        ripple
                        [name]="'nav-' + route.id"
                        [href]="route.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        [appTooltip]="route.name"
                        [appTooltipDisabled]="wide()"
                        appTooltipPosition="right"
                    >
                        <ng-container
                            [ngTemplateOutlet]="link_contents"
                            [ngTemplateOutletContext]="{ route }"
                        />
                    </a>
                } @else {
                    <a
                        ripple
                        [name]="'nav-' + route.id"
                        [routerLink]="route.route"
                        routerLinkActive="active"
                        ariaCurrentWhenActive="page"
                        [appTooltip]="route.name"
                        [appTooltipDisabled]="wide()"
                        appTooltipPosition="right"
                    >
                        <ng-container
                            [ngTemplateOutlet]="link_contents"
                            [ngTemplateOutletContext]="{ route }"
                        />
                    </a>
                }
            }
        </nav>
        <div
            ripple
            class="border-base-200 hover:bg-base-200 flex items-center gap-3 border-t p-3 transition-colors"
        >
            <user-controls-sidebar #user_controls class="relative z-10">
                <a-user-avatar [user]="user()" />
            </user-controls-sidebar>
            <!-- Mouse target that covers the whole section. Keyboard and
                 screen reader users use the avatar button -->
            <button
                type="button"
                tabindex="-1"
                aria-hidden="true"
                name="user-section"
                class="min-w-0 flex-1 cursor-pointer text-left text-sm before:absolute before:inset-0"
                (click)="user_controls.open()"
            >
                <span class="hidden truncate lg:block">{{ user().name }}</span>
            </button>
        </div>
        <ng-template #link_contents let-route="route">
            <icon filled class="text-xl" aria-hidden="true">{{
                route.icon
            }}</icon>
            <icon
                outline
                className="material-symbols-outlined"
                class="text-xl"
                aria-hidden="true"
                >{{ route.icon }}</icon
            >
            <span class="hidden truncate lg:block">{{ route.name }}</span>
        </ng-template>
    `,
    styles: [
        `
            [nav-indicator] {
                position: absolute;
                top: 0;
                inset-inline: 0.5rem;
                z-index: -1;
                border-radius: 0.5rem;
                background-color: color-mix(
                    in srgb,
                    var(--secondary) 12%,
                    transparent
                );
                transition:
                    transform 200ms cubic-bezier(0.2, 0, 0, 1),
                    height 200ms cubic-bezier(0.2, 0, 0, 1),
                    opacity 150ms;
            }

            @media (prefers-reduced-motion: reduce) {
                [nav-indicator] {
                    transition: none !important;
                }
            }

            nav a {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.75rem;
                min-height: 2.75rem;
                padding: 0 0.75rem;
                border-radius: 0.5rem;
                opacity: 0.7;
                transition:
                    color 150ms,
                    opacity 150ms;
            }

            nav a:hover {
                background-color: var(--base-200);
                opacity: 1;
            }

            /* The indicator shows the background of the active link */
            nav a.active {
                background-color: transparent;
                color: var(--secondary);
                font-weight: 500;
                opacity: 1;
            }

            @media (min-width: 1024px) {
                nav a {
                    justify-content: flex-start;
                }
            }

            nav a:not(.active) [filled],
            nav a.active [outline] {
                display: none;
            }
        `,
    ],
    imports: [
        AuthenticatedImageDirective,
        IconComponent,
        NgTemplateOutlet,
        RouterModule,
        TooltipDirective,
        TranslatePipe,
        UserAvatarComponent,
        UserControlsSidebarComponent,
    ],
})
export class SidebarComponent {
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);
    private _overlay = inject(Overlay);

    public readonly visible_routes = navRoutes().visible_routes;
    public readonly user = userSignal();
    public readonly logo = themedLogo();
    private readonly _global_search = settingSignal('global_search', true);
    public readonly search = computed(() => this._global_search() !== false);
    public readonly menu_label = computed(() => i18n('APP.WORKPLACE.MENU'));
    /** Keyboard shortcut that opens the search palette */
    public readonly shortcut = SEARCH_SHORTCUT;
    /** Whether the palette shows, so the search button shows as pressed */
    public readonly search_active = searchPaletteOpen();
    public readonly search_tooltip = computed(
        () => `${i18n('APP.WORKPLACE.SEARCH_OPEN')} (${this.shortcut})`,
    );
    /** Link names show at this width, so the tooltips are not necessary */
    public readonly wide = toSignal(
        inject(BreakpointObserver)
            .observe(WIDE_QUERY)
            .pipe(map((state) => state.matches)),
        { initialValue: false },
    );

    /** Place of the sliding highlight. With no active link it hides */
    public readonly indicator = signal<IndicatorPlace>(
        { top: 0, height: 0, visible: false, animate: false },
        {
            equal: (a, b) =>
                a.top === b.top &&
                a.height === b.height &&
                a.visible === b.visible &&
                a.animate === b.animate,
        },
    );
    private readonly _nav = viewChild.required<ElementRef<HTMLElement>>('nav');

    constructor() {
        // The active link changes after navigation, and links can move when
        // the features change. The equality check of the signal stops a
        // render loop.
        afterEveryRender({
            read: () => {
                const link =
                    this._nav().nativeElement.querySelector<HTMLElement>(
                        'a.active',
                    );
                const last = this.indicator();
                this.indicator.set(
                    link
                        ? {
                              top: link.offsetTop,
                              height: link.offsetHeight,
                              visible: true,
                              // With no last place, show the first place at once
                              animate: last.height > 0,
                          }
                        : { ...last, visible: false },
                );
            },
        });
    }

    /** ⌘K and Ctrl+K are handled by the search button of the hidden topbar */
    public openSearch() {
        openSearchPalette(this._dialog, this._overlay);
    }

    /** Text of the page title setting */
    public title() {
        return this._settings.value<string>('page_title');
    }
}
