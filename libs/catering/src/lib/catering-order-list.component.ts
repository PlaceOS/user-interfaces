import {
    Component,
    computed,
    inject,
    input,
    OnInit,
    signal,
} from '@angular/core';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import {
    AsyncHandler,
    CateringOrder,
    CateringOrderStatus,
    i18n,
    SettingsService,
} from '@placeos/common';
import { runBulkAction } from 'libs/components/src/lib/bulk-actions';
import { BulkActionsBarComponent } from 'libs/components/src/lib/bulk-actions-bar.component';
import { ProgressBarComponent } from 'libs/components/src/lib/controls/progress-bar.component';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SimpleTableComponent } from 'libs/components/src/lib/simple-table.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { CateringDocketsService } from './catering-order-dockets.component';
import { CateringOrderItemComponent } from './catering-order-item.component';
import { CateringOrdersService } from './catering-orders.service';
import {
    CateringStatusFilter,
    nextOrderStatus,
    orderUrgency,
    statusList,
} from './catering.vars';

/**
 * Theme colour of each order status chip. Keeps the hues of the status
 * colours: grey pending, blue accepted, red preparing, yellow ready,
 * green delivered and grey cancelled.
 */
const STATUS_CHIP_COLOURS: Record<CateringOrderStatus, string> = {
    pending: 'var(--base-content)',
    accepted: 'var(--info)',
    preparing: 'var(--error)',
    ready: 'var(--warn)',
    delivered: 'var(--success)',
    cancelled: 'var(--base-content)',
};

/** Option for a status filter chip */
interface StatusFilterOption {
    id: CateringStatusFilter;
    name: string;
    colour?: string;
}

