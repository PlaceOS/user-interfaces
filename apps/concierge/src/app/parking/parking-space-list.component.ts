import { Clipboard } from '@angular/cdk/clipboard';

import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { AsyncHandler, Booking, i18n, notifySuccess } from '@placeos/common';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { ParkingStateService } from './parking-state.service';

@Component({
    selector: 'parking-space-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="flex h-full min-h-0 flex-col px-8">
            <app-progress-bar
                [class.opacity-0]="!loading().includes('spaces')"
                class="w-full transition-opacity duration-(--motion-fast)"
            />
            <simple-table
                class="min-h-0 flex-1 pb-16 text-sm"
                [fill]="true"
                [data]="spaces()"
                [columns]="[
                    {
                        key: 'identifier',
                        name: 'APP.CONCIERGE.PARKING_BAY' | translate,
                        content: name_template,
                        size: 'minmax(9rem, 1.2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'assigned_to',
                        name: 'Assigned',
                        content: assigned_template,
                        size: 'minmax(12rem, 1.6fr)',
                        priority: 1,
                    },
                    {
                        key: 'features',
                        name: 'COMMON.FEATURES' | translate,
                        content: item_list_template,
                        size: 'minmax(9rem, 1.4fr)',
                        priority: 4,
                    },
                    {
                        key: 'notes',
                        name: 'FORM.NOTES' | translate,
                        size: 'minmax(8rem, 1.4fr)',
                        priority: 5,
                    },
                    {
                        key: 'bookable',
                        name: 'COMMON.BOOKABLE' | translate,
                        content: bookable_template,
                        size: '7rem',
                        priority: 3,
                    },
                    {
                        key: 'status',
                        name: 'COMMON.STATUS' | translate,
                        content: status_template,
                        sortable: false,
                        size: '7.5rem',
                        priority: 2,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        sortable: false,
                        size: '5.5rem',
                        sticky: 'end',
                    },
                ]"
                [filter]="options().search"
                [sortable]="true"
            />
            <!-- Dash for a cell without a value, like the table's own empty cells -->
            <ng-template #empty>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">
                        {{ 'COMMON.EMPTY' | translate }}
                    </span>
                </span>
            </ng-template>
            <ng-template #status_template let-row="row">
                @let status = space_status()[row.id];
                @let chip = statusChip(status);
                <div class="px-2">
                    <span
                        status-chip
                        [style.--chip]="chip.color"
                        [appTooltip]="statusTooltip(status) | translate"
                        appTooltipPosition="left"
                    >
                        @if (chip.icon) {
                            <icon aria-hidden="true">{{ chip.icon }}</icon>
                        } @else {
                            <span dot aria-hidden="true"></span>
                        }
                        {{ chip.label | translate }}
                        <span class="sr-only">
                            {{ statusTooltip(status) | translate }}
                        </span>
                    </span>
                </div>
            </ng-template>
            <!-- Name and map ID on one line. A click copies the space ID. -->
            <ng-template #name_template let-row="row" let-data="data">
                <button
                    type="button"
                    class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                    (click)="copyToClipboard(row.id)"
                >
                    <span class="truncate">{{ data }}</span>
                    <span
                        class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                        [title]="row.map_id || row.id"
                    >
                        {{ row.map_id || row.id }}
                    </span>
                </button>
            </ng-template>
            <!-- Name and email on one line. A click copies the email. -->
            <ng-template #assigned_template let-row="row" let-data="data">
                @if (data) {
                    <button
                        type="button"
                        class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                        (click)="copyToClipboard(data, 'assigned')"
                    >
                        <span class="truncate">
                            {{ row.assigned_name || data }}
                        </span>
                        @if (row.assigned_name) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                                [title]="data"
                            >
                                {{ data }}
                            </span>
                        }
                    </button>
                } @else {
                    <span class="min-w-0 truncate px-3 opacity-60">
                        {{ 'APP.CONCIERGE.UNASSIGNED' | translate }}
                    </span>
                }
            </ng-template>
            <!-- Tags on one line. The full list shows on hover. -->
            <ng-template #item_list_template let-data="data">
                @if (data?.length) {
                    <div
                        class="flex min-w-0 gap-1 overflow-hidden px-3"
                        [title]="data.join(', ')"
                    >
                        @for (item of data; track item) {
                            <span status-chip [style.--chip]="'var(--info)'">
                                {{ item }}
                            </span>
                        }
                    </div>
                } @else {
                    <ng-container *ngTemplateOutlet="empty" />
                }
            </ng-template>
            <ng-template #action_template let-row="row">
                <div row-actions>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        (click)="editSpace(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_SPACE_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_SPACE_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">edit</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        error
                        class="text-[0.8rem]"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_SPACE_REMOVE' | translate
                        "
                        (click)="removeSpace(row)"
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_SPACE_REMOVE' | translate
                        "
                    >
                        <icon class="text-[1.5em]">delete</icon>
                    </button>
                </div>
            </ng-template>
            <ng-template #bookable_template let-row="row">
                <div class="px-2">
                    <span
                        status-chip
                        [style.--chip]="
                            row.bookable
                                ? 'var(--success)'
                                : 'var(--base-content)'
                        "
                    >
                        <span dot aria-hidden="true"></span>
                        {{
                            (row.bookable ? 'COMMON.YES' : 'COMMON.NO')
                                | translate
                        }}
                    </span>
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
            }
        `,
    ],
    imports: [
        NgTemplateOutlet,
        ProgressBarComponent,
        IconComponent,
        TooltipDirective,
        SimpleTableComponent,
        TranslatePipe,
    ],
})
export class ParkingSpaceListComponent extends AsyncHandler {
    private _state = inject(ParkingStateService);
    private _clipboard = inject(Clipboard);

    public readonly spaces = this._state.spaces;
    public readonly options = this._state.options;
    public readonly loading = this._state.loading;
    public readonly bookings = this._state.bookings;

    public readonly space_status = computed<Record<string, string>>(() => {
        const status: Record<string, string> = {};
        // First active booking for each space, found in one pass
        const active = new Map<string, Booking>();
        for (const booking of this.bookings()) {
            if (
                booking.status === 'declined' ||
                booking.status === 'cancelled' ||
                booking.status === 'ended' ||
                active.has(booking.asset_id)
            ) {
                continue;
            }
            active.set(booking.asset_id, booking);
        }
        for (const space of this.spaces()) {
            const booking = active.get(space.id);
            if (space.assigned_to && !booking) {
                status[space.id] = 'assigned_free';
            } else if (
                space.assigned_to &&
                booking &&
                booking.user_email === space.assigned_to
            ) {
                status[space.id] = 'assigned_busy';
            } else if (
                space.assigned_to &&
                booking &&
                booking.user_email !== space.assigned_to
            ) {
                status[space.id] = 'reuse_busy';
            } else if (!space.assigned_to && booking) {
                status[space.id] = 'busy';
            } else {
                status[space.id] = 'free';
            }
        }
        return status;
    });

    public readonly editSpace = (s?) => this._state.editSpace(s);
    public readonly removeSpace = (s) => this._state.removeSpace(s);

    public copyToClipboard(id: string, type?: string) {
        const success = this._clipboard.copy(id);
        if (success)
            notifySuccess(
                i18n(
                    type
                        ? 'APP.CONCIERGE.COPIED_USER'
                        : 'APP.CONCIERGE.PARKING_COPIED_ID',
                ),
            );
    }

    /**
     * Label, colour and icon of the status chip of a space. Assigned spaces
     * show a person, and spaces used by someone other than the assigned
     * user show a booking icon. A space without a status keeps the warning
     * colour and a question mark.
     */
    public statusChip(status: string | undefined): {
        label: string;
        color: string;
        icon: string;
    } {
        const icon = status?.includes('assigned')
            ? 'person'
            : status?.includes('reuse')
              ? 'event_available'
              : '';
        if (status?.includes('busy')) {
            return { label: 'COMMON.STATUS_BUSY', color: 'var(--error)', icon };
        }
        if (status?.includes('free')) {
            return {
                label: 'COMMON.STATUS_FREE',
                color: 'var(--success)',
                icon,
            };
        }
        return {
            label: 'COMMON.STATUS_FREE',
            color: 'var(--warn)',
            icon: 'question_mark',
        };
    }

    public statusTooltip(status: string) {
        switch (status) {
            case 'assigned_free':
                return 'APP.CONCIERGE.PARKING_STATUS_ASSIGNED_FREE';
            case 'assigned_busy':
                return 'APP.CONCIERGE.PARKING_STATUS_ASSIGNED_BUSY';
            case 'reuse_busy':
                return 'APP.CONCIERGE.PARKING_STATUS_ASSIGNED_OTHER';
            case 'busy':
                return 'APP.CONCIERGE.PARKING_STATUS_BUSY';
            case 'free':
                return 'APP.CONCIERGE.PARKING_STATUS_FREE';
        }
        return 'APP.CONCIERGE.PARKING_STATUS_FREE';
    }
}
