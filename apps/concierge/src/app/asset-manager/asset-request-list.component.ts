import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import {
    AsyncHandler,
    Booking,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { DateOptionsComponent } from '@placeos/form-fields';
import { startOfDay } from 'date-fns';
import { BookingApprovalBarComponent } from '../ui/booking-approval-bar.component';
import { AssetManagerStateService } from './asset-manager-state.service';
import { AssetRequestDetailsComponent } from './asset-request-details.component';

/** Label and colour of a status chip */
interface ChipStyle {
    label: string;
    color: string;
}

/** Chip of each asset tracking state */
const TRACKING_CHIPS: Record<string, ChipStyle> = {
    in_storage: {
        label: 'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_STORAGE',
        color: 'var(--base-content)',
    },
    in_transit: {
        label: 'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_TRANSIT',
        color: 'var(--info)',
    },
    at_location: {
        label: 'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_LOCATION',
        color: 'var(--success)',
    },
};

/**
 * Chip of an asset request's tracking state. No state means in storage.
 * An unknown state shows its own words, e.g. `on_hold` shows "on hold".
 */
export function trackingChip(tracking?: string): ChipStyle {
    if (!tracking) return TRACKING_CHIPS['in_storage'];
    return (
        TRACKING_CHIPS[tracking] ?? {
            label: tracking.split('_').join(' '),
            color: 'var(--base-content)',
        }
    );
}

/** Chip colour of each asset request approval status */
const STATUS_COLORS: Record<string, string> = {
    approved: 'var(--success)',
    declined: 'var(--error)',
    tentative: 'var(--warn)',
};

/** Item of an asset request */
interface RequestItem {
    name: string;
    quantity?: number;
}

@Component({
    selector: 'app-asset-request-list',
    template: `
        <div class="relative flex h-[calc(100%-1rem)] w-full min-w-0 flex-col">
            <div class="flex items-center justify-between">
                <div class="p-4 text-sm opacity-70">
                    {{
                        'APP.CONCIERGE.ASSETS_REQUESTS_COUNT'
                            | translate: { count: requests().length }
                    }}
                </div>
                <date-options
                    [date]="filters().date"
                    (dateChange)="setDate($event)"
                ></date-options>
            </div>
            <!-- One element scrolls both ways, so the header and the
                 requester stay in view. It has a margin, not padding, so
                 pinned columns reach its edge. -->
            <div class="mt-2 h-1/2 min-w-0 flex-1 overflow-auto">
                <simple-table
                    class="text-sm"
                    asset-requests
                    [data]="requests()"
                    [selectable]="bulk_actions()"
                    [(selected)]="selected"
                    [filter]="filters().search"
                    [columns]="[
                        {
                            key: 'user_name',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_USER'
                                | translate,
                            content: user_template,
                            size: 'minmax(12rem, 1.6fr)',
                            sticky: 'start',
                        },
                        {
                            key: 'date',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_TIME'
                                | translate,
                            content: date_template,
                            size: '9rem',
                        },
                        {
                            key: 'assets',
                            name: 'RESOURCE.ASSETS' | translate,
                            content: assets_template,
                            size: 'minmax(9rem, 1.4fr)',
                            sortable: false,
                        },
                        {
                            key: 'level_code',
                            name: 'RESOURCE.LEVEL' | translate,
                            content: level_template,
                            size: 'minmax(7rem, 0.8fr)',
                            priority: 1,
                        },
                        {
                            key: 'description',
                            name: 'COMMON.LOCATION' | translate,
                            size: 'minmax(9rem, 1fr)',
                        },
                        {
                            key: 'status',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_APPROVAL'
                                | translate,
                            content: approval_template,
                            size: '8.5rem',
                        },
                        {
                            key: 'tracking',
                            name:
                                'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING'
                                | translate,
                            content: tracking_template,
                            size: '9.5rem',
                            sortable: false,
                        },
                    ]"
                    [empty_message]="
                        (filters().search
                            ? 'APP.CONCIERGE.ASSETS_REQUESTS_SEARCH_EMPTY'
                            : 'APP.CONCIERGE.ASSETS_REQUESTS_EMPTY'
                        ) | translate
                    "
                    [sortable]="true"
                    (rowClicked)="request.set($event)"
                ></simple-table>
                <!-- Room for the bulk approval bar -->
                <div class="h-20 w-full"></div>
            </div>
        </div>
        <!-- Requester name and booking period on one line. The period cuts off first. -->
        <ng-template #user_template let-row="row">
            <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                <span class="truncate">{{ row.user_name }}</span>
                <span
                    class="min-w-0 flex-1 truncate text-xs tabular-nums opacity-60"
                >
                    {{ date(row) | date: 'MMM d, ' + time_format() }} &ndash;
                    {{
                        date(row) + row.duration * 60 * 1000
                            | date: 'MMM d, ' + time_format()
                    }}
                </span>
            </div>
        </ng-template>
        <ng-template #assets_template let-row="row">
            @let items = row.extension_data?.request?.items || [];
            @if (items.length) {
                @let label = itemsLabel(items);
                <span class="min-w-0 truncate px-3" [title]="label">
                    {{ label }}
                </span>
            } @else {
                <ng-container *ngTemplateOutlet="empty_template" />
            }
        </ng-template>
        <ng-template #date_template let-row="row">
            <span class="truncate px-3 tabular-nums">
                {{
                    row.date +
                        row.extension_data?.request?.deliver_offset *
                            60 *
                            1000 +
                        row.extension_data?.request?.deliver_day_offset *
                            24 *
                            60 *
                            60 *
                            1000 | date: 'MMM d, ' + time_format()
                }}
            </span>
        </ng-template>
        <ng-template #level_template let-row="row">
            @let name = level(row)?.display_name;
            @if (name) {
                <span class="truncate px-3">{{ name }}</span>
            } @else {
                <ng-container *ngTemplateOutlet="empty_template" />
            }
        </ng-template>
        <ng-template #approval_template let-row="row">
            <div class="min-w-0 px-2">
                <button
                    type="button"
                    status-chip
                    class="capitalize"
                    [style.--chip]="statusColor(row.status)"
                    [cdkMenuTriggerFor]="menu"
                    [disabled]="loading()[row.id]"
                >
                    <span dot aria-hidden="true"></span>
                    {{ row.status }}
                    <icon chevron aria-hidden="true">expand_more</icon>
                </button>
            </div>
            <ng-template #menu
                ><div cdkMenu>
                    <button cdkMenuItem (click)="setStatus(row, 'approved')">
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">event_available</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.ASSETS_REQUESTS_ACTION_APPROVE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="setStatus(row, 'declined')">
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">event_busy</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.ASSETS_REQUESTS_ACTION_DECLINE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                </div></ng-template
            >
        </ng-template>
        <ng-template #tracking_template let-row="row">
            @let chip = trackingChip(row.extension_data?.tracking);
            <div class="min-w-0 px-2">
                <button
                    type="button"
                    status-chip
                    class="capitalize"
                    [style.--chip]="chip.color"
                    [cdkMenuTriggerFor]="tracking_menu"
                    [disabled]="loading()[row.id]"
                >
                    <span dot aria-hidden="true"></span>
                    {{ chip.label | translate }}
                    <icon chevron aria-hidden="true">expand_more</icon>
                </button>
            </div>
            <ng-template #tracking_menu
                ><div cdkMenu>
                    <button
                        cdkMenuItem
                        (click)="setTracking(row, 'in_storage')"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">inventory</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_STORAGE'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                    <button
                        cdkMenuItem
                        (click)="setTracking(row, 'in_transit')"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">trolley</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_TRANSIT'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                    <button
                        cdkMenuItem
                        (click)="setTracking(row, 'at_location')"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">place</icon>
                            <div class="pr-2">
                                {{
                                    'APP.CONCIERGE.ASSETS_REQUESTS_TRACKING_LOCATION'
                                        | translate
                                }}
                            </div>
                        </div>
                    </button>
                </div></ng-template
            >
        </ng-template>
        <!-- Matches the table's own empty cell -->
        <ng-template #empty_template>
            <span class="px-3 opacity-50">
                <span aria-hidden="true">&mdash;</span>
                <span class="sr-only">{{ 'COMMON.EMPTY' | translate }}</span>
            </span>
        </ng-template>
        <asset-request-details
            [request]="request()"
            (requestChange)="request.set($event)"
        />
        <booking-approval-bar
            [count]="selected().length"
            [busy]="bulk_busy()"
            (setApproval)="setApproval($event)"
            (clear)="selected.set([])"
        />
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
                width: 100%;
            }
        `,
    ],
    imports: [
        CommonModule,
        DateOptionsComponent,
        SimpleTableComponent,
        AssetRequestDetailsComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TranslatePipe,
        BookingApprovalBarComponent,
    ],
})
export class AssetRequestListComponent extends AsyncHandler implements OnInit {
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('requests');
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    public readonly requests = computed(() => {
        const list = this._state.filtered_requests();
        list.forEach((request) => this.level(request));
        return list;
    });
    public readonly filters = this._state.options;
    public readonly request = signal<any>(null);

