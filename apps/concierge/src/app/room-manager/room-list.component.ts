import { Clipboard } from '@angular/cdk/clipboard';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { i18n, notifySuccess, SettingsService } from '@placeos/common';
import {
    IconComponent,
    LevelPipe,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { RoomManagementService } from './room-management.service';

@Component({
    selector: 'room-list',
    template: `
        <div class="absolute inset-0 overflow-hidden">
            <!-- The table is the scroll container for both axes (virtual scroll).
                 Margin, not padding: pinned columns stop at the padding edge. -->
            <simple-table
                [error]="load_error()"
                (retry)="retryLoad()"
                class="mx-8 block min-w-0 text-sm"
                [data]="rooms()"
                [virtual_scroll]="true"
                empty_message="No rooms for selected level or building"
                [columns]="[
                    {
                        key: 'display_name',
                        name: 'APP.CONCIERGE.ROOMS_NAME' | translate,
                        content: name_template,
                        size: 'minmax(14rem, 1.6fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'zones',
                        name: 'RESOURCE.LEVEL' | translate,
                        content: level_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 1,
                    },
                    {
                        key: 'capacity',
                        name: 'COMMON.CAPACITY' | translate,
                        size: '6.5rem',
                        priority: 2,
                        align: 'end',
                    },
                    {
                        key: 'type',
                        name: 'APP.CONCIERGE.ROOMS_TYPE' | translate,
                        size: 'minmax(7rem, 0.8fr)',
                        priority: 5,
                    },
                    {
                        key: 'features',
                        name: 'COMMON.FEATURES' | translate,
                        content: feature_list_template,
                        size: 'minmax(10rem, 1.4fr)',
                        priority: 6,
                    },
                    {
                        key: 'approval',
                        name: 'COMMON.APPROVAL' | translate,
                        content: bool_template,
                        size: '6.5rem',
                        priority: 4,
                        sortable: false,
                    },
                    {
                        key: 'bookable',
                        name: 'COMMON.BOOKABLE' | translate,
                        content: bool_template,
                        size: '6.5rem',
                        priority: 3,
                        sortable: false,
                    },
                    {
                        key: 'alert',
                        name: 'APP.CONCIERGE.ROOMS_ALERT' | translate,
                        content: alert_template,
                        size: '7.5rem',
                        priority: 7,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '3rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
            ></simple-table>
        </div>
        <!-- Name and ID on one line. Click to copy the ID. -->
        <ng-template #name_template let-row="row" let-data="data">
            <button
                type="button"
                class="flex min-w-0 items-baseline gap-2 px-3 text-left"
                (click)="copyToClipboard(row.id)"
            >
                <span class="truncate">{{ data }}</span>
                <span
                    class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                >
                    {{ row.id }}
                </span>
            </button>
        </ng-template>
        <ng-template #level_template let-data="data">
            @let level = data | level;
            @if (level?.display_name || level?.name; as name) {
                <span class="truncate px-3">{{ name }}</span>
            } @else {
                <ng-container *ngTemplateOutlet="empty_template" />
            }
        </ng-template>
        <!-- Features on one line. The full list shows on hover. -->
        <ng-template #feature_list_template let-data="data">
            @if (data?.length) {
                <span
                    class="flex min-w-0 gap-1 overflow-hidden px-3"
                    [title]="data.join(', ')"
                >
                    @for (feature of data; track feature) {
                        <span
                            class="bg-info text-info-content shrink-0 rounded-full px-2 font-mono text-xs leading-5"
                        >
                            {{ feature }}
                        </span>
                    }
                </span>
            } @else {
                <ng-container *ngTemplateOutlet="empty_template" />
            }
        </ng-template>
        <ng-template #bool_template let-data="data">
            @if (data) {
                <span class="px-3">
                    <span status-chip [style.--chip]="'var(--success)'">
                        <span dot aria-hidden="true"></span>
                        {{ 'COMMON.YES' | translate }}
                    </span>
                </span>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{ 'COMMON.NO' | translate }}</span>
                </span>
            }
        </ng-template>
        <!-- Alert type as a chip. The message shows on hover. -->
        <ng-template #alert_template let-data="data">
            @if (data) {
                @let chip = alertChip(data.status);
                <span class="min-w-0 px-3">
                    <span
                        status-chip
                        class="max-w-full"
                        [style.--chip]="chip.color"
                        [appTooltip]="data.message"
                    >
                        <icon aria-hidden="true">{{ chip.icon }}</icon>
                        <span class="truncate">{{
                            chip.label | translate
                        }}</span>
                        @if (data.message) {
                            <span class="sr-only">{{ data.message }}</span>
                        }
                    </span>
                </span>
            } @else {
                <ng-container *ngTemplateOutlet="empty_template" />
            }
        </ng-template>
        <!-- Matches the table's own empty cell -->
        <ng-template #empty_template>
            <span class="px-3 opacity-50">
                <span aria-hidden="true">&mdash;</span>
                <span class="sr-only">{{ 'COMMON.EMPTY' | translate }}</span>
            </span>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
            </div>
            <ng-template #menu
                ><div cdkMenu>
                    <button cdkMenuItem (click)="editRoom(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-xl">edit</icon>
                            <span>{{
                                'APP.CONCIERGE.ROOMS_EDIT' | translate
                            }}</span>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="setRoomAlert(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-xl">notification_important</icon>
                            <span>{{
                                'APP.CONCIERGE.ROOMS_SET_ALERT' | translate
                            }}</span>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="viewBookingHistory(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-xl">history</icon>
                            <span>{{
                                'APP.CONCIERGE.ROOMS_VIEW_HISTORY' | translate
                            }}</span>
                        </div>
                    </button>
                    @if (row.support_url || control_path()) {
                        <a
                            cdkMenuItem
                            [href]="row.support_url || control_path() + row.id"
                            target="_blank"
                            ref="noopener noreferrer"
                        >
                            <div class="flex items-center space-x-2">
                                <icon
                                    class="text-xl"
                                    className="material-symbols-rounded"
                                    >tv_remote</icon
                                >
                                <span>{{
                                    'APP.CONCIERGE.ROOMS_VIEW_CONTROL'
                                        | translate
                                }}</span>
                            </div>
                        </a>
                    }
                </div></ng-template
            >
        </ng-template>
    `,
    styles: [``],
    imports: [
        SimpleTableComponent,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        TranslatePipe,
        LevelPipe,
        NgTemplateOutlet,
    ],
})
export class RoomListComponent {
    private _manager = inject(RoomManagementService);
    public readonly load_error = this._manager.load_error;
    public readonly retryLoad = () => this._manager.reload();
    private _clipboard = inject(Clipboard);
    private _settings = inject(SettingsService);

    public readonly rooms = this._manager.filtered_rooms;
    public readonly control_path = this._settings.signal(
        'app.control_path',
        '',
        true,
    );

    public readonly editRoom = (room) => this._manager.editRoom(room);
    public readonly setRoomAlert = (room) => this._manager.setRoomAlert(room);
    public readonly viewBookingHistory = (room) =>
        this._manager.viewBookingHistory(room);

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess(i18n('APP.CONCIERGE.ROOMS_COPIED_ID'));
    };

    /** Label, icon and colour of the chip of a room alert status */
    public alertChip(status: string): {
        label: string;
        icon: string;
        color: string;
    } {
        switch (status) {
            case 'warn':
                return {
                    label: 'APP.CONCIERGE.ROOMS_ALERT_TYPE_WARNING',
                    icon: 'warning',
                    color: 'var(--warn)',
                };
            case 'info':
                return {
                    label: 'APP.CONCIERGE.ROOMS_ALERT_TYPE_INFO',
                    icon: 'info',
                    color: 'var(--info)',
                };
            default:
                return {
                    label: 'APP.CONCIERGE.ROOMS_ALERT_TYPE_CLOSED',
                    icon: 'close',
                    color: 'var(--error)',
                };
        }
    }
}
