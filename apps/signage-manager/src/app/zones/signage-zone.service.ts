import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    debounced,
    inject,
    Injectable,
    linkedSignal,
    type Resource,
    resource,
    signal,
} from '@angular/core';
import {
    i18n,
    jsonEqual,
    notifyError,
    notifySuccess,
    OrganisationService,
    type RequestOptions,
} from '@placeos/common';
import {
    type Playlist,
    type Zone,
    type ZoneInput,
    zones as zones_v7,
} from '@placeos/ts-client';
import { CallFailed, orThrow, orThrowPage } from '@placeos/ts-client/compat';
import { displayZoneIds, type ZoneNode } from '../displays/display-zones.util';
import { SignagePlaylistService } from '../playlists/signage-playlist.service';
import { confirmThenRun } from '../shared/confirm-then-run';
import { decodeEntityNames } from '../shared/decode-entity-names.util';
import { type QueryResponse } from '../shared/paged-list';
import { PlaylistAssignments } from '../shared/playlist-assignments';
import { normaliseVideoWallLayout } from '../shared/video-wall.util';
import { SignageContextService } from '../signage-context.service';
import { signageZone } from '../signage-models';
import { dialogClosed, mergeItems } from '../signage-service.util';
import { SignageVideoWallService } from './signage-video-wall.service';
import type { ZoneEditFormModel } from './zone-edit-modal.component';

/**
 * Whether the server rejected the `sign_layout` of a zone save. The client
 * checks the layout itself, so the server rejects it only when displays of
 * the wall have positions outside the new layout.
 */
function layoutRejected(error: unknown) {
    if (
        !(error instanceof CallFailed) ||
        error.error.kind !== 'http' ||
        error.status !== 422
    ) {
        return false;
    }
    const body = error.error.body;
    const failures =
        body && typeof body === 'object' && 'failures' in body
            ? body.failures
            : null;
    return (
        Array.isArray(failures) &&
        failures.some(
            (failure) =>
                !!failure &&
                typeof failure === 'object' &&
                'field' in failure &&
                failure.field === 'sign_layout',
        )
    );
}

/** One load of a zone list, with the number of zones the server has */
interface ZoneList {
    zones: Zone[];
    total: number;
}

/** Zones of a zone list resource, empty while it loads or after it fails */
function loadedZones(list: Resource<ZoneList | undefined>) {
    return list.hasValue() ? list.value().zones : [];
}

/** Signage zones, the selected zone, and the playlists assigned to zones */
@Injectable({
    providedIn: 'root',
})
export class SignageZoneService {
    private readonly _org = inject(OrganisationService);
    private readonly _dialog = inject(Dialog);
    private readonly _context = inject(SignageContextService);
    private readonly _playlist_service = inject(SignagePlaylistService);
    private readonly _video_walls = inject(SignageVideoWallService);

    private readonly _zone_overrides = signal<Record<string, Zone>>({});

    /** Search reachable zones, or the direct children of a selected parent. */
    public querySelectableZones(
        search: string,
        parent_id = '',
        group_id = this._context.api_group_id_debounced.value(),
        options: RequestOptions = {},
    ): QueryResponse<Zone> | null {
        if (!this._context.canQueryLists() || !search.trim()) {
            return null;
        }
        if (parent_id) {
            return this._queryChildZones(parent_id, search.trim(), options);
        }
        return zones_v7
            .query(
                this._context.groupQueryParams(
                    {
                        q: search.trim(),
                        limit: 2500,
                        include_children_count: true,
                        ...(group_id ? { descendants: true } : {}),
                    },
                    group_id,
                ),
                options,
            )
            .then(orThrowPage);
    }

    public async zoneChildren(parent_id: string) {
        const { data } = await this._queryChildZones(parent_id);
        return (data || []).map(decodeEntityNames);
    }

    private _queryChildZones(
        parent_id: string,
        q?: string,
        options: RequestOptions = {},
    ) {
        return zones_v7
            .query(
                {
                    ...(q ? { q } : {}),
                    parent_id: [parent_id],
                    limit: 2500,
                    include_children_count: true,
                },
                options,
            )
            .then(orThrowPage);
    }

    /**
     * Zones of the debounced group, loaded again after each save. Empty when
     * the lists cannot be queried or when `load` gives no query. A failed
     * query puts the resource in its error state. `signal` cancels the
     * query when the params change.
     */
    private _zoneResource(
        load: (
            group_id: string,
            signal: AbortSignal,
        ) => QueryResponse<Zone> | null,
    ) {
        return resource({
            params: () => ({
                initialised: this._org.initialised(),
                change: this._context.data_change(),
                group_id: this._context.api_group_id_debounced.value(),
                can_query: this._context.can_query_group_data(),
            }),
            loader: async ({ params, abortSignal }): Promise<ZoneList> => {
                const query =
                    params.initialised && params.can_query
                        ? load(params.group_id, abortSignal)
                        : null;
                const result = await query;
                return {
                    zones: (result?.data || []).map(decodeEntityNames),
                    total: result?.total || 0,
                };
            },
        });
    }

