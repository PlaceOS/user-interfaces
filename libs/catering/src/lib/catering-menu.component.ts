import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CateringItem, unique } from '@placeos/common';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SimpleTableComponent } from 'libs/components/src/lib/simple-table.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { CateringOrdersService } from './catering-orders.service';
import { CateringStateService } from './catering-state.service';

@Component({
    selector: 'catering-menu',
    template: `
        <div class="mb-2 flex items-center gap-2 text-sm">
            <div class="flex-1 opacity-60">
                {{
                    'CATERING.MENU_SHOWN' | translate: { count: menu().length }
                }}
            </div>
            <button
                btn
                ripple
                allow-all
                class="inverse"
                [disabled]="!menu().length"
                (click)="setAllEnabled(true)"
            >
                {{ 'CATERING.MENU_ALLOW_ALL' | translate }}
            </button>
            <button
                btn
                ripple
                stop-all
                class="inverse"
                [disabled]="!menu().length"
                (click)="setAllEnabled(false)"
            >
                {{ 'CATERING.MENU_STOP_ALL' | translate }}
            </button>
        </div>
        <!-- One scroll container for both axes, so the table header and pinned columns stick -->
        <div class="min-h-0 flex-1 overflow-auto">
            <simple-table
                class="text-sm"
                [data]="menu()"
                [columns]="[
                    {
                        key: 'active',
                        name: ' ',
                        content: active_template,
                        size: '2.5rem',
                        sortable: false,
                        sticky: 'start',
                    },
                    {
                        key: 'name',
                        name: 'FORM.NAME' | translate,
                        size: 'minmax(12rem, 2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'category',
                        name: 'COMMON.CATEGORY' | translate,
                        size: 'minmax(8rem, 1fr)',
                    },
                    {
                        key: 'caterer',
                        name: 'CATERING.CATERER' | translate,
                        show: !filters()?.caterer && caterers().length > 1,
                        size: 'minmax(8rem, 1fr)',
                        priority: 1,
                    },
                    {
                        key: 'unit_price',
                        name: 'CATERING.ITEM_PRICE' | translate,
                        content: price_template,
                        size: '7rem',
                        align: 'end',
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: actions_template,
                        size: '2.75rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [(show_children)]="show_children"
                [expand_children]="hasOptions"
                [child_template]="child_template"
                [sortable]="true"
                [empty_message]="'CATERING.ITEM_LIST_EMPTY' | translate"
            />
        </div>
        <ng-template #active_template let-row="row">
            <input
                type="checkbox"
                class="mx-auto"
                [attr.aria-label]="'CATERING.ORDER_ALLOW' | translate"
                [appTooltip]="'CATERING.ORDER_ALLOW' | translate"
                appTooltipPosition="right"
                [ngModel]="isEnabled(row)"
                (ngModelChange)="setEnabled(row, $event)"
            />
        </ng-template>
        <ng-template #price_template let-data="data">
            <span class="truncate px-3">
                {{ data / 100 | currency: currency_code() }}
            </span>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <div row-actions class="flex w-full items-center justify-end pr-1">
                <button
                    [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                    icon
                    ripple
                    class="text-[0.8rem]"
                    [disabled]="!can_edit()"
                    [class.opacity-0]="!can_edit()"
                    [cdkMenuTriggerFor]="menu"
                >
                    <icon class="text-[1.5em]">more_vert</icon>
                </button>
                <ng-template #menu
                    ><div cdkMenu>
                        <button
                            cdkMenuItem
                            class="flex items-center"
                            (click)="addOption(row)"
                        >
                            <div class="flex items-center space-x-2 pr-2">
                                <icon>add</icon>
                                <div>
                                    {{ 'CATERING.ITEM_OPTION_ADD' | translate }}
                                </div>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            class="flex items-center"
                            (click)="editItem(row)"
                        >
                            <div class="flex items-center space-x-2 pr-2">
                                <icon>edit</icon>
                                <div>
                                    {{ 'CATERING.ITEM_EDIT' | translate }}
                                </div>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            class="flex items-center"
                            (click)="duplicateItem(row)"
                        >
                            <div class="flex items-center space-x-2 pr-2">
                                <icon>content_copy</icon>
                                <div>{{ 'COMMON.DUPLICATE' | translate }}</div>
                            </div>
                        </button>
                        <button
                            cdkMenuItem
                            class="flex items-center"
                            (click)="removeItem(row)"
                        >
                            <div class="flex items-center space-x-2 pr-2">
                                <icon class="text-error">delete</icon>
                                <div>
                                    {{ 'CATERING.ITEM_REMOVE' | translate }}
                                </div>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
        <!-- Options of an item, one per line. The left padding lines the
             names up with the item name column. -->
        <ng-template #child_template let-row="row">
            @for (option of row.options; track option) {
                <div
                    class="border-base-200 flex min-h-8 items-center gap-1 border-b pr-1 pl-18 last:border-b-0"
                >
                    <div class="flex min-w-0 flex-1 items-baseline gap-2 px-3">
                        <span class="truncate">{{ option.name }}</span>
                        <span class="min-w-0 truncate text-xs opacity-60">
                            {{ option.group }}
                        </span>
                    </div>
                    @if (can_edit()) {
                        <div row-actions class="flex items-center">
                            <button
                                [attr.aria-label]="
                                    'CATERING.ITEM_OPTION_EDIT' | translate
                                "
                                icon
                                ripple
                                class="text-[0.8rem]"
                                [appTooltip]="
                                    'CATERING.ITEM_OPTION_EDIT' | translate
                                "
                                (click)="editOption(row, option)"
                            >
                                <icon class="text-[1.5em]">edit</icon>
                            </button>
                            <button
                                [attr.aria-label]="
                                    'CATERING.ITEM_OPTION_REMOVE' | translate
                                "
                                icon
                                ripple
                                class="text-[0.8rem]"
                                [appTooltip]="
                                    'CATERING.ITEM_OPTION_REMOVE' | translate
                                "
                                (click)="removeOption(row, option)"
                            >
                                <icon class="text-error text-[1.5em]"
                                    >delete</icon
                                >
                            </button>
                        </div>
                    }
                </div>
            }
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 90%;
                width: 100%;
                min-width: 0;
            }
        `,
    ],
    imports: [
        CommonModule,
        TranslatePipe,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        SimpleTableComponent,
        FormsModule,
    ],
})
export class CateringMenuComponent {
    private _catering = inject(CateringStateService);
    private _orders = inject(CateringOrdersService);

