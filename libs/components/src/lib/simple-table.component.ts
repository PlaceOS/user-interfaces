import { CommonModule } from '@angular/common';
import {
    Component,
    ElementRef,
    TemplateRef,
    afterRenderEffect,
    computed,
    effect,
    inject,
    input,
    model,
    output,
    signal,
    untracked,
    viewChild,
    viewChildren,
} from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { Observable, Subject, Subscription } from 'rxjs';
import { CustomTooltipComponent } from './custom-tooltip.component';
import { IconComponent } from './icon.component';
import { LoadErrorComponent } from './load-error.component';
import { TableListComponent } from './table-list.component';
import { TranslatePipe } from './translate.pipe';

/**
 * Column of a `simple-table`. `T` is the type of a row. A table checks the
 * `value` function of its columns against the type of its rows.
 */
export interface TableColumn<T extends object = object> {
    key: string;
    name: string;
    sortable?: boolean;
    /** Compare two column values for the sort */
    sort_fn?: (a: unknown, b: unknown) => number;
    filterable?: boolean;
    content?: string | TemplateRef<any> | Component;
    size?: string;
    show?: boolean;
    empty?: string;
    /**
     * Pin the column to an edge while the table scrolls sideways. A pinned
     * column that has other pinned columns between it and its edge needs a
     * length `size` on those columns, e.g. `9rem`.
     */
    sticky?: 'start' | 'end';
    /**
     * Let the column move into the row details when the table is too narrow.
     * Higher numbers move first, but a column that is empty in every row
     * moves before all others. Columns without a priority always show.
     * The table counts the first length in `size` as the column's smallest
     * width, or 8rem when `size` has no length.
     */
    priority?: number;
    /** Put the header and value at the end of the cell, e.g. for numbers */
    align?: 'start' | 'end';
    /**
     * Where a long value is cut. `middle` keeps the last part of the value,
     * e.g. the number at the end of an ID. Only for columns without `content`.
     */
    truncate?: 'end' | 'middle';
    /**
     * Value of the column for a row, when it is not the row field `key`,
     * e.g. a nested field. The table sorts, shows and finds empty columns
     * with it. A `content` template gets it as `data`. A list cell compares
     * a new list with the old one by its items, so a new array with the same
     * items does not measure the cell again.
     */
    value?: (row: T) => unknown;
}

/** Rows that share a `group_by` key and are next to each other */
export interface TableGroup<T> {
    key: string;
    rows: T[];
}

/** Context of a `group_template` */
export interface TableGroupContext<T> {
    $implicit: string;
    key: string;
    rows: T[];
}

/** Height of the rows. Compact rows are 2.5rem and comfortable rows are 3rem. */
export type TableDensity = 'compact' | 'comfortable';

/** Widths of the selection and row details columns */
const SELECT_WIDTH = '2.5rem';
const EXPAND_WIDTH = '2rem';
/** Smallest width of a column without a length in its `size`, in rem */
const DEFAULT_MIN_WIDTH_REM = 8;

const collator = new Intl.Collator();

/**
 * Smallest width of a column in pixels, from the first length in its `size`.
 * Supports `px`, `rem` and `em`, alone or as the minimum of `minmax()`.
 */
