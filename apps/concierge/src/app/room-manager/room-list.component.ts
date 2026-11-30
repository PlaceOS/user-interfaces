import { Clipboard } from '@angular/cdk/clipboard';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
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
        <div class="absolute inset-0 overflow-hidden px-8">
            <simple-table
                [error]="load_error()"
                (retry)="retryLoad()"
                class="block text-sm"
                min_width="72rem"
                [data]="rooms()"
                [virtual_scroll]="true"
                empty_message="No rooms for selected level or building"
                [columns]="[
                    {
                        key: 'display_name',
                        name: 'APP.CONCIERGE.ROOMS_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'zones',
                        name: 'RESOURCE.LEVEL' | translate,
                        size: '10rem',
                        content: level_template,
                    },
                    {
                        key: 'capacity',
                        name: 'COMMON.CAPACITY' | translate,
                        size: '6rem',
                    },
                    {
                        key: 'type',
                        name: 'APP.CONCIERGE.ROOMS_TYPE' | translate,
                        size: '8rem',
                    },
                    {
                        key: 'features',
                        name: 'COMMON.FEATURES' | translate,
                        content: feature_list_template,
                        size: '16rem',
                    },
                    {
                        key: 'approval',
                        name: 'COMMON.APPROVAL' | translate,
                        size: '5.5rem',
                        content: bool_template,
                        sortable: false,
                    },
                    {
                        key: 'bookable',
                        name: 'COMMON.BOOKABLE' | translate,
                        size: '5.5rem',
                        content: bool_template,
                        sortable: false,
                    },
                    {
                        key: 'alert',
                        name: 'APP.CONCIERGE.ROOMS_ALERT' | translate,
                        size: '5.5rem',
                        content: alert_template,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '3.5rem',
                        sortable: false,
                    },
                ]"
                [sortable]="true"
            ></simple-table>
        </div>
        <ng-template #name_template let-row="row" let-data="data">
            <button
                class="px-4 py-2 text-left leading-tight"
                (click)="copyToClipboard(row.id)"
            >
                <div class="">{{ data }}</div>
                <div class="font-mono text-[0.625rem] opacity-70">
                    {{ row.id }}
                </div>
            </button>
        </ng-template>
        <ng-template #level_template let-data="data">
            <div class="p-4">
                {{ (data | level)?.display_name || (data | level)?.name }}
            </div>
        </ng-template>
        <ng-template #feature_list_template let-data="data">
            <div class="flex flex-wrap p-2">
                @for (feature of data || []; track feature) {
                    <span
                        class="bg-info text-info-content m-1 rounded-2xl px-2 py-1 font-mono text-xs"
                    >
                        {{ feature }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #bool_template let-data="data">
            @if (data) {
                <div
                    [class.bg-error]="!data"
                    [class.bg-success]="data"
                    class="mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl text-white"
                >
                    <icon
                        [label]="
                            (data ? 'COMMON.YES' : 'COMMON.NO') | translate
                        "
                        >{{ data ? 'done' : 'close' }}</icon
                    >
                </div>
            }
        </ng-template>
        <ng-template #alert_template let-data="data">
            @if (data) {
                <div
                    [class.bg-warning]="data.status === 'warn'"
                    [class.bg-error]="data.status === 'closed'"
                    [class.bg-info]="data.status === 'info'"
                    [class.text-warning-content]="data.status === 'warn'"
                    [class.text-error-content]="data.status === 'closed'"
                    [class.text-info-content]="data.status === 'info'"
                    [appTooltip]="data.message"
                    class="mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl text-white"
                >
                    <icon [label]="data.message">{{
                        data.status === 'warn'
                            ? 'warning'
                            : data.status === 'info'
                              ? 'info'
                              : 'close'
                    }}</icon>
                </div>
            }
        </ng-template>
        <ng-template #action_template let-row="row">
            <div class="mx-auto p-1">
                <button
                    icon
                    default
                    ripple
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon>more_vert</icon>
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
}
