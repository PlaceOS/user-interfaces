import {
    computed,
    effect,
    inject,
    Injectable,
    resource,
    untracked,
} from '@angular/core';
import { AsyncHandler, flatten, OrganisationService } from '@placeos/common';
import { metadata as metadata_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { Dialog } from '@angular/cdk/dialog';
import { ExploreDeskInfoComponent } from './explore-desk-info.component';
import {
    ExplorePointOfInterestModalComponent,
    POI,
} from './explore-poi-modal.component';
import { ExploreStateService } from './explore-state.service';

/** Requests in progress for `loadPointsOfInterest`, by org zone ID */
const _poi_requests = new Map<
    string,
    ReturnType<typeof requestPointsOfInterest>
>();

function requestPointsOfInterest(org_id: string) {
    return (
        metadata_v7
            .show({ id: org_id, name: 'points-of-interest' })
            .then(orThrow)
            // An org without points of interest has no entry
            .then((data) => data['points-of-interest'] ?? { details: {} })
            .catch(() => ({ details: {} }))
    );
}

/**
 * The `points-of-interest` metadata of the org zone. Concurrent callers share
 * one request, so it takes no abort signal. Gives empty details on failure.
 */
export function loadPointsOfInterest(org_id: string) {
    const existing = _poi_requests.get(org_id);
    if (existing) return existing;
    const request = requestPointsOfInterest(org_id).finally(() =>
        _poi_requests.delete(org_id),
    );
    _poi_requests.set(org_id, request);
    return request;
}

@Injectable({
    providedIn: 'root',
})
export class ExplorePointOfInterestService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _explore = inject(ExploreStateService);
    private _dialog = inject(Dialog);

    /** ID of the active building. A refresh of the same building does not change it */
    private _building_id = computed(() => this._org.active_building()?.id);

    private _features = resource({
        params: () => this._building_id() || undefined,
        loader: async () => {
            const metadata = await loadPointsOfInterest(
                this._org.organisation.id,
            );
            const mapping = metadata.details || {};
            const levels = this._org.levelsForBuilding(this._org.building);
            const list = flatten(
                levels.map((lvl) =>
                    (mapping[lvl.id] || []).map((_) => ({
                        ..._,
                        zone_id: lvl.id,
                    })),
                ),
            );
            return list as POI[];
        },
    });

    private _poi_list = computed(() => {
        const features = this._features.value() ?? [];
        const level = this._explore.level();
        return level ? features.filter((poi) => poi.zone_id === level.id) : [];
    });

    constructor() {
        super();
        effect(() => {
            const list = this._poi_list();
            untracked(() => this._updateMapDetails(list));
        });
    }

    private _updateMapDetails(list: POI[]) {
        const features = [];
        const actions = [];
        for (const item of list) {
            if (!item.location) continue;
            if (
                !(
                    item.extra_details?.length > 0 ||
                    item.image ||
                    item.media_url
                )
            ) {
                continue;
            }
            let can_act = true;
            ['mousedown', 'touchstart'].forEach((event) =>
                actions.push({
                    id: item.location,
                    action: event,
                    priority: 10,
                    callback: () => {
                        can_act = true;
                        this.timeout('act', () => (can_act = false));
                    },
                }),
            );
            ['mouseup', 'touchend'].forEach((event) =>
                actions.push({
                    id: item.location,
                    action: event,
                    priority: 10,
                    callback: () => {
                        if (can_act) this.viewDetails(item);
                    },
                }),
            );
            features.push({
                track_id: `poi:hover:${item.location}`,
                location: item.location,
                content: ExploreDeskInfoComponent,
                full_size: true,
                no_scale: true,
                data: {
                    id: item.location,
                    map_id: item.location,
                    name: item.name,
                },
                z_index: 20,
            });
        }
        this._explore.setActions('poi', actions || []);
        this._explore.setFeatures('poi', features || []);
    }

    public viewDetails(item: POI) {
        this._dialog.open(ExplorePointOfInterestModalComponent, {
            data: { ...item, directions: true },
        });
    }
}
