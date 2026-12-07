import {
    Component,
    ElementRef,
    afterRenderEffect,
    computed,
    inject,
    input,
    linkedSignal,
    signal,
} from '@angular/core';
import { CustomTooltipComponent } from './custom-tooltip.component';
import { TranslatePipe } from './translate.pipe';

/**
 * Most items that a list cell renders, and most items in its tooltip. The
 * "+N" count includes the rest.
 */
const MAX_ITEMS = 50;

/** Whether two lists have the same items in the same order */
function sameItems(a: readonly unknown[], b: readonly unknown[]) {
    return a === b || (a.length === b.length && a.every((_, i) => _ === b[i]));
}

/**
 * Number of items that fit on one line in front of a "+N" count. The
 * result is at least 1. The cell cuts the first item when it is too wide.
 * @param widths Widths of the rendered items, in order
 * @param more Width of the "+N" count
 * @param gap Space between two items
 * @param space Width of the line
 * @param rest Number of items that are not rendered
 */
export function fitItems(
    widths: readonly number[],
    more: number,
    gap: number,
    space: number,
    rest = 0,
): number {
    const total = widths.reduce((sum, w, i) => sum + w + (i ? gap : 0), 0);
    if (!rest && total <= space) return widths.length;
    let used = more;
    for (let i = 0; i < widths.length; i++) {
        used += widths[i] + gap;
        if (used > space) return Math.max(1, i);
    }
    return Math.max(1, widths.length);
}

/**
 * Chips for a list value in a table cell. On one line, the cell shows the
 * items that fit and a "+N" count for the others. A hover on, a tap on or
 * keyboard focus on the count shows the hidden items in a tooltip. With
 * `wrap` and in print, all rendered items show on more lines, e.g. in row
 * details. The "+N" count then shows only the items after `MAX_ITEMS`.
 *
 * Hidden chips stay in the page, out of the layout and invisible, so that
 * the cell can measure their widths again.
 */
@Component({
    selector: 'table-list',
    template: `
        @for (item of rendered(); track $index) {
            @let shown = wrap() || $index < visible();
            <span
                list-item
                status-chip
                class="min-w-0 px-2 print:visible print:static"
                [class.shrink-0]="!($first && visible() === 1)"
                [class.invisible]="!shown"
                [class.absolute]="!shown"
                [attr.title]="$first && visible() === 1 ? item : null"
                [style.--chip]="'var(--info)'"
            >
                <span class="truncate">{{ item }}</span>
            </span>
        }
        <button
            list-more
            status-chip
            type="button"
            customTooltip
            xPosition="start"
            yPosition="top"
            [hover]="true"
            [tap]="true"
            [content]="hidden_list"
            class="min-w-9 shrink-0 justify-center px-2"
            [class.invisible]="!hidden_count()"
            [class.absolute]="!hidden_count()"
            [class.print:hidden]="!rest()"
            [style.--chip]="'var(--base-content)'"
        >
            <span aria-hidden="true" class="print:hidden">
                +{{ hidden_count() }}
            </span>
            <span aria-hidden="true" class="hidden print:inline">
                +{{ rest() }}
            </span>
            <span class="sr-only">
                {{
                    'COMMON.HIDDEN_ITEMS'
                        | translate: { count: hidden_count() }
                }}:
                {{ hidden_text() }}
            </span>
        </button>
        <ng-template #hidden_list>
            <ul
                hidden-items
                class="bg-base-100 border-base-300 m-0 mt-1 flex max-w-80 list-none flex-wrap gap-1 rounded-lg border p-2 shadow-lg"
            >
                @for (item of hidden_items(); track $index) {
                    <li
                        status-chip
                        class="min-w-0 px-2"
                        [style.--chip]="'var(--info)'"
                    >
                        <span class="truncate">{{ item }}</span>
                    </li>
                }
                @if (tooltip_rest()) {
                    <li hidden-rest class="px-1 text-xs opacity-60">
                        {{
                            'COMMON.HIDDEN_ITEMS'
                                | translate: { count: tooltip_rest() }
                        }}
                    </li>
                }
            </ul>
        </ng-template>
    `,
    imports: [CustomTooltipComponent, TranslatePipe],
    host: {
        class: 'relative flex min-w-0 flex-1 gap-1 px-3 print:flex-wrap print:overflow-visible print:py-1',
        '[class.flex-wrap]': 'wrap()',
        '[class.py-1]': 'wrap()',
        '[class.overflow-hidden]': '!wrap()',
    },
})
export class TableListComponent {
    /** Items of the list. Each item shows as a chip. */
    public readonly items = input<readonly unknown[]>([]);
    /** Show all items on more lines, e.g. in the row details */
    public readonly wrap = input(false);

    private readonly _element = inject<ElementRef<HTMLElement>>(ElementRef);
    /** Width of the line, from a ResizeObserver */
    private readonly _space = signal(0);
    /** Widths of the rendered items, measured once for each list */
    private _widths: number[] = [];
    private _measured: readonly unknown[] | null = null;

    /**
     * Items, with a new reference only when an item changes. A `value`
     * function that makes a new array for each render does not reset the
     * cell.
     */
    private readonly _list = computed(() => this.items(), {
        equal: sameItems,
    });
    public readonly rendered = computed(() => this._list().slice(0, MAX_ITEMS));
    /**
     * Number of items on the line. It is reset when the items change, so
     * that the next measure sees all items at their full width.
     */
    public readonly visible = linkedSignal({
        source: this._list,
        computation: () => MAX_ITEMS,
    });
    /** Number of items that show as chips */
    private readonly _shown = computed(() =>
        Math.min(
            this.wrap() ? MAX_ITEMS : this.visible(),
            this.rendered().length,
        ),
    );
    public readonly hidden_count = computed(
        () => this._list().length - this._shown(),
    );
    /** Number of items that are not rendered. Print shows this count. */
    public readonly rest = computed(
        () => this._list().length - this.rendered().length,
    );
    /** Items behind the "+N" count, at most `MAX_ITEMS` */
    public readonly hidden_items = computed(() =>
        this._list().slice(this._shown(), this._shown() + MAX_ITEMS),
    );
    /** Number of hidden items that the tooltip does not list */
    public readonly tooltip_rest = computed(
        () => this.hidden_count() - this.hidden_items().length,
    );
    /** Hidden items for screen readers */
    public readonly hidden_text = computed(() =>
        this.hidden_items().join(', '),
    );

    constructor() {
        afterRenderEffect((onCleanup) => {
            if (this.wrap() || typeof ResizeObserver === 'undefined') return;
            const observer = new ResizeObserver(([entry]) =>
                this._space.set(entry.contentRect.width),
            );
            observer.observe(this._element.nativeElement);
            onCleanup(() => observer.disconnect());
        });

        afterRenderEffect({
            earlyRead: () => {
                const items = this._list();
                const space = this._space();
                if (this.wrap() || !space) return null;
                const host = this._element.nativeElement;
                if (this._measured !== items) {
                    this._widths = Array.from(
                        host.querySelectorAll<HTMLElement>('[list-item]'),
                        (_) => _.offsetWidth,
                    );
                    this._measured = items;
                }
                const more =
                    host.querySelector<HTMLElement>('[list-more]')
                        ?.offsetWidth ?? 0;
                const gap = parseFloat(getComputedStyle(host).columnGap) || 0;
                return fitItems(
                    this._widths,
                    more,
                    gap,
                    space,
                    items.length - this._widths.length,
                );
            },
            write: (count) => {
                const value = count();
                if (value !== null) this.visible.set(value);
            },
        });
    }
}
