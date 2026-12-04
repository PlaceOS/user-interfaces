import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import { systems as systems_v7 } from '@placeos/ts-client';
import { orThrow, orThrowPage } from '@placeos/ts-client/compat';

import { OrganisationService } from '@placeos/common';

import {
    flatten,
    loggableError,
    SettingsService,
    Space,
    unique,
} from '@placeos/common';
import { SpacePipe } from './space.pipe';

let SPACE_PIPE: SpacePipe;

@Injectable({
    providedIn: 'root',
})
export class SpacesService {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    /** Subject to store list of spaces */
    private _all_spaces = signal<Space[]>([]);
    /** Subject which stores the initialised state of the object */
    protected readonly _initialised = signal<boolean>(false);
    /** Signal of the initialised state of the object */
    public readonly initialised = this._initialised.asReadonly();
    /** Signal of all spaces */
    public readonly all_spaces = this._all_spaces.asReadonly();
    /** Signal for list of spaces */
    public readonly list = computed(() =>
        this._all_spaces().filter((space) => space.map_id),
    );
    private readonly _spaces_by_id = computed(
        () =>
            new Map(
                this.list().map((space): [string, Space] => [space.id, space]),
            ),
    );
    private readonly _spaces_by_email = computed(
        () =>
            new Map(
                this.list()
                    .filter(({ email }) => !!email)
                    .map((space): [string, Space] => [space.email, space]),
            ),
    );
    /** List of available features */
    public readonly features = computed(() =>
        unique(
            flatten(this.list().map((i) => i.features.filter((_) => _.trim()))),
        ),
    );
    /** Default predicate for filter method */
    protected _compare = (space: Space) =>
        space.zones.includes(this._org.building.id);

    /** List of available spaces */
    public get space_list(): Space[] {
        return this.list();
    }

    /**
     * ID of the organisation zone to load spaces for, after the org data
     * initialises. `undefined` while it is not ready.
     */
    private readonly _org_zone = computed(() =>
        this._org.initialised() ? this._org.organisation?.id || '' : undefined,
    );

    constructor() {
        SPACE_PIPE = new SpacePipe();
        if (!SPACE_PIPE.org) SPACE_PIPE.org = this._org;
        // Only the org zone starts a load. Settings are read untracked, so a
        // settings change does not send the request again.
        effect((onCleanup) => {
            const zone_id = this._org_zone();
            if (zone_id === undefined) return;
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() => this._init(zone_id, controller.signal));
        });
    }

    private _init(zone_id: string, signal: AbortSignal) {
        if (!this._settings.get('app.prevent_space_init')) {
            this.loadSpaces(zone_id, signal);
        } else this._initialised.set(true);
    }

    /**
     * Get a filtered list of the available spaces
     * @param predicate Predicate for filtering spaces
     */
    public filter(predicate: (_: Space) => boolean = this._compare) {
        return this.space_list.filter((_) => predicate(_));
    }

    public async loadSpace(space_id: string) {
        const system = await systems_v7
            .show({ sys_id: space_id })
            .then(orThrow);
        const space = new Space({
            ...(system as any),
            level: this._org.levelWithID([...system.zones]),
        });
        SPACE_PIPE.updateSpaceList([space]);
    }

    /**
     * Find space with given id/email
     * @param space_id ID/Email address associated with the space
     */
    public find(space_id: string) {
        return (
            this._spaces_by_id().get(space_id) ||
            this._spaces_by_email().get(space_id)
        );
    }

    /**
     * Load all spaces in the organisation zone `zone_id`. Runs from an
     * effect, so a failed request is logged here. The previous space list
     * stays in use. An aborted load changes nothing.
     */
    private async loadSpaces(
        zone_id: string,
        signal: AbortSignal,
    ): Promise<void> {
        const response = await systems_v7
            .query(
                { zone_id: zone_id ? [zone_id] : undefined, limit: 5000 },
                { signal },
            )
            .then(orThrowPage)
            .catch((error: unknown) => {
                if (!signal.aborted) {
                    console.warn(
                        'Failed to load spaces.',
                        loggableError(error),
                    );
                }
                return null;
            });
        if (!response || signal.aborted) return;
        const systems = response.data;
        const space_list = systems.map(
            (sys) =>
                new Space({
                    ...(sys as any),
                    level: this._org.levelWithID([...sys.zones]),
                }),
        );
        this._all_spaces.set(space_list);
        // Remove spaces without a map ID
        SPACE_PIPE.updateSpaceList(this.space_list);
        this._initialised.set(true);
    }
}