    public readonly currency_code = this._catering.currency;

    /** Items that show their options, by item `id`. The table's row expander sets it. */
    public readonly show_children = signal<Record<string, boolean>>({});
    /** Only items with options get a row expander */
    public readonly hasOptions = (item: CateringItem) => !!item.options?.length;
    public readonly filters = this._orders.order_filters;
    private readonly _menu = this._catering.menu;
    /** Menu items that match the caterer and search filters */
    public readonly menu = computed(() => {
        const filters = this.filters();
        const search = (filters?.search || '').toLowerCase();
        return this._menu().filter(
            (item) =>
                (!filters?.caterer ||
                    (filters.caterer === '<empty>' && !item.caterer) ||
                    item.caterer === filters.caterer) &&
                [item.name, item.category, item.caterer, item.description]
                    .join('\n')
                    .toLowerCase()
                    .includes(search),
        );
    });

    public readonly addOption = (item) => this._catering.addOption(item);

    public readonly editOption = (item, option) =>
        this._catering.addOption(item, option);

    public readonly removeOption = (item, option) =>
        this._catering.deleteOption(item, option);

    public readonly editItem = (item) => this._catering.addItem(item);

    public readonly removeItem = (item) => this._catering.deleteItem(item);

    public readonly duplicateItem = (item: CateringItem) =>
        this._catering.duplicateItem(item);

    /** Allow or stop ordering of all shown items from the current zone */
    public readonly setAllEnabled = (enabled: boolean) =>
        this._catering.setItemsEnabled(
            this.menu(),
            this._catering.zone,
            enabled,
        );

    public readonly can_edit = computed(() => this._catering.is_editable);

    public readonly categories = computed(() =>
        unique(this._menu().map((i) => i.category)),
    );

    public readonly caterers = computed(() =>
        unique(this._menu().map((i) => i.caterer)),
    );

    public isEnabled(item: CateringItem) {
        return !item.hide_for_zones.includes(this._catering.zone);
    }

    public setEnabled(item: CateringItem, state: boolean) {
        let list = item.hide_for_zones;
        if (!state) list = unique([...list, this._catering.zone]);
        else list = list.filter((_) => _ !== this._catering.zone);
        this._catering.updateItem(
            new CateringItem({ ...item, hide_for_zones: list }),
        );
    }
}
