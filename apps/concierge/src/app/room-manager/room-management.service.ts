import { Dialog, DialogRef } from '@angular/cdk/dialog';
import {
    computed,
    inject,
    Injectable,
    resource,
    Signal,
    signal,
} from '@angular/core';
import {
    jsonEqual,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import { type System, systems } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { showMetadata } from '../metadata';
import { queryAllPages } from '../query-all-pages';
import { RoomAlertModalComponent } from './room-alert-modal.component';
import { RoomBookingHistoryModalComponent } from './room-booking-history-modal.component';
import { RoomModalComponent } from './room-modal.component';

export interface RoomListOptions {
    zones?: string[];
    search?: string;
}

@Injectable({
    providedIn: 'root',
})
export class RoomManagementService {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);

    private _options = signal<RoomListOptions>({});
    private _change = signal(0);

    public readonly options = this._options.asReadonly();

    /** Alerts of the organisation. A building change does not change them. */
    private readonly _room_alerts = resource({
        params: () => ({ change: this._change() }),
        loader: async ({ abortSignal }) => {
            const metadata = await showMetadata(
                this._org.organisation.id,
                'room_alerts',
                { signal: abortSignal },
            ).catch(() => ({ details: {} }) as any);
            return (metadata.details as Record<string, [string, string]>) || {};
        },
    });
    public readonly room_alerts = computed<Record<string, [string, string]>>(
        () => this._room_alerts.value() ?? {},
    );

    /** Building and region ids. Changes only when an id changes. */
    private readonly _zone_ids = computed(
        () => ({
            building: this._org.active_building()?.id,
            region: this._org.active_region()?.id,
        }),
        { equal: jsonEqual },
    );

    private readonly _load_error = signal(false);
    /** Whether the latest load of rooms failed */
    public readonly load_error = this._load_error.asReadonly();

    private readonly _room_list = resource({
        params: () => {
            const alerts = this._room_alerts.value();
            return alerts
                ? { ...this._zone_ids(), change: this._change(), alerts }
                : undefined;
        },
        defaultValue: [] as System[],
        loader: async ({ params, abortSignal }) => {
            if (!params?.building) return [];
            const zone_id =
                (this._settings.get('app.use_region') ? params.region : '') ||
                params.building;
            let failed = false;
            const list: any[] = await queryAllPages(
                systems
                    .query(
                        { zone_id: [zone_id], limit: 200 },
                        { signal: abortSignal },
                    )
                    .then(orThrowPage),
            ).catch(() => {
                failed = true;
                return [];
            });
            if (abortSignal.aborted) return [];
            this._load_error.set(failed);
            const alerts = params.alerts;
            for (const id in alerts) {
                const [status, message] = alerts[id];
                const item = list.find((_) => _.id === id);
                if (!item) continue;
                item.alert = { status, message };
            }
            return list
                .filter((_) => this._org.levelWithID(_.zones as any))
                .sort((a, b) => a.name.localeCompare(b.name));
        },
    });
    public readonly room_list: Signal<System[]> = this._room_list.value;

    public readonly filtered_rooms = computed(() => {
        let list = this._room_list.value();
        const options = this._options();
        if (options.zones?.length) {
            list = list.filter((_) =>
                options.zones.find((z) => _.zones.includes(z)),
            );
        }
        if (options.search) {
            list = list.filter((_) =>
                _.name.toLowerCase().includes(options.search.toLowerCase()),
            );
        }
        return list;
    });

    /** Load the list of rooms again */
    public reload() {
        this._room_list.reload();
    }

    public setFilters(options: Partial<RoomListOptions>) {
        this._options.update((current) => ({ ...current, ...options }));
    }

    public setSearchString(search: string) {
        this._options.update((current) => ({ ...current, search }));
    }

    public editRoom(room: Partial<System> = {}) {
        this._refreshAfterSave(
            this._dialog.open(RoomModalComponent, { data: { room } }),
        );
    }

    public setRoomAlert(room: System) {
        if (!room) return;
        this._refreshAfterSave(
            this._dialog.open(RoomAlertModalComponent, { data: { room } }),
        );
    }

    public viewBookingHistory(room: System) {
        if (!room) return;
        this._dialog.open(RoomBookingHistoryModalComponent, {
            data: { room },
            panelClass: 'fullscreen-dialog',
            maxWidth: '100vw',
            maxHeight: '100vh',
            width: '100vw',
            height: '100vh',
        });
    }

    /** Load room alerts and rooms again after the dialog closes with a result. */
    private _refreshAfterSave(ref: DialogRef<unknown, unknown>) {
        ref.closed.subscribe((data) => {
            if (data) setTimeout(() => this._change.update((c) => c + 1), 300);
        });
    }
}
