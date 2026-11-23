import { Dialog } from '@angular/cdk/dialog';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import {
    answerTokenRequests,
    BuildingLevel,
    currentUser,
    OrganisationService,
    settingSignal,
    SettingsService,
    UploadsService,
} from '@placeos/common';
import { getMapDetails } from '@placeos/components';
import { ProtectedIdSource } from '@placeos/map-editor';
import { metadata as metadata_v7, type Zone, zones } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { LevelModalComponent } from '../level-manager/level-modal.component';
import { showMetadata, toJsonValue } from '../metadata';
import {
    appendMapHistory,
    isApiUpload,
    mapFileName,
    MapHistoryEntry,
    MapListOptions,
    mapRows,
    mapStudioUrl,
} from './map-list.utilities';
import { conciergeProtectedIdSources } from './protected-ids';

export const MAP_HISTORY_KEY = 'map-history';

export interface SavedLevelMap {
    upload_id: string;
    map_id: string;
    zone: Zone;
}

@Injectable({
    providedIn: 'root',
})
export class MapManagementService {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);
    private _uploads = inject(UploadsService);

    private _options = signal<MapListOptions>({});

    public readonly options = this._options.asReadonly();
    public readonly buildings = this._org.building_list;

    private readonly _disable_3d = settingSignal<boolean>(
        'maps.disable_3d_conversion',
        false,
    );
    /**
     * Whether maps can be converted to 3D, and their 3D views edited. Off
     * when the `app.maps.disable_3d_conversion` setting is on.
     */
    public readonly can_convert_3d = computed(() => !this._disable_3d());
    /**
     * Whether levels can have wayfinding: routes, directions and evacuation
     * routes. On when the `app.explore.wayfinding` setting is on.
     */
    public readonly wayfinding = settingSignal<boolean>(
        'explore.wayfinding',
        false,
    );

    /** File names of upload-backed maps, by map URL, read from each level's map history. */
    private readonly _map_names = signal<ReadonlyMap<string, string>>(
        new Map(),
    );
    private readonly _name_lookups = new Map<string, Promise<void>>();

    /** Levels with a map, filtered by the current options. */
    public readonly rows = computed(() =>
        mapRows(
            this._org.level_list(),
            this._org.building_list(),
            this._options(),
            this._map_names(),
        ),
    );

    constructor() {
        effect(() => {
            for (const row of this.rows()) {
                if (isApiUpload(row.map_id)) this._resolveMapName(row.level);
            }
        });
        // Map Studio tabs open from links and ask this app for its token.
        // Answer for the life of the app, as Studio asks again before expiry
        answerTokenRequests(
            () => new URL(this.studioUrl(), location.href).origin,
        );
    }

    /** Looks up the file name a level's map was saved under; one lookup per map URL. */
    private _resolveMapName(level: BuildingLevel): Promise<void> {
        const url = level.map_id;
        if (!url) return Promise.resolve();
        let lookup = this._name_lookups.get(url);
        if (!lookup) {
            lookup = this._lookUpMapName(level.id, url);
            this._name_lookups.set(url, lookup);
        }
        return lookup;
    }

    private async _lookUpMapName(level_id: string, url: string) {
        const metadata = await showMetadata(level_id, MAP_HISTORY_KEY).catch(
            () => null,
        );
        const entries = Array.isArray(metadata?.details)
            ? (metadata.details as MapHistoryEntry[])
            : [];
        const match = entries.find(
            (entry) => entry.map_id === url && !!entry.file_name,
        );
        if (match?.file_name) {
            const name = match.file_name;
            this._map_names.update((map) => new Map(map).set(url, name));
        }
    }

    public setFilters(options: Partial<MapListOptions>) {
        this._options.update((current) => ({ ...current, ...options }));
    }

    public setSearchString(search: string) {
        this._options.update((current) => ({ ...current, search }));
    }

    public level(id: string): BuildingLevel | undefined {
        return this._org.level_list().find((level) => level.id === id);
    }

    public building(level: BuildingLevel | undefined) {
        return this._org
            .building_list()
            .find((building) => building.id === level?.parent_id);
    }

    public editLevel(level: BuildingLevel) {
        const ref = this._dialog.open<Zone, BuildingLevel, LevelModalComponent>(
            LevelModalComponent,
            { data: level },
        );
        ref.closed.subscribe((data) => {
            if (data) this._org.addZone(data);
        });
    }

    /** Map Studio URL, on the level when one is given. */
    public studioUrl(level_id?: string | null): string {
        return mapStudioUrl(this._settings.get('app.map_studio_url'), level_id);
    }

    /** The level's map as text, the way the viewer fetches it. */
    public async loadMapText(level: BuildingLevel): Promise<string> {
        const details = await getMapDetails(level.map_id);
        return details.raw_data;
    }

    /** Store the picture of the map an AI request carries; answers with the upload id. */
    public uploadMapSnapshot(blob: Blob, name: string): Promise<string> {
        const file = new File([blob], name, { type: blob.type || 'image/png' });
        return this._uploads.uploadFileToCompletion(file);
    }

    /** The map URL the server holds now, to spot a change made elsewhere. */
    public async currentMapId(level_id: string): Promise<string> {
        const zone = await zones.show({ id: level_id }).then(orThrow);
        return zone.map_id || '';
    }

    public protectedIdSources(
        level: BuildingLevel,
    ): Record<string, ProtectedIdSource> {
        return conciergeProtectedIdSources(
            level,
            this._org.organisation.id,
            !!this._settings.get('app.desks.use_assets'),
        );
    }

    /**
     * Upload the map, point the level at it and record the version. The
     * history write never fails the save.
     */
    public async saveLevelMap(
        level: BuildingLevel,
        markup: string,
        summary: string,
    ): Promise<SavedLevelMap> {
        if (isApiUpload(level.map_id)) await this._resolveMapName(level);
        const file_name = mapFileName(
            level,
            level.map_id,
            this._map_names().get(level.map_id),
        );
        const file = new File([markup], file_name, {
            type: 'image/svg+xml',
        });
        const upload_id = await this._uploads.uploadFileToCompletion(file);
        const map_id = `/api/engine/v2/uploads/${encodeURIComponent(upload_id)}/url`;
        const response = await zones
            .update({ id: level.id, body: { map_id } })
            .then(orThrow);
        const zone: Zone = { ...response, map_id };
        this._org.addZone(zone);
        this._map_names.update((map) => new Map(map).set(map_id, file_name));
        await this._recordHistory(level.id, {
            upload_id,
            map_id,
            at: Date.now(),
            by: currentUser()?.email || '',
            summary,
            file_name,
        }).catch((error) =>
            console.warn('Map history was not recorded for', level.id, error),
        );
        return { upload_id, map_id, zone };
    }

    private async _recordHistory(level_id: string, entry: MapHistoryEntry) {
        const existing = await showMetadata(level_id, MAP_HISTORY_KEY).catch(
            () => null,
        );
        await metadata_v7
            .update({
                id: level_id,
                body: {
                    name: MAP_HISTORY_KEY,
                    details: toJsonValue(
                        appendMapHistory(existing?.details, entry),
                    ),
                    description: 'Map versions saved from Concierge',
                },
            })
            .then(orThrow);
    }
}
