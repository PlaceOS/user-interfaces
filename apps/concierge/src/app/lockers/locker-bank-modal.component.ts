import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    effect,
    EventEmitter,
    inject,
    Output,
    signal,
} from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { LockerBank } from '@placeos/bookings';
import {
    DialogEvent,
    OrganisationService,
    SettingsService,
    unique,
} from '@placeos/common';
import {
    BuildingPipe,
    ChipListComponent,
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { CounterComponent } from '@placeos/form-fields';

@Component({
    selector: 'locker-bank-modal',
    template: `
        <div class="w-lg">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
            >
                <h2 class="px-2 text-xl font-medium">
                    {{
                        (id
                            ? 'APP.CONCIERGE.LOCKERS_BANK_EDIT'
                            : 'APP.CONCIERGE.LOCKERS_BANK_NEW'
                        ) | translate
                    }}
                </h2>
                @if (!loading()) {
                    <button
                        icon
                        ripple
                        appDialogClose
                        [aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            @if (!loading()) {
                <main class="flex max-h-[65vh] flex-col overflow-auto p-4">
                    <label
                        for="locker-bank-modal-name"
                        id="locker-bank-modal-name-label"
                        >{{ 'RESOURCE.LEVEL' | translate }}</label
                    >
                    <app-form-field class="w-full">
                        <app-select
                            aria-labelledby="locker-bank-modal-name-label"
                            [formField]="form.level_id"
                            (selectionChange)="
                                model.update((m) => ({
                                    ...m,
                                    zones: [$event.value],
                                }))
                            "
                        >
                            @for (level of levels(); track level) {
                                <app-option [value]="level.id">
                                    <div class="flex flex-col-reverse">
                                        @if (use_region) {
                                            <div class="text-xs opacity-70">
                                                {{
                                                    (level.parent_id | building)
                                                        ?.display_name
                                                }}
                                                <span class="opacity-0">
                                                    -
                                                </span>
                                            </div>
                                        }
                                        <div>
                                            {{
                                                level.display_name || level.name
                                            }}
                                        </div>
                                    </div>
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                    <div class="flex space-x-4">
                        <div class="flex flex-1 flex-col">
                            <label for="locker-bank-modal-name-2">{{
                                'FORM.NAME' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="locker-bank-modal-name-2"
                                    [formField]="form.name"
                                    [placeholder]="'FORM.NAME' | translate"
                                />
                                <div error>
                                    {{ 'FORM.NAME_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                        <div class="flex flex-1 flex-col">
                            <label for="locker-bank-modal-map-id">{{
                                'EXPLORE.MAP_ID' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="locker-bank-modal-map-id"
                                    [formField]="form.map_id"
                                    [placeholder]="'EXPLORE.MAP_ID' | translate"
                                />
                                <div error>
                                    {{ 'EXPLORE.MAP_ID_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    </div>
                    <label for="locker-bank-modal-row">{{
                        'COMMON.HEIGHT' | translate
                    }}</label>
                    <a-counter
                        input_id="locker-bank-modal-row"
                        [formField]="form.height"
                        class="mb-4"
                        [min]="1"
                        [max]="16"
                        [render_fn]="render_fn"
                    ></a-counter>
                    <label for="locker-bank-modal-notes">{{
                        'FORM.NOTES' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="locker-bank-modal-notes"
                            [placeholder]="'FORM.NOTES' | translate"
                            [formField]="form.notes"
                        ></textarea>
                    </app-form-field>
                    <label for="locker-bank-modal-tags">
                        {{ 'COMMON.TAGS' | translate }}
                    </label>
                    <app-form-field class="w-full">
                        <app-chip-list
                            inputId="locker-bank-modal-tags"
                            placeholder="Tags..."
                            [separators]="separators"
                            [formField]="form.tags"
                        />
                    </app-form-field>
                </main>
            } @else {
                <main
                    class="flex flex-col items-center justify-center space-y-2 p-8"
                >
                    <app-spinner diameter="32"></app-spinner>
                    <p>{{ 'APP.CONCIERGE.LOCKERS_BANK_SAVING' | translate }}</p>
                </main>
            }
            <footer
                class="border-base-300 flex items-center justify-end space-x-2 border-t px-4 py-2"
            >
                <button btn ripple class="w-32" (click)="postForm()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        </div>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        IconComponent,
        DialogCloseDirective,
        SpinnerComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        ChipListComponent,
        CounterComponent,
        FormField,
        BuildingPipe,
    ],
})
export class LockerBankModalComponent {
    private _data = inject<LockerBank>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, LockerBankModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    @Output() public readonly event = new EventEmitter<DialogEvent>();
    public readonly loading = signal(false);

    public get use_region() {
        return !!this._settings.get('app.use_region');
    }
    public readonly render_fn = (v) => `${v}u`;
    /** Keys that add the typed text as a tag */
    public readonly separators = ['Enter', ',', ' '];

    public readonly model = signal({
        id: '',
        level_id: '',
        name: '',
        map_id: '',
        notes: '',
        height: 3,
        zones: [] as string[],
        tags: [] as string[],
    });
    public readonly form = form(this.model, (p) => {
        required(p.level_id);
        required(p.name);
        required(p.map_id);
    });

    /** List of available locker levels for the current building */
    public readonly levels = computed(() => {
        const all = this._org.level_list();
        if (this._settings.get('app.use_region')) {
            const blds = this._org.buildingsForRegion();
            const bld_ids = blds.map((bld) => bld.id);
            return all.filter((lvl) => bld_ids.includes(lvl.parent_id));
        }
        return all.filter((lvl) => lvl.parent_id === this._org.building.id);
    });

    public get id() {
        return this._data?.id || '';
    }

    constructor() {
        effect(() => {
            const list = this.levels();
            if (!this.model().level_id && list.length) {
                this.model.update((m) => ({
                    ...m,
                    level_id: list[0].id,
                    zones: [list[0].id],
                }));
            }
        });
        const data = this._data as any;
        if (data) {
            this.model.update((m) => ({
                ...m,
                id: data.id ?? m.id,
                level_id:
                    data.level_id ||
                    this._levelFromZones(data.zones) ||
                    m.level_id,
                name: data.name ?? m.name,
                map_id: data.map_id ?? m.map_id,
                notes: data.notes ?? m.notes,
                height: data.height ?? m.height,
                zones: data.zones ?? m.zones,
                tags: data.tags ?? m.tags,
            }));
        }
    }

    public postForm() {
        this.form().markAsTouched();
        if (!this.form().valid()) return;
        this.loading.set(true);
        const value = { ...this.model() };
        // The level may not be loaded (e.g. a bank saved on a building), and
        // there may be no region, so do not assume either exists.
        const level = this._org.levelWithID([value.level_id]);
        value.zones = unique(
            [
                level?.id || value.level_id,
                this._org.organisation.id,
                this._org.region?.id,
                level?.parent_id || this._org.building?.id,
            ].filter((_) => _),
        );
        this._dialog_ref.disableClose = true;
        this.event.emit({ reason: 'done', metadata: value });
    }

    private _levelFromZones(zones: string[] = []) {
        return zones.find((zone) => this._org.levelWithID([zone])?.id) || '';
    }
}
