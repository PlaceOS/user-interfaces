import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { ParkingStateService } from './parking-state.service';

@Component({
    selector: 'parking-fleet-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="flex h-full min-h-0 flex-col px-8">
            <app-progress-bar
                [class.opacity-0]="!loading().includes('fleet')"
                class="w-full transition-opacity duration-(--motion-fast)"
            />
            <simple-table
                class="min-h-0 flex-1 pb-16 text-sm"
                [fill]="true"
                [data]="fleet_list()"
                [columns]="[
                    {
                        key: 'name',
                        name: 'APP.CONCIERGE.PARKING_FLEET' | translate,
                        content: name_template,
                        size: 'minmax(12rem, 1.6fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'car_model',
                        name: 'APP.CONCIERGE.PARKING_FLEET_MODEL' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'car_colour',
                        name: 'APP.CONCIERGE.PARKING_CAR_COLOUR' | translate,
                        size: 'minmax(6rem, 0.8fr)',
                        priority: 3,
                    },
                    {
                        key: 'plate_number',
                        name: 'BOOKINGS.PARKING_PLATE_NUMBER' | translate,
                        content: plate_template,
                        size: 'minmax(8.5rem, 0.8fr)',
                        priority: 1,
                    },
                    {
                        key: 'notes',
                        name: 'FORM.NOTES' | translate,
                        size: 'minmax(8rem, 1.5fr)',
                        priority: 4,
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
                [filter]="options().search"
                [sortable]="true"
            />
            <!-- Dash for a cell without a value, like the table's own empty cells -->
            <ng-template #empty>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">
                        {{ 'COMMON.EMPTY' | translate }}
                    </span>
                </span>
            </ng-template>
            <!-- Name and ID on one line. The ID cuts off first. -->
            <ng-template #name_template let-row="row" let-data="data">
                <div class="flex min-w-0 items-baseline gap-2 px-3 py-1">
                    <span class="truncate">{{ data }}</span>
                    <span
                        class="min-w-0 flex-1 truncate font-mono text-xs opacity-60 select-all"
                        [title]="row.id"
                    >
                        {{ row.id }}
                    </span>
                </div>
            </ng-template>
            <ng-template #plate_template let-data="data">
                @if (data) {
                    <span
                        class="min-w-0 truncate px-3 py-1 font-mono uppercase"
                    >
                        {{ data }}
                    </span>
                } @else {
                    <ng-container *ngTemplateOutlet="empty" />
                }
            </ng-template>
            <ng-template #action_template let-row="row">
                <div row-actions>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        (click)="editFleetVehicle(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_FLEET_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_FLEET_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">edit</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        class="text-[0.8rem]"
                        (click)="removeFleetVehicle(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_FLEET_REMOVE' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_FLEET_REMOVE' | translate
                        "
                    >
                        <icon class="text-[1.5em]">delete</icon>
                    </button>
                </div>
            </ng-template>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                height: 100%;
            }
        `,
    ],
    imports: [
        NgTemplateOutlet,
        ProgressBarComponent,
        TooltipDirective,
        IconComponent,
        SimpleTableComponent,
        TranslatePipe,
    ],
})
export class ParkingFleetListComponent {
    private _state = inject(ParkingStateService);

    public readonly options = this._state.options;
    public readonly loading = this._state.loading;
    public readonly fleet_list = this._state.fleet_vehicles;

    public readonly editFleetVehicle = (vehicle?) =>
        this._state.editFleetVehicle(vehicle);
    public readonly removeFleetVehicle = (vehicle) =>
        this._state.removeFleetVehicle(vehicle);
}
