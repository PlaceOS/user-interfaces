import { Clipboard } from '@angular/cdk/clipboard';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { LockerBank } from '@placeos/bookings';
import { AsyncHandler, i18n, notifySuccess } from '@placeos/common';
import {
    IconComponent,
    ProgressBarComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { LockerStateService } from './locker-state.service';

@Component({
    selector: 'locker-list',
    template: `
        <app-progress-bar
            [class.opacity-0]="!loading().includes('lockers')"
            class="w-full"
        />
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll
             sideways. The row expander shows the lockers of a bank. -->
        <simple-table
            class="min-h-0 flex-1 pb-20 text-sm"
            [fill]="true"
            [data]="locker_banks()"
            [columns]="[
                {
                    key: 'name',
                    name: 'APP.CONCIERGE.LOCKERS_BANK' | translate,
                    content: name_template,
                    size: 'minmax(12rem, 2fr)',
                    sticky: 'start',
                },
                {
                    key: 'map_id',
                    name: 'EXPLORE.MAP_ID' | translate,
                    content: id_template,
                    size: 'minmax(8rem, 1.2fr)',
                    priority: 1,
                },
                {
                    key: 'height',
                    name: 'COMMON.HEIGHT' | translate,
                    size: '5.5rem',
                    priority: 3,
                    content: height_template,
                    align: 'end',
                },
                {
                    key: 'tags',
                    name: 'COMMON.TAGS' | translate,
                    content: tag_list_template,
                    size: 'minmax(8rem, 1fr)',
                    priority: 2,
                },
                {
                    key: 'actions',
                    name: ' ',
                    content: action_template,
                    sortable: false,
                    size: '3rem',
                    sticky: 'end',
                },
            ]"
            [filter]="search()"
            [(show_children)]="show_children"
            [expand_children]="hasLockers"
            [child_template]="locker_list_template"
            [sortable]="true"
            [empty_message]="'APP.CONCIERGE.LOCKERS_BANK_EMPTY' | translate"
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
        <ng-template #height_template let-data="data">
            <span class="px-3 font-mono">{{ data || 1 }}u</span>
        </ng-template>
        <!-- Tags on one line. The full list shows on hover. -->
        <ng-template #tag_list_template let-data="data">
            @if (data?.length) {
                <div
                    class="flex min-w-0 gap-1 overflow-hidden px-3"
                    [title]="data.join(', ')"
                >
                    @for (item of data; track item) {
                        <span status-chip [style.--chip]="'var(--info)'">
                            {{ item }}
                        </span>
                    }
                </div>
            } @else {
                <ng-container *ngTemplateOutlet="empty" />
            }
        </ng-template>
        <!-- A click copies the map ID -->
        <ng-template #id_template let-data="data">
            @if (data) {
                <button
                    type="button"
                    class="min-w-0 truncate px-3 py-1 text-left font-mono"
                    (click)="copyToClipboard(data)"
                >
                    {{ data }}
                </button>
            } @else {
                <span class="min-w-0 truncate px-3 opacity-60">
                    {{ 'EXPLORE.MAP_ID_EMPTY' | translate }}
                </span>
            }
        </ng-template>
        <!-- Name and ID on one line. A click copies the ID. -->
        <ng-template #name_template let-row="row" let-data="data">
            <button
                type="button"
                class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                (click)="copyToClipboard(row.id)"
            >
                <span class="truncate">{{ data }}</span>
                @if (row.id !== row.map_id) {
                    <span
                        class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                        [title]="row.id"
                    >
                        {{ row.id }}
                    </span>
                }
            </button>
        </ng-template>
        <ng-template #action_template let-row="row" let-data="data">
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
                        <button cdkMenuItem (click)="editLocker(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">add</icon>
                                <span>{{
                                    'APP.CONCIERGE.LOCKERS_ADD' | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="viewBank(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">visibility</icon>
                                <span>View Locker Bank Layout</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="editLockerBank(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.LOCKERS_BANK_EDIT'
                                        | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="removeLockerBank(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-xl">delete</icon>
                                <span>{{
                                    'APP.CONCIERGE.LOCKERS_BANK_REMOVE'
                                        | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </div>
        </ng-template>
        <!-- Lockers of a bank, under its row. The bank table frames them,
             so this table has no border and no header. The padding lines
             the lockers up after the row expander. -->
        <ng-template #locker_list_template let-bank="row">
            <div class="overflow-x-auto pl-8">
                <simple-table
                    [bordered]="false"
                    [data]="bank.lockers"
                    [show_header]="false"
                    [columns]="[
                        {
                            key: 'name',
                            name: 'Locker',
                            size: 'minmax(8rem, auto)',
                        },
                        {
                            key: 'assigned_to',
                            name: 'Assigned',
                            content: assigned_template,
                            size: 'minmax(12rem, auto)',
                        },
                        {
                            key: 'position',
                            name: 'Position',
                            content: pos_template,
                            size: 'minmax(9rem, auto)',
                        },
                        {
                            key: 'size',
                            name: 'Size',
                            content: size_template,
                            size: 'minmax(9.5rem, auto)',
                        },
                        {
                            key: 'accessible',
                            name: 'Accessible',
                            content: accessible_template,
                            size: '8rem',
                        },
                        {
                            key: 'bookable',
                            name: 'Bookable',
                            content: bool_template,
                            size: '7rem',
                        },
                        {
                            key: 'actions',
                            name: ' ',
                            content: locker_action_template,
                            sortable: false,
                            size: '3rem',
                        },
                    ]"
                    [filter]="search()"
                    [empty_message]="'APP.CONCIERGE.LOCKERS_EMPTY' | translate"
                />
            </div>
            <!-- Name and email on one line. A click copies the email. -->
            <ng-template #assigned_template let-row="row" let-data="data">
                @if (data) {
                    <button
                        type="button"
                        class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                        (click)="copyToClipboard(data, 'assigned')"
                    >
                        <span class="truncate">
                            {{ row.assigned_name || data }}
                        </span>
                        @if (row.assigned_name) {
                            <span
                                class="min-w-0 flex-1 truncate text-xs opacity-60"
                                [title]="data"
                            >
                                {{ data }}
                            </span>
                        }
                    </button>
                } @else {
                    <span class="min-w-0 truncate px-3 opacity-60">
                        {{ 'APP.CONCIERGE.UNASSIGNED' | translate }}
                    </span>
                }
            </ng-template>
            <!-- The table has no header, so the values carry their labels -->
            <ng-template #pos_template let-data="data">
                <span class="px-3 whitespace-nowrap tabular-nums">
                    <span class="text-xs opacity-60">
                        {{ 'COMMON.COLUMN' | translate }}
                    </span>
                    {{ data[0] + 1 }}u
                    <span class="ml-2 text-xs opacity-60">
                        {{ 'COMMON.ROW' | translate }}
                    </span>
                    {{ data[1] + 1 }}u
                </span>
            </ng-template>
            <ng-template #size_template let-data="data">
                <span class="px-3 whitespace-nowrap tabular-nums">
                    <span class="text-xs opacity-60">
                        {{ 'COMMON.WIDTH' | translate }}
                    </span>
                    {{ data[0] }}u
                    <span class="ml-2 text-xs opacity-60">
                        {{ 'COMMON.HEIGHT' | translate }}
                    </span>
                    {{ data[1] }}u
                </span>
            </ng-template>
            <ng-template #accessible_template let-data="data">
                @if (data) {
                    <div class="px-2">
                        <span
                            status-chip
                            [style.--chip]="'var(--info)'"
                            [appTooltip]="
                                'APP.CONCIERGE.LOCKERS_ACCESSIBLE_INFO'
                                    | translate
                            "
                        >
                            <icon aria-hidden="true">accessible</icon>
                            {{ 'APP.CONCIERGE.LOCKERS_ACCESSIBLE' | translate }}
                        </span>
                    </div>
                }
            </ng-template>
            <ng-template #bool_template let-data="data">
                @if (data) {
                    <div class="px-2">
                        <span status-chip [style.--chip]="'var(--success)'">
                            <span dot aria-hidden="true"></span>
                            {{ 'COMMON.BOOKABLE' | translate }}
                        </span>
                    </div>
                }
            </ng-template>
            <ng-template #locker_action_template let-row="row">
                <div row-actions>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        [cdkMenuTriggerFor]="locker_menu"
                        [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                    >
                        <icon class="text-[1.5em]">more_vert</icon>
                    </button>
                </div>
                <ng-template #locker_menu
                    ><div cdkMenu>
                        <button cdkMenuItem (click)="editLocker(bank, row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-xl">edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.LOCKERS_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        @if (has_driver) {
                            <button cdkMenuItem (click)="openLocker(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-xl">meeting_room</icon>
                                    <span>{{
                                        'APP.CONCIERGE.LOCKERS_OPEN' | translate
                                    }}</span>
                                </div>
                            </button>
                            <button cdkMenuItem (click)="shareLocker(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-xl">share</icon>
                                    <span>{{
                                        'APP.CONCIERGE.LOCKERS_SHARE'
                                            | translate
                                    }}</span>
                                </div>
                            </button>
                            <button cdkMenuItem (click)="releaseLocker(row)">
                                <div class="flex items-center space-x-2">
                                    <icon class="text-xl">event_busy</icon>
                                    <span>{{
                                        'APP.CONCIERGE.LOCKERS_RELEASE'
                                            | translate
                                    }}</span>
                                </div>
                            </button>
                        }
                        <button cdkMenuItem (click)="removeLocker(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-xl">delete</icon>
                                <span>{{
                                    'APP.CONCIERGE.LOCKERS_REMOVE' | translate
                                }}</span>
                            </div>
                        </button>
                    </div></ng-template
                >
            </ng-template>
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                padding-inline: 2rem;
            }
        `,
    ],
    imports: [
        NgTemplateOutlet,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TooltipDirective,
        TranslatePipe,
        SimpleTableComponent,
        ProgressBarComponent,
    ],
})
export class LockerListComponent extends AsyncHandler {
    private _state = inject(LockerStateService);
    private _clipboard = inject(Clipboard);

