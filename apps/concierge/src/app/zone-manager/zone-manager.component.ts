import { CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncHandler, OrganisationService } from '@placeos/common';
import {
    IconComponent,
    TabsComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { BuildingListComponent } from '../building-manager/building-list.component';
import { BuildingManagementService } from '../building-manager/building-management.service';
import { LevelListComponent } from '../level-manager/level-list.component';
import { LevelManagementService } from '../level-manager/level-management.service';
import { RegionListComponent } from '../region-manager/region-list.component';
import { RegionManagementService } from '../region-manager/region-management.service';
import { AppSettingsMenuComponent } from '../ui/app-settings/app-settings-menu.component';
import { ApplicationSidebarComponent } from '../ui/app-sidebar.component';
import { queryParamsWriter } from '../ui/page-transitions';

@Component({
    selector: '[app-zone-manager]',
    template: `
        <div class="flex h-px flex-1">
            <app-sidebar></app-sidebar>
            <main class="flex h-full w-1/2 flex-1 flex-col">
                <header
                    class="mb-2 flex items-center justify-between px-8 pt-4 pb-2"
                >
                    <h2 class="text-2xl font-medium">
                        {{ 'APP.CONCIERGE.ZONES_HEADER' | translate }}
                    </h2>
                    <div class="flex items-center gap-2">
                        @if (selected_tab() === 0) {
                            <button
                                icon
                                default
                                ripple
                                [cdkMenuTriggerFor]="app_settings_menu.menu()"
                                [appTooltip]="'Organisation App Settings'"
                                [attr.aria-label]="'Organisation App Settings'"
                            >
                                <icon>rule_settings</icon>
                            </button>
                            <button
                                icon
                                default
                                ripple
                                (click)="editOrganisationBindings()"
                                [appTooltip]="
                                    'APP.CONCIERGE.BINDINGS_ORG' | translate
                                "
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_ORG' | translate
                                "
                            >
                                <icon>hub</icon>
                            </button>
                        }
                        <button
                            icon
                            default
                            ripple
                            data-shortcut="new"
                            (click)="addItem()"
                            [appTooltip]="addButtonText() | translate"
                            [attr.aria-label]="addButtonText() | translate"
                        >
                            <icon>{{ addButtonIcon() }}</icon>
                        </button>
                    </div>
                </header>
                <app-tabs
                    class="bg-base-200 mx-8 mb-4 overflow-hidden rounded-md"
                    [labels]="[
                        'APP.CONCIERGE.TAB_REGIONS' | translate,
                        'APP.CONCIERGE.TAB_BUILDINGS' | translate,
                        'APP.CONCIERGE.TAB_LEVELS' | translate,
                    ]"
                    [(selectedIndex)]="selected_tab"
                    (selectedIndexChange)="onTabChange($event)"
                />
                <div class="content-area flex-1" role="tabpanel">
                    @if (selected_tab() === 0) {
                        <region-list
                            class="relative block h-full w-full"
                        ></region-list>
                    } @else if (selected_tab() === 1) {
                        <building-list
                            class="relative block h-full w-full"
                        ></building-list>
                    } @else if (selected_tab() === 2) {
                        <level-list
                            class="relative block h-full w-full"
                        ></level-list>
                    }
                </div>
                <app-settings-menu #app_settings_menu [zone]="organisation" />
            </main>
        </div>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
                width: 100%;
                background-color: var(--base-100);
            }
        `,
    ],
    imports: [
        ApplicationSidebarComponent,
        TabsComponent,
        CdkMenuTrigger,
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        RegionListComponent,
        BuildingListComponent,
        LevelListComponent,
        AppSettingsMenuComponent,
    ],
})
export class ZoneManagerComponent extends AsyncHandler implements OnInit {
    private readonly _region_service = inject(RegionManagementService);
    private readonly _building_service = inject(BuildingManagementService);
    private readonly _level_service = inject(LevelManagementService);
    private readonly _org = inject(OrganisationService);
    private readonly _route = inject(ActivatedRoute);
    /** Writes filters to the URL after the page transition */
    private readonly _setQueryParams = queryParamsWriter();

    public readonly selected_tab = signal(0);

    private readonly TAB_NAMES = ['regions', 'buildings', 'levels'];

    /** Organisation zone for the organisation App Settings menu. */
    public get organisation() {
        return this._org.organisation;
    }

    public readonly addButtonText = computed(() => {
        const tab_index = this.selected_tab();
        if (tab_index === 0) return 'APP.CONCIERGE.REGIONS_ADD';
        if (tab_index === 1) return 'APP.CONCIERGE.BUILDINGS_ADD';
        return 'APP.CONCIERGE.LEVELS_ADD';
    });

    public readonly addButtonIcon = computed(() => {
        const tab_index = this.selected_tab();
        if (tab_index === 0) return 'shadow_add';
        if (tab_index === 1) return 'domain_add';
        return 'library_add';
    });

    public readonly addItem = () => {
        const tab_index = this.selected_tab();
        if (tab_index === 0) this._region_service.editRegion();
        else if (tab_index === 1) this._building_service.editBuilding();
        else this._level_service.editLevel();
    };

    public editOrganisationBindings() {
        return this._building_service.editBindings(this.organisation);
    }

    public onTabChange(index: number) {
        this.selected_tab.set(index);
        this._setQueryParams({ tab: this.TAB_NAMES[index] });
    }

    public async ngOnInit() {
        await this._org.waitUntilInitialised();
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe((params) => {
                if (params.has('tab')) {
                    const tab_name = params.get('tab');
                    const tab_index = this.TAB_NAMES.indexOf(tab_name);
                    if (tab_index >= 0) {
                        this.selected_tab.set(tab_index);
                    }
                }
            }),
        );
    }
}
