import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { NgTemplateOutlet } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    Signal,
    signal,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { i18n } from '@placeos/common';
import {
    IconComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { ExploreSearchService, SearchResult } from '@placeos/explore';
import { ScheduleStateService } from '../schedule/schedule-state.service';
import { navRoutes } from './nav-routes';

/** Most search results that the palette lists */
const MAX_RESULTS = 50;

/** Translation keys of the search result types. Role types show as is */
const TYPE_NAMES: Record<string, string> = {
    space: 'RESOURCE.ROOM',
    user: 'COMMON.PERSON',
    contact: 'COMMON.PERSON',
    feature: 'APP.WORKPLACE.SEARCH_TYPE_FEATURE',
};

/** Apple devices use ⌘ for the shortcut, others use Ctrl */
const IS_APPLE = /Mac|iPhone|iPad/.test(globalThis.navigator?.userAgent ?? '');

/** Label of the keyboard shortcut that opens the search palette */
export const SEARCH_SHORTCUT = IS_APPLE ? '⌘K' : 'Ctrl K';

/** Whether the key press is ⌘K on Apple devices or Ctrl+K on others */
export function isSearchShortcut(event: KeyboardEvent) {
    const modifier = IS_APPLE ? event.metaKey : event.ctrlKey;
    return modifier && event.key?.toLowerCase() === 'k';
}

const RESULT_ICONS: Record<SearchResult['type'], string> = {
    space: 'meeting_room',
    user: 'person',
    contact: 'contact_phone',
    feature: 'place',
};

/** Row of the palette: a page of the app or a search result */
interface PaletteItem {
    /** Position in the full list, for keyboard selection */
    index: number;
    key: string;
    name: string;
    description: string;
    icon: string;
    /** Translation key or text of the type label. Pages have none */
    badge: string;
    route: string;
    query?: Record<string, string>;
    external?: boolean;
}

/** Query parameters of the Explore page that show a search result */
export function searchResultQuery(result: SearchResult) {
    if (result.type === 'space') return { space: result.id };
    if (result.type === 'user' || result.is_role) return { user: result.id };
    return { locate: result.id, name: result.name, zone: result.zone };
}

/** Whether the search palette shows. There is one palette at a time */
const palette_open = signal(false);

/** Whether the search palette shows. The search buttons use it */
export function searchPaletteOpen(): Signal<boolean> {
    return palette_open.asReadonly();
}

/**
 * Open the search palette at the top centre of the screen. Returns the
 * dialog that is open already, if there is one.
 */
export function openSearchPalette(dialog: Dialog, overlay: Overlay) {
    const open = dialog.openDialogs.find(
        (ref) => ref.componentInstance instanceof SearchPaletteComponent,
    );
    if (open) return open;
    const ref = dialog.open(SearchPaletteComponent, {
        width: '40rem',
        maxWidth: 'calc(100vw - 2rem)',
        panelClass: 'search-palette-dialog',
        ariaLabel: i18n('APP.WORKPLACE.GLOBAL_SEARCH_LABEL'),
        positionStrategy: overlay
            .position()
            .global()
            .centerHorizontally()
            .top('12vh'),
    });
    palette_open.set(true);
    ref.closed.subscribe(() => palette_open.set(false));
    return ref;
}

/**
 * Command palette for the global search. It lists the pages of the app that
 * match the text, and the people and spaces that the search finds. The arrow
 * keys select a row and Enter opens it.
 */
@Component({
    selector: 'search-palette',
    template: `
        <div class="border-base-200 flex items-center gap-3 border-b px-4">
            <icon class="text-2xl opacity-60" aria-hidden="true">search</icon>
            <!--
                Not ngModel: it reads input only after the first update
                pass of the dialog, so it lost text typed before that pass.
            -->
            <input
                #input
                name="search-palette-input"
                class="h-14 w-1/2 flex-1 bg-transparent text-lg outline-hidden"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="search-palette-list"
                [attr.aria-activedescendant]="active_id()"
                [placeholder]="'APP.WORKPLACE.GLOBAL_SEARCH' | translate"
                [attr.aria-label]="
                    'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate
                "
                [value]="filter()"
                (input)="setFilter(input.value)"
                (keydown)="onKeydown($event)"
            />
            @if (loading()) {
                <app-spinner [diameter]="24" />
            }
            <kbd>esc</kbd>
        </div>
        <div
            id="search-palette-list"
            role="listbox"
            class="max-h-[min(60vh,28rem)] overflow-y-auto p-2"
        >
            @for (section of sections(); track section.id) {
                <div
                    role="presentation"
                    class="px-3 pt-2 pb-1 text-xs font-medium opacity-60"
                >
                    {{ section.heading | translate }}
                </div>
                @for (item of section.items; track item.key) {
                    @if (item.external) {
                        <a
                            role="option"
                            [id]="'search-palette-' + item.index"
                            [attr.aria-selected]="item.index === active()"
                            [class.selected]="item.index === active()"
                            [href]="item.route"
                            target="_blank"
                            rel="noopener noreferrer"
                            (click)="close()"
                            (mousemove)="active.set(item.index)"
                        >
                            <ng-container
                                [ngTemplateOutlet]="row"
                                [ngTemplateOutletContext]="{ item }"
                            />
                        </a>
                    } @else {
                        <a
                            role="option"
                            [id]="'search-palette-' + item.index"
                            [attr.aria-selected]="item.index === active()"
                            [class.selected]="item.index === active()"
                            [routerLink]="item.route"
                            [queryParams]="item.query"
                            (click)="close()"
                            (mousemove)="active.set(item.index)"
                        >
                            <ng-container
                                [ngTemplateOutlet]="row"
                                [ngTemplateOutletContext]="{ item }"
                            />
                        </a>
                    }
                }
            }
            @if (!items().length && !loading()) {
                <div empty class="p-6 text-center opacity-60">
                    {{ 'COMMON.SEARCH_EMPTY' | translate }}
                </div>
            }
        </div>
        <div
            class="border-base-200 flex items-center gap-4 border-t px-4 py-2 text-xs opacity-60"
            aria-hidden="true"
        >
            <span class="flex items-center gap-1">
                <kbd>↑</kbd><kbd>↓</kbd>
            </span>
            <span class="flex items-center gap-1"><kbd>↵</kbd></span>
        </div>
        <ng-template #row let-item="item">
            <icon class="text-xl opacity-70" aria-hidden="true">{{
                item.icon
            }}</icon>
            <div class="min-w-0 flex-1">
                <div class="truncate">{{ item.name }}</div>
                @if (item.description) {
                    <div class="truncate text-xs opacity-60">
                        {{ item.description }}
                    </div>
                }
            </div>
            @if (item.badge) {
                <span
                    badge
                    class="border-base-300 rounded border px-2 py-0.5 text-xs capitalize"
                    >{{ item.badge | translate }}</span
                >
            }
            @if (item.index === active()) {
                <icon class="text-lg opacity-60" aria-hidden="true"
                    >keyboard_return</icon
                >
            }
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
            }

            a {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                min-height: 3rem;
                padding: 0.375rem 0.75rem;
                border-radius: 0.5rem;
            }

            a.selected {
                background-color: var(--base-200);
            }

            kbd {
                min-width: 1.5rem;
                padding: 0.125rem 0.375rem;
                border: 1px solid var(--base-300);
                border-radius: 0.25rem;
                font-family: inherit;
                font-size: 0.75rem;
                text-align: center;
                opacity: 0.8;
            }
        `,
    ],
    imports: [
        IconComponent,
        NgTemplateOutlet,
        RouterModule,
        SpinnerComponent,
        TranslatePipe,
    ],
})
export class SearchPaletteComponent {
    private _dialog_ref = inject(DialogRef);
    private _router = inject(Router);
    private _service = inject(ExploreSearchService);
    private _schedule = inject(ScheduleStateService);

