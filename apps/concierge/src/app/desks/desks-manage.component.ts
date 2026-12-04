import { Clipboard } from '@angular/cdk/clipboard';

import { Dialog } from '@angular/cdk/dialog';
import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import {
    AsyncHandler,
    Desk,
    i18n,
    loadTextFileFromInputEvent,
    notifyError,
    notifySuccess,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import { generateQRCode } from '@placeos/common/qr-code';
import {
    CustomTooltipComponent,
    IconComponent,
    openConfirmModal,
    PrintableComponent,
    SafePipe,
    SimpleTableComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { DeskQrItem, DesksStateService } from './desks-state.service';

/**
 * Row key of a desk in the management table. Desk metadata is per level, so
 * two levels can list a desk with the same id. The level makes the key unique.
 */
export function deskRowKey(desk: Desk): string {
    return `${desk.zone?.id ?? ''}|${desk.id}`;
}

@Component({
    selector: 'desks-manage',
    template: `
        <!-- The table scrolls itself on both axes. It uses margins, not
             padding on this element, so pinned columns stop at its edges. -->
        <div
            class="h-full w-full overflow-hidden pb-4"
            (dragenter)="handleDrag('enter', $event)"
            (window:dragend)="handleDrag('end', $event)"
        >
            <simple-table
                class="mx-8 min-w-0 text-sm"
                [filter]="filters().search"
                [data]="desks()"
                [row_key]="row_key"
                [virtual_scroll]="true"
                [columns]="[
                    {
                        key: 'id',
                        name: 'APP.CONCIERGE.DESKS_ID' | translate,
                        content: name_template,
                        size: 'minmax(9rem, 1fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'name',
                        name: 'APP.CONCIERGE.DESKS_NAME' | translate,
                        size: 'minmax(9rem, 1.4fr)',
                        priority: 1,
                    },
                    {
                        key: 'assigned_to',
                        name: 'Assigned',
                        content: assigned_template,
                        size: 'minmax(12rem, 1.6fr)',
                        priority: 2,
                    },
                    {
                        key: 'features',
                        name: 'COMMON.FEATURES' | translate,
                        content: item_list_template,
                        size: 'minmax(9rem, 1.4fr)',
                        priority: 4,
                    },
                    {
                        key: 'tags',
                        name: 'COMMON.TAGS' | translate,
                        content: item_list_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 7,
                    },
                    {
                        key: 'security',
                        name: 'APP.CONCIERGE.DESKS_SECURITY' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 6,
                    },
                    {
                        key: 'homebase',
                        name: 'APP.CONCIERGE.DESKS_HOMEBASE' | translate,
                        size: 'minmax(7rem, 1fr)',
                        priority: 5,
                    },
                    {
                        key: 'bookable',
                        name: 'COMMON.BOOKABLE' | translate,
                        content: bool_template,
                        size: '7rem',
                        priority: 3,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '7.75rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
                [empty_message]="
                    (filters().search
                        ? 'APP.CONCIERGE.DESKS_MANAGE_SEARCH_EMPTY'
                        : 'APP.CONCIERGE.DESKS_MANAGE_EMPTY'
                    ) | translate
                "
            ></simple-table>
            <!-- Dash for a cell without a value, like the table's own empty cells -->
            <ng-template #empty>
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">
                        {{ 'COMMON.EMPTY' | translate }}
                    </span>
                </span>
            </ng-template>
            <!-- ID and map ID on one line. A click copies the map ID. -->
            <ng-template #name_template let-row="row">
                <button
                    type="button"
                    class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                    (click)="copyToClipboard(row.map_id || row.id)"
                >
                    <span class="truncate">{{ row.id || row.map_id }}</span>
                    @if (row.id && row.map_id !== row.id) {
                        <span
                            class="min-w-0 flex-1 truncate font-mono text-xs opacity-60"
                            [title]="row.map_id"
                        >
                            {{ row.map_id }}
                        </span>
                    }
                </button>
            </ng-template>
            <!-- Tags on one line. The full list shows on hover. -->
            <ng-template #item_list_template let-data="data">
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
            <!-- Name and email on one line. A click copies the email. -->
            <ng-template #assigned_template let-row="row" let-data="data">
                @if (data) {
                    <button
                        type="button"
                        class="flex w-full min-w-0 items-baseline gap-2 px-3 py-1 text-left"
                        (click)="copyToClipboard(data)"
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
            <ng-template #action_template let-row="row">
                <div row-actions>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        customTooltip
                        [content]="qr_menu"
                        [appTooltip]="
                            'APP.CONCIERGE.DESKS_ACTION_PRINT_QR' | translate
                        "
                        (click)="loadQrCode(row)"
                        [attr.aria-label]="
                            'APP.CONCIERGE.DESKS_ACTION_PRINT_QR' | translate
                        "
                    >
                        <icon class="text-[1.5em]">qr_code</icon>
                    </button>
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        [appTooltip]="'APP.CONCIERGE.DESKS_EDIT' | translate"
                        (click)="editDesk(row)"
                        [attr.aria-label]="
                            'APP.CONCIERGE.DESKS_EDIT' | translate
                        "
                    >
                        <icon class="text-[1.5em]">edit</icon>
                    </button>
                    <button
                        icon
                        default
                        error
                        ripple
                        class="text-[0.8rem]"
                        [appTooltip]="
                            'APP.CONCIERGE.DESKS_ACTION_REMOVE' | translate
                        "
                        (click)="removeDesk(row)"
                        [attr.aria-label]="
                            'APP.CONCIERGE.DESKS_ACTION_REMOVE' | translate
                        "
                    >
                        <icon class="text-[1.5em]">delete</icon>
                    </button>
                    <ng-template #qr_menu>
                        <div class="bg-base-100 rounded-sm py-2 shadow-sm">
                            <div class="" printable [content]="print_content">
                                <ng-template #print_content>
                                    <a
                                        [href]="row.qr_link | safe: 'url'"
                                        target="_blank"
                                        ref="noopener noreferrer"
                                        class="border-base-200 bg-base-100 mx-4 my-2 block rounded-lg border p-2"
                                    >
                                        <img
                                            [alt]="'COMMON.QR_CODE' | translate"
                                            class="w-48"
                                            [src]="qr_code().get(row.id)"
                                        />
                                    </a>
                                    <div
                                        class="bg-base-200 mx-4 mt-2 w-[calc(100%-2rem)] rounded-sm p-2 text-center font-mono text-sm"
                                    >
                                        {{ row.name || row.id }}
                                    </div>
                                </ng-template>
                            </div>
                            <button
                                btn
                                ripple
                                class="mx-4 my-2 w-[calc(100%-2rem)]"
                                (click)="print(row)"
                            >
                                {{
                                    'APP.CONCIERGE.DESKS_ACTION_PRINT_QR'
                                        | translate
                                }}
                            </button>
                        </div>
                    </ng-template>
                </div>
            </ng-template>
            @if (loading() || stateLoading()) {
                <div
                    class="bg-base-100 bg-opacity-60 absolute inset-0 flex flex-col items-center justify-center space-y-2"
                >
                    <app-spinner diameter="32"></app-spinner>
                    @if (loading()) {
                        <p>{{ loading() }}</p>
                    }
                </div>
            }
            @if (dragging()) {
                <div
                    class="bg-neutral absolute inset-0 flex items-center justify-center"
                >
                    <div class="bg-base-100 rounded-sm p-4 shadow-sm">
                        <div
                            class="border-base-200 flex h-64 w-64 flex-col items-center justify-center rounded-sm border-4 border-dashed"
                        >
                            {{
                                'APP.CONCIERGE.DESKS_DROP_TEMPLATE' | translate
                            }}
                        </div>
                    </div>
                    <input
                        type="file"
                        class="absolute inset-0 opacity-0"
                        (change)="loadCSVData($any($event))"
                    />
                </div>
            }
        </div>
    `,
    styles: [``],
    imports: [
        NgTemplateOutlet,
        SimpleTableComponent,
        TranslatePipe,
        SpinnerComponent,
        IconComponent,
        TooltipDirective,
        CustomTooltipComponent,
        PrintableComponent,
        SafePipe,
    ],
})
export class DesksManageComponent extends AsyncHandler {
    private _state = inject(DesksStateService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);
    private _clipboard = inject(Clipboard);

    public readonly loading = signal<string>('');
    public readonly dragging = signal(false);
    public readonly qr_code = signal<Map<string, string>>(new Map());
    public readonly filters = this._state.filters;
    public readonly stateLoading = this._state.loading;
    public readonly desks = computed(() =>
        this.stateLoading() ? [] : this._state.desks(),
    );

    public readonly editDesk = (desk?: Desk) => this._state.editDesk(desk);
    public readonly row_key = deskRowKey;

    public readonly copyToClipboard = (id: string) => {
        const success = this._clipboard.copy(id);
        if (success) notifySuccess(i18n('APP.CONCIERGE.DESKS_ID_COPIED'));
    };

    public async removeDesk(desk: Desk) {
        const resp = await openConfirmModal(
            {
                title: i18n('APP.CONCIERGE.DESKS_REMOVE_TITLE'),
                content: i18n('APP.CONCIERGE.DESKS_REMOVE_MSG', {
                    name: desk.name,
                }),
                icon: { content: 'delete' },
            },
            this._dialog,
        );
        if (resp.reason !== 'done') return;
        resp.close();
        const filters = this.filters();
        // Target the desk's own level so removing while viewing all levels
        // only rewrites the metadata of the zone the desk belongs to.
        const zone_id =
            desk.zone?.id || this._org.levelWithID(filters.zones)?.id;
        if (!zone_id) {
            notifyError(i18n('APP.CONCIERGE.DESKS_SELECT_LEVEL'));
            return;
        }
        this.loading.set(i18n('APP.CONCIERGE.DESKS_REMOVE_LOADING'));
        await this._state.removeDesk(desk, zone_id).catch((e) => {
            this.loading.set('');
            notifyError(
                i18n('APP.CONCIERGE.DESKS_REMOVE_ERROR', {
                    error: e.message || e,
                }),
            );
            throw e;
        });
        notifySuccess(i18n('APP.CONCIERGE.DESKS_REMOVE_SUCCESS'));
        this._state.setFilters({});
        this.loading.set('');
    }

    public get workplace_url() {
        const path =
            this._settings.get('app.workplace_url_path') || '/workplace';
        return `${window.location.origin}${path}`;
    }

    public readonly link_path = settingSignal(
        'workplace_desk_action_path',
        '/#/book/code?asset_id={asset_id}',
    );

    public loadQrCode(item: DeskQrItem) {
        const link = `${
            this.workplace_url
        }${this.link_path().replace('{asset_id}', encodeURIComponent(item.id))}`;
        item.qr_link = link;
        item.qr_code = generateQRCode(link);
        this.qr_code.update((map) => map.set(item.id, item.qr_code));
    }

    public print(item: DeskQrItem) {
        this.loadQrCode(item);
        this._state.print_desk.set(item);
        window.addEventListener(
            'afterprint',
            () => this._state.print_desk.set(null),
            {
                once: true,
            },
        );
        this.timeout('print', () => window.print());
    }

    public async loadCSVData(event: InputEvent) {
        this.loading.set(i18n('APP.CONCIERGE.DESKS_UPLOADING'));
        this.dragging.set(false);
        const data = await loadTextFileFromInputEvent(event).catch(([m, e]) => {
            notifyError(m);
            throw e;
        });
        try {
            this._state.importDesksCsv(data);
        } catch (e) {
            console.error(e);
        }
        this.loading.set('');
    }

    public handleDrag(type: 'enter' | 'leave' | 'end', _event: DragEvent) {
        this.dragging.set(type === 'enter');
    }
}
