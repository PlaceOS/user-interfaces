import { DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { type Zone } from '@placeos/ts-client';
import { SignageZoneService } from '../zones/signage-zone.service';
import { byDisplayName, PagedSearch } from './paged-search';
import { ZoneSelectTreeComponent } from './zone-select-tree.component';

@Component({
    selector: 'zone-select-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 appDialogTitle class="px-2 text-xl font-medium">
                {{ 'SIGNAGE_MANAGER.ADD_ZONE_TITLE' | translate }}
            </h2>
            <button
                icon
                type="button"
                ripple
                appDialogClose
                [attr.aria-label]="'SIGNAGE_MANAGER.CLOSE_ADD_ZONE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        <div
            class="h-[65vh] max-w-lg min-w-lg overflow-auto px-4 pt-2 pb-4 max-md:h-auto max-md:max-w-none max-md:min-w-0 max-md:flex-1"
        >
            <zone-select-tree
                [list]="list"
                [roots]="roots()"
                [load_children]="loadChildren"
                [scoped_search]="true"
                [(selected)]="selected_zone"
            />
        </div>
        <footer class="border-base-300 flex items-center gap-2 border-t p-2">
            <!-- A zone picked from the search can be hidden in the tree -->
            <div class="min-w-0 flex-1 truncate px-2">
                {{ selected_zone()?.display_name || selected_zone()?.name }}
            </div>
            <button
                btn
                type="button"
                ripple
                class="min-w-32"
                [disabled]="!selected_zone()"
                (click)="addZone()"
            >
                {{ 'COMMON.ADD' | translate }}
            </button>
        </footer>
    `,
    imports: [
        DialogCloseDirective,
        DialogTitleDirective,
        IconComponent,
        TranslatePipe,
        ZoneSelectTreeComponent,
    ],
})
export class ZoneSelectModalComponent {
    private readonly _zone_service = inject(SignageZoneService);
    private readonly _dialog_ref = inject(
        DialogRef<unknown, ZoneSelectModalComponent>,
    );

    public readonly roots = this._zone_service.root_zones;
    // Start with no zone, so one click cannot assign to the whole organisation
    public readonly selected_zone = signal<Zone | null>(null);
    public readonly list = new PagedSearch<Zone>((search, signal) => {
        const parent_id = this.selected_zone()?.id;
        return search.trim()
            ? this._zone_service.querySelectableZones(
                  search,
                  parent_id || '',
                  undefined,
                  { signal },
              )
            : null;
    }, byDisplayName);
    public readonly loadChildren = (parent_id: string) =>
        this._zone_service.zoneChildren(parent_id);

    public addZone() {
        const zone = this.selected_zone();
        if (zone) this._dialog_ref.close(zone.id);
    }
}