@Component({
    selector: 'catering-order-list',
    template: `
        <div class="flex h-full w-full flex-col">
            <app-progress-bar
                [class.opacity-0]="!loading()"
                class="w-full"
            ></app-progress-bar>
            @if (load_error()) {
                <div
                    load-error
                    [class.mx-8]="edge_to_edge()"
                    class="bg-error text-error-content mb-2 flex items-center space-x-2 rounded-sm px-4 py-2 text-sm"
                >
                    <icon class="text-xl">cloud_off</icon>
                    <div class="flex-1">
                        {{ 'CATERING.ORDERS_LOAD_ERROR' | translate }}
                    </div>
                    @if (last_updated()) {
                        <div class="opacity-80">
                            {{
                                'COMMON.LAST_UPDATED'
                                    | translate
                                        : {
                                              time:
                                                  last_updated()
                                                  | date: time_format(),
                                          }
                            }}
                        </div>
                    }
                </div>
            }
            <div
                class="mb-2 flex flex-wrap items-center gap-2 py-1"
                [class.px-8]="edge_to_edge()"
            >
                @for (option of status_filters(); track option.id) {
                    <button
                        ripple
                        status-filter
                        class="border-base-300 flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-sm whitespace-nowrap"
                        [class.bg-secondary]="status_filter() === option.id"
                        [class.text-secondary-content]="
                            status_filter() === option.id
                        "
                        [class.border-transparent]="
                            status_filter() === option.id
                        "
                        (click)="setStatusFilter(option.id)"
                    >
                        @if (option.colour) {
                            <span
                                class="h-3 w-3 rounded-full"
                                [style.background-color]="option.colour"
                            ></span>
                        }
                        {{ option.name }}
                        <span class="font-mono text-xs opacity-60">
                            {{ status_counts()[option.id] || 0 }}
                        </span>
                    </button>
                }
                <button
                    btn
                    ripple
                    expand-all
                    class="clear ml-auto flex items-center gap-2 whitespace-nowrap"
                    [disabled]="!order_list().length"
                    (click)="toggleAllExpanded()"
                >
                    <icon class="text-xl">
                        {{ all_expanded() ? 'unfold_less' : 'unfold_more' }}
                    </icon>
                    {{
                        (all_expanded()
                            ? 'COMMON.COLLAPSE_ALL'
                            : 'COMMON.EXPAND_ALL'
                        ) | translate
                    }}
                </button>
            </div>
            <!-- The table fills the rest of the height and scrolls itself.
                 Columns fold into the row details until the rest fit, so it
                 does not scroll sideways. -->
            <simple-table
                class="min-h-0 flex-1 text-sm"
                [class.mx-8]="edge_to_edge()"
                [fill]="true"
                [data]="order_list()"
                [loading]="loading()"
                [columns]="[
                    {
                        key: 'state',
                        name: ' ',
                        size: '2.5rem',
                        sortable: false,
                        content: state_template,
                        sticky: 'start',
                    },
                    {
                        key: 'deliver_at',
                        name: 'COMMON.TIME' | translate,
                        content: time_template,
                        size: 'minmax(17rem, 1.3fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'caterer',
                        name: 'CATERING.CATERER' | translate,
                        show: !filters()?.caterer && caterers().length > 1,
                        size: 'minmax(8rem, 1fr)',
                        priority: 4,
                    },
                    {
                        key: 'event',
                        name: 'COMMON.LOCATION' | translate,
                        content: location_template,
                        sortable: false,
                        size: 'minmax(9rem, 1.4fr)',
                        priority: 1,
                    },
                    {
                        key: 'event',
                        name: 'FORM.HOST' | translate,
                        content: host_template,
                        sortable: false,
                        size: 'minmax(12rem, 1.6fr)',
                        priority: 3,
                    },
                    {
                        key: 'charge_code',
                        name: 'CATERING.CHARGE_CODE' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 5,
                    },
                    {
                        key: 'invoice_number',
                        name: 'CATERING.INVOICE_NUMBER' | translate,
                        empty: 'CATERING.ORDERS_INVOICE_EMPTY' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 6,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        size: 'minmax(10.5rem, max-content)',
                        priority: 2,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        size: can_print() ? '5.5rem' : '3rem',
                        content: actions_template,
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
                [selectable]="bulk_actions()"
                [(selected)]="selected"
                [(show_children)]="show_children"
                [expand_children]="true"
                [child_template]="child_template"
                [empty_message]="
                    load_error()
                        ? ''
                        : ((filters()?.search ||
                          status_filter() !== 'all' ||
                          (filters()?.caterer && !locked_caterer())
                              ? 'COMMON.SEARCH_EMPTY'
                              : 'CATERING.ORDERS_EMPTY'
                          ) | translate)
                "
            >
            </simple-table>
            <ng-template #state_template let-row="row">
                @let urgency = urgencyOf(row);
                <div class="flex w-full justify-center">
                    <div
                        class="flex size-6 items-center justify-center rounded-full text-base"
                        [class.bg-base-200]="!urgency"
                        [class.bg-error]="urgency === 'overdue'"
                        [class.text-error-content]="urgency === 'overdue'"
                        [class.bg-warning]="urgency === 'soon'"
                        [class.text-warning-content]="urgency === 'soon'"
                    >
                        <icon>room_service</icon>
                    </div>
                </div>
            </ng-template>
            <!-- Delivery time, urgency, then the event period. The period cuts off first. -->
            <ng-template #time_template let-data="data" let-row="row">
                @let urgency = urgencyOf(row);
                <div
                    class="flex min-w-0 items-center gap-2 px-3 py-1 whitespace-nowrap tabular-nums"
                >
                    <span class="shrink-0">
                        {{
                            'CATERING.ORDERS_DELIVER_TIME'
                                | translate
                                    : { time: data | date: time_format() }
                        }}
                    </span>
                    @if (urgency) {
                        <span
                            urgency
                            status-chip
                            class="shrink-0"
                            [style.--chip]="
                                urgency === 'overdue'
                                    ? 'var(--error)'
                                    : 'var(--warn)'
                            "
                        >
                            @if (urgency === 'overdue') {
                                {{ 'CATERING.ORDERS_OVERDUE' | translate }}
                            } @else {
                                {{
                                    'CATERING.ORDERS_DUE_SOON'
                                        | translate
                                            : { minutes: minutesUntil(row) }
                                }}
                            }
                        </span>
                    }
                    <span
                        class="min-w-0 truncate text-xs opacity-60"
                        [title]="
                            (row?.event?.date | date: 'MMM d') +
                            ', ' +
                            (row?.event?.date | date: time_format()) +
                            ' - ' +
                            (row?.event?.date_end | date: 'MMM d') +
                            ', ' +
                            (row?.event?.date_end | date: time_format())
                        "
                    >
                        {{ row?.event?.date | date: time_format() }}&ndash;{{
                            row?.event?.date_end | date: time_format()
                        }}
                    </span>
                </div>
            </ng-template>
            <ng-template #location_template let-data="data" let-row="row">
                @let space = row?.space || data?.system;
                @let name =
                    space || !data?.location
                        ? space?.display_name || space?.name
                        : data?.location;
                <div class="min-w-0 truncate px-3 py-1" [title]="name || ''">
                    @if (name) {
                        {{ name }}
                    } @else {
                        <span class="opacity-50">
                            {{ 'CATERING.ORDERS_LOCATION_EMPTY' | translate }}
                        </span>
                    }
                </div>
            </ng-template>
            <!-- Name and email on one line. The email cuts off first. -->
            <ng-template #host_template let-data="data">
                @let name = data?.organiser?.name || data?.host;
                @let email = data?.organiser?.email || data?.host;
                <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                    @if (name) {
                        <span class="truncate select-all">{{ name }}</span>
                        @if (email && email !== name) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60 select-all"
                                [title]="email"
                            >
                                {{ email }}
                            </span>
                        }
                    } @else {
                        <span class="truncate opacity-50">
                            {{ 'CATERING.ORDERS_HOST_EMPTY' | translate }}
                        </span>
                    }
                </div>
            </ng-template>
            <ng-template #status_template let-row="row" let-data="data">
                <div class="flex items-center gap-1 px-2">
                    <button
                        type="button"
                        status
                        status-chip
                        [style.--chip]="statusColour(data)"
                        [cdkMenuTriggerFor]="menu"
                    >
                        <span dot aria-hidden="true"></span>
                        {{ status(data)?.name }}
                        <icon chevron aria-hidden="true">expand_more</icon>
                    </button>
                    @let next = nextStatus(data);
                    @if (next) {
                        <button
                            [attr.aria-label]="
                                'CATERING.ORDERS_NEXT_STATUS'
                                    | translate: { status: status(next)?.name }
                            "
                            icon
                            ripple
                            next-status
                            class="text-[0.8rem]"
                            [style.color]="statusColour(next)"
                            [appTooltip]="
                                'CATERING.ORDERS_NEXT_STATUS'
                                    | translate: { status: status(next)?.name }
                            "
                            (click)="updateStatus(row, next)"
                        >
                            <icon class="text-[1.5em]">
                                {{
                                    next === 'delivered'
                                        ? 'done_all'
                                        : 'arrow_forward'
                                }}
                            </icon>
                        </button>
                    }
                </div>
                <ng-template #menu
                    ><div cdkMenu>
                        @for (status of statuses(); track status) {
                            <button
                                cdkMenuItem
                                class="flex items-center"
                                (click)="updateStatus(row, status.id)"
                            >
                                <div class="flex items-center space-x-2">
                                    <div
                                        class="mr-2 h-4 w-4 rounded-full"
                                        [style.background-color]="status.colour"
                                    ></div>
                                    <span class="mr-2 w-20">{{
                                        status.name
                                    }}</span>
                                </div>
                            </button>
                        }
                    </div></ng-template
                >
            </ng-template>
            <ng-template #actions_template let-row="row">
                <div row-actions>
                    <!-- Hover shows a preview. Click opens the row, which also works on touch screens. -->
                    <button
                        [attr.aria-label]="'FORM.NOTES' | translate"
                        [attr.aria-expanded]="isExpanded(row.id)"
                        icon
                        notes
                        ripple
                        class="text-[0.8rem]"
                        customTooltip
                        [hover]="true"
                        xPosition="end"
                        yPosition="top"
                        [content]="notes_template"
                        [disabled]="!row.notes"
                        [class.text-warning]="row.notes"
                        (click)="toggleExpanded(row.id)"
                    >
                        <icon class="text-[1.5em]">description</icon>
                    </button>
                    <ng-template #notes_template>
                        <div
                            class="border-base-200 bg-base-100 text-base-content max-w-lg min-w-32 rounded-lg border p-2 shadow-sm"
                        >
                            <div class="mb-2">
                                {{ 'FORM.NOTES' | translate }}
                            </div>
                            <p class="bg-base-200 rounded-sm px-4 py-2 text-sm">
                                {{ row.notes }}
                            </p>
                        </div>
                    </ng-template>
                    @if (can_print()) {
                        <button
                            [attr.aria-label]="
                                'CATERING.DOCKET_PRINT' | translate
                            "
                            icon
                            ripple
                            print-docket
                            class="text-[0.8rem]"
                            [appTooltip]="'CATERING.DOCKET_PRINT' | translate"
                            (click)="printDocket(row)"
                        >
                            <icon class="text-[1.5em]">print</icon>
                        </button>
                    }
                </div>
            </ng-template>
            <ng-template #child_template let-row="row">
                @if (row?.notes) {
                    <div
                        order-notes
                        class="bg-warning/20 mx-4 my-2 rounded-sm px-4 py-2 text-sm whitespace-pre-line"
                    >
                        <span class="font-medium">
                            {{ 'FORM.NOTES' | translate }}:
                        </span>
                        {{ row.notes }}
                    </div>
                }
                @if (row?.items.length) {
                    <ul class="relative z-0 m-0 w-full list-none p-0">
                        @for (item of row.items; track item; let i = $index) {
                            <li
                                catering-order-item
                                class="flex items-center"
                                [order_id]="row?.id"
                                [item]="item"
                            ></li>
                        }
                    </ul>
                }
            </ng-template>
        </div>
        <bulk-actions-bar
            [count]="selected().length"
            (clear)="selected.set([])"
        >
            <button
                btn
                ripple
                class="inverse flex items-center gap-2"
                [disabled]="bulk_busy()"
                [cdkMenuTriggerFor]="bulk_status_menu"
            >
                {{ 'CATERING.ORDERS_SET_STATUS' | translate }}
                <icon>arrow_drop_down</icon>
            </button>
        </bulk-actions-bar>
        <ng-template #bulk_status_menu
            ><div cdkMenu>
                @for (status of statuses(); track status.id) {
                    <button cdkMenuItem (click)="setSelectedStatus(status.id)">
                        <div class="flex items-center space-x-2">
                            <div
                                class="mr-2 h-4 w-4 rounded-full"
                                [style.background-color]="status.colour"
                            ></div>
                            <span class="mr-2">{{ status.name }}</span>
                        </div>
                    </button>
                }
            </div></ng-template
        >
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                /* The table scrolls inside, so the host must not grow sideways */
                min-width: 0;
            }
        `,
    ],
    imports: [
        CommonModule,
        CateringOrderItemComponent,
        TranslatePipe,
        CustomTooltipComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        SimpleTableComponent,
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        BulkActionsBarComponent,
    ],
})
export class CateringOrderListComponent extends AsyncHandler implements OnInit {
    private _orders = inject(CateringOrdersService);
    private _settings = inject(SettingsService);
    private _dockets = inject(CateringDocketsService);