    private readonly _zone_list = this._zoneResource((group_id, signal) =>
        zones_v7
            .query(
                this._context.groupQueryParams(
                    { limit: 250, tags: ['signage'] },
                    group_id,
                ),
                { signal },
            )
            .then(orThrowPage),
    );
    public readonly zones = computed(() =>
        mergeItems(loadedZones(this._zone_list), this._zone_overrides()),
    );
    /**
     * Number of signage zones the server has, loaded or not. Null while the
     * count loads or after it fails, as the count is not known.
     */
    public readonly signage_zone_count = computed(() =>
        this._zone_list.hasValue() ? this._zone_list.value().total : null,
    );

    private readonly _all_zone_list = this._zoneResource((group_id, signal) =>
        zones_v7
            .query(
                this._context.groupQueryParams(
                    { limit: 500, include_children_count: true },
                    group_id,
                ),
                { signal },
            )
            .then(orThrowPage),
    );
    public readonly all_zones = computed(() =>
        mergeItems(loadedZones(this._all_zone_list), this._zone_overrides()),
    );

    // A selected group has its own zones as roots, which the all zones list
    // already holds. "All groups" has the organisation zone as its root.
    private readonly _org_root_list = this._zoneResource((group_id, signal) =>
        group_id
            ? null
            : zones_v7
                  .query(
                      {
                          limit: 500,
                          include_children_count: true,
                          parent_id: ['root'],
                      },
                      { signal },
                  )
                  .then(orThrowPage),
    );
    public readonly root_zones = computed(() => {
        if (this._context.api_group_id_debounced.value()) {
            return this.all_zones();
        }
        const org_zone_id = this._org.organisation?.id;
        const zones = loadedZones(this._org_root_list);
        return mergeItems(
            org_zone_id ? zones.filter(({ id }) => id === org_zone_id) : zones,
            this._zone_overrides(),
        );
    });

    /** Whether the zone lists of the zones page are loading */
    public readonly zones_loading = computed(
        () =>
            this._zone_list.isLoading() ||
            this._all_zone_list.isLoading() ||
            this._org_root_list.isLoading(),
    );
    /**
     * Whether a zone list of the zones page failed to load. The tree can
     * still show the lists that loaded, so it shows this beside them.
     */
    public readonly zones_error = computed(
        () =>
            !!this._zone_list.error() ||
            !!this._all_zone_list.error() ||
            !!this._org_root_list.error(),
    );

    /**
     * Load the zone lists that failed again. Includes the signage zone list,
     * which the header count and zone pickers read.
     */
    public reloadZones() {
        const lists = [
            this._zone_list,
            this._all_zone_list,
            this._org_root_list,
        ];
        for (const list of lists) {
            if (list.error()) list.reload();
        }
    }

    /** Zone tree callbacks for the modals that pick zones */
    public zoneTreeData() {
        return {
            roots: this.root_zones,
            zones: this.all_zones,
            load_children: (parent_id: string) => this.zoneChildren(parent_id),
            query_zones: (
                search: string,
                parent_id: string,
                options?: RequestOptions,
            ) =>
                this.querySelectableZones(
                    search,
                    parent_id,
                    undefined,
                    options,
                ),
        };
    }

    /**
     * Ids of zones with their ancestors, parent first. A display must be in
     * the ancestors too, so playlists of a building reach its displays.
     */
    public zoneIdsWithAncestors(zones: ZoneNode[]) {
        const known_zones = [
            ...this.all_zones(),
            this._org.organisation,
            this._org.region,
            this._org.building,
        ].filter((zone): zone is Zone => !!zone?.id);
        return displayZoneIds(zones, known_zones, async (zone_id) =>
            zones_v7
                .show({ id: zone_id })
                .then(orThrow)
                .catch(() => null),
        );
    }