function columnMinWidth(size: string | undefined, rem: number): number {
    const min = size?.match(/^minmax\(\s*([^,]+),/)?.[1] ?? size ?? '';
    const length = min.trim().match(/^(\d*\.?\d+)(px|rem|em)$/);
    if (!length) return DEFAULT_MIN_WIDTH_REM * rem;
    return Number(length[1]) * (length[2] === 'px' ? 1 : rem);
}

/** CSS sum of lengths, for the offset of a pinned column */
function sumLengths(lengths: readonly string[]): string {
    if (!lengths.length) return '0px';
    return lengths.length === 1 ? lengths[0] : `calc(${lengths.join(' + ')})`;
}

/** Longest end part that a middle cut keeps after a separator */
const MIDDLE_TAIL_MAX = 12;
/** End part that a middle cut keeps when the text has no near separator */
const MIDDLE_TAIL = 6;

/**
 * Split text for a middle cut. The end part starts at the last separator,
 * e.g. `-045` of `desk-bld-01-045`, or is the last 6 characters.
 */
export function splitMiddle(text: string): [string, string] {
    const separator = Math.max(
        ...['-', '_', '.', '/', ':', ' '].map((_) => text.lastIndexOf(_)),
    );
    const start =
        separator > 0 && text.length - separator <= MIDDLE_TAIL_MAX
            ? separator
            : text.length - MIDDLE_TAIL;
    if (start <= 0) return [text, ''];
    return [text.slice(0, start), text.slice(start)];
}

/** Whether a value has no data: nothing, empty text or an empty list */
function isEmptyValue(value: unknown) {
    if (Array.isArray(value)) return value.length === 0;
    return value === null || value === undefined || value === '';
}

/** Value of a column in a row, from its `value` function or its `key` */
export function cellValue<T extends object>(
    column: TableColumn<T>,
    row: T,
): unknown {
    if (column.value) return column.value(row);
    return (row as Record<string, unknown> | null)?.[column.key];
}

/** Whether a value sorts last: nothing or an empty list */
function isBlank(value: unknown) {
    return value == null || (Array.isArray(value) && !value.length);
}

/** Parts of a table row that are not the row's own cells */
const ROW_EXTRAS = '[row-details], [child-node]';

/** Controls in a cell that handle their own clicks and keys */
const CELL_CONTROLS =
    'a, button, input, select, textarea, label, [contenteditable], [role="button"], [tabindex]';

/**
 * Default column sort. Numbers sort by value and other values by text.
 * Lists sort by their items. Empty values and empty lists sort last.
 */
function compareValues(a: unknown, b: unknown): number {
    if (isBlank(a) || isBlank(b)) {
        return isBlank(a) ? (isBlank(b) ? 0 : 1) : -1;
    }
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    const text = (v: unknown) =>
        typeof v === 'string'
            ? v
            : Array.isArray(v)
              ? v.join(', ')
              : JSON.stringify(v);
    return collator.compare(text(a), text(b));
}

/** Text of a value for the filter. Uses nested values, not object keys. */
function searchText(value: unknown, depth = 0): string {
    if (value == null) return '';
    if (value instanceof Date) return value.toISOString();
    if (typeof value !== 'object') return `${value}`;
    if (depth >= 4) return '';
    return Object.values(value)
        .map((item) => searchText(item, depth + 1))
        .join(' ');
}

/** Key of one row's measured height in a virtual table */
type HeightKey<T> = string | T | symbol;

/**
 * Lower case text that the table filter searches for a row. Uses the values
 * of `keys`, or of all fields. Use it to match rows the same way as the table.
 */
export function rowSearchText(
    row: object,
    keys: readonly string[] = Object.keys(row),
): string {
    return keys
        .map((key) => searchText(row[key]))
        .join('\n')
        .toLowerCase();
}

@Component({
    selector: 'simple-table',
    template: `
        <div
            role="table"
            class="grid min-w-min border-(--table-border)"
            [class.rounded-lg]="bordered()"
            [class.border]="bordered()"
            [attr.data-bordered]="bordered() ? '' : null"
            [attr.data-density]="density()"
            [style.gridTemplateColumns]="column_template()"
            [style.minWidth]="min_width() || null"
            [attr.aria-rowcount]="
                data_view().length + groups().count + (show_header() ? 1 : 0)
            "
        >
            @if (show_header()) {
                <div #table_header table-header role="row">
                    @if (expandable()) {
                        <div
                            row-expander
                            role="columnheader"
                            class="border-base-300 flex h-8 items-center justify-center border-b text-xs"
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[0]"
                            [style.gridColumn]="'1 / 2'"
                        >
                            @if (collapsed_columns().length) {
                                <!-- Shows which columns folded, and opens them in every row -->
                                <div
                                    customTooltip
                                    xPosition="start"
                                    yPosition="top"
                                    [content]="hidden_columns_popup"
                                >
                                    <button
                                        hidden-columns
                                        type="button"
                                        class="flex h-6 min-w-7 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums"
                                        [attr.aria-label]="
                                            'COMMON.HIDDEN_COLUMNS'
                                                | translate
                                                    : {
                                                          count: collapsed_columns()
                                                              .length,
                                                      }
                                        "
                                    >
                                        +{{ collapsed_columns().length }}
                                    </button>
                                </div>
                            }
                        </div>
                    }
                    @if (selectable()) {
                        <div
                            row-selector
                            role="columnheader"
                            class="border-base-300 flex h-8 items-center justify-center border-b"
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[expandable() ? 1 : 0]"
                            [style.gridColumn]="
                                gridColumn(expandable() ? 1 : 0)
                            "
                        >
                            <input
                                #select_all
                                type="checkbox"
                                [checked]="all_selected()"
                                [indeterminate]="
                                    selected().length > 0 && !all_selected()
                                "
                                [disabled]="!selectable_keys().length"
                                [attr.aria-label]="
                                    'COMMON.SELECT_ALL' | translate
                                "
                                (change)="selectAll(select_all.checked)"
                            />
                        </div>
                    }
                    @for (
                        column of visible_columns();
                        track column.key + i;
                        let i = $index
                    ) {
                        @let pin = sticky().columns[i];
                        <div
                            header
                            role="columnheader"
                            [id]="'column-' + column.key"
                            class="border-base-300 flex h-8 min-w-0 border-b text-xs font-medium"
                            [style.gridColumn]="gridColumn(lead_count() + i)"
                            [attr.data-align]="column.align || null"
                            [class.sticky-start]="pin.side === 'start'"
                            [class.sticky-end]="pin.side === 'end'"
                            [style.left]="
                                pin.side === 'start' ? pin.offset : null
                            "
                            [style.right]="
                                pin.side === 'end' ? pin.offset : null
                            "
                            [attr.sticky-edge]="pin.edge ? pin.side : null"
                            [attr.aria-sort]="
                                !sortable() || column.sortable === false
                                    ? null
                                    : sort()?.key !== column.key
                                      ? 'none'
                                      : sort()?.reverse
                                        ? 'descending'
                                        : 'ascending'
                            "
                            [class.active]="sort()?.key === column.key"
                        >
                            @if (sortable() && column.sortable !== false) {
                                <button
                                    type="button"
                                    class="flex min-w-0 flex-1 items-center gap-1 px-3 text-left"
                                    [class.flex-row-reverse]="
                                        column.align === 'end'
                                    "
                                    (click)="setSort(column.key)"
                                >
                                    <span
                                        class="truncate"
                                        (mouseenter)="titleIfTruncated($event)"
                                    >
                                        {{ column.name || column.key }}
                                    </span>
                                    <icon
                                        class="text-[1.25em]"
                                        aria-hidden="true"
                                    >
                                        {{
                                            sort()?.key === column.key &&
                                            sort()?.reverse
                                                ? 'arrow_downward'
                                                : 'arrow_upward'
                                        }}
                                    </icon>
                                </button>
                            } @else {
                                <div
                                    class="flex min-w-0 flex-1 items-center px-3"
                                    [class.justify-end]="column.align === 'end'"
                                >
                                    <span
                                        class="truncate"
                                        (mouseenter)="titleIfTruncated($event)"
                                    >
                                        {{ column.name || column.key }}
                                    </span>
                                </div>
                            }
                        </div>
                    }
                </div>
            }
            @if (virtual_scroll()) {
                <div
                    aria-hidden="true"
                    class="col-span-full"
                    [style.height.px]="row_offsets()[virtual_range().start]"
                ></div>
            }
            @for (
                row of rendered_data();
                track rowKey(row) || row;
                let i = $index
            ) {
                @let index = row_offset() + i;
                @let last =
                    virtual_scroll()
                        ? index === data_view().length - 1
                        : i === rendered_data().length - 1;
                @let group = groups().starts.get(index);
                @if (group) {
                    <div
                        table-group
                        role="row"
                        class="border-base-300 col-span-full border-b text-xs"
                        [style.top]="show_header() ? '2rem' : '0'"
                        [attr.aria-rowindex]="
                            index +
                            (show_header() ? 1 : 0) +
                            groups().before[index]
                        "
                    >
                        <div
                            role="rowheader"
                            class="sticky left-0 flex min-h-8 w-fit items-center gap-2 px-3"
                            [attr.aria-colspan]="column_count()"
                        >
                            @if (group_template()) {
                                <ng-container
                                    *ngTemplateOutlet="
                                        group_template();
                                        context: {
                                            $implicit: group.key,
                                            key: group.key,
                                            rows: group.rows,
                                        }
                                    "
                                ></ng-container>
                            } @else {
                                <span class="font-medium">{{ group.key }}</span>
                                <span class="opacity-60">
                                    {{ group.rows.length }}
                                </span>
                            }
                        </div>
                    </div>
                }
                @let open = expandable() && isOpen(row);
                <div
                    #table_row
                    table-row
                    role="row"
                    [attr.data-row-index]="index"
                    [attr.data-open]="open ? '' : null"
                    [attr.data-selected]="
                        selectable() && selected_keys().has(rowKey(row))
                            ? ''
                            : null
                    "
                    [attr.aria-rowindex]="
                        index +
                        (show_header() ? 2 : 1) +
                        (groups().before[index] || 0)
                    "
                    [attr.tabindex]="clickable_rows ? 0 : null"
                    [class.cursor-pointer]="clickable_rows || canExpand(row)"
                    (click)="activateRow($event, row)"
                    (keydown.enter)="activateRow($event, row)"
                    (keydown.space)="activateRow($event, row)"
                >
                    @if (expandable()) {
                        <div
                            row-expander
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center justify-center border-(--table-border)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[0]"
                            [style.gridColumn]="'1 / 2'"
                        >
                            @if (
                                collapsed_columns().length || hasChildren(row)
                            ) {
                                <button
                                    type="button"
                                    class="hover:bg-base-200 flex size-7 items-center justify-center rounded-md"
                                    [attr.aria-expanded]="open"
                                    [attr.aria-controls]="
                                        collapsed_columns().length
                                            ? 'row-details-' + index
                                            : null
                                    "
                                    [attr.aria-label]="
                                        (open
                                            ? 'COMMON.HIDE_DETAILS'
                                            : 'COMMON.SHOW_DETAILS'
                                        ) | translate
                                    "
                                    (click)="toggleDetails(row)"
                                >
                                    <icon
                                        class="text-xl transition-transform duration-(--motion-fast)"
                                        [class.rotate-90]="open"
                                        aria-hidden="true"
                                    >
                                        chevron_right
                                    </icon>
                                </button>
                            }
                        </div>
                    }
                    @if (selectable()) {
                        @let key = rowKey(row);
                        <div
                            row-selector
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center justify-center border-(--table-border)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="sticky().lead"
                            [style.left]="sticky().lead?.[expandable() ? 1 : 0]"
                            [style.gridColumn]="
                                gridColumn(expandable() ? 1 : 0)
                            "
                            (click)="$event.stopPropagation()"
                        >
                            <input
                                #select_row
                                type="checkbox"
                                [checked]="selected_keys().has(key)"
                                [disabled]="!can_select()(row)"
                                [attr.aria-label]="
                                    ('COMMON.SELECT_ROW' | translate) +
                                    ' ' +
                                    rowLabel(row, index)
                                "
                                (change)="select(key, select_row.checked)"
                            />
                        </div>
                    }
                    @for (
                        column of visible_columns();
                        track column.key + j;
                        let j = $index
                    ) {
                        @let pin = sticky().columns[j];
                        <div
                            role="cell"
                            class="flex min-h-(--table-row-height) items-center border-(--table-border)"
                            [class.justify-between]="column.align !== 'end'"
                            [class.justify-end]="column.align === 'end'"
                            [class.tabular-nums]="column.align === 'end'"
                            [style.gridColumn]="gridColumn(lead_count() + j)"
                            [class.border-b]="
                                open ? !collapsed_columns().length : !last
                            "
                            [class.sticky-start]="pin.side === 'start'"
                            [class.sticky-end]="pin.side === 'end'"
                            [style.left]="
                                pin.side === 'start' ? pin.offset : null
                            "
                            [style.right]="
                                pin.side === 'end' ? pin.offset : null
                            "
                            [attr.sticky-edge]="pin.edge ? pin.side : null"
                        >
                            <ng-container
                                *ngTemplateOutlet="
                                    cell_content;
                                    context: { column: column, row: row, i: i }
                                "
                            ></ng-container>
                        </div>
                    }
                    @if (open && collapsed_columns().length) {
                        <dl
                            row-details
                            [id]="'row-details-' + index"
                            class="col-span-full m-0 grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-6 gap-y-1 border-(--table-border) py-2 pr-3 pl-8"
                            [class.border-b]="!last"
                        >
                            @for (column of collapsed_columns(); track $index) {
                                <div class="min-w-0">
                                    <dt class="px-3 text-xs opacity-60">
                                        {{ column.name || column.key }}
                                    </dt>
                                    <dd class="m-0 flex min-h-8 items-center">
                                        <ng-container
                                            *ngTemplateOutlet="
                                                cell_content;
                                                context: {
                                                    column: column,
                                                    row: row,
                                                    i: i,
                                                    details: true,
                                                }
                                            "
                                        ></ng-container>
                                    </dd>
                                </div>
                            }
                        </dl>
                    }
                    @if (
                        show_children()[row['id']] &&
                        child_template() &&
                        (!expand_children() || hasChildren(row))
                    ) {
                        <!-- Virtual scroll makes rows again as they scroll into view -->
                        <div
                            child-node
                            [animate.enter]="
                                virtual_scroll() ? '' : 'motion-drop-in'
                            "
                            [style.gridColumn]="'span ' + column_count()"
                            class="relative border-b border-(--table-border) last:border-t last:border-b-0"
                        >
                            <ng-container
                                *ngTemplateOutlet="
                                    child_template();
                                    context: {
                                        first:
                                            i === 0 &&
                                            (!virtual_scroll() ||
                                                row_offset() === 0),
                                        last:
                                            i === rendered_data().length - 1 &&
                                            (!virtual_scroll() ||
                                                i + row_offset() ===
                                                    data_view().length - 1),
                                        index: i + row_offset(),
                                        row: row,
                                    }
                                "
                            ></ng-container>
                        </div>
                    }
                </div>
            }
            @if (virtual_scroll()) {
                <div
                    aria-hidden="true"
                    class="col-span-full"
                    [style.height.px]="
                        row_offsets()[data_view().length] -
                        row_offsets()[virtual_range().end]
                    "
                ></div>
            }
            @if (error()) {
                <load-error
                    [style.gridColumnStart]="'span ' + column_count()"
                    (retry)="retry.emit()"
                />
            } @else if (!data_view().length) {
                <div
                    [style.gridColumnStart]="'span ' + column_count()"
                    class="flex items-center justify-center p-8 opacity-70"
                    animate.enter="motion-fade-in"
                    [attr.aria-busy]="loading() || null"
                >
                    {{
                        loading()
                            ? ('COMMON.LOADING' | translate)
                            : empty_message()
                    }}
                </div>
            }
        </div>
        <!-- Content after the rows, e.g. a load-more sentinel. It scrolls with
             the rows when the table scrolls itself. -->
        <ng-content />
        <!-- Content of one cell. Rows and the row details use it. -->
        <ng-template
            #cell_content
            let-column="column"
            let-row="row"
            let-i="i"
            let-details="details"
        >
            @switch (columnType(column)) {
                @default {
                    @let value =
                        column.key === '_index'
                            ? (row[column.key] ?? i + 1 + row_offset())
                            : cellValue(column, row);
                    @if (isEmptyValue(value)) {
                        <span class="px-3 opacity-50">
                            @if (column.empty) {
                                {{ column.empty }}
                            } @else {
                                <span aria-hidden="true">&mdash;</span>
                                <span class="sr-only">
                                    {{ 'COMMON.EMPTY' | translate }}
                                </span>
                            }
                        </span>
                    } @else if (isList(value)) {
                        <table-list
                            [items]="value"
                            [wrap]="!!details || wrap()"
                        />
                    } @else if (column.truncate === 'middle') {
                        @let parts = splitMiddle(value + '');
                        <span
                            class="flex min-w-0 px-3 py-1 whitespace-nowrap"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            <span class="truncate">{{ parts[0] }}</span>
                            <span class="shrink-0">{{ parts[1] }}</span>
                        </span>
                    } @else {
                        <span
                            class="min-w-0 truncate px-3 py-1"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            {{ value }}
                        </span>
                    }
                }
                @case ('template') {
                    <ng-container
                        *ngTemplateOutlet="
                            template(column);
                            context: {
                                first:
                                    i === 0 &&
                                    (!virtual_scroll() || row_offset() === 0),
                                last:
                                    i === rendered_data().length - 1 &&
                                    (!virtual_scroll() ||
                                        i + row_offset() ===
                                            data_view().length - 1),
                                index: i + row_offset(),
                                data: cellValue(column, row),
                                row: row,
                                key: column.key,
                                name: column.name || column.key,
                            }
                        "
                    ></ng-container>
                }
            }
        </ng-template>
        <!-- Popup of the header "+N" button: the folded columns -->
        <ng-template #hidden_columns_popup>
            <div
                class="bg-base-100 border-base-300 mt-1 flex w-64 flex-col gap-2 rounded-lg border p-3 text-sm shadow-lg"
            >
                <p class="m-0 text-xs opacity-70">
                    {{ 'COMMON.HIDDEN_COLUMNS_INFO' | translate }}
                </p>
                <ul class="m-0 flex list-none flex-col gap-1 p-0">
                    @for (column of collapsed_columns(); track $index) {
                        <li class="truncate">
                            {{ column.name || column.key }}
                        </li>
                    }
                </ul>
                @if (!expand_children()) {
                    <button
                        btn
                        type="button"
                        class="inverse min-h-9 text-sm"
                        (click)="toggleAllDetails()"
                    >
                        {{
                            (all_open()
                                ? 'COMMON.HIDE_ALL_DETAILS'
                                : 'COMMON.SHOW_ALL_DETAILS'
                            ) | translate
                        }}
                    </button>
                }
            </div>
        </ng-template>
        @if (page_size() && !virtual_scroll()) {
            <div
                class="bg-base-100 sticky bottom-0 left-0 z-30 flex w-full max-w-full items-center justify-end gap-1 px-2 py-1 text-sm"
                [style.width]="min_width() ? '100cqw' : null"
            >
                <div class="px-3 tabular-nums opacity-70">
                    {{ total_count() ? page() * (page_size() || 9999) + 1 : 0 }}
                    &ndash;
                    {{
                        (page() + 1) * (page_size() || 9999) > total_count()
                            ? total_count()
                            : (page() + 1) * (page_size() || 9999)
                    }}
                    of {{ total_count() }}
                </div>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.FIRST_PAGE' | translate"
                    [disabled]="page() === 0"
                    (click)="setPage(0)"
                >
                    <icon>first_page</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.PREVIOUS' | translate"
                    [disabled]="page() === 0"
                    (click)="setPage(page() - 1)"
                >
                    <icon>chevron_left</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.NEXT' | translate"
                    [disabled]="page() >= total_pages() - 1"
                    (click)="setPage(page() + 1)"
                >
                    <icon>chevron_right</icon>
                </button>
                <button
                    icon
                    ripple
                    [attr.aria-label]="'COMMON.LAST_PAGE' | translate"
                    [disabled]="page() >= total_pages() - 1"
                    (click)="setPage(total_pages() - 1)"
                >
                    <icon>last_page</icon>
                </button>
            </div>
        }
    `,
    host: {
        '[style.min-width]':
            'virtual_scroll() || fill() ? null : min_width() || null',
        '[class.virtual-scroll]': 'virtual_scroll()',
        '[class.fill]': 'fill() || virtual_scroll()',
        '[class.wrap]': 'wrap()',
        '(scroll)': 'readViewport(true)',
    },
    styles: [
        `
            :host {
                display: block;
                --table-background: var(--base-100);
                --table-tint: color-mix(
                    in srgb,
                    var(--base-content) 4%,
                    transparent
                );
                --table-header: color-mix(
                    in srgb,
                    var(--base-content) 4%,
                    var(--table-background)
                );
                /* Row lines and the outer border. Mixed from the text colour,
                   so they show in light and dark themes. */
                --table-border: color-mix(
                    in srgb,
                    var(--base-content) 14%,
                    var(--table-background)
                );
            }

            :host,
            :host > button {
                min-width: 100%;
            }

            [role='table'] {
                --table-row-height: 2.5rem;
            }

            [role='table'][data-density='comfortable'] {
                --table-row-height: 3rem;
            }

            [table-header],
            [table-row] {
                display: contents;
            }

            [role='columnheader'] {
                position: sticky;
                top: 0;
                z-index: 20;
                background-color: var(--table-header);
                color: color-mix(in srgb, var(--base-content) 70%, transparent);
            }

            /* A bordered table has rounded corners, and the header has a background */
            [data-bordered] > [table-header] > :first-child {
                border-top-left-radius: 0.5rem;
            }

            [data-bordered] > [table-header] > :last-child {
                border-top-right-radius: 0.5rem;
            }

            [role='columnheader'].active {
                color: var(--base-content);
            }

            /* Row tint for hover and selection. Cells draw it over their own background. */
            [table-row] {
                --row-tint: transparent;
            }

            [table-row]:hover {
                --row-tint: var(--table-tint);
            }

            /* An open row and its details share one tint */
            [table-row][data-open] {
                --row-tint: var(--table-tint);
            }

            [row-details] {
                background-image: linear-gradient(
                    var(--row-tint),
                    var(--row-tint)
                );
            }

            /* A click in the details or child rows does not toggle the row */
            [row-details],
            [child-node] {
                cursor: auto;
            }

            [table-row][data-selected] {
                --row-tint: color-mix(in srgb, var(--primary) 9%, transparent);
            }

            /* Layers, low to high: body cells 10, pinned body cells 12, day
               headers 15, column headers 20, pinned column headers 30. A grid
               item with a z-index paints in its own layer, so a pinned cell
               must be above the cells that scroll under it. */
            [table-row] > [role='cell'] {
                z-index: 10;
                background-image: linear-gradient(
                    var(--row-tint),
                    var(--row-tint)
                );
            }

            [table-group] {
                position: sticky;
                z-index: 15;
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 7%,
                    var(--table-background)
                );
            }

            /* Pinned columns. Body cells need a solid background to hide what scrolls under them. */
            .sticky-start,
            .sticky-end {
                position: sticky;
            }

            [table-row] > .sticky-start,
            [table-row] > .sticky-end {
                z-index: 12;
                background-color: var(--table-background);
            }

            [role='columnheader'].sticky-start,
            [role='columnheader'].sticky-end {
                z-index: 30;
            }

            /* A shadow shows that columns are out of view under a pinned edge */
            @supports not (animation-timeline: scroll()) {
                [sticky-edge='start'] {
                    border-right: 1px solid var(--table-border);
                }

                [sticky-edge='end'] {
                    border-left: 1px solid var(--table-border);
                }
            }

            @supports (animation-timeline: scroll()) {
                [sticky-edge='start'] {
                    animation: table-edge-start linear both;
                    animation-timeline: scroll(nearest inline);
                }

                [sticky-edge='end'] {
                    animation: table-edge-end linear both;
                    animation-timeline: scroll(nearest inline);
                }
            }

            @keyframes table-edge-start {
                from {
                    box-shadow: none;
                }
                1%,
                to {
                    box-shadow: 6px 0 8px -6px
                        color-mix(in srgb, black 30%, transparent);
                }
            }

            @keyframes table-edge-end {
                from,
                99% {
                    box-shadow: -6px 0 8px -6px
                        color-mix(in srgb, black 30%, transparent);
                }
                to {
                    box-shadow: none;
                }
            }

            /* A filling table is the scroll container for both axes, so the
               header sticks and pinned columns stop at its own edges. */
            :host.fill {
                display: block;
                height: 100%;
                min-height: 0;
                min-width: 0;
                overflow: auto;
            }

            @media print {
                :host.fill {
                    height: auto;
                    overflow: visible;
                }
            }

            :host.virtual-scroll {
                overflow-anchor: none;
            }

            :host.virtual-scroll [table-header],
            :host.virtual-scroll [table-row] {
                display: grid;
                grid-column: 1 / -1;
                grid-template-columns: subgrid;
            }

            :host.virtual-scroll [table-header] {
                position: sticky;
                top: 0;
                z-index: 20;
            }

            :host.virtual-scroll [role='cell'] {
                min-width: 0;
                overflow-wrap: anywhere;
            }

            :host.virtual-scroll [role='cell'] > * {
                min-width: 0;
                max-width: 100%;
            }

            /* Rows that take focus need a box to show the focus ring */
            [table-row][tabindex] {
                display: grid;
                grid-column: 1 / -1;
                grid-template-columns: subgrid;
                outline-offset: -2px;
            }

            /* The "+N" button that lists the folded columns */
            [hidden-columns] {
                color: var(--base-content);
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 8%,
                    transparent
                );
            }

            [hidden-columns]:hover {
                background-color: color-mix(
                    in srgb,
                    var(--base-content) 15%,
                    transparent
                );
            }

            [header] icon {
                opacity: 0;
            }
            [header]:hover icon {
                opacity: 0.4;
            }
            [header].active icon {
                opacity: 1;
            }
        `,
    ],
    imports: [
        CommonModule,
        CustomTooltipComponent,
        TranslatePipe,
        IconComponent,
        LoadErrorComponent,
        TableListComponent,
    ],
})
export class SimpleTableComponent<T extends object = any> {
    // Inputs
    public readonly data = input<readonly T[] | Observable<readonly T[]>>(
        undefined,
    );
    public readonly columns = input<TableColumn<T>[]>([]);
    public readonly selectable = input(false);
    /** Unique key for a row. Selection and row tracking use it. */
    public readonly row_key = input<(row: T) => string>((row) => row?.['id']);
    /** Whether the user can select a row */
    public readonly can_select = input<(row: T) => boolean>(() => true);
    public readonly filter = input('');
    public readonly sortable = input(false);
    public readonly show_header = input(true);
    /** Keys of the selected rows. Supports two-way binding. */
    public readonly selected = model<string[]>([]);
    public readonly page_size = input(0);
    /** Render the visible rows and a viewport of buffer on each side. Requires a parent with a set height. Implies `fill`. */
    public readonly virtual_scroll = input(false);
    /**
     * Fill the height of the parent and scroll in both directions inside the
     * table. Use it for the main table of a page: the header sticks, and
     * pinned columns stop at the table edges. Requires a parent with a set
     * height. Give the table its page margin with `margin`, not the padding
     * of a scroll container.
     */
    public readonly fill = input(false);
    /** Wrap long cell text instead of cutting it off, e.g. in reports. The rule is in the global application styles. */
    public readonly wrap = input(false);
    /**
     * Minimum width of the rows, e.g. `72rem`. Set `container-type:
     * inline-size` on the scroll wrapper so the page controls use its width
     * and stay visible when the rows scroll sideways. Leave it empty when
     * columns have a `priority`: the table is then never too narrow, so no
     * column collapses. The table is always at least as wide as the
     * smallest sizes of its columns.
     */
    public readonly min_width = input('');
    public readonly empty_message = input('No data to list');
    public readonly child_template = input<TemplateRef<any>>(null);
    /** Rows that show `child_template`, by row `id` */
    public readonly show_children = model<Record<string, boolean>>({});
    /**
     * Use the row expander to also show `child_template`. `true` gives every
     * row an expander. A function limits it to the rows it returns true for,
     * e.g. rows that have items. Bind `[(show_children)]` to read or set the
     * state.
     */
    public readonly expand_children = input<boolean | ((row: T) => boolean)>(
        false,
    );
    public readonly filter_on = input<string[]>([]);
    /** Show a load error with a retry button instead of the empty message */
    public readonly error = input(false);
    /** Show a loading message instead of the empty message while data loads */
    public readonly loading = input(false);
    /** Smallest height of the rows */
    public readonly density = input<TableDensity>('compact');
    /**
     * Draw a rounded border around the table. Turn it off when the table
     * fills a card that has its own border.
     */
    public readonly bordered = input(true);
    /**
     * Key of the group of a row, e.g. its day. Rows of a group show under a
     * header that stays in view while the group scrolls. Groups show only
     * when each group's rows are next to each other in the current sort.
     * Virtual tables do not show groups.
     */
    public readonly group_by = input<((row: T) => string) | null>(null);
    /** Content of a group header. Shows the key and row count without it. */
    public readonly group_template =
        input<TemplateRef<TableGroupContext<T>>>(null);

    // Outputs
    private readonly _row_clicked = new Subject<T>();
    /** Emits the row that the user clicks, or focuses and presses Enter or Space on */
    public readonly rowClicked = outputFromObservable(this._row_clicked);
    public readonly retry = output<void>();

    // Internal signals
    public readonly page = signal(0);
    public readonly total_count = signal(0);
    public readonly total_pages = signal(0);
    public readonly active_columns = signal<TableColumn[]>([]);
    public readonly sort = signal<{ key: string; reverse: boolean } | null>(
        null,
    );

    // Signal to hold the actual data (handles both array and Observable inputs)
    private readonly _data_signal = signal<readonly T[]>([]);
    private _data_subscription: Subscription | null = null;
    /** Row keys and page size of the last data view, to detect reloads */
    private _last_row_keys = '';
    private _last_page_size = 0;
    private readonly _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _rows = viewChildren<ElementRef<HTMLElement>>('table_row');
    private readonly _header =
        viewChild<ElementRef<HTMLElement>>('table_header');
    private readonly _scroll_top = signal(0);
    private readonly _viewport_height = signal(600);
    private readonly _row_heights = signal(new Map<HeightKey<T>, number>());
    private _viewport_width = 0;
    private _pending_scroll_top: number | null = null;
    private _scroll_anchor: { key: string | T; offset: number } | null = null;
    private _at_end = false;
    private _last_filter = '';
    private _last_sort: { key: string; reverse: boolean } | null = null;
    /** Width of the table in pixels. Set only when a column has a priority. */
    private readonly _width = signal(0);
    /** Root font size in pixels, to convert column sizes */
    private readonly _rem =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    /** Keys of the rows that show their collapsed columns */
    public readonly expanded = signal<ReadonlySet<string | T>>(new Set());

    /**
     * Lower case text of each row for the filter, in data order. Rebuilt when
     * the data changes, not for each filter keystroke.
     */
    private readonly _search_text = computed(() => {
        const filter_on = this.filter_on();
        return this._data_signal().map((row) =>
            rowSearchText(row, filter_on.length ? filter_on : undefined),
        );
    });

    // Computed data view with filtering and sorting
    public readonly data_view = computed(() => {
        let data = [...this._data_signal()];
        const filter_str = this.filter()?.toLowerCase();
        const current_sort = this.sort();

        // Apply filter
        if (filter_str) {
            const text = this._search_text();
            data = data.filter((_, index) => text[index].includes(filter_str));
        }

        // Apply sort
        if (current_sort && data.length) {
            const { key, reverse } = current_sort;
            const column = this.column(key);
            const sort_fn = column?.sort_fn;
            const value = (row: T) =>
                column ? cellValue(column, row) : row[key];
            data = data.sort((a, b) => {
                const [a_value, b_value] = [value(a), value(b)];
                // Empty values stay last in both directions
                if (!sort_fn && (isBlank(a_value) || isBlank(b_value))) {
                    return compareValues(a_value, b_value);
                }
                const result = (sort_fn || compareValues)(a_value, b_value);
                return reverse ? -result : result;
            });
        }

        return data;
    });

    // Paginated data view
    public readonly paginated_data = computed(() => {
        const data = this.data_view();
        const page_size_value = this.page_size();
        if (!page_size_value || this.virtual_scroll()) return data;

        const start = this.page() * page_size_value;
        const end = (this.page() + 1) * page_size_value;
        return data.slice(start, end);
    });

    /**
     * Key of each row's measured height, in data view order. A row key that
     * is used again is replaced by the row object, or by a new symbol when
     * the object is also used, so each row has its own height. Shared heights
     * make the rendered range change on each render.
     */
    private readonly _height_keys = computed(() => {
        const used = new Set<HeightKey<T>>();
        return this.data_view().map((row) => {
            const key = this.rowKey(row) ?? row;
            const height_key = !used.has(key)
                ? key
                : !used.has(row)
                  ? row
                  : Symbol();
            used.add(height_key);
            return height_key;
        });
    });

    /** Prefix sums are rebuilt on data or size changes, not on each scroll. */
    public readonly row_offsets = computed(() => {
        const heights = this._row_heights();
        const offsets = [0];
        for (const key of this._height_keys()) {
            offsets.push(
                offsets[offsets.length - 1] + (heights.get(key) ?? 64),
            );
        }
        return offsets;
    });

    public readonly virtual_range = computed(() => {
        const offsets = this.row_offsets();
        const height = this._viewport_height();
        const top = this._scroll_top();
        return {
            start: this._rowAtOffset(offsets, Math.max(0, top - height)),
            end: Math.min(
                this.data_view().length,
                this._rowAtOffset(offsets, top + height * 2) + 1,
            ),
        };
    });

    public readonly row_offset = computed(() =>
        this.virtual_scroll()
            ? this.virtual_range().start
            : this.page() * this.page_size(),
    );

    public readonly rendered_data = computed(() =>
        this.virtual_scroll()
            ? this.data_view().slice(
                  this.virtual_range().start,
                  this.virtual_range().end,
              )
            : this.paginated_data(),
    );

    /** Keys of the rows in view that the user can select */
    public readonly selectable_keys = computed(() => {
        const can_select = this.can_select();
        return this.data_view()
            .filter((row) => can_select(row))
            .map((row) => this.rowKey(row));
    });

    public readonly all_selected = computed(() => {
        const keys = this.selectable_keys();
        const selected = new Set(this.selected());
        return keys.length > 0 && keys.every((_) => selected.has(_));
    });

    /** Keys of the selected rows, for fast lookup in each row */
    public readonly selected_keys = computed(() => new Set(this.selected()));

    /**
     * Columns that move into the row details so that the rest fit the width
     * of the table. Empty columns first, then the highest priority, then the
     * last column. Folded columns that fit in the space left show again.
     */
    public readonly collapsed_columns = computed(
        () => {
            const width = this._width();
            const columns = this.active_columns();
            if (!width || !columns.some((_) => _.priority != null)) return [];
            const rem = this._rem;
            const data = this.data_view();
            const expand = parseFloat(EXPAND_WIDTH) * rem;
            // Child rows show the expander. Without them it shows only when a column folds.
            const children = data.some((_) => this.hasChildren(_));
            const lead =
                (this.selectable() ? parseFloat(SELECT_WIDTH) : 0) * rem +
                (children ? expand : 0);
            let required = columns.reduce(
                (total, _) => total + columnMinWidth(_.size, rem),
                lead,
            );
            // A bordered grid draws 1px on each side inside the host
            const space = width - (this.bordered() ? 2 : 0);
            if (required <= space) return [];
            if (!children) required += expand;
            // A key that no row has is not data, e.g. of a template column.
            // A table without rows has no empty columns.
            const empty = (column: TableColumn) =>
                data.some(
                    (row) =>
                        row != null && (!!column.value || column.key in row),
                ) && data.every((row) => isEmptyValue(cellValue(column, row)));
            const order = columns
                .map((column, index) => ({
                    column,
                    index,
                    empty: column.priority != null && empty(column),
                }))
                .filter((_) => _.column.priority != null)
                .sort(
                    (a, b) =>
                        +b.empty - +a.empty ||
                        b.column.priority - a.column.priority ||
                        b.index - a.index,
                );
            const hidden = new Set<TableColumn>();
            for (const { column } of order) {
                if (required <= space) break;
                hidden.add(column);
                required -= columnMinWidth(column.size, rem);
            }
            // A wide column can free more space than the table needs
            for (let i = order.length - 1; i >= 0; i--) {
                const { column } = order[i];
                const size = columnMinWidth(column.size, rem);
                if (!hidden.has(column) || required + size > space) continue;
                hidden.delete(column);
                required += size;
            }
            return columns.filter((_) => hidden.has(_));
        },
        {
            equal: (a, b) =>
                a.length === b.length && a.every((_, i) => _ === b[i]),
        },
    );

    /** Columns that show as cells */
    public readonly visible_columns = computed(() => {
        const hidden = new Set(this.collapsed_columns());
        return this.active_columns().filter((_) => !hidden.has(_));
    });

    /** Whether rows have an expander: columns fold, or a row has children */
    public readonly expandable = computed(
        () =>
            this.collapsed_columns().length > 0 ||
            this.data_view().some((row) => this.hasChildren(row)),
    );

    /** Number of grid columns before the first data column */
    public readonly lead_count = computed(
        () => (this.expandable() ? 1 : 0) + (this.selectable() ? 1 : 0),
    );

    /**
     * Pin side, offset and edge of each visible column. `lead` has the
     * offsets of the row details and selection columns, which pin with the
     * first start column.
     */
    public readonly sticky = computed(() => {
        const columns = this.visible_columns();
        const lead = [
            ...(this.expandable() ? [EXPAND_WIDTH] : []),
            ...(this.selectable() ? [SELECT_WIDTH] : []),
        ];
        const has_start = columns.some((_) => _.sticky === 'start');
        const pins = columns.map((column) => ({
            side: column.sticky ?? null,
            offset: '',
            edge: false,
        }));
        const start = has_start ? [...lead] : [];
        let last_start = -1;
        columns.forEach((column, index) => {
            if (column.sticky !== 'start') return;
            pins[index].offset = sumLengths(start);
            start.push(column.size || '0px');
            last_start = index;
        });
        const end: string[] = [];
        let first_end = -1;
        for (let index = columns.length - 1; index >= 0; index--) {
            if (columns[index].sticky !== 'end') continue;
            pins[index].offset = sumLengths(end);
            end.push(columns[index].size || '0px');
            first_end = index;
        }
        if (last_start >= 0) pins[last_start].edge = true;
        if (first_end >= 0) pins[first_end].edge = true;
        return {
            lead: has_start
                ? lead.map((_, index) => sumLengths(lead.slice(0, index)))
                : null,
            columns: pins,
        };
    });

    /**
     * Groups by the index of their first row, and the number of group
     * headers at or before each row, for row positions.
     */
    public readonly groups = computed(() => {
        const group_by = this.group_by();
        const none = {
            starts: new Map<number, TableGroup<T>>(),
            before: [] as number[],
            count: 0,
        };
        if (!group_by || this.virtual_scroll()) return none;
        const data = this.data_view();
        const starts = new Map<number, TableGroup<T>>();
        const before: number[] = [];
        const seen = new Set<string>();
        let current: TableGroup<T> | null = null;
        for (let index = 0; index < data.length; index++) {
            const key = group_by(data[index]);
            if (current?.key === key) {
                current.rows.push(data[index]);
            } else {
                // A group split by the sort would show twice
                if (seen.has(key)) return none;
                seen.add(key);
                current = { key, rows: [data[index]] };
                starts.set(index, current);
            }
            before.push(starts.size);
        }
        return { starts, before, count: starts.size };
    });

    // Computed column template
    public readonly column_template = computed(() => {
        const template = this.visible_columns().map(
            (_) =>
                _.size || (this.virtual_scroll() ? 'minmax(0, 1fr)' : 'auto'),
        );
        return [
            ...(this.expandable() ? [EXPAND_WIDTH] : []),
            ...(this.selectable() ? [SELECT_WIDTH] : []),
            ...template,
        ].join(' ');
    });

    // Computed column count
    public readonly column_count = computed(
        () => this.visible_columns().length + this.lead_count(),
    );

    constructor() {
        // Track the table width only when a column can collapse
        afterRenderEffect((onCleanup) => {
            const collapsible = this.active_columns().some(
                (_) => _.priority != null,
            );
            if (!collapsible || typeof ResizeObserver === 'undefined') return;
            const element = this._element.nativeElement;
            const observer = new ResizeObserver(() =>
                this._width.set(element.clientWidth),
            );
            observer.observe(element);
            onCleanup(() => observer.disconnect());
        });

        afterRenderEffect((onCleanup) => {
            if (!this.virtual_scroll()) return;
            const rows = this._rows();
            const header = this._header();
            // Data can change without replacing the rendered row elements.
            this.data_view();
            this._row_heights();
            // Apply the anchor after the spacers have their new heights.
            if (this._pending_scroll_top !== null) {
                this._element.nativeElement.scrollTop =
                    this._pending_scroll_top;
                this._pending_scroll_top = null;
            }
            untracked(() => this._measureRows());
            if (typeof ResizeObserver === 'undefined') return;
            const observer = new ResizeObserver(() => this._measureRows());
            observer.observe(this._element.nativeElement);
            if (header) observer.observe(header.nativeElement);
            for (const row of rows) observer.observe(row.nativeElement);
            onCleanup(() => observer.disconnect());
        });

        // Handle data input changes (supports both array and Observable)
        effect((onCleanup) => {
            const data = this.data();

            // Cleanup previous subscription if any
            if (this._data_subscription) {
                this._data_subscription.unsubscribe();
                this._data_subscription = null;
            }

            if (data instanceof Observable) {
                this._data_subscription = data.subscribe((value) => {
                    this._data_signal.set(value || []);
                });
                onCleanup(() => {
                    this._data_subscription?.unsubscribe();
                    this._data_subscription = null;
                });
            } else {
                this._data_signal.set(data || []);
            }
        });

        // Drop selected keys for rows that are no longer in the data
        effect(() => {
            const keys = new Set(
                this._data_signal().map((row) => this.rowKey(row)),
            );
            const selected = untracked(this.selected);
            const kept = selected.filter((_) => keys.has(_));
            if (kept.length !== selected.length) this.selected.set(kept);
        });

        // Update active columns when columns input changes
        effect(() => {
            this.active_columns.set(
                this.columns().filter((_) => _.show !== false),
            );
        });

        // Keep paged views on the same page when the row keys do not change.
        // Virtual views keep their visible row when data is added or removed.
        effect(() => {
            const data = this.data_view();
            const page_size_value = this.page_size();
            const row_keys = data.map((row) => this.rowKey(row));
            const same_rows =
                page_size_value === this._last_page_size &&
                row_keys.every((key) => key != null) &&
                row_keys.join('\u0000') === this._last_row_keys;
            this._last_row_keys = row_keys.join('\u0000');
            this._last_page_size = page_size_value;

            const filter = this.filter();
            const sort = this.sort();
            const reset_virtual =
                filter !== this._last_filter || sort !== this._last_sort;
            this._last_filter = filter;
            this._last_sort = sort;
            if (!same_rows) this.page.set(0);
            if (this.virtual_scroll() && (reset_virtual || !same_rows)) {
                const anchor = this._scroll_anchor;
                const anchor_index =
                    !reset_virtual && anchor
                        ? data.findIndex(
                              (row) => (this.rowKey(row) ?? row) === anchor.key,
                          )
                        : -1;
                const top =
                    anchor_index >= 0
                        ? untracked(this.row_offsets)[anchor_index] +
                          anchor.offset
                        : 0;
                if (anchor_index < 0) this._scroll_anchor = null;
                this._pending_scroll_top = top;
                this._at_end = false;
                this._scroll_top.set(top);
            }

            // Remove measurements for deleted or filtered rows.
            if (this.virtual_scroll()) {
                const keys = new Set(this._height_keys());
                const heights = untracked(this._row_heights);
                if ([...heights.keys()].some((key) => !keys.has(key))) {
                    this._row_heights.set(
                        new Map([...heights].filter(([key]) => keys.has(key))),
                    );
                }
            }

            if (page_size_value) {
                this.total_count.set(data.length);
                this.total_pages.set(Math.ceil(data.length / page_size_value));
            }
        });
    }

    public readViewport(from_scroll = false) {
        if (!this.virtual_scroll()) return;
        const element = this._element.nativeElement;
        if (from_scroll) {
            this._at_end =
                element.scrollTop > 0 &&
                element.scrollHeight > element.clientHeight &&
                element.scrollTop >=
                    element.scrollHeight - element.clientHeight - 2;
        }
        const header_height =
            this._header()?.nativeElement.getBoundingClientRect().height || 0;
        this._viewport_height.set(
            Math.max(1, element.clientHeight - header_height),
        );
        this._scroll_top.set(element.scrollTop);
        // Save the key before the next data update, once the scroll has settled.
        if (this._pending_scroll_top === null) {
            const offsets = this.row_offsets();
            const index = this._rowAtOffset(offsets, element.scrollTop);
            const row = this.data_view()[index];
            this._scroll_anchor = row
                ? {
                      key: this.rowKey(row) ?? row,
                      offset: element.scrollTop - offsets[index],
                  }
                : null;
        }
    }

    /** Find a row in logarithmic time, including large scrollbar jumps. */
    private _rowAtOffset(offsets: number[], offset: number) {
        let low = 0;
        let high = Math.max(0, offsets.length - 2);
        while (low < high) {
            const middle = Math.ceil((low + high) / 2);
            if (offsets[middle] <= offset) low = middle;
            else high = middle - 1;
        }
        return low;
    }

    /** Measure complete rows, including wrapped text and expanded children. */
    private _measureRows() {
        const element = this._element.nativeElement;
        if (
            !element.clientHeight ||
            !element.clientWidth ||
            this._pending_scroll_top !== null
        )
            return;
        const offsets = this.row_offsets();
        const anchor = this._rowAtOffset(offsets, element.scrollTop);
        const anchor_offset = element.scrollTop - offsets[anchor];
        const resized = element.clientWidth !== this._viewport_width;
        this._viewport_width = element.clientWidth;
        const previous = this._row_heights();
        const heights = resized
            ? new Map<HeightKey<T>, number>()
            : new Map(previous);
        const keys = this._height_keys();
        let changed = resized;
        for (const row of this._rows()) {
            const index = Number(row.nativeElement.dataset.rowIndex);
            const height = row.nativeElement.getBoundingClientRect().height;
            const key = keys[index];
            if (key === undefined || !height) continue;
            if (Math.abs((heights.get(key) ?? 64) - height) < 0.5) continue;
            heights.set(key, height);
            changed = true;
        }
        if (changed) {
            this._row_heights.set(heights);
            // Keep the first visible row in place when a buffered row changes height.
            this._pending_scroll_top = this._at_end
                ? Number.MAX_SAFE_INTEGER
                : this.row_offsets()[anchor] + anchor_offset;
        }
        this.readViewport();
    }

    /** Parts of a value with a middle cut, for the template */
    public readonly splitMiddle = splitMiddle;
    public readonly isEmptyValue = isEmptyValue;
    public readonly cellValue = cellValue;
    /** Values that show as a list of chips */
    public isList(value: unknown): value is readonly unknown[] {
        return Array.isArray(value);
    }

    public template(column: TableColumn) {
        return column.content as TemplateRef<any>;
    }

    public html(column: TableColumn) {
        return column.content as string;
    }

    public column(key: string) {
        return this.active_columns().find((_) => _.key === key);
    }

    public columnType(column: TableColumn) {
        return column.content instanceof TemplateRef ? 'template' : 'raw';
    }

    public gridSquare(row: number, column: number) {
        return `${row} / ${column} / ${row + 1} / ${column + 1}`;
    }

    /** Grid column of the cell at a zero based column position */
    public gridColumn(position: number) {
        return `${position + 1} / ${position + 2}`;
    }

    /** Whether the row expander of a row can show `child_template` */
    public hasChildren(row: T) {
        const expand = this.expand_children();
        if (!expand || !this.child_template()) return false;
        return typeof expand === 'function' ? expand(row) : true;
    }

    /** Whether the expander of a row is open */
    public isOpen(row: T) {
        if (this.expand_children()) {
            return !!this.show_children()[(row as { id?: string }).id];
        }
        return this.expanded().has(this.rowKey(row) ?? row);
    }

    /** Show or hide the collapsed columns (and children, if set) of a row */
    public toggleDetails(row: T) {
        if (this.expand_children()) {
            const id = (row as { id?: string }).id;
            this.show_children.update((shown) => ({
                ...shown,
                [id]: !shown[id],
            }));
            return;
        }
        const key = this.rowKey(row) ?? row;
        const expanded = new Set(this.expanded());
        if (!expanded.delete(key)) expanded.add(key);
        this.expanded.set(expanded);
    }

    /** Whether the row has an expander */
    public canExpand(row: T) {
        return this.collapsed_columns().length > 0 || this.hasChildren(row);
    }

    /** Whether every row in view shows its folded columns */
    public readonly all_open = computed(() => {
        const expanded = this.expanded();
        const data = this.data_view();
        return (
            data.length > 0 &&
            data.every((row) => expanded.has(this.rowKey(row) ?? row))
        );
    });

    /** Show or hide the folded columns of every row in view */
    public toggleAllDetails() {
        this.expanded.set(
            this.all_open()
                ? new Set()
                : new Set(
                      this.data_view().map((row) => this.rowKey(row) ?? row),
                  ),
        );
    }

    /**
     * Show the full text of a cut-off cell as a native tooltip. The cut can
     * be on the element or on a `.truncate` part of it, e.g. a middle cut.
     */
    public titleIfTruncated(event: MouseEvent) {
        const element = event.currentTarget as HTMLElement;
        const parts = [
            element,
            ...Array.from(element.querySelectorAll<HTMLElement>('.truncate')),
        ];
        const cut = parts.some((_) => _.scrollWidth > _.clientWidth);
        element.title = cut ? element.textContent.trim() : '';
    }

    public rowKey(row: T) {
        return this.row_key()(row);
    }

    /** Rows take keyboard focus only when a parent listens to `rowClicked` */
    public get clickable_rows() {
        return this._row_clicked.observed;
    }

    /**
     * Emit `rowClicked` for a click, Enter or Space on a row. Events from
     * controls in a cell, such as buttons, and from the row details or child
     * rows do not activate the row. When no parent listens to `rowClicked`,
     * a click on a row with an expander opens or closes it. Keys use the
     * expander button.
     */
    public activateRow(event: Event, row: T) {
        const row_el = event.currentTarget as Element;
        const target = event.target as Element;
        const control = target.closest(CELL_CONTROLS);
        if (control && control !== row_el && row_el.contains(control)) return;
        const extra = target.closest(ROW_EXTRAS);
        if (extra && row_el.contains(extra)) return;
        if (!this.clickable_rows) {
            // A drag to select text is not a click on the row
            const selecting = !!window.getSelection()?.toString();
            if (event instanceof KeyboardEvent || selecting) return;
            if (this.canExpand(row)) this.toggleDetails(row);
            return;
        }
        // Stop Space from scrolling the page
        if (event instanceof KeyboardEvent) event.preventDefault();
        this._row_clicked.next(row);
    }

    /**
     * Name of a row for assistive technology: its position, which is unique
     * in the view, and its first text cell if it has one
     */
    public rowLabel(row: T, index: number) {
        for (const column of this.active_columns()) {
            const value: unknown = row[column.key];
            if (typeof value === 'string' && value.trim()) {
                return `${index + 1}, ${value}`;
            }
        }
        return `${index + 1}`;
    }

    public select(key: string, state: boolean) {
        const current = this.selected().filter((_) => _ !== key);
        this.selected.set(state ? [...current, key] : current);
    }

    public selectAll(state: boolean) {
        if (!state) return this.selected.set([]);
        const current = this.selected();
        const current_set = new Set(current);
        const added = this.selectable_keys().filter((_) => !current_set.has(_));
        this.selected.set([...current, ...added]);
    }

    public setSort(key: string) {
        const current_sort = this.sort();
        if (!current_sort || current_sort.key !== key) {
            this.sort.set({ key, reverse: false });
        } else if (!current_sort.reverse) {
            this.sort.set({ key, reverse: true });
        } else {
            this.sort.set(null);
        }
    }

    public setPage(page_value: number) {
        this.page.set(page_value);
    }
}