    /** Whether to show a print button for each order. The app must host `catering-order-dockets`. */
    public readonly can_print = input(false);
    /** Whether orders can be selected to change their status in bulk */
    public readonly bulk_actions = input(true);
    /**
     * Whether the list fills the host to its edges. The list then adds the
     * page side margin itself, so the host must not pad it.
     */
    public readonly edge_to_edge = input(false);

    /** List of filtered orders */
    public readonly order_list = this._orders.filtered;
    /** Whether order list is loading */
    public readonly loading = this._orders.loading;
    /** Whether the latest load of orders failed */
    public readonly load_error = this._orders.load_error;
    /** Time of the latest successful load of orders */
    public readonly last_updated = this._orders.last_updated;

    public readonly filters = this._orders.order_filters;

    public readonly caterers = this._orders.caterers;
    public readonly locked_caterer = this._orders.locked_caterer;

    /** Status options. Updates when the translations load or change. */
    public readonly statuses = computed(() => statusList());
    public readonly show_children = signal<Record<string, boolean>>({});
    /** IDs of the selected orders */
    public readonly selected = signal<string[]>([]);
    public readonly bulk_busy = signal(false);
    /** Current time. Updates so that urgency markers stay correct. */
    public readonly now = signal(Date.now());
    /** Number of orders for each status filter */
    public readonly status_counts = this._orders.status_counts;
    /** Options for the status filter chips */
    public readonly status_filters = computed<StatusFilterOption[]>(() => [
        { id: 'all', name: i18n('COMMON.ALL') },
        { id: 'active', name: i18n('COMMON.STATE_ACTIVE') },
        ...this.statuses(),
    ]);
    public readonly status_filter = computed(
        () => this.filters()?.status || 'all',
    );
    /** Whether every listed order shows its items */
    public readonly all_expanded = computed(() => {
        const shown = this.show_children();
        const list = this.order_list();
        return list.length > 0 && list.every((order) => shown[order.id]);
    });
    public readonly nextStatus = nextOrderStatus;