    // Cleared when the user switches group
    public readonly selected_zone = linkedSignal<number, Zone | null>({
        source: this._context.group_switch,
        computation: () => null,
    });
    private readonly _assignments = new PlaylistAssignments<Zone>({
        context: this._context,
        playlist_service: this._playlist_service,
        dialog: this._dialog,
        overrides: this._zone_overrides,
        selected: this.selected_zone,
        target: 'zone_id',
        already_assigned_key: 'SIGNAGE_MANAGER.SVC_PLAYLIST_IN_ZONE',
        add_error_key: 'SIGNAGE_MANAGER.SVC_ASSIGNMENT_ERROR',
        save_playlists: (zone, playlists) =>
            zones_v7
                .update({
                    id: zone.id,
                    body: { playlists },
                })
                .then(orThrow),
    });
    // Cleared when the selected zone changes, as the search is within it
    public readonly zone_search_term = linkedSignal({
        source: () => this.selected_zone()?.id,
        computation: () => '',
    });
    public readonly zone_tree_expanded = signal<Record<string, boolean>>({});
    public readonly zone_tree_children_cache = signal<Record<string, Zone[]>>(
        {},
    );
    private readonly _zone_search_debounced = debounced(
        this.zone_search_term,
        400,
    );
    // Compared by value, so a new object of the same selected zone does not
    // search again
    private readonly _zone_search_params = computed(
        () => ({
            initialised: this._org.initialised(),
            can_query: this._context.can_query_group_data(),
            parent_id: this.selected_zone()?.id || '',
            group_id: this._context.api_group_id_debounced.value(),
            search: this._zone_search_debounced.value().trim(),
        }),
        { equal: jsonEqual },
    );
    private readonly _zone_search_results = resource({
        params: () => this._zone_search_params(),
        loader: async ({ params, abortSignal }) => {
            const result = await this.querySelectableZones(
                params.search,
                params.parent_id,
                params.group_id,
                { signal: abortSignal },
            )?.catch(() => null);
            return (result?.data || []).map(decodeEntityNames);
        },
    });

    public readonly filtered_zones = computed(() => {
        if (!this.zone_search_term().trim()) {
            return this.all_zones();
        }
        const overrides = this._zone_overrides();
        return (this._zone_search_results.value() || []).map(
            (zone) => overrides[zone.id] || zone,
        );
    });

    constructor() {
        // Playlists of the selected zone can be outside the loaded pages
        this._playlist_service.trackPlaylistIds(
            () => this.selected_zone()?.playlists || [],
        );
    }

    public async addPlaylistToZone(zone: Zone) {
        if (!this._assignments.canAssign()) return;
        const playlist_id = await this._assignments.pickPlaylist();
        if (!playlist_id) return;
        const updated = await this._assignments.add(
            zone,
            { playlist_id },
            'SIGNAGE_MANAGER.SVC_PLAYLIST_ADDED_ZONE',
        );
        if (updated) this.selected_zone.set(updated);
    }

    public async removePlaylistFromZone(zone: Zone, playlist_id: string) {
        const updated = await this._assignments.remove(
            zone,
            playlist_id,
            'SIGNAGE_MANAGER.SVC_PLAYLIST_REMOVED_ZONE',
        );
        if (updated) this.selected_zone.set(updated);
    }

    public async addZoneToPlaylist(playlist: Playlist) {
        if (!this._assignments.canAssign()) return;
        const { ZoneSelectModalComponent } =
            await import('../shared/zone-select-modal.component');
        const ref = this._dialog.open(ZoneSelectModalComponent, {
            panelClass: 'mobile-fullscreen',
        });
        const zone_id = await dialogClosed<string>(ref);
        if (!zone_id) return;
        // The picker searches the backend, so the choice may be a zone the
        // list never loaded
        const zone =
            this.zones().find((z) => z.id === zone_id) ||
            (await zones_v7
                .show({ id: zone_id })
                .then(orThrow)
                .catch(() => null));
        if (!zone) {
            notifyError(i18n('SIGNAGE_MANAGER.SVC_ASSIGNMENT_ERROR'));
            return;
        }
        const updated = await this._assignments.add(
            zone,
            { playlist_id: playlist.id, playlist },
            'SIGNAGE_MANAGER.SVC_ZONE_ADDED_PLAYLIST',
        );
        this._assignments.updateSelection(updated);
    }

    public async removeZoneFromPlaylist(playlist: Playlist, zone: Zone) {
        const updated = await this._assignments.remove(
            zone,
            playlist.id,
            'SIGNAGE_MANAGER.SVC_ZONE_REMOVED_PLAYLIST',
        );
        this._assignments.updateSelection(updated);
    }

    public async addZone() {
        if (!this._canManageZones()) return null;
        const result = await this._openZoneEditModal({
            zone: signageZone(),
            default_parent_id:
                this.selected_zone()?.id || this.root_zones()[0]?.id || '',
        });
        if (result) this.selected_zone.set(result);
        return result;
    }

    public async editZone(zone: Zone) {
        if (!zone.tags?.includes('signage')) return null;
        if (!this._canManageZones()) return null;
        return this._openZoneEditModal({ zone });
    }

    private _canManageZones() {
        return this._context.requirePermission(
            this._context.can_manage_zones(),
            'SIGNAGE_MANAGER.SVC_NO_MANAGE_ZONES',
        );
    }

