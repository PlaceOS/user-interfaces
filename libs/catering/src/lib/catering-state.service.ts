import {
    Injectable,
    computed,
    effect,
    inject,
    signal,
    untracked,
} from '@angular/core';
import {
    deleteCateringItem,
    queryCateringItems,
    saveCateringItem,
} from '@placeos/assets';
import { metadata as metadata_v7 } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import {
    cateringSettingsFromJson,
    rulesetsFromJson,
} from './catering-metadata';

import {
    AsyncHandler,
    CateringItem,
    OrganisationService,
    SettingsService,
    errorMessage,
    flatten,
    i18n,
    jsonEqual,
    notifyError,
    notifySuccess,
    responseErrorMessage,
    toJsonValue,
    unique,
    user_group_names,
} from '@placeos/common';
import { CateringImportMenuModalComponent } from './catering-import-menu-modal.component';
import {
    CateringItemModalComponent,
    CateringItemModalData,
} from './catering-item-modal.component';
import {
    CateringItemOptionModalComponent,
    CateringItemOptionModalData,
} from './catering-option-modal.component';
import { CateringOption } from './catering.interfaces';
import { ChargeCodeListModalComponent } from './charge-code-list-modal.component';

import { Dialog } from '@angular/cdk/dialog';
import {
    AttachedResourceConfigModalComponent,
    AttachedResourceConfigModalData,
    AttachedResourceRuleset,
} from 'libs/components/src/lib/attached-resource-config-modal.component';
import { AvailableRoomsStateModalComponent } from 'libs/components/src/lib/available-rooms-state-modal.component';
import { openConfirmModal } from 'libs/components/src/lib/confirm-modal.component';

export interface CateringSettings {
    require_notes?: boolean;
    charge_codes?: string[];
    disabled_rooms?: string[];
}