    /** Banks that show their lockers, by bank `id`. The table's row expander sets it. */
    public readonly show_children = signal<Record<string, boolean>>({});
    /** Only banks with lockers get a row expander */
    public readonly hasLockers = (bank: LockerBank) => !!bank.lockers?.length;
    public readonly locker_banks = this._state.filtered_banks;
    public readonly loading = this._state.loading;
    public readonly search = this._state.search;

    public readonly viewBank = (b) => this._state.viewLockerBank(b);
    public readonly editLocker = (bid, s?) => this._state.editLocker(bid, s);
    public readonly editLockerBank = (b?) => this._state.editLockerBank(b);
    public readonly removeLocker = (s) => this._state.removeLocker(s);
    public readonly removeLockerBank = (b) => this._state.removeLockerBank(b);
    public readonly shareLocker = (l) => this._state.shareLocker(l);
    public readonly releaseLocker = (l) => this._state.releaseLocker(l, true);
    public readonly openLocker = (l) => this._state.openLocker(l, true);

    public get has_driver() {
        return this._state.has_driver;
    }

    public copyToClipboard(id: string, type?: string) {
        const success = this._clipboard.copy(id);
        if (success)
            notifySuccess(
                i18n(
                    type
                        ? 'APP.CONCIERGE.COPIED_USER'
                        : 'APP.CONCIERGE.LOCKERS_COPIED_ID',
                ),
            );
    }
}