    private readonly _pages = navRoutes().visible_routes;

    public readonly filter = signal('');
    public readonly loading = this._service.loading;
    /** Index of the selected row in `items` */
    public readonly active = signal(0);

    public readonly sections = computed(() => {
        const text = this.filter().trim().toLowerCase();
        const pages = this._pages().filter((page) =>
            page.name.toLowerCase().includes(text),
        );
        const results = text
            ? this._service.global_search_results().slice(0, MAX_RESULTS)
            : [];
        let index = 0;
        const sections = [
            {
                id: 'pages',
                heading: 'APP.WORKPLACE.SEARCH_PAGES',
                items: pages.map(
                    (page): PaletteItem => ({
                        index: index++,
                        key: `page-${page.id}`,
                        name: page.name,
                        description: '',
                        icon: page.icon,
                        badge: '',
                        route: page.route,
                        external: page.external,
                    }),
                ),
            },
            {
                id: 'results',
                heading: 'APP.WORKPLACE.SEARCH_PEOPLE_SPACES',
                items: results.map(
                    (result): PaletteItem => ({
                        index: index++,
                        key: `${result.type}-${result.id}`,
                        name: result.name,
                        description: result.description,
                        icon: RESULT_ICONS[result.type] || 'search',
                        badge: TYPE_NAMES[result.type] || result.type,
                        route: '/explore',
                        query: searchResultQuery(result),
                    }),
                ),
            },
        ];
        return sections.filter((section) => section.items.length);
    });

    public readonly items = computed(() =>
        this.sections().flatMap((section) => section.items),
    );

    public readonly active_id = computed(() =>
        this.items().length ? `search-palette-${this.active()}` : null,
    );

    constructor() {
        // Results near bookings in progress show first
        effect(() => {
            const in_progress = this._schedule
                .bookings()
                .filter(
                    (b) => b.state === 'in_progress' || b.state === 'started',
                );
            this._service.setInProgressBookings(in_progress);
        });
        this._service.setFilter('');
        inject(DestroyRef).onDestroy(() => this._service.setFilter(''));
    }

    public setFilter(text: string) {
        this.filter.set(text);
        this.active.set(0);
        this._service.setFilter(text);
    }

    /** Move the selection with the arrow keys and open it with Enter */
    public onKeydown(event: KeyboardEvent) {
        const count = this.items().length;
        if (!count) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            this.active.set((this.active() + step + count) % count);
            document
                .getElementById(`search-palette-${this.active()}`)
                ?.scrollIntoView({ block: 'nearest' });
        } else if (event.key === 'Enter') {
            event.preventDefault();
            this.open(this.items()[Math.min(this.active(), count - 1)]);
        }
    }

    public open(item: PaletteItem) {
        if (item.external) {
            window.open(item.route, '_blank', 'noopener,noreferrer');
        } else {
            this._router.navigate([item.route], { queryParams: item.query });
        }
        this.close();
    }

    public close() {
        this._dialog_ref.close();
    }
}
