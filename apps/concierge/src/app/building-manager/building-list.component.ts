import { Clipboard } from '@angular/cdk/clipboard';
import { Component, inject } from '@angular/core';
import { i18n, notifySuccess } from '@placeos/common';
import { AppSettingsMenuComponent } from '../ui/app-settings/app-settings-menu.component';
import { BuildingManagementService } from './building-management.service';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';

@Component({
    selector: 'building-list',
    template: `
        <!-- One element scrolls both ways, so the header and the pinned
             columns stay in view. Padding is on the inner block, because
             pinned columns stop at the padding edge of the scroller. -->
        <div class="absolute inset-0 overflow-auto">
            <div class="px-8">
                <simple-table
                    class="text-sm"
                    [data]="buildings()"
                    [empty_message]="
                        'APP.CONCIERGE.BUILDINGS_EMPTY' | translate
                    "
                    [columns]="[
                        {
                            key: 'display_name',
                            name: 'APP.CONCIERGE.BUILDINGS_NAME' | translate,
                            content: name_template,
                            size: 'minmax(14rem, 1.5fr)',
                            sticky: 'start',
                        },
                        {
                            key: 'location',
                            name: 'Location',
                            size: 'minmax(10rem, 1fr)',
                        },
                        {
                            key: 'timezone',
                            name: 'COMMON.TIMEZONE' | translate,
                            content: timezone_template,
                            size: 'minmax(10rem, 1fr)',
                            priority: 1,
                        },
                        {
                            key: 'region',
                            name: 'RESOURCE.REGION' | translate,
                            size: 'minmax(8rem, 1fr)',
                            sortable: false,
                        },
                        {
                            key: 'level_count',
                            name: 'APP.CONCIERGE.BUILDINGS_LEVELS' | translate,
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
        <ng-template #timezone_template let-data="data">
            @if (data) {
                <span class="truncate px-3 font-mono text-xs" [title]="data">
                    {{ data }}
                </span>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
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
                        <button cdkMenuItem (click)="editBuilding(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BUILDINGS_EDIT'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="setAutoRelease(row)">
                            <div class="flex items-center space-x-2">
                                <icon
                                    className="material-symbols-rounded"
                                    class="text-xl"
                                >
                                    release_alert
                                </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BUILDINGS_AUTO_RELEASE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="setInduction(row)">
                            <div class="flex items-center space-x-2">
                                <icon
                                    className="material-symbols-rounded"
                                    class="text-xl"
                                >
                                    badge
                                </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BUILDINGS_INDUCTION'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="setSupportIssueTypes(row)">
                            <div class="flex items-center space-x-2">
                                <icon
                                    className="material-symbols-rounded"
                                    class="text-xl"
                                >
                                    support_agent
                                </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BUILDINGS_SUPPORT_TYPES'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="editBindings(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">hub</icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BINDINGS_HEADER'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="removeBuilding(row)">
                            <div
                                class="flex items-center space-x-2 text-red-500"
                            >
                                <icon class="text-error text-xl"> delete </icon>
                                <div>
                                    {{
                                        'APP.CONCIERGE.BUILDINGS_REMOVE'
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
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TranslatePipe,
        IconComponent,
        AppSettingsMenuComponent,
    ],
})
export class BuildingListComponent {
    private _manager = inject(BuildingManagementService);
    private _clipboard = inject(Clipboard);

    public readonly buildings = this._manager.filtered_buildings;

    public readonly editBuilding = (building) =>
        this._manager.editBuilding(building);

    public readonly removeBuilding = (building) =>
        this._manager.removeBuilding(building);

    public readonly setAutoRelease = (building) =>
        this._manager.setAutoRelease(building);

    public readonly setInduction = (building) =>
        this._manager.setInduction(building);

    public readonly setSupportIssueTypes = (building) =>
        this._manager.setSupportIssueTypes(building);

    public readonly editBindings = (building) =>
        this._manager.editBindings(building);

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess(i18n('APP.CONCIERGE.BUILDINGS_COPIED_ID'));
    };
}
