import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { OrganisationService } from '@placeos/common';
import {
    IconComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { PointsStateService } from './points-state.service';

export interface CustomRate {
    rate: number;
    conditions: unknown;
}

export interface PointAsset {
    id: string;
    name: string;
    type: 'space' | 'desk' | 'parking';
    accept_points: boolean;
    discount_cap: number;
    unit_price: number;
    custom_rates: CustomRate[];
}

@Component({
    selector: 'points-assets',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <simple-table
            class="text-sm"
            [fill]="true"
            [data]="asset_list()"
            [columns]="[
                {
                    key: 'name',
                    name: 'FORM.NAME' | translate,
                    size: 'minmax(10rem, 2fr)',
                    sticky: 'start',
                },
                {
                    key: 'type',
                    name: 'COMMON.TYPE' | translate,
                    content: type_template,
                    size: '7rem',
                    priority: 2,
                },
                {
                    key: 'unit_price',
                    name: 'APP.CONCIERGE.POINTS_PRICE' | translate,
                    content: price_template,
                    size: 'minmax(7rem, 1fr)',
                    priority: 1,
                    align: 'end',
                },
                {
                    key: 'accept_points',
                    name: 'APP.CONCIERGE.POINTS_LABEL' | translate,
                    content: bool_template,
                    size: '6rem',
                    priority: 3,
                },
                {
                    key: 'discount_cap',
                    name: 'APP.CONCIERGE.POINTS_DISCOUNT' | translate,
                    content: discount_template,
                    size: '7.5rem',
                    priority: 4,
                    align: 'end',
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
            [sortable]="true"
            [empty_message]="'APP.CONCIERGE.POINTS_ASSETS_EMPTY' | translate"
        />
        <ng-template #type_template let-data="data">
            <div class="px-2">
                <span
                    status-chip
                    class="capitalize"
                    [style.--chip]="'var(--base-content)'"
                >
                    {{ data }}
                </span>
            </div>
        </ng-template>
        <ng-template #price_template let-data="data">
            <span class="px-3 whitespace-nowrap">
                {{ data / 100 | currency: code }}
                <span class="text-xs opacity-60">p/h</span>
            </span>
        </ng-template>
        <ng-template #bool_template let-data="data">
            <div class="px-2">
                <span
                    status-chip
                    [style.--chip]="
                        data ? 'var(--success)' : 'var(--base-content)'
                    "
                >
                    <span dot aria-hidden="true"></span>
                    {{ (data ? 'COMMON.YES' : 'COMMON.NO') | translate }}
                </span>
            </div>
        </ng-template>
        <ng-template #discount_template let-data="data">
            <span class="px-3">{{ data }}%</span>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <button
                    icon
                    default
                    ripple
                    class="text-[0.8rem]"
                    (click)="edit(row)"
                    [attr.aria-label]="'COMMON.EDIT' | translate"
                >
                    <icon class="text-[1.5em]">edit</icon>
                </button>
                <button
                    icon
                    default
                    error
                    ripple
                    class="text-[0.8rem]"
                    (click)="remove(row)"
                    [attr.aria-label]="'COMMON.DELETE' | translate"
                >
                    <icon class="text-[1.5em]">delete</icon>
                </button>
            </div>
        </ng-template>
    `,
    styles: [
        `
            /* Fill the page box, so the table can fill it and scroll itself */
            :host {
                display: block;
                height: 100%;
            }
        `,
    ],
    imports: [CommonModule, SimpleTableComponent, IconComponent, TranslatePipe],
})
export class PointsAssetsComponent {
    private _state = inject(PointsStateService);
    private _org = inject(OrganisationService);

    public readonly asset_list = this._state.assets;

    public readonly edit = (d) => this._state.newAsset(d);
    public readonly remove = (d: PointAsset) => this._state.removeAsset(d);

    public get code() {
        return this._org.currency_code;
    }
}
