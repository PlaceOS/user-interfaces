import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import {
    currentUser,
    jsonEqual,
    OrganisationService,
    SettingsService,
    unique,
} from '@placeos/common';
import { queryEventsOrThrow } from '@placeos/events';
import { systems } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { endOfDay, getUnixTime, startOfDay } from 'date-fns';

export interface GroupEventOptions {
    date: number;
    end?: number;
}

/** Inputs of the group events request. `reload` changes on each reload */
interface GroupEventQuery {
    calendar: string | undefined;
    period_start: number;
    period_end: number;
    reload: number;
}

export interface GroupEventFilters {
    categories: string[];
    tags: string[];
}

@Injectable({
    providedIn: 'root',
})
export class GroupEventsStateService {
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    private _options = signal<GroupEventOptions>({
        date: Date.now(),
    });
    private _filters = signal<GroupEventFilters>({
        categories: [],
        tags: [],
    });
    private _tag_list = signal<string[]>([]);
    private _events = signal<any[]>([]);
    private _loading = signal(false);
    private _failed = signal(false);

    public get calendar() {
        return this._settings.get<string | undefined>(
            'app.group_events_calendar',
        );
    }

    public readonly filters = this._filters.asReadonly();
    public readonly tags = this._tag_list.asReadonly();
    public readonly events = this._events.asReadonly();
    public readonly loading = this._loading.asReadonly();
    /** Whether the last load failed */
    public readonly failed = this._failed.asReadonly();
    public readonly filtered_events = computed(() => {
        const tag_list = this._filters().tags.map((_) => _.toLowerCase());
        return this._events().filter((event) => {
            const event_tags = (event.extension_data.tags || []).map((_) =>
                _.toLowerCase(),
            );
            return (
                tag_list.every((tag) => event_tags.includes(tag)) &&
                event.date_end > Date.now()
            );
        });
    });
    public readonly options = this._options.asReadonly();

    /** Number of reloads, so that a reload makes a new query */
    private _reload = signal(0);
    /**
     * Inputs of the events request. Undefined when there is no building.
     * A change to an unrelated setting does not make a new value.
     */
    private _query = computed<GroupEventQuery | undefined>(
        () => {
            const reload = this._reload();
            if (!this._org.active_building()) return undefined;
            const options = this._options();
            return {
                calendar: this.calendar,
                period_start: getUnixTime(startOfDay(options.date)),
                period_end: getUnixTime(
                    endOfDay(options.end || options.date || Date.now()),
                ),
                reload,
            };
        },
        { equal: jsonEqual },
    );

    constructor() {
        effect((onCleanup) => {
            const query = this._query();
            if (!query) {
                this._events.set([]);
                this._loading.set(false);
                return;
            }
            // A new period or reload aborts the old requests
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() => this._load(query, controller.signal));
        });
    }

    /** Load the group events of the period. Ignores the result when `signal` aborts */
    private async _load(
        { calendar, period_start, period_end }: GroupEventQuery,
        signal: AbortSignal,
    ) {
        this._loading.set(true);
        this._failed.set(false);
        let failed = false;
        const onError = () => {
            failed = true;
            return null;
        };
        // ts-client 7 refuses a string for `in`, so send a list
        const sys = calendar
            ? await systems
                  .findByEmail({ in: [calendar] }, { signal })
                  .then(orThrowPage)
                  .then((r) => r.data?.[0])
                  .catch(onError)
            : null;
        const list = sys
            ? await queryEventsOrThrow(
                  { period_start, period_end, system_ids: sys.id },
                  { signal },
              ).catch(onError)
            : null;
        if (signal.aborted) return;
        this._loading.set(false);
        this._failed.set(failed);
        // Private (draft) events show only to their creator or host.
        // Do not use `mailbox`: Staff API sets it to the viewer's email.
        const events = (list || [])
            .filter(
                (_) =>
                    (_.permission !== 'private' ||
                        currentUser()?.email === _.creator ||
                        currentUser()?.email === _.host) &&
                    _.extension_data.shared_event,
            )
            .sort((a, b) => a.date - b.date);
        this._events.set(events);
        const tags = events
            .map((event) => event.extension_data.tags || [])
            .flat();
        this._tag_list.set(unique(tags));
    }

    /** Load the events of the selected period again */
    public reload() {
        this._reload.update((count) => count + 1);
    }

    public setOptions(options: Partial<GroupEventOptions>) {
        this._options.update((old_options) => ({ ...old_options, ...options }));
    }

    public setFilters(filters: Partial<GroupEventFilters>) {
        this._filters.update((old_filters) => ({ ...old_filters, ...filters }));
    }
}
