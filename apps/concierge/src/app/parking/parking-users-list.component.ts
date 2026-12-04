import { Clipboard } from '@angular/cdk/clipboard';

import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { i18n, notifySuccess } from '@placeos/common';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { ParkingStateService } from './parking-state.service';

@Component({
    selector: 'parking-users-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="flex h-full min-h-0 flex-col px-8">
            <app-progress-bar
                [class.opacity-0]="!loading().includes('users')"
                class="w-full transition-opacity duration-(--motion-fast)"
            />
            <simple-table
                class="min-h-0 flex-1 pb-16 text-sm"
                [fill]="true"
                [data]="user_list()"
                [columns]="[
                    {
                        key: 'name',
                        name: 'APP.CONCIERGE.PARKING_USER' | translate,
                        content: name_template,
                        size: 'minmax(12rem, 1.8fr)',
                        sticky: 'start',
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
                        key: 'deny',
                        name: 'APP.CONCIERGE.PARKING_USER_DENY' | translate,
                        size: '5.5rem',
                        content: denied_template,
                        priority: 2,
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
            <!-- Name and email on one line. The email cuts off first.
                 A click copies the user ID. -->
            <ng-template #name_template let-row="row" let-data="data">
                <button
                    type="button"
                    class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                    (click)="copyToClipboard(row.id)"
                >
                    <span class="truncate">{{ data }}</span>
                    @if (row.email) {
                        <span
                            class="min-w-0 flex-1 truncate text-xs opacity-60"
                            [title]="row.email"
                        >
                            {{ row.email }}
                        </span>
                    }
                </button>
            </ng-template>
            <ng-template #denied_template let-data="data">
                @if (data) {
                    <div class="px-2">
                        <span status-chip [style.--chip]="'var(--error)'">
                            <span dot aria-hidden="true"></span>
                            {{ 'COMMON.YES' | translate }}
                        </span>
                    </div>
                }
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
                        (click)="editUser(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_USER_EDIT' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_USER_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">edit</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        class="text-[0.8rem]"
                        (click)="removeUser(row)"
                        [appTooltip]="
                            'APP.CONCIERGE.PARKING_USER_REMOVE' | translate
                        "
                        [attr.aria-label]="
                            'APP.CONCIERGE.PARKING_USER_REMOVE' | translate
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
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        TooltipDirective,
    ],
})
export class ParkingUsersListComponent {
    private _state = inject(ParkingStateService);
    private _clipboard = inject(Clipboard);

    public readonly options = this._state.options;
    public readonly loading = this._state.loading;
    public readonly user_list = this._state.users;

    public readonly editUser = (u?) => this._state.editUser(u);
    public readonly removeUser = (u) => this._state.removeUser(u);

    public copyToClipboard(id: string) {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess(i18n('APP.CONCIERGE.COPIED_USER'));
    }
}
