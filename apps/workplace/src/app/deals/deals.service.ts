import { Dialog } from '@angular/cdk/dialog';
import {
    computed,
    effect,
    inject,
    Injectable,
    signal,
    untracked,
} from '@angular/core';
import { Deal, jsonList, OrganisationService } from '@placeos/common';
import { metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { DealDetailsModalComponent } from './deal-details-modal.component';

@Injectable({
    providedIn: 'root',
})
export class DealsService {
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    public readonly loading = signal(false);
    /** Whether the last load failed */
    public readonly failed = signal(false);
    public readonly deals = signal<Deal[]>([]);
    private _reload = signal(0);
    /** ID of the active building. A refresh of the building does not change it */
    private _building_id = computed(() => this._org.active_building()?.id);

    constructor() {
        effect((onCleanup) => {
            const bld_id = this._building_id();
            this._reload();
            if (!bld_id) {
                this.deals.set([]);
                this.loading.set(false);
                return;
            }
            // A new building or reload aborts the old request
            const controller = new AbortController();
            onCleanup(() => controller.abort());
            untracked(() => this._load(bld_id, controller.signal));
        });
    }

    /** Load the deals of a building. Ignores the result when `signal` aborts */
    private async _load(bld_id: string, signal: AbortSignal) {
        this.loading.set(true);
        this.failed.set(false);
        let failed = false;
        const { details } = await metadata
            .show({ id: bld_id, name: 'deals-n-offers' }, { signal })
            .then(orThrow)
            // A building without deals has no entry
            .then((data) => data['deals-n-offers'] ?? { details: [] })
            .catch(() => {
                failed = true;
                return { details: [] };
            });
        if (signal.aborted) return;
        this.failed.set(failed);
        this.deals.set(jsonList<Deal>(details));
        this.loading.set(false);
    }

    /** Load the deals of the active building again */
    public reload() {
        this._reload.update((count) => count + 1);
    }

    public viewDeal(deal: Deal) {
        this._dialog.open(DealDetailsModalComponent, { data: deal });
    }
}
