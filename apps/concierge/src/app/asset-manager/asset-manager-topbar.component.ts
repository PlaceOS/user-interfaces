import { Dialog } from '@angular/cdk/dialog';
import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
    AsyncHandler,
    notifyError,
    notifySuccess,
    OrganisationService,
    settingSignal,
} from '@placeos/common';
import {
    AvailableRoomsStateModalComponent,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { errorText } from '../ui/modal-actions';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'asset-manager-topbar',
    template: `
        <div
            class="bg-base-100 flex w-full items-center space-x-2 px-8 pt-4 pb-2"
        >
            <h2 class="text-2xl font-medium">
                {{
                    (active() !== 'items' && active() !== 'purchase-orders'
                        ? 'APP.CONCIERGE.ASSETS_HEADER'
                        : 'APP.CONCIERGE.ASSETS_MANAGE_HEADER'
                    ) | translate
                }}
            </h2>
            <div class="w-px flex-1"></div>
            <app-form-field class="no-subscript">
                <icon prefix class="relative top-1 -left-1 text-2xl">
                    search
                </icon>
                <input
                    data-shortcut="search"
                    [ngModel]="options().search"
                    (ngModelChange)="setOptions({ search: $event })"
                    [placeholder]="
                        (active() === 'items'
                            ? 'APP.CONCIERGE.ASSETS_ITEM_SEARCH'
                            : active() === 'purchase-orders'
                              ? 'APP.CONCIERGE.ASSETS_ITEM_SEARCH'
                              : 'APP.CONCIERGE.ASSETS_REQUESTS_SEARCH'
                        ) | translate
                    "
                />
            </app-form-field>
            @if (active() === 'items') {
                <a
                    btn
                    ripple
                    class="w-40"
                    data-shortcut="new"
                    [routerLink]="[base_route, 'manage', 'group']"
                >
                    {{ 'APP.CONCIERGE.ASSETS_ITEM_ADD' | translate }}
                </a>
            }
            @if (active() === 'purchase-orders') {
                <a
                    btn
                    ripple
                    class="w-48"
                    data-shortcut="new"
                    [routerLink]="[base_route, 'manage', 'purchase-order']"
                >
                    {{ 'APP.CONCIERGE.ASSETS_PURCHASE_ADD' | translate }}
                </a>
            }
        </div>
        @if (active() === 'items') {
            <div class="mb-2 flex items-center space-x-2 px-8">
                <div
                    class="border-secondary flex items-center rounded-sm border"
                >
                    <button
                        icon
                        ripple
                        class="h-12 w-14 rounded-l rounded-r-none"
                        [class.bg-secondary]="options().view === 'grid'"
                        [class.text-secondary-content]="
                            options().view === 'grid'
                        "
                        (click)="setOptions({ view: 'grid' })"
                        [appTooltip]="'COMMON.VIEW_AS_GRID' | translate"
                        [attr.aria-label]="'COMMON.VIEW_AS_GRID' | translate"
                    >
                        <icon class="text-2xl">view_module</icon>
                    </button>
                    <button
                        icon
                        ripple
                        class="h-12 w-14 rounded-l-none rounded-r"
                        [class.bg-secondary]="options().view === 'list'"
                        [class.text-secondary-content]="
                            options().view === 'list'
                        "
                        (click)="setOptions({ view: 'list' })"
                        [appTooltip]="'COMMON.VIEW_AS_LIST' | translate"
                        [attr.aria-label]="'COMMON.VIEW_AS_LIST' | translate"
                    >
                        <icon class="text-2xl">view_list</icon>
                    </button>
                </div>
                <div class="flex-1"></div>
                <button
                    icon
                    ripple
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    [appTooltip]="
                        'APP.CONCIERGE.ASSETS_MANAGE_CONFIG' | translate
                    "
                    (click)="editConfig()"
                    [attr.aria-label]="
                        'APP.CONCIERGE.ASSETS_MANAGE_CONFIG' | translate
                    "
                >
                    <icon>menu_book</icon>
                </button>
                <button
                    icon
                    ripple
                    class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                    [appTooltip]="
                        'APP.CONCIERGE.ASSETS_MANAGE_BOOKING_RULES' | translate
                    "
                    (click)="setRoomAvailability()"
                    [attr.aria-label]="
                        'APP.CONCIERGE.ASSETS_MANAGE_BOOKING_RULES' | translate
                    "
                >
                    <icon>event_available</icon>
                </button>
                @if (active() === 'items') {
                    <button
                        icon
                        ripple
                        class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                        [appTooltip]="
                            'APP.CONCIERGE.ASSETS_MANAGE_CATEGORIES' | translate
                        "
                        (click)="manageCategories()"
                        [attr.aria-label]="
                            'APP.CONCIERGE.ASSETS_MANAGE_CATEGORIES' | translate
                        "
                    >
                        <icon>list_alt</icon>
                    </button>
                }
            </div>
        }
        @if (use_region() && buildings().length) {
            <div class="flex items-center space-x-2 px-4 pb-2">
                <app-form-field class="no-subscript w-48">
                    <app-select
                        [ngModel]="building()?.id"
                        (ngModelChange)="setBuilding($event)"
                        [placeholder]="'COMMON.BUILDING_ALL' | translate"
                    >
                        @for (bld of buildings(); track bld) {
                            <app-option [value]="bld.id">
                                {{ bld.display_name || bld.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
        }
    `,
    styles: [``],
    imports: [
        FormFieldComponent,
        TranslatePipe,
        FormsModule,
        SelectComponent,
        OptionComponent,
        IconComponent,
        TooltipDirective,
        RouterModule,
    ],
})
export class AssetManagerTopbarComponent extends AsyncHandler {
    private _state = inject(AssetManagerStateService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    public readonly active = input('');

    public readonly options = this._state.options;
    public readonly building = this._org.active_building;
    public readonly buildings = this._org.active_buildings;
    public readonly use_region = settingSignal('use_region');

    public readonly setOptions = (o) => this._state.setOptions(o);
    public readonly manageCategories = () => this._state.manageCategories();
    public readonly editConfig = () => this._state.editConfig();

    public get base_route() {
        return this._state.base_route;
    }

    public setBuilding(id: string) {
        const bld = this._org.buildings.find((_) => _.id === id);
        if (!bld) return;
        this._org.building = bld;
    }

    public async setRoomAvailability() {
        const ref = this._dialog.open(AvailableRoomsStateModalComponent, {
            data: {
                type: 'Assets',
                disabled_rooms: this._state.availability(),
            },
        });
        this.subscription(
            'room-availability',
            ref.componentInstance.change.subscribe(async (list) => {
                try {
                    await this._state.saveSettings({ disabled_rooms: list });
                    notifySuccess('Room availability settings saved');
                } catch (e) {
                    // Show the saved state again
                    ref.componentInstance.disabled_rooms.set(
                        this._state.availability(),
                    );
                    notifyError(
                        `Failed to save room availability. ${errorText(e)}`,
                    );
                } finally {
                    ref.componentInstance.loading.set(false);
                }
            }),
        );
    }
}
