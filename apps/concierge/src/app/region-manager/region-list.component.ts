import { Clipboard } from '@angular/cdk/clipboard';
import { Component, inject } from '@angular/core';
import { notifySuccess } from '@placeos/common';

import { AppSettingsMenuComponent } from '../ui/app-settings/app-settings-menu.component';
import { RegionManagementService } from './region-management.service';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';

@Component({
    selector: 'region-list',
    template: `
        <div class="absolute inset-0 overflow-auto px-8">
            <simple-table
                class="block min-w-lg text-sm"
                [data]="regions()"
                [empty_message]="'APP.CONCIERGE.REGIONS_EMPTY' | translate"
                [columns]="[
                    {
                        key: 'display_name',
                        name: 'APP.CONCIERGE.REGIONS_NAME' | translate,
                        content: name_template,
                    },
                    {
                        key: 'building_count',
                        name: 'APP.CONCIERGE.REGIONS_BUILDINGS' | translate,
                        size: '8rem',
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
        <ng-template #action_template let-row="row">
            <div class="flex w-full justify-end space-x-2 p-1">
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
                        <button
                            cdkMenuItem
                            [cdkMenuTriggerFor]="app_settings_menu.menu()"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit_square</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.APP_SETTINGS' | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <app-settings-menu #app_settings_menu [zone]="row" />
                        <button cdkMenuItem (click)="editRegion(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.REGIONS_EDIT' | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="removeRegion(row)">
                            <div
                                class="flex items-center space-x-2 text-red-500"
                            >
                                <icon class="text-error text-xl"> delete </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.REGIONS_REMOVE'
                                            | translate
                                    }}
                                </div>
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
        AppSettingsMenuComponent,
    ],
})
export class RegionListComponent {
    private _manager = inject(RegionManagementService);
    private _clipboard = inject(Clipboard);

    public readonly regions = this._manager.filtered_regions;

    public readonly editRegion = (region) => this._manager.editRegion(region);
    public readonly removeRegion = (region) =>
        this._manager.removeRegion(region);

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess('Region ID copied to clipboard.');
    };
}