    /** Change the status of an order. Offers undo when the save succeeds. */
    public readonly updateStatus = (
        order: CateringOrder,
        status: CateringOrderStatus,
    ) => this._orders.changeStatus(order, status);

    public readonly time_format = computed(() =>
        this._settings.time_format_signal(),
    );

    public status(value: string) {
        return this.statuses().find((i) => i.id === value);
    }

    /** Colour of the status chip for an order status */
    public statusColour(status: CateringOrderStatus) {
        return STATUS_CHIP_COLOURS[status] ?? 'var(--base-content)';
    }

    constructor() {
        super();
    }

    public ngOnInit() {
        this.subscription('polling', this._orders.startPolling());
        this.interval('clock', () => this.now.set(Date.now()), 30 * 1000);
    }

    /** Change the status of every selected order */
    public async setSelectedStatus(status: CateringOrderStatus) {
        const ids = new Set(this.selected());
        const orders = this.order_list().filter((order) => ids.has(order.id));
        this.bulk_busy.set(true);
        await runBulkAction(orders, (order) =>
            this._orders.updateStatus(order, status),
        ).finally(() => this.bulk_busy.set(false));
        this.selected.set([]);
    }

    public setStatusFilter(status: CateringStatusFilter) {
        this._orders.filters = { ...this._orders.filters, status };
    }

    /** Show the items of every listed order, or hide them all */
    public toggleAllExpanded() {
        const expand = !this.all_expanded();
        this.show_children.set(
            expand
                ? Object.fromEntries(
                      this.order_list().map((order) => [order.id, true]),
                  )
                : {},
        );
    }

    public printDocket(order: CateringOrder) {
        this._dockets.print([order]);
    }

    public urgencyOf(order: CateringOrder) {
        return orderUrgency(order.status, order.deliver_at, this.now());
    }

    /** Whole minutes until the order is due */
    public minutesUntil(order: CateringOrder) {
        return Math.ceil((order.deliver_at - this.now()) / (60 * 1000));
    }

    public isExpanded(id: string) {
        return !!this.show_children()[id];
    }

    public toggleExpanded(id: string) {
        this.show_children.update((state) => ({ ...state, [id]: !state[id] }));
    }
}
