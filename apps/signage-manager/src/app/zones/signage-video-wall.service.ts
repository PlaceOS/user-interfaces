import { inject, Injectable, signal } from '@angular/core';
import { type RequestOptions } from '@placeos/common';
import { type Zone, zones as zones_v7 } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { decodeEntityNames } from '../shared/decode-entity-names.util';
import { type QueryResponse } from '../shared/paged-list';
import { SignageContextService } from '../signage-context.service';

/**
 * Zones that displays synchronise with as a video wall. Displays name their
 * wall by `sign_sync_zone_id`, and the wall can be outside the loaded zone
 * lists, so this loads each wall once by its id.
 */
@Injectable({
    providedIn: 'root',
})
export class SignageVideoWallService {
    private readonly _context = inject(SignageContextService);
    // Loaded walls by zone id
    private readonly _walls = signal<Record<string, Zone>>({});
    // Ids of the walls that are loaded or loading
    private readonly _requested = new Set<string>();

    /** The wall of a zone id, undefined while it loads or when unknown */
    public wall(zone_id: string | null | undefined): Zone | undefined {
        return zone_id ? this._walls()[zone_id] : undefined;
    }

    /**
     * Load the walls of zone ids that are not loaded or loading. A wall that
     * failed to load loads again on the next call, as when the display list
     * refreshes.
     */
    public load(zone_ids: readonly (string | null | undefined)[]) {
        for (const zone_id of new Set(zone_ids)) {
            if (!zone_id || this._requested.has(zone_id)) continue;
            this._requested.add(zone_id);
            zones_v7
                .show({ id: zone_id })
                .then(orThrow)
                .then(decodeEntityNames)
                .then(
                    (zone) => this._set(zone_id, zone),
                    () => {
                        // A save or search can keep the wall meanwhile
                        if (!this._walls()[zone_id]) {
                            this._requested.delete(zone_id);
                        }
                    },
                );
        }
    }

    /** Keep a zone that was saved or loaded elsewhere */
    public cache(zone: Zone) {
        if (!zone.id) return;
        this._requested.add(zone.id);
        this._set(zone.id, zone);
    }

    /** Search the video wall zones of the selected group */
    public query(
        search: string,
        options: RequestOptions = {},
    ): QueryResponse<Zone> | null {
        if (!this._context.canQueryLists()) return null;
        const group_id = this._context.api_group_id();
        return zones_v7
            .query(
                this._context.groupQueryParams(
                    {
                        video_wall: true,
                        limit: 100,
                        ...(search.trim() ? { q: search.trim() } : {}),
                        ...(group_id ? { descendants: true } : {}),
                    },
                    group_id,
                ),
                options,
            )
            .then(orThrowPage)
            .then((page) => {
                const data = page.data.map(decodeEntityNames);
                for (const zone of data) this.cache(zone);
                return { ...page, data };
            });
    }

    private _set(zone_id: string, zone: Zone) {
        this._walls.update((walls) => ({ ...walls, [zone_id]: zone }));
    }
}
