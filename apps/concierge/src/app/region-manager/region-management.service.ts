import { Dialog } from '@angular/cdk/dialog';
import { Injectable, computed, inject, signal } from '@angular/core';
import {
    OrganisationService,
    Region,
    i18n,
    notifySuccess,
} from '@placeos/common';
import { type Zone, zones } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { RegionModalComponent } from './region-modal.component';

export interface RegionListOptions {
    search?: string;
}

import { confirmAction, errorText } from '../ui/modal-actions';
@Injectable({
    providedIn: 'root',
})
export class RegionManagementService {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    private _options = signal<RegionListOptions>({});

    public readonly options = this._options.asReadonly();

    public readonly filtered_regions = computed(() => {
        const buildings = this._org.building_list();
        let list = this._org.region_list();
        const options = this._options();
        if (options.search) {
            list = list.filter((_) =>
                _.name.toLowerCase().includes(options.search.toLowerCase()),
            );
        }
        for (const region of list) {
            (region as any).building_count = buildings.filter(
                (bld) => bld.parent_id === region.id,
            ).length;
        }
        return list;
    });

    public setFilters(options: Partial<RegionListOptions>) {
        this._options.update((current) => ({ ...current, ...options }));
    }

    public setSearchString(search: string) {
        this._options.update((current) => ({ ...current, search }));
    }

    public editRegion(region: Partial<Zone> = {}) {
        const ref = this._dialog.open<
            Zone,
            Partial<Zone>,
            RegionModalComponent
        >(RegionModalComponent, {
            data: region,
        });
        ref.closed.subscribe((data) => {
            if (data) this._org.addZone(data);
        });
    }

    public async removeRegion(region: Region) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: i18n('APP.CONCIERGE.REGIONS_REMOVE_TITLE'),
                content: i18n('APP.CONCIERGE.REGIONS_REMOVE_MSG', {
                    name: region.name,
                }),
                icon: { content: 'delete_forever' },
                confirm_text: i18n('COMMON.REMOVE'),
            },
            {
                loading: i18n('APP.CONCIERGE.REGIONS_REMOVE_LOADING'),
                action: () => zones.destroy({ id: region.id }).then(orThrow),
                error: (e) =>
                    i18n('APP.CONCIERGE.REGIONS_REMOVE_ERROR', {
                        error: errorText(e),
                    }),
            },
        );
        if (!removed) return;
        this._org.removeZone({ id: region.id, tags: ['region'] } as any);
        notifySuccess(i18n('APP.CONCIERGE.REGIONS_REMOVE_SUCCESS'));
    }
}
