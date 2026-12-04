import { Injectable, computed, inject, resource, signal } from '@angular/core';
import { OrganisationService, notifySuccess } from '@placeos/common';
import { ExplorePointOfInterestModalComponent } from '@placeos/explore';
import { metadata as metadata_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { POIModalComponent } from './poi-modal.component';

export interface POIListOptions {
    search?: string;
}

export interface PointOfInterest {
    id: string;
    name: string;
    level_id: string;
    location: string | [number, number];
    short_link_id: string;
    qr_code?: string;
    qr_link?: string;
    can_search?: boolean;
    image?: string;
    media_type?: 'audio' | 'video';
    media_url?: string;
    extra_details?: [string, string][];
}

import { Dialog } from '@angular/cdk/dialog';
import { jsonRecord, showMetadata, toJsonValue } from '../metadata';
import { confirmAction, errorText } from '../ui/modal-actions';
@Injectable({
    providedIn: 'root',
})
export class POIManagementService {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    private readonly _change = signal(0);

    public readonly options = signal<POIListOptions>({});

    private readonly _has_building = computed(
        () => !!this._org.active_building(),
    );
    /**
     * Points of interest of the organisation, by level id. A building
     * change does not load them again, as they are for all buildings.
     */
    private readonly _mapping = resource({
        // Wait for the organisation, which has loaded when a building is active
        params: () =>
            this._has_building() ? { change: this._change() } : undefined,
        loader: async ({ abortSignal }) => {
            const metadata = await showMetadata(
                this._org.organisation.id,
                'points-of-interest',
                { signal: abortSignal },
            ).catch(() => null);
            return jsonRecord<Record<string, PointOfInterest[]>>(
                metadata?.details,
            );
        },
    });

    /** Points of interest on the levels of the active building */
    private readonly _features = computed<PointOfInterest[]>(() => {
        const mapping = this._mapping.value();
        if (!mapping) return [];
        return this._org
            .levelsForBuilding(this._org.active_building())
            .flatMap((lvl) => mapping[lvl.id] || []);
    });

    public readonly filtered_features = computed(() => {
        const list = this._features();
        const { search } = this.options();
        if (search) {
            return list.filter((_) =>
                _.name.toLowerCase().includes(search.toLowerCase()),
            );
        }
        return list;
    });

    public setFilters(options: Partial<POIListOptions>) {
        this.options.update((current) => ({ ...current, ...options }));
    }

    public setSearchString(search: string) {
        this.options.update((current) => ({ ...current, search }));
    }

    public editPointOfInterest(poi?: PointOfInterest) {
        const ref = this._dialog.open(POIModalComponent, {
            data: poi,
        });
        ref.closed.subscribe(() => this._change.update((value) => value + 1));
    }

    public previewPointOfInterest(poi: PointOfInterest) {
        this._dialog.open(ExplorePointOfInterestModalComponent, {
            data: poi,
        });
    }

    public async removePointOfInterest(poi: PointOfInterest) {
        const removed = await confirmAction(
            this._dialog,
            {
                title: 'Remove Point of Interest',
                content: `Are you sure you want to remove the point of interest "${poi.name}"?`,
                icon: { content: 'delete_forever' },
                confirm_text: 'Remove',
            },
            {
                loading: 'Removing point of interest...',
                action: async () => {
                    const old_metadata = await showMetadata(
                        this._org.organisation.id,
                        'points-of-interest',
                    );
                    const metadata = jsonRecord<
                        Record<string, PointOfInterest[]>
                    >(old_metadata.details);
                    for (const lvl in metadata) {
                        if (metadata[lvl])
                            metadata[lvl] = metadata[lvl].filter(
                                (_) => _.id !== poi.id,
                            );
                    }
                    await metadata_v7
                        .update({
                            id: this._org.organisation.id,
                            body: {
                                name: 'points-of-interest',
                                details: toJsonValue(metadata),
                                description: '',
                            },
                        })
                        .then(orThrow);
                },
                error: (e) =>
                    `Failed to remove point of interest. ${errorText(e)}`,
            },
        );
        if (!removed) return;
        notifySuccess('Successfully removed point of interest.');
        this._change.update((value) => value + 1);
    }
}
