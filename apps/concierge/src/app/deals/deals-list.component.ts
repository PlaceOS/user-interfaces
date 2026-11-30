import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Deal, unique } from '@placeos/common';
import {
    AuthenticatedImageDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { addMonths, endOfMonth, startOfDay } from 'date-fns';
import { DealsService } from './deals.service';

@Component({
    selector: `deals-list`,
    template: `
        <div class="absolute inset-0 flex flex-col">
            <div class="flex items-center justify-between px-8 py-4 pt-8">
                <h2 class="text-2xl font-medium">
                    {{ 'APP.CONCIERGE.DEALS_HEADER' | translate }}
                </h2>
                <a
                    btn
                    ripple
                    data-shortcut="new"
                    [routerLink]="['/deals-n-offers', 'manage']"
                >
                    <div class="ml-2">
                        {{ 'APP.CONCIERGE.DEALS_ADD' | translate }}
                    </div>
                    <icon class="text-2xl">add</icon>
                </a>
            </div>
            <div filters class="flex space-x-2 px-8 pb-4">
                <div class="flex items-center">
                    <button
                        btn
                        ripple
                        name="deals-list"
                        class="rounded-l rounded-r-none px-2"
                        [class.inverse]="display() !== 'list'"
                        (click)="display.set('list')"
                        [appTooltip]="'COMMON.LIST' | translate"
                        [attr.aria-label]="'COMMON.LIST' | translate"
                    >
                        <icon class="text-2xl">list</icon>
                    </button>
                    <button
                        btn
                        ripple
                        name="deals-grid"
                        class="rounded-l-none rounded-r px-2"
                        [class.inverse]="display() !== 'grid'"
                        (click)="display.set('grid')"
                        [appTooltip]="'COMMON.GRID' | translate"
                        [attr.aria-label]="'COMMON.GRID' | translate"
                    >
                        <icon class="text-2xl">browse</icon>
                    </button>
                </div>
                <app-form-field class="no-subscript">
                    <app-select [(ngModel)]="expires" placeholder="All Deals">
                        <app-option [value]="0">All Deals</app-option>
                        <app-option [value]="-1">Expired Deals</app-option>
                        <app-option [value]="1">Expires next month</app-option>
                        <app-option [value]="2">Expires in 2 months</app-option>
                        <app-option [value]="3">Expires in 3 months</app-option>
                        <app-option [value]="6">Expires in 6 months</app-option>
                        <app-option [value]="12"
                            >Expires in 12 months</app-option
                        >
                    </app-select>
                </app-form-field>
                <app-form-field class="no-subscript">
                    <app-select [(ngModel)]="type" placeholder="All Types">
                        <app-option value="">All Types</app-option>
                        @for (t of types(); track t) {
                            <app-option [value]="t" class="capitalize">{{
                                t
                            }}</app-option>
                        }
                    </app-select>
                </app-form-field>
            </div>
            <div class="relative h-1/2 w-full flex-1 overflow-auto px-8">
                @if (display() === 'grid') {
                    <div
                        class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                    >
                        @for (deal of filtered_deals(); track deal.id) {
                            <div>
                                <button
                                    class="border-base-300 bg-base-100 mx-auto flex flex-col items-center overflow-hidden rounded-lg border shadow-sm"
                                    (click)="view(deal)"
                                >
                                    <div
                                        class="bg-base-200 relative h-36 w-48 max-w-full overflow-hidden rounded-b-lg"
                                    >
                                        @if (deal.image) {
                                            <img
                                                auth
                                                [source]="deal.image"
                                                alt="Deal Image"
                                                class="h-full w-full object-cover"
                                            />
                                        }
                                        @if (deal.details) {
                                            <div
                                                class="bg-info text-info-content absolute bottom-2 left-2 max-w-full truncate rounded-sm px-2 py-1 text-xs shadow-sm"
                                            >
                                                {{ deal.details }}
                                            </div>
                                        }
                                    </div>
                                    <div class="w-full px-4 py-2 text-left">
                                        <h3 class="truncate font-bold">
                                            {{ deal.name }}
                                        </h3>
                                        <p class="text-sm opacity-70">
                                            {{
                                                'COMMON.VALID_UNTIL_DATE'
                                                    | translate
                                                        : {
                                                              date:
                                                                  deal.expires_at
                                                                  | date
                                                                      : 'mediumDate',
                                                          }
                                            }}
                                        </p>
                                    </div>
                                </button>
                            </div>
                        }
                        @if (filtered_deals().length <= 0) {
                            <div
                                class="bg-base-200 col-span-6 flex w-full flex-col items-center justify-center rounded-lg p-16"
                            >
                                <img
                                    src="assets/icons/no-deals.svg"
                                    alt="No Deals or Offers Available"
                                    class="mb-8 w-48"
                                />
                                <div
                                    class="flex flex-col items-center space-y-4 text-center"
                                >
                                    <p class="text-lg font-bold">
                                        {{
                                            'APP.CONCIERGE.DEALS_EMPTY_TITLE'
                                                | translate
                                        }}
                                    </p>
                                    <p class="text-sm opacity-70">
                                        {{
                                            'APP.CONCIERGE.DEALS_EMPTY_BODY'
                                                | translate
                                        }}
                                    </p>
                                    <button
                                        btn
                                        ripple
                                        [routerLink]="[
                                            '/deals-n-offers',
                                            'manage',
                                        ]"
                                    >
                                        Add a Deal or Offer
                                    </button>
                                </div>
                            </div>
                        }
                    </div>
                } @else {
                    <div class="mb-4 min-w-7xl">
                        <simple-table
                            [data]="filtered_deals()"
                            class="text-sm"
                            [sortable]="true"
                            [columns]="[
                                {
                                    key: 'image',
                                    name: 'COMMON.IMAGE' | translate,
                                    content: image_template,
                                    size: '5.5rem',
                                    sortable: false,
                                },
                                {
                                    key: 'name',
                                    name: 'FORM.NAME' | translate,
                                },
                                {
                                    key: 'description',
                                    name: 'COMMON.DESCRIPTION' | translate,
                                    content: description_template,
                                },
                                {
                                    key: 'expires_at',
                                    name: 'COMMON.VALID_UNTIL' | translate,
                                    content: valid_until_template,
                                },
                                {
                                    key: 'terms',
                                    name: 'COMMON.TERMS' | translate,
                                    content: description_template,
                                },
                                {
                                    key: 'actions',
                                    name: ' ',
                                    size: '3.25rem',
                                    content: actions_template,
                                    sortable: false,
                                },
                            ]"
                        ></simple-table>
                    </div>
                    <ng-template #image_template let-deal="row">
                        <div
                            class="flex h-full w-full items-center justify-center p-2"
                        >
                            <div
                                class="bg-base-200 h-16 w-16 rounded-sm object-cover"
                            >
                                @if (deal.image) {
                                    <img
                                        auth
                                        class="bg-base-200 h-16 w-16 rounded-sm object-cover"
                                        [source]="deal.image"
                                        alt="{{ deal.name }}"
                                    />
                                }
                            </div>
                        </div>
                    </ng-template>
                    <ng-template #description_template let-data="data">
                        <div
                            class="flex max-h-24 overflow-hidden px-4 py-2 text-sm"
                        >
                            <div class="line-clamp-4">{{ data }}</div>
                            @if (!data) {
                                <span class="opacity-70"
                                    >No description available</span
                                >
                            }
                        </div>
                    </ng-template>
                    <ng-template #valid_until_template let-date="data">
                        <div class="flex p-4">
                            {{ date | date: 'mediumDate' }}
                        </div>
                    </ng-template>
                    <ng-template #actions_template let-deal="row">
                        <div
                            class="flex h-full w-full items-center justify-end p-2"
                        >
                            <button
                                icon
                                default
                                ripple
                                [cdkMenuTriggerFor]="menu"
                                [attr.aria-label]="
                                    'COMMON.MORE_OPTIONS' | translate
                                "
                            >
                                <icon>more_vert</icon>
                            </button>
                        </div>
                        <ng-template #menu
                            ><div cdkMenu>
                                <button
                                    cdkMenuItem
                                    class="min-w-48"
                                    (click)="view(deal)"
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">visibility</icon>
                                        <div>
                                            {{
                                                'APP.CONCIERGE.DEALS_VIEW'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                                <a
                                    cdkMenuItem
                                    [routerLink]="[
                                        '/deals-n-offers',
                                        'manage',
                                        deal.id,
                                    ]"
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-2xl">edit</icon>
                                        <div>
                                            {{
                                                'APP.CONCIERGE.DEALS_EDIT'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </a>
                                <button cdkMenuItem (click)="remove(deal)">
                                    <div class="flex items-center space-x-2">
                                        <icon class="text-error text-2xl"
                                            >delete</icon
                                        >
                                        <div>
                                            {{
                                                'APP.CONCIERGE.DEALS_REMOVE'
                                                    | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            </div></ng-template
                        >
                    </ng-template>
                }
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        TranslatePipe,
        RouterModule,
        IconComponent,
        TooltipDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        ReactiveFormsModule,
        SimpleTableComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        AuthenticatedImageDirective,
    ],
})
export class DealsListComponent {
    private _deals = inject(DealsService);

    public readonly display = signal<'list' | 'grid'>('list');
    public readonly expires = signal(0);
    public readonly type = signal('');
    public readonly deals = this._deals.deals;
    public readonly types = computed(() =>
        unique(this.deals().map((d) => d.type)).filter((type) => !!type),
    );
    public readonly filtered_deals = computed(() => {
        const expires = this.expires();
        const type = this.type();
        let deal_list = this.deals();
        if (expires > 0) {
            const start = startOfDay(Date.now()).valueOf();
            const end = endOfMonth(addMonths(Date.now(), expires)).valueOf();
            deal_list = deal_list.filter(
                (deal) => deal.expires_at >= start && deal.expires_at < end,
            );
        } else if (expires < 0) {
            deal_list = deal_list.filter(
                (deal) => deal.expires_at < Date.now(),
            );
        }
        if (type) {
            deal_list = deal_list.filter((deal) => deal.type === type);
        }
        return deal_list;
    });
    public date = Date.now();

    public readonly remove = (deal: Deal) => this._deals.removeDeal(deal);
    public readonly view = (d) => this._deals.viewDeal(d);
}