@Injectable({
    providedIn: 'root',
})
export class CateringStateService extends AsyncHandler {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);
    /** Active menu */
    private _menu = signal<CateringItem[]>([]);
    /** Whether the menu for the active building is loading */
    private _loading = signal<boolean>(false);
    /** Currency code for the active building */
    private _currency = signal<string>('USD');

    private _change = signal(0);
    private _settings_data = signal<CateringSettings>({});
    /** Signal for the active menu */
    public readonly menu = this._menu.asReadonly();
    /** Signal for whether the menu for the active building is loading */
    public readonly loading = this._loading.asReadonly();
    /** Signal for the currency code of the active building */
    public readonly currency = this._currency.asReadonly();

    public readonly settings = this._settings_data.asReadonly();

    public readonly charge_codes = computed(
        () => this._settings_data().charge_codes || [],
    );
    public readonly availability = computed(
        () => this._settings_data().disabled_rooms || [],
    );

    public readonly caterers = computed(() => {
        const provider_groups =
            this._settings.get('app.catering_provider_groups') || {};
        const user_groups = user_group_names();
        let provider_list = Object.keys(provider_groups);
        if (!provider_list.length) {
            return unique(this._menu().map((i) => i.caterer)).sort((a, b) =>
                `${a}`.localeCompare(b),
            );
        }
        provider_list = provider_list.filter((caterer) =>
            provider_groups[caterer].find((group) =>
                user_groups.includes(group),
            ),
        );
        provider_list = unique(provider_list);
        provider_list = provider_list.sort((a, b) => `${a}`.localeCompare(b));
        return provider_list;
    });

    public zone = '';

    public get is_editable() {
        return !this.zone || this.zone === this._org.building?.id;
    }

    public get categories() {
        const menu = this._menu();
        return unique(menu.map((i) => i.category));
    }

    public get caterer_list() {
        const menu = this._menu();
        return unique(menu.map((i) => i.caterer));
    }

    /**
     * Building of the menu and settings, and the time of the last change.
     * A refresh of the same building does not load them again
     */
    private readonly _load_params = computed<
        { id: string; currency: string; change: number } | undefined
    >(
        () => {
            const bld = this._org.active_building();
            if (!bld?.id) return undefined;
            return {
                id: bld.id,
                currency: bld.currency,
                change: this._change(),
            };
        },
        { equal: jsonEqual },
    );

    constructor() {
        super();
        // A new building or change aborts the load before it
        effect((on_cleanup) => {
            const params = this._load_params();
            if (!params) return;
            const controller = new AbortController();
            on_cleanup(() => controller.abort());
            untracked(() => {
                this._loadBuilding(
                    params.id,
                    params.currency,
                    controller.signal,
                );
                this._loadSettings(params.id, controller.signal);
            });
        });
    }

    public async addItem(item: CateringItem = new CateringItem()) {
        const ref = this._dialog.open<
            unknown,
            CateringItemModalData,
            CateringItemModalComponent
        >(CateringItemModalComponent, {
            data: {
                item,
                categories: this.categories,
                caterers: this.caterer_list,
            },
        });
        const details = await Promise.race([
            this._doneEvent(ref.componentInstance.event),
            this._closedEvent(ref.closed),
        ]);
        if (details?.reason !== 'done') return;
        saveCateringItem(details.metadata.item, this._org.building.id).then(
            (saved_item) => {
                const menu = this._menu();
                const index = menu.findIndex((itm) => itm.id === item.id);
                if (index >= 0) {
                    menu.splice(index, 1, saved_item);
                } else {
                    menu.push(saved_item);
                }
                this._menu.set([...menu]);
                ref.close();
            },
            () => ref.componentInstance.loading.set(false),
        );
    }

    public updateItem(item: CateringItem) {
        saveCateringItem(item, this._org.building.id).then(
            (saved_item) => {
                const menu = this._menu();
                const index = menu.findIndex((itm) => itm.id === item.id);
                if (index >= 0) menu.splice(index, 1, saved_item);
                else menu.push(saved_item);
                this._menu.set([...menu]);
            },
            () => {
                notifyError(i18n('CATERING.ITEM_SAVE_ERROR'));
            },
        );
    }

    /**
     * Open a copy of an item in the item form.
     * The copy is only saved when the user saves the form.
     */
    public duplicateItem(item: CateringItem) {
        return this.addItem(
            new CateringItem({
                ...item,
                id: '',
                name: i18n('CATERING.ITEM_COPY_NAME', { name: item.name }),
            }),
        );
    }

    /**
     * Allow or stop ordering of items from a zone, after the user confirms.
     * Saves one item at a time and skips items that do not need a change.
     */
    public async setItemsEnabled(
        items: readonly CateringItem[],
        zone: string,
        enabled: boolean,
    ) {
        const changed = items.filter(
            (item) => item.hide_for_zones.includes(zone) === enabled,
        );
        if (!changed.length) return;
        const details = await openConfirmModal(
            {
                title: i18n(
                    enabled
                        ? 'CATERING.MENU_ALLOW_ALL'
                        : 'CATERING.MENU_STOP_ALL',
                ),
                content: i18n('CATERING.MENU_BULK_CONFIRM', {
                    count: changed.length,
                }),
                icon: {
                    type: 'icon',
                    class: 'material-symbols-outlined',
                    content: enabled ? 'check_box' : 'disabled_by_default',
                },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return;
        details.loading(i18n('CATERING.ITEM_SAVING'));
        let failed = 0;
        for (const item of changed) {
            const hide_for_zones = enabled
                ? item.hide_for_zones.filter((id) => id !== zone)
                : [...item.hide_for_zones, zone];
            try {
                const saved = await saveCateringItem(
                    new CateringItem({ ...item, hide_for_zones }),
                    this._org.building.id,
                );
                this._menu.set(
                    this._menu().map((itm) =>
                        itm.id === item.id ? saved : itm,
                    ),
                );
            } catch {
                failed++;
            }
        }
        details.close();
        if (failed) notifyError(i18n('CATERING.ITEM_SAVE_ERROR'));
    }

    public async addOption(
        item: CateringItem,
        option: CateringOption = {} as any,
    ) {
        const types = unique(item.options.map((i) => i.group));
        const ref = this._dialog.open<
            unknown,
            CateringItemOptionModalData,
            CateringItemOptionModalComponent
        >(CateringItemOptionModalComponent, {
            data: {
                parent: item,
                option,
                types,
            },
        });
        const details = await Promise.race([
            this._doneEvent(ref.componentInstance.event),
            this._closedEvent(ref.closed),
        ]);
        if (details?.reason !== 'done') return;
        saveCateringItem(details.metadata.item, this._org.building.id).then(
            (saved_item) => {
                const menu = this._menu();
                const index = menu.findIndex((itm) => itm.id === item.id);
                if (index >= 0) {
                    menu.splice(index, 1, saved_item);
                } else {
                    menu.push(saved_item);
                }
                this._menu.set([...menu]);
                ref.close();
            },
            () => ref.componentInstance.loading.set(false),
        );
    }

    public async deleteItem(item: CateringItem) {
        const details = await openConfirmModal(
            {
                title: i18n('CATERING.ITEM_REMOVE'),
                content: i18n('CATERING.ITEM_REMOVE_MSG', { name: item.name }),
                icon: {
                    type: 'icon',
                    class: 'material-symbols-outlined',
                    content: 'delete',
                },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return;
        details.loading(i18n('CATERING.ITEM_REMOVE_LOADING'));
        deleteCateringItem(item.id).then(
            () => {
                const menu = this._menu().filter((itm) => item.id !== itm.id);
                this._menu.set([...menu]);
                notifySuccess(i18n('CATERING.ITEM_REMOVE_SUCCESS'));
                details.close();
            },
            (e) => {
                notifyError(i18n('CATERING.ITEM_REMOVE_ERROR', { error: e }));
                details.loading('');
            },
        );
    }

    public async deleteOption(item: CateringItem, option: CateringOption) {
        const details = await openConfirmModal(
            {
                title: i18n('CATERING.ITEM_OPTION_REMOVE'),
                content: i18n('CATERING.ITEM_OPTION_REMOVE', {
                    name: option.name,
                    item: item.name,
                }),
                icon: {
                    type: 'icon',
                    class: 'material-symbols-outlined',
                    content: 'delete',
                },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return;
        details.loading(i18n('CATERING.ITEM_OPTION_REMOVE_LOADING'));
        const updated_item = new CateringItem({
            ...item,
            options: item.options.filter((opt) => opt.id !== option.id),
        });
        saveCateringItem(updated_item, this._org.building.id).then(
            (saved_item) => {
                const menu = this._menu();
                const index = menu.findIndex((itm) => itm.id === item.id);
                if (index >= 0) menu.splice(index, 1, saved_item);
                else menu.push(saved_item);
                this._menu.set([...menu]);
                notifySuccess(
                    i18n('CATERING.ITEM_OPTION_REMOVE_SUCCESS', {
                        item: item.name,
                    }),
                );
                details.close();
            },
            (e) => {
                notifyError(
                    i18n('CATERING.ITEM_OPTION_REMOVE_ERROR', {
                        item: item.name,
                        error: e,
                    }),
                );
                details.loading('');
            },
        );
    }

    public async editConfig() {
        const config = await this.getCateringConfig(
            this._org.building.id,
        ).catch((error: unknown) => {
            notifyError(
                `Failed to load the catering rules. ${errorMessage(error)}`,
            );
            return null;
        });
        if (!config) return;
        const { require_notes } = this.settings();
        const menu = this._menu();
        const types = unique(flatten(menu.map((i) => [i.category, ...i.tags])));
        const ref = this._dialog.open<
            unknown,
            AttachedResourceConfigModalData,
            AttachedResourceConfigModalComponent
        >(AttachedResourceConfigModalComponent, {
            data: {
                config,
                types,
                require_notes,
                saveNotes: (b) => this.saveSettings({ require_notes: b }),
            },
        });
        // Save on each Save click. After a failed save the user can try again.
        const sub = ref.componentInstance.event.subscribe((details) => {
            if (details?.reason !== 'done') return;
            this.updateConfig(this._org.building.id, details.metadata).then(
                () => ref.close(),
                () => ref.componentInstance.loading.set(false),
            );
        });
        ref.closed.subscribe(() => sub.unsubscribe());
    }

    public async importMenu() {
        const ref = this._dialog.open(CateringImportMenuModalComponent);
        const details = await Promise.race([
            this._doneEvent(ref.componentInstance.event),
            this._closedEvent(ref.closed),
        ]);
        if (details?.reason !== 'done') return;
        ref.componentInstance.loading.set(i18n('CATERING.MENU_IMPORT_LOADING'));
        const bld = this._org.building;
        const menu = this._menu();
        const updated_menu = unique(details.metadata.concat(menu), 'id');
        const saved_menu = await Promise.all(
            updated_menu.map((item) => saveCateringItem(item, bld.id)),
        ).catch((_) => {
            notifyError(i18n('CATERING.MENU_IMPORT_ERROR'));
            ref.close();
            throw _;
        });
        this._menu.set(saved_menu);
        notifySuccess(
            i18n('CATERING.MENU_IMPORT_SUCCESS', {
                count: details.metadata.length,
            }),
        );
        ref.close();
    }

    /**
     * Open the room availability modal. Each change the user makes saves
     * the rooms that cannot order catering to the catering settings.
     */
    public setRoomAvailability() {
        const ref = this._dialog.open(AvailableRoomsStateModalComponent, {
            data: {
                type: 'Catering',
                disabled_rooms: this.availability(),
            },
        });
        this.subscription(
            'room-availability',
            ref.componentInstance.change.subscribe(async (list) => {
                try {
                    await this.saveSettings({ disabled_rooms: list });
                    notifySuccess('Room availability settings saved');
                } catch (e) {
                    // Show the saved state again
                    ref.componentInstance.disabled_rooms.set(
                        this.availability(),
                    );
                    const detail =
                        (await responseErrorMessage(e)) || 'Unknown error';
                    notifyError(`Failed to save room availability. ${detail}`);
                } finally {
                    ref.componentInstance.loading.set(false);
                }
            }),
        );
    }

    /** Open the modal that edits the charge codes of the building */
    public setChargeCodes() {
        this._dialog.open(ChargeCodeListModalComponent);
    }

    public async saveSettings(settings: CateringSettings) {
        const old_settings = this.settings();
        const result = await metadata_v7
            .update({
                id: this._org.building.id,
                body: {
                    name: 'catering-settings',
                    details: toJsonValue({ ...old_settings, ...settings }),
                    description: `Catering settings for ${this._org.building.id}`,
                },
            })
            .then(orThrow);
        this._change.set(Date.now());
        return result;
    }

    public async getCateringConfig(
        zone_id: string = this._org.building.id,
    ): Promise<AttachedResourceRuleset[]> {
        const data = await metadata_v7
            .show({ id: zone_id, name: 'catering_config' })
            .then(orThrow);
        const details = data['catering_config']?.details;
        // Text that is not JSON. A save of the editor would replace it.
        if (typeof details === 'string') {
            throw new Error('The catering rules are not valid JSON.');
        }
        return rulesetsFromJson(details);
    }

    private updateConfig(zone_id: string, config: AttachedResourceRuleset[]) {
        return metadata_v7
            .update({
                id: zone_id,
                body: {
                    name: 'catering_config',
                    details: toJsonValue(config),
                    description: `Catering menu config for ${zone_id}`,
                },
            })
            .then(orThrow);
    }

    private async _loadBuilding(
        building_id: string,
        currency: string,
        signal: AbortSignal,
    ) {
        this._loading.set(true);
        this._menu.set([]);
        const menu = await queryCateringItems(building_id, { signal }).catch(
            () => [],
        );
        if (signal.aborted) return;
        this._currency.set(
            this._settings.get('app.currency') || currency || 'USD',
        );
        this._loading.set(false);
        this.timeout('loaded', () => this._menu.set(menu), 1000);
    }

    private async _loadSettings(building_id: string, signal: AbortSignal) {
        const metadata = await metadata_v7
            .show({ id: building_id, name: 'catering-settings' }, { signal })
            .then(orThrow)
            .then((data) => data['catering-settings'])
            .catch(() => null);
        if (signal.aborted) return;
        const settings = cateringSettingsFromJson(metadata?.details);
        this._settings_data.set(settings);
        this._settings.post(
            'require_catering_notes',
            !!settings?.require_notes,
        );
    }

    private _doneEvent(event: { subscribe: (_: any) => unknown }) {
        return new Promise<any>((resolve) => {
            let sub: any;
            sub = event.subscribe((details) => {
                if (details?.reason !== 'done') return;
                sub?.unsubscribe?.();
                resolve(details);
            });
        });
    }

    private _closedEvent(event: { subscribe: (_: unknown) => unknown }) {
        return new Promise<null>((resolve) => {
            let sub: any;
            sub = event.subscribe(() => {
                sub?.unsubscribe?.();
                setTimeout(() => resolve(null));
            });
        });
    }
}
