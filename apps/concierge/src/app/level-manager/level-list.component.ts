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
        <div class="absolute inset-0 overflow-auto px-8">
            <simple-table
                class="block min-w-3xl text-sm"
                [data]="levels()"
                [empty_message]="'APP.CONCIERGE.LEVELS_EMPTY' | translate"
                [columns]="[
                    {
                        key: 'display_name',
                        name: 'APP.CONCIERGE.LEVELS_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'building',
                        name: 'RESOURCE.BUILDING' | translate,
                        size: '16rem',
                    },
                    {
                        key: 'parking',
                        name: 'RESOURCE.PARKING' | translate,
                        content: parking_template,
                        size: '5rem',
                        sortable: false,
                    },
                    {
                        key: 'room_count',
                        name: 'RESOURCE.ROOMS' | translate,
                        size: '6rem',
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '3.25rem',
                        sortable: false,
                    },
                ]"
                [sortable]="true"
            ></simple-table>
            <div class="h-20 w-full"></div>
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
        <ng-template #parking_template let-row="row">
            @if (row.tags?.includes('parking')) {
                <div
                    class="bg-success text-success-content mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl"
                >
                    <icon [label]="'COMMON.YES' | translate">done</icon>
                </div>
            }
        </ng-template>
        <ng-template #action_template let-row="row">
            <div class="mx-auto flex items-center gap-2 p-2">
                <button
                    icon
                    default
                    ripple
                    [cdkMenuTriggerFor]="menu"
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                >
                    <icon>more_vert</icon>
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
