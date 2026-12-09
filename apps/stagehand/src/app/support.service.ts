import { effect, inject, Injectable, signal, untracked } from '@angular/core';
import { OrganisationService } from '@placeos/common';
import { systems } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { inGroupScope } from './support-groups';
import { SupportGroupsService } from './support-groups.service';

/** A camera of a system, with the name to show for it */
export interface CameraFeed {
    /** Empty for a feed from the older `camera_snapshot_urls` */
    name: string;
    url: string;
}

/**
 * Camera feeds of a system. Reads `camera_feeds`, or `camera_snapshot_urls`
 * as unnamed feeds when no entry of `camera_feeds` has a URL.
 */
export function cameraFeeds(space: {
    camera_feeds?: Partial<CameraFeed>[] | null;
    camera_snapshot_urls?: string[] | null;
}): CameraFeed[] {
    const feeds = (space.camera_feeds || [])
        .filter((feed) => !!feed?.url)
        .map((feed) => ({ name: (feed.name || '').trim(), url: feed.url! }));
    if (feeds.length) return feeds;
    return (space.camera_snapshot_urls || [])
        .filter((url) => !!url)
        .map((url) => ({ name: '', url }));
}

@Injectable({
    providedIn: 'root',
})
export class SupportService {
    private _org = inject(OrganisationService);
    private _groups = inject(SupportGroupsService);
    /** Counts loads, so a slower earlier one can't overwrite a later one */
    private _load_count = 0;

    public readonly space_list = signal<any[]>([]);
    /** True until the selected group's systems have loaded */
    public readonly loading = signal(true);

    constructor() {
        // Systems of the selected group, loaded again when it changes. A
        // change cancels the load of the previous group.
        effect((onCleanup) => {
            const scope = this._groups.scope();
            const group_id = this._groups.group_id();
            if (!this._groups.scope_ready()) {
                // drop a load still running for the previous group
                this._load_count++;
                return this.loading.set(true);
            }
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() =>
                this._loadSpaces(group_id, scope, controller.signal),
            );
        });
    }

    private async _loadSpaces(
        group_id: string,
        scope: ReturnType<SupportGroupsService['scope']>,
        signal: AbortSignal,
    ) {
        const load = ++this._load_count;
        this.space_list.set([]);
        // a user who is in no group sees no systems
        if (scope && !scope.reachable.size) return this.loading.set(false);
        this.loading.set(true);
        await this._org.waitUntilInitialised();
        if (signal.aborted) return;
        const response = await systems
            .query(
                {
                    ...(group_id
                        ? { group_id }
                        : { zone_id: [this._org.organisation.id] }),
                    limit: 5000,
                },
                { signal },
            )
            .then(orThrowPage)
            .catch(() => ({ data: [] as any[] }));
        if (load !== this._load_count) return;
        this.space_list.set(
            response.data
                .filter((s) => inGroupScope(s.zones || [], scope))
                .filter(
                    (s) =>
                        s.support_url ||
                        s.camera_url ||
                        s.timetable_url ||
                        cameraFeeds(s).length,
                )
                .map((space) => ({
                    ...space,
                    camera_feeds: cameraFeeds(space),
                })),
        );
        this.loading.set(false);
    }
}
