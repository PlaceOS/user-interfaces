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

/** Most items that a list cell renders. The "+N" count includes the rest. */
const MAX_ITEMS = 50;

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
 * items that fit and a "+N" count for the others. The full list shows on
 * hover. With `wrap`, all items show on more lines, e.g. in row details.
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
                class="min-w-0 px-2"
                [class.shrink-0]="!($first && visible() === 1)"
                [class.invisible]="!shown"
                [class.absolute]="!shown"
                [style.--chip]="'var(--info)'"
            >
                <span class="truncate">{{ item }}</span>
            </span>
        }
        @if (!wrap()) {
            <span
                list-more
                status-chip
                class="min-w-9 shrink-0 justify-center px-2"
                [class.invisible]="!hidden_count()"
                [class.absolute]="!hidden_count()"
                [style.--chip]="'var(--base-content)'"
            >
                <span aria-hidden="true">+{{ hidden_count() }}</span>
                <span class="sr-only">{{ hidden_text() }}</span>
            </span>
        }
    `,
    host: {
        class: 'relative flex min-w-0 flex-1 gap-1 px-3',
        '[class.flex-wrap]': 'wrap()',
        '[class.py-1]': 'wrap()',
        '[class.overflow-hidden]': '!wrap()',
        '[attr.title]': 'wrap() ? null : items().join(", ")',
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

    public readonly rendered = computed(() =>
        this.items().slice(0, MAX_ITEMS),
    );
    /**
     * Number of items on the line. It is reset when the items change, so
     * that the next measure sees all items at their full width.
     */
    public readonly visible = linkedSignal({
        source: this.items,
        computation: () => MAX_ITEMS,
    });
    public readonly hidden_count = computed(() =>
        this.wrap()
            ? 0
            : this.items().length -
              Math.min(this.visible(), this.rendered().length),
    );
    /** Items behind the "+N" count, for screen readers */
    public readonly hidden_text = computed(() => {
        const items = this.items();
        return items.slice(items.length - this.hidden_count()).join(', ');
    });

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
                const items = this.items();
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
