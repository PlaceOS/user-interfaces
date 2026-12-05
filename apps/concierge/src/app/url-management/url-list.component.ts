import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject } from '@angular/core';
import { ShortURL } from '@placeos/common';
import {
    CustomTooltipComponent,
    IconComponent,
    PrintableComponent,
    SafePipe,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { UrlManagementService } from './url-management.service';

@Component({
    selector: 'short-url-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="absolute inset-0 px-8">
            <simple-table
                class="pb-12 text-sm"
                [fill]="true"
                [data]="features()"
                [empty_message]="'APP.CONCIERGE.URLS_EMPTY' | translate"
                [columns]="[
                    {
                        key: 'name',
                        name: 'FORM.NAME' | translate,
                        size: 'minmax(10rem, 1.5fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'uri',
                        name: 'APP.CONCIERGE.URLS_URI' | translate,
                        content: url_template,
                        size: 'minmax(14rem, 2fr)',
                        priority: 1,
                    },
                    {
                        key: 'user_name',
                        name: 'APP.CONCIERGE.URLS_USER_NAME' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 3,
                    },
                    {
                        key: 'description',
                        name: 'COMMON.DESCRIPTION' | translate,
                        size: 'minmax(10rem, 2fr)',
                        priority: 2,
                    },
                    {
                        key: 'actions',
                        name: ' ',
                        content: action_template,
                        size: '5.5rem',
                        sortable: false,
                        sticky: 'end',
                    },
                ]"
                [sortable]="true"
            ></simple-table>
        </div>
        <ng-template #url_template let-data="data">
            @if (data) {
                <a
                    link
                    [href]="data"
                    [title]="data"
                    class="min-w-0 truncate px-3 font-mono text-xs"
                >
                    {{ data }}
                </a>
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
                    customTooltip
                    [content]="qr_menu"
                    [attr.aria-label]="'COMMON.SHOW_QR_CODE' | translate"
                    (click)="loadQrCode(row)"
                >
                    <icon class="text-[1.5em]">qr_code</icon>
                </button>
                <ng-template #qr_menu>
                    <div class="bg-base-100 rounded-sm py-2 shadow-sm">
                        <div class="" printable [content]="print_content">
                            <ng-template #print_content>
                                <a
                                    [href]="
                                        '/r/' + row.id.split('-')[1]
                                            | safe: 'url'
                                    "
                                    target="_blank"
                                    ref="noopener noreferrer"
                                    class="border-base-200 bg-base-100 mx-4 my-2 block rounded-lg border p-2"
                                >
                                    @if (qr_codes()[row.id]) {
                                        <img
                                            [alt]="'COMMON.QR_CODE' | translate"
                                            class="mx-auto w-48"
                                            [src]="
                                                qr_codes()[row.id] || ''
                                                    | safe: 'resource'
                                            "
                                        />
                                    }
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
                            (click)="print()"
                        >
                            {{ 'APP.CONCIERGE.URLS_PRINT_QR' | translate }}
                        </button>
                    </div>
                </ng-template>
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
                        <button cdkMenuItem (click)="edit(row)">
                            <div class="flex items-center space-x-2">
                                <icon>edit</icon>
                                <span>{{
                                    'APP.CONCIERGE.URLS_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="remove(row)">
                            <div
                                class="flex items-center space-x-2 text-red-500"
                            >
                                <icon class="text-error">delete</icon>
                                <span>{{
                                    'APP.CONCIERGE.URLS_REMOVE' | translate
                                }}</span>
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
        IconComponent,
        TranslatePipe,
        CustomTooltipComponent,
        SafePipe,
        PrintableComponent,
    ],
})
export class UrlListComponent {
    private _manager = inject(UrlManagementService);

    public readonly features = this._manager.url_list;
    public readonly qr_codes = this._manager.qr_codes;

    public readonly edit = (region) => this._manager.editURL(region);
    public readonly remove = (region) => this._manager.removeURL(region);
    public readonly loadQrCode = (item: ShortURL) =>
        this._manager.loadQrCode(item);

    public print() {
        window.print();
    }
}
