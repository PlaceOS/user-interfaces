import { Clipboard } from '@angular/cdk/clipboard';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, signal } from '@angular/core';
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
        <simple-table
            class="block min-w-208 text-sm"
            [data]="locker_banks()"
            [columns]="[
                {
                    key: 'name',
                    name: 'APP.CONCIERGE.LOCKERS_BANK' | translate,
                    content: name_template,
                },
                {
                    key: 'map_id',
                    name: 'EXPLORE.MAP_ID' | translate,
                    content: id_template,
                },
                {
                    key: 'height',
                    name: 'COMMON.HEIGHT' | translate,
                    size: '6rem',
                    content: height_template,
                },
                { key: 'tags', name: 'COMMON.TAGS' | translate, size: '8rem' },
                {
                    key: 'actions',
                    name: ' ',
                    content: action_template,
                    sortable: false,
                    size: '6rem',
                },
            ]"
            [filter]="search()"
            [show_children]="show_children()"
            [child_template]="locker_list_template"
            [sortable]="true"
            [empty_message]="'APP.CONCIERGE.LOCKERS_BANK_EMPTY' | translate"
        />
        <div class="h-20 w-full"></div>
        <ng-template #height_template let-data="data">
            <div class="px-4 font-mono">{{ data || 1 }}u</div>
        </ng-template>
        <ng-template #id_template let-row="row" let-data="data">
            <button
                class="px-4 py-2 text-left font-mono leading-tight"
                (click)="copyToClipboard(data)"
            >
                {{ data }}
                @if (!data) {
                    <span class="opacity-70">{{
                        'EXPLORE.MAP_ID_EMPTY' | translate
                    }}</span>
                }
            </button>
        </ng-template>
        <ng-template #name_template let-row="row" let-data="data">
            <button
                class="px-4 py-2 text-left leading-tight"
                (click)="copyToClipboard(row.id)"
            >
                <div class="">{{ data }}</div>
                @if (row.id !== row.map_id) {
                    <div class="font-mono text-[0.625rem] opacity-70">
                        {{ row.id }}
                    </div>
                }
            </button>
        </ng-template>
        <ng-template #action_template let-row="row" let-data="data">
            <div class="flex w-full items-center justify-end space-x-2 px-2">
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
                <button
                    icon
                    default
                    ripple
                    [disabled]="!row.lockers?.length"
                    [attr.aria-label]="'APP.CONCIERGE.LOCKERS_SHOW' | translate"
                    [attr.aria-expanded]="!!show_children()[row.id]"
                    (click)="toggleChildren(row.id)"
                >
                    <icon class="text-2xl">
                        {{
                            show_children()[row.id]
                                ? 'keyboard_arrow_down'
                                : 'chevron_right'
                        }}
                    </icon>
                </button>
            </div>
        </ng-template>
        <ng-template #locker_list_template let-bank="row">
            <simple-table
                [data]="bank.lockers"
                [show_header]="false"
                [columns]="[
                    { key: 'name', name: 'Locker' },
                    {
                        key: 'assigned_to',
                        name: 'Assigned',
                        content: assigned_template,
                    },
                    {
                        key: 'position',
                        name: 'Position',
                        content: pos_template,
                        size: '7.5rem',
                    },
                    {
                        key: 'size',
                        name: 'Size',
                        content: size_template,
                        size: '7.5rem',
                    },
                    {
                        key: 'accessible',
                        name: 'Accessible',
                        content: accessible_template,
                        size: '4rem',
                    },
                    {
                        key: 'bookable',
                        name: 'Bookable',
                        content: bool_template,
                        size: '4rem',
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: locker_action_template,
                        sortable: false,
                        size: '5.9rem',
                    },
                ]"
                [filter]="search()"
                [empty_message]="'APP.CONCIERGE.LOCKERS_EMPTY' | translate"
            />
            <ng-template #assigned_template let-row="row" let-data="data">
                @if (!data) {
                    <div class="p-4 opacity-70">
                        {{ 'APP.CONCIERGE.UNASSIGNED' | translate }}
                    </div>
                }
                @if (data) {
                    <button
                        class="px-4 py-2 text-left leading-tight"
                        (click)="copyToClipboard(data, 'assigned')"
                    >
                        <div class="">{{ row.assigned_name || data }}</div>
                        @if (row.assigned_name) {
                            <div class="font-mono text-[0.625rem] opacity-70">
                                {{ data }}
                            </div>
                        }
                    </button>
                }
            </ng-template>
            <ng-template #pos_template let-data="data">
                <div class="flex w-full space-x-2 p-2">
                    <div class="flex flex-col">
                        <div class="text-xs opacity-70">
                            {{ 'COMMON.COLUMN' | translate }}
                        </div>
                        <div
                            class="bg-base-200 w-12 rounded-sm px-2 py-1 text-center"
                        >
                            {{ data[0] + 1 }}u
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <div class="text-xs opacity-70">
                            {{ 'COMMON.ROW' | translate }}
                        </div>
                        <div
                            class="bg-base-200 w-12 rounded-sm px-2 py-1 text-center"
                        >
                            {{ data[1] + 1 }}u
                        </div>
                    </div>
                </div>
            </ng-template>
            <ng-template #size_template let-data="data">
                <div class="flex w-full space-x-2 p-2">
                    <div class="flex flex-col">
                        <div class="text-xs opacity-70">
                            {{ 'COMMON.WIDTH' | translate }}
                        </div>
                        <div
                            class="bg-base-200 w-12 rounded-sm px-2 py-1 text-center"
                        >
                            {{ data[0] }}u
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <div class="text-xs opacity-70">
                            {{ 'COMMON.HEIGHT' | translate }}
                        </div>
                        <div
                            class="bg-base-200 w-12 rounded-sm px-2 py-1 text-center"
                        >
                            {{ data[1] }}u
                        </div>
                    </div>
                </div>
            </ng-template>
            <ng-template #accessible_template let-data="data">
                <div class="flex w-full items-center justify-center p-2">
                    @if (data) {
                        <div
                            class="bg-info text-info-content flex h-8 w-8 items-center justify-center rounded-sm"
                            [appTooltip]="
                                'APP.CONCIERGE.LOCKERS_ACCESSIBLE_INFO'
                                    | translate
                            "
                        >
                            <icon
                                class="text-2xl"
                                [label]="
                                    'APP.CONCIERGE.LOCKERS_ACCESSIBLE_INFO'
                                        | translate
                                "
                                >accessible</icon
                            >
                        </div>
                    }
                </div>
            </ng-template>
            <ng-template #bool_template let-data="data">
                @if (data) {
                    <div
                        class="bg-success text-success-content mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl"
                        [appTooltip]="'COMMON.BOOKABLE' | translate"
                    >
                        <icon [label]="'COMMON.YES' | translate">done</icon>
                    </div>
                }
            </ng-template>
            <ng-template #locker_action_template let-row="row">
                <div
                    class="flex w-full items-center justify-end space-x-2 px-2"
                >
                    <button
                        icon
                        default
                        ripple
                        [cdkMenuTriggerFor]="locker_menu"
                        [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
                    >
                        <icon>more_vert</icon>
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
                display: block;
                padding-inline: 2rem;
            }
        `,
    ],
    imports: [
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

    public readonly show_children = signal<Record<string, boolean>>({});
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

    public toggleChildren(id: string) {
        this.show_children.update((state) => ({
            ...state,
            [id]: !state[id],
        }));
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