    private async _openZoneEditModal(data: {
        zone: Zone;
        default_parent_id?: string;
    }) {
        const { ZoneEditModalComponent } =
            await import('./zone-edit-modal.component');
        const ref = this._dialog.open(ZoneEditModalComponent, {
            data: {
                ...data,
                ...this.zoneTreeData(),
                onSave: (zone: Zone, form: ZoneEditFormModel) =>
                    this.saveZone(zone, form),
            },
            panelClass: 'mobile-fullscreen',
        });
        return (await dialogClosed<Zone>(ref)) || null;
    }

    public async saveZone(zone: Zone, data: ZoneEditFormModel) {
        if (
            !this._canManageZones() ||
            !data.parent_id ||
            data.parent_id === zone.id ||
            (zone.id && !zone.tags?.includes('signage'))
        ) {
            return null;
        }
        if (
            zone.id &&
            data.parent_id !== zone.parent_id &&
            (await this._isDescendant(data.parent_id, zone.id))
        ) {
            notifyError(i18n('SIGNAGE_MANAGER.SVC_ZONE_PARENT_LOOP'));
            return null;
        }
        const sign_layout = normaliseVideoWallLayout(data.sign_layout);
        const form_data: ZoneInput = {
            name: data.name,
            display_name: data.display_name,
            description: data.description,
            parent_id: data.parent_id,
            tags: [...new Set([...(zone.tags || []), 'signage'])],
            // Send the layout only when it changes, so that a save of other
            // fields keeps a layout that another user changed. Blank clears it.
            ...(sign_layout !== normaliseVideoWallLayout(zone.sign_layout)
                ? { sign_layout }
                : {}),
        };
        let layout_rejected = false;
        const result = await (
            zone.id
                ? zones_v7
                      .update({ id: zone.id, body: form_data })
                      .then(orThrow)
                : zones_v7.create({ body: form_data }).then(orThrow)
        ).catch((error: unknown) => {
            layout_rejected = layoutRejected(error);
            return null;
        });
        if (!result) {
            notifyError(
                i18n(
                    layout_rejected
                        ? 'SIGNAGE_MANAGER.SVC_VIDEO_WALL_LAYOUT_ERROR'
                        : 'SIGNAGE_MANAGER.SVC_SIGNAGE_ZONE_SAVE_ERROR',
                ),
            );
            return null;
        }
        const saved = this._assignments.cache(result);
        this._video_walls.cache(saved);
        this.zone_tree_children_cache.set({});
        this.selected_zone.set(saved);
        this._context.changed();
        notifySuccess(i18n('SIGNAGE_MANAGER.SVC_SIGNAGE_ZONE_SAVED'));
        return saved;
    }

    /**
     * Whether a zone is below another zone. A zone cannot take one of its
     * descendants as its parent, as that makes a parent loop.
     */
    private async _isDescendant(zone_id: string, ancestor_id: string) {
        const known = new Map(this.all_zones().map((zone) => [zone.id, zone]));
        let current_id = zone_id;
        // Limit the walk, so an existing parent loop cannot hang the save
        for (let depth = 0; current_id && depth < 64; depth++) {
            if (current_id === ancestor_id) return true;
            const zone =
                known.get(current_id) ||
                (await zones_v7
                    .show({ id: current_id })
                    .then(orThrow)
                    .catch(() => null));
            current_id = zone?.parent_id || '';
        }
        return false;
    }

    public async removeZone(zone: Zone) {
        if (!zone?.id || !zone.tags?.includes('signage')) return false;
        if (!this._canManageZones()) return false;
        const removed = await confirmThenRun(
            this._dialog,
            {
                title: i18n('SIGNAGE_MANAGER.SVC_REMOVE_SIGNAGE_ZONE_TITLE'),
                content: i18n('SIGNAGE_MANAGER.SVC_DELETE_NAMED', {
                    name: zone.display_name || zone.name,
                }),
                icon: { content: 'delete' },
            },
            {
                loading_key: 'SIGNAGE_MANAGER.SVC_REMOVING',
                error_key: 'SIGNAGE_MANAGER.SVC_SIGNAGE_ZONE_REMOVE_ERROR',
                action: () => zones_v7.destroy({ id: zone.id }).then(orThrow),
            },
        );
        if (!removed) return false;
        this._zone_overrides.update((overrides) => {
            const next = { ...overrides };
            delete next[zone.id];
            return next;
        });
        this.zone_tree_children_cache.set({});
        this.zone_tree_expanded.update((expanded) => {
            const next = { ...expanded };
            delete next[zone.id];
            return next;
        });
        if (this.selected_zone()?.id === zone.id) {
            this.selected_zone.set(null);
        }
        this._context.changed();
        notifySuccess(i18n('SIGNAGE_MANAGER.SVC_SIGNAGE_ZONE_REMOVED'));
        return true;
    }
}
