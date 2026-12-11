import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, effect, inject, signal, untracked } from '@angular/core';
import { AsyncHandler, SettingsService } from '@placeos/common';
import { generateQRCode } from '@placeos/common/qr-code';
import {
    CustomTooltipComponent,
    IconComponent,
    LevelPipe,
    PrintableComponent,
    SafePipe,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    POIManagementService,
    PointOfInterest,
} from './poi-management.service';

interface QR_Codes {
    public: { link: string; image: string };
    private: { link: string; image: string };
}

@Component({
    selector: 'poi-list',
    template: `
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <div class="absolute inset-0 px-8">
            <simple-table
                class="pb-12 text-sm"
                [fill]="true"
                [data]="features()"
                empty_message="No Points of Interest found."
                [columns]="[
                    {
                        key: 'name',
                        name: 'FORM.NAME' | translate,
                        size: 'minmax(10rem, 2fr)',
                        sticky: 'start',
                    },
                    {
                        key: 'level_id',
                        name: 'RESOURCE.LEVEL' | translate,
                        content: level_template,
                        size: 'minmax(8rem, 1fr)',
                        priority: 1,
                        sortable: false,
                    },
                    {
                        key: 'location',
                        name: 'COMMON.LOCATION' | translate,
                        size: 'minmax(8rem, 1fr)',
                        priority: 2,
                    },
                    {
                        key: 'can_search',
                        name: 'APP.CONCIERGE.POI_SEARCHABLE' | translate,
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
            ></simple-table>
        </div>
        <ng-template #level_template let-row="row">
            @let level = row.level_id | level;
            @if (level) {
                <span class="min-w-0 truncate px-3">
                    {{ level.display_name || level.name }}
                </span>
            } @else {
                <span class="px-3 opacity-50">
                    <span aria-hidden="true">&mdash;</span>
                    <span class="sr-only">{{
                        'COMMON.EMPTY' | translate
                    }}</span>
                </span>
            }
        </ng-template>
        <ng-template #bool_template let-data="data">
            <div class="px-2">
                @if (data) {
                    <span status-chip [style.--chip]="'var(--success)'">
                        <icon aria-hidden="true" class="filled"
                            >check_circle</icon
                        >
                        {{ 'COMMON.YES' | translate }}
                    </span>
                } @else {
                    <span status-chip [style.--chip]="'var(--base-content)'">
                        {{ 'COMMON.NO' | translate }}
                    </span>
                }
            </div>
        </ng-template>
        <ng-template #action_template let-row="row">
            <div row-actions>
                <div
                    class="flex"
                    [appTooltip]="'APP.CONCIERGE.POI_PRIVATE_QR' | translate"
                >
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        customTooltip
                        [content]="qr_menu"
                        [data]="{
                            qr: qr_codes()[row.id]?.private,
                            item: row,
                        }"
                        [attr.aria-label]="
                            'APP.CONCIERGE.POI_PRIVATE_QR' | translate
                        "
                        (click)="loadQrCode(row)"
                    >
                        <icon class="text-[1.5em]">qr_code_2</icon>
                    </button>
                </div>
                <div
                    class="flex"
                    [appTooltip]="'APP.CONCIERGE.POI_PUBLIC_QR' | translate"
                >
                    <button
                        icon
                        default
                        ripple
                        class="text-[0.8rem]"
                        customTooltip
                        [disabled]="!row.short_link_id"
                        [data]="{
                            qr: qr_codes()[row.id]?.public,
                            item: row,
                        }"
                        [content]="qr_menu"
                        [attr.aria-label]="
                            'APP.CONCIERGE.POI_PUBLIC_QR' | translate
                        "
                        (click)="loadPublicQrCode(row)"
                    >
                        <icon class="text-[1.5em]">qr_code</icon>
                    </button>
                </div>
                <ng-template #qr_menu let-qr="qr" let-item="item">
                    <div class="bg-base-100 rounded-sm py-2 shadow-sm">
                        <div class="" printable [content]="print_content">
                            <ng-template #print_content>
                                <a
                                    [href]="qr?.link | safe: 'url'"
                                    target="_blank"
                                    ref="noopener noreferrer"
                                    class="border-base-200 bg-base-100 mx-4 my-2 block rounded-lg border p-2"
                                >
                                    <img
                                        [alt]="'COMMON.QR_CODE' | translate"
                                        class="mx-auto w-48"
                                        [src]="qr?.image | safe: 'resource'"
                                    />
                                </a>
                                <div
                                    class="bg-base-200 mx-4 mt-2 w-[calc(100%-2rem)] rounded-sm p-2 text-center font-mono text-sm"
                                >
                                    {{ item.name || item.id }}
                                </div>
                            </ng-template>
                        </div>
                        <button
                            btn
                            ripple
                            class="mx-4 my-2 w-[calc(100%-2rem)]"
                            (click)="print()"
                        >
                            {{ 'APP.CONCIERGE.POI_PRINT_QR' | translate }}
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
                                    'APP.CONCIERGE.POI_EDIT' | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="preview(row)">
                            <div class="flex items-center space-x-2">
                                <icon>preview</icon>
                                <span>{{
                                    'APP.CONCIERGE.POI_PREVIEW' | translate
                                }}</span>
                            </div>
                        </button>
                        <button cdkMenuItem (click)="remove(row)">
                            <div
                                class="flex items-center space-x-2 text-red-500"
                            >
                                <icon class="text-error">delete</icon>
                                <span>{{
                                    'APP.CONCIERGE.POI_REMOVE' | translate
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
        TranslatePipe,
        IconComponent,
        PrintableComponent,
        LevelPipe,
        CustomTooltipComponent,
        TooltipDirective,
        SafePipe,
    ],
})
export class POIListComponent extends AsyncHandler {
    private _manager = inject(POIManagementService);
    private _settings = inject(SettingsService);

    public readonly features = this._manager.filtered_features;
    public readonly qr_codes = signal<Record<string, QR_Codes>>({});

    public readonly edit = (region) =>
        this._manager.editPointOfInterest(region);
    public readonly remove = (region) =>
        this._manager.removePointOfInterest(region);
    public readonly preview = (poi) =>
        this._manager.previewPointOfInterest(poi);

    public get kiosk_url() {
        const path = this._settings.get('app.kiosk_url_path') || '/map-kiosk';
        return `${window.location.origin}${path}`;
    }

    constructor() {
        super();
        effect(() => {
            for (const item of this.features()) {
                const existing_codes = untracked(
                    () => this.qr_codes()[item.id],
                );
                if (existing_codes) continue;
                const qr_private = this.loadQrCode(item);
                const qr_public = this.loadPublicQrCode(item);
                this.qr_codes.update((mapping) => ({
                    ...mapping,
                    [item.id]: {
                        private: qr_private,
                        public: qr_public,
                    },
                }));
            }
        });
    }

    public loadQrCode(item: PointOfInterest) {
        const location =
            typeof item.location === 'string'
                ? item.location
                : item.location.join(',');
        const link = `${this.kiosk_url}/#/explore?level=${encodeURIComponent(
            item.level_id,
        )}&locate=${encodeURIComponent(location)}`;
        return { link, image: generateQRCode(link) };
    }

    public loadPublicQrCode(item: PointOfInterest) {
        const link = `${location.origin}/r/${item.short_link_id.split('-')[1]}`;
        return { link, image: generateQRCode(link) };
    }

    public print() {
        window.print();
    }
}