    public readonly loading = signal<Record<string, boolean>>({});
    /** Whether rows can be selected for bulk approval */
    public readonly bulk_actions = settingSignal('bulk_actions', false);
    /** IDs of the selected requests */
    public readonly selected = signal<string[]>([]);
    public readonly bulk_busy = signal(false);
    public readonly time_format = computed(() => this._settings.time_format);
    public readonly trackingChip = trackingChip;

    /** Chip colour of an approval status. Other statuses are neutral. */
    public statusColor(status: string) {
        return STATUS_COLORS[status] ?? 'var(--base-content)';
    }

    /** Requested items on one line, e.g. "2× Chair, 1× Desk" */
    public itemsLabel(items: readonly RequestItem[]) {
        return items
            .map((item) => `${item.quantity || 1}× ${item.name}`)
            .join(', ');
    }

    public date(booking: Booking) {
        return booking.all_day
            ? startOfDay(booking.date).valueOf()
            : booking.date;
    }

    public async setStatus(item: Booking, status: string) {
        this.loading.update((loading) => ({ ...loading, [item.id]: true }));
        await this._state
            .setStatus(item, status)
            .catch(() => undefined)
            .finally(() =>
                this.loading.update((loading) => ({
                    ...loading,
                    [item.id]: false,
                })),
            );
    }

    /** Approve or decline the selected requests */
    public async setApproval(approve: boolean) {
        const ids = new Set(this.selected());
        const list = this.requests().filter((item) => ids.has(item.id));
        this.bulk_busy.set(true);
        const done = await this._state
            .setRequestsApproval(list, approve)
            .finally(() => this.bulk_busy.set(false));
        if (done) this.selected.set([]);
    }

    public async setTracking(item: Booking, state: string) {
        this.loading.update((loading) => ({ ...loading, [item.id]: true }));
        await this._state
            .setTracking(item, state)
            .catch(() => undefined)
            .finally(() =>
                this.loading.update((loading) => ({
                    ...loading,
                    [item.id]: false,
                })),
            );
    }

    public readonly setDate = (date) => this._state.setOptions({ date });

    public level(item: any) {
        const zones = item.zones;
        const level = this._org.levelWithID(zones);
        item.level = level?.display_name || level?.name || zones[0] || '';
        item.level_code = level?.code || zones[0] || '';
        return level;
    }

    public ngOnInit() {
        this.subscription('polling', this._state.startPolling());
    }
}
