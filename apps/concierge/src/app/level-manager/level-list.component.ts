import { Clipboard } from '@angular/cdk/clipboard';
import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { i18n, notifySuccess } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { openAppSettings } from '../ui/app-settings/app-settings-menu.component';
import { AppSettingsZone } from '../ui/app-settings/app-settings.utilities';
import { LevelManagementService } from './level-management.service';

@Component({
    selector: 'level-list',
    template: `
        <!-- One element scrolls both ways, so the header and the pinned
             columns stay in view. Padding is on the inner block, because
             pinned columns stop at the padding edge of the scroller. -->
        <div class="absolute inset-0 overflow-auto">
            <div class="px-8">
                <simple-table
                    class="text-sm"
                    [data]="levels()"
                    [empty_message]="'APP.CONCIERGE.LEVELS_EMPTY' | translate"
                    [columns]="[
                        {
                            key: 'display_name',
                            name: 'APP.CONCIERGE.LEVELS_NAME' | translate,
                            content: name_template,
                            size: 'minmax(14rem, 1.5fr)',
                            sticky: 'start',
                        },
                        {
                            key: 'building',
                            name: 'RESOURCE.BUILDING' | translate,
                            size: 'minmax(10rem, 1fr)',
                        },
                        {
                            key: 'parking',
                            name: 'RESOURCE.PARKING' | translate,
                            content: parking_template,
                            size: '6rem',
                            sortable: false,
                        },
                        {
                            key: 'room_count',
                            name: 'RESOURCE.ROOMS' | translate,
                            size: '6rem',
                            align: 'end',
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
                <div class="h-20 w-full"></div>
            </div>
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
        <ng-template #parking_template let-row="row">
            @if (row.tags?.includes('parking')) {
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
                <ng-template #menu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="editLevel(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.LEVELS_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            [disabled]="!row.map_id"
                            (click)="editLevelMap(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">map</icon>
                                <span>{{
                                    'APP.CONCIERGE.MAPS_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            (click)="editBookingPanelSettings(row)"
                        >
                            <div class="flex items-center space-x-2">
                                <icon
                                    className="material-symbols-rounded"
                                    class="text-2xl"
                                >
                                    top_panel_open
                                </icon>
                                <span>{{
                                    'APP.CONCIERGE.APP_SETTINGS_BOOKING_PANEL'
                                        | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="removeLevel(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-2xl">
                                    delete
                                </icon>
                                <span>
                                    {{
                                        'APP.CONCIERGE.LEVELS_REMOVE'
                                            | translate
                                    }}
                                </span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
    `,
    styles: [``],
    imports: [
        SimpleTableComponent,
        TranslatePipe,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
    ],
})
export class LevelListComponent {
    private _manager = inject(LevelManagementService);
    private _clipboard = inject(Clipboard);
    private _dialog = inject(Dialog);
    private _router = inject(Router);

    public readonly levels = this._manager.filtered_levels;

    public readonly editLevel = (level) => this._manager.editLevel(level);
    public readonly editLevelMap = (level) =>
        this._router.navigate(['/map-management', level.id]);
    public readonly removeLevel = (level) => this._manager.removeLevel(level);

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess(i18n('APP.CONCIERGE.LEVELS_COPIED_ID'));
    };

    public readonly editBookingPanelSettings = (level: AppSettingsZone) =>
        openAppSettings(this._dialog, 'booking-panel', level);
}
