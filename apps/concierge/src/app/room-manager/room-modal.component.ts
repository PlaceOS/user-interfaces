import { Component, Injector, OnInit, inject, signal } from '@angular/core';
import { metadata, systems } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { DIALOG_DATA, Dialog, DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { FormField, form } from '@angular/forms/signals';
import {
    AsyncHandler,
    OrganisationService,
    Space,
    getInvalidSignalFields,
    getItemWithKeys,
    i18n,
    notifyError,
    notifyWarn,
    patchSignalModel,
    unique,
} from '@placeos/common';
import {
    ChipListComponent,
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { generateSystemsFormFields } from '@placeos/events';
import {
    CounterComponent,
    DurationFieldComponent,
    ImageListFieldComponent,
} from '@placeos/form-fields';
import { jsonRecord, showMetadata, toJsonValue } from '../metadata';
import { errorText } from '../ui/modal-actions';
import { SelectMapItemModalComponent } from '../ui/select-map-item-modal.component';
import { TimezoneFieldComponent } from '../ui/timezone-field.component';

@Component({
    selector: 'room-form-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.ROOMS_EDIT'
                    : 'APP.CONCIERGE.ROOMS_NEW'
                ) | translate
            "
            [loading]="
                loading() ? ('APP.CONCIERGE.ROOMS_SAVING' | translate) : ''
            "
            (confirm)="save()"
        >
            <form system>
                @if (is_new) {
                    <div class="flex flex-col">
                        <label
                            for="room-modal-zone"
                            [class.error]="
                                form.zone().invalid() && form.zone().touched()
                            "
                            id="room-modal-zone-label"
                        >
                            {{ 'RESOURCE.LEVEL' | translate }}<span>*</span>
                        </label>
                        <app-form-field>
                            <app-select
                                aria-labelledby="room-modal-zone-label"
                                [formField]="form.zone"
                                [placeholder]="
                                    'APP.CONCIERGE.ROOMS_SELECT_LEVEL'
                                        | translate
                                "
                            >
                                @for (level of levels(); track level) {
                                    <app-option [value]="level.id">
                                        {{ level.display_name || level.name }}
                                    </app-option>
                                }
                            </app-select>
                            <div error>
                                {{
                                    'APP.CONCIERGE.ROOMS_LEVEL_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                }
                <div class="flex space-x-2">
                    @if (form.name) {
                        <div class="flex flex-1 flex-col">
                            <label
                                for="room-modal-system-name"
                                [class.error]="
                                    form.name().invalid() &&
                                    form.name().touched()
                                "
                            >
                                {{ 'FORM.NAME' | translate }}<span>*</span>
                            </label>
                            <app-form-field>
                                <input
                                    id="room-modal-system-name"
                                    [placeholder]="'FORM.NAME' | translate"
                                    [formField]="form.name"
                                />
                                @if (form.name().invalid()) {
                                    <div error>
                                        {{ 'FORM.NAME_REQUIRED' | translate }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                    @if (form.email) {
                        <div class="flex flex-1 flex-col">
                            <label
                                for="room-modal-system-email"
                                [class.error]="
                                    form.email().invalid() &&
                                    form.email().touched()
                                "
                            >
                                {{ 'FORM.EMAIL' | translate }}
                            </label>
                            <app-form-field>
                                <input
                                    id="room-modal-system-email"
                                    [placeholder]="'FORM.EMAIL' | translate"
                                    [formField]="form.email"
                                />
                                @if (form.email().invalid()) {
                                    <div error>
                                        {{ 'FORM.EMAIL_REQUIRED' | translate }}
                                    </div>
                                }
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="flex space-x-2">
                    @if (form.display_name) {
                        <div class="flex flex-1 flex-col">
                            <label for="room-modal-display-name">{{
                                'FORM.DISPLAY_NAME' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="room-modal-display-name"
                                    [placeholder]="
                                        'FORM.DISPLAY_NAME' | translate
                                    "
                                    [formField]="form.display_name"
                                />
                            </app-form-field>
                        </div>
                    }
                    @if (form.display_name) {
                        <div class="flex flex-1 flex-col">
                            <label for="room-modal-code-name">{{
                                'COMMON.CODE' | translate
                            }}</label>
                            <app-form-field>
                                <input
                                    id="room-modal-code-name"
                                    [placeholder]="'COMMON.CODE' | translate"
                                    [formField]="form.code"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="flex space-x-2">
                    <div class="flex flex-1 flex-col space-y-2">
                        <label
                            for="room-modal-setup"
                            class="flex items-center"
                            id="room-modal-setup-label"
                        >
                            {{
                                'APP.CONCIERGE.ROOMS_DEFAULT_SETUP' | translate
                            }}
                            <icon
                                class="ml-2 text-base"
                                [appTooltip]="
                                    'APP.CONCIERGE.ROOMS_SETUP_INFO' | translate
                                "
                            >
                                info
                            </icon>
                        </label>
                        <a-duration-field
                            role="group"
                            aria-labelledby="room-modal-setup-label"
                            [formField]="settings_form.setup"
                            [min]="0"
                        ></a-duration-field>
                    </div>
                    <div class="flex flex-1 flex-col space-y-2">
                        <label
                            for="room-modal-breakdown"
                            class="flex items-center"
                            id="room-modal-breakdown-label"
                        >
                            {{
                                'APP.CONCIERGE.ROOMS_DEFAULT_BREAKDOWN'
                                    | translate
                            }}
                            <icon
                                class="ml-2 text-base"
                                [appTooltip]="
                                    'APP.CONCIERGE.ROOMS_BREAKDOWN_INFO'
                                        | translate
                                "
                            >
                                info
                            </icon>
                        </label>
                        <a-duration-field
                            role="group"
                            aria-labelledby="room-modal-breakdown-label"
                            [min]="0"
                            [formField]="settings_form.breakdown"
                        ></a-duration-field>
                    </div>
                </div>
                <div class="mb-4 flex space-x-2">
                    @if (form.approval) {
                        <div class="flex flex-1 flex-col pt-4">
                            <settings-toggle
                                [label]="'COMMON.REQUIRE_APPROVAL' | translate"
                                [formField]="form.approval"
                            >
                            </settings-toggle>
                        </div>
                    }
                    @if (form.bookable) {
                        <div class="flex flex-1 flex-col pt-4">
                            <settings-toggle
                                [label]="'COMMON.BOOKABLE' | translate"
                                [formField]="form.bookable"
                            >
                            </settings-toggle>
                        </div>
                    }
                </div>
                @if (form.capacity) {
                    <div class="mb-4 flex flex-col">
                        <label
                            for="room-modal-capacity"
                            [class.error]="
                                form.capacity().invalid() &&
                                form.capacity().touched()
                            "
                        >
                            {{ 'COMMON.CAPACITY' | translate }}
                        </label>
                        <a-counter
                            input_id="room-modal-capacity"
                            class="w-full"
                            [formField]="form.capacity"
                            [min]="0"
                            [max]="256"
                        ></a-counter>
                    </div>
                }
                @if (form.description) {
                    <div class="flex flex-col">
                        <label for="room-modal-description">{{
                            'COMMON.DESCRIPTION' | translate
                        }}</label>
                        <app-form-field>
                            <textarea
                                id="room-modal-description"
                                [placeholder]="'COMMON.DESCRIPTION' | translate"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                    </div>
                }
                @if (form.features) {
                    <div class="flex flex-col">
                        <label
                            for="room-modal-features"
                            [class.error]="
                                form.features().invalid() &&
                                form.features().touched()
                            "
                        >
                            {{ 'COMMON.FEATURES' | translate }}
                        </label>
                        <app-form-field>
                            <app-chip-list
                                inputId="room-modal-features"
                                [formField]="form.features"
                                [separators]="separators"
                                [placeholder]="'COMMON.FEATURES' | translate"
                            />
                        </app-form-field>
                    </div>
                }
                @if (form.map_id) {
                    <div class="flex flex-col">
                        <label for="room-modal-map_id">{{
                            'EXPLORE.MAP_ID' | translate
                        }}</label>
                        <div class="flex space-x-2">
                            <app-form-field>
                                <input
                                    id="room-modal-map_id"
                                    [placeholder]="
                                        'EXPLORE.MAP_ID_PLACEHOLDER' | translate
                                    "
                                    [formField]="form.map_id"
                                />
                            </app-form-field>
                            <button
                                icon
                                type="button"
                                ripple
                                class="border-secondary text-secondary h-12 w-12 rounded-sm border"
                                [appTooltip]="
                                    'APP.CONCIERGE.POI_MAP_SELECT' | translate
                                "
                                (click)="selectItemfromMap()"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.POI_MAP_SELECT' | translate
                                "
                            >
                                <icon>place</icon>
                            </button>
                        </div>
                    </div>
                }
                <timezone-field
                    field_id="room-modal-timezone"
                    [field]="form.timezone"
                />
                @if (form.images) {
                    <div class="flex flex-col">
                        <label
                            for="room-modal-images"
                            id="room-modal-images-label"
                            >{{ 'COMMON.IMAGE' | translate }}</label
                        >
                        <image-list-field
                            role="group"
                            aria-labelledby="room-modal-images-label"
                            [formField]="form.images"
                        ></image-list-field>
                    </div>
                }
                @if (form.timetable_url) {
                    <div class="flex flex-col">
                        <label
                            for="room-modal-timetable-url"
                            [class.error]="
                                form.timetable_url().invalid() &&
                                form.timetable_url().touched()
                            "
                        >
                            {{ 'COMMON.TIMETABLE_URL' | translate }}
                        </label>
                        <app-form-field>
                            <input
                                id="room-modal-timetable-url"
                                [placeholder]="
                                    'COMMON.TIMETABLE_URL' | translate
                                "
                                [formField]="form.timetable_url"
                            />
                            <div error>
                                {{ 'SYSTEMS.URL_VALID' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                }
                @if (form.room_booking_url) {
                    <div class="flex flex-col">
                        <label
                            for="room-modal-room-booking-url"
                            [class.error]="
                                form.room_booking_url().invalid() &&
                                form.room_booking_url().touched()
                            "
                        >
                            {{ 'COMMON.ROOM_BOOKING_URL' | translate }}
                        </label>
                        <app-form-field>
                            <input
                                id="room-modal-room-booking-url"
                                [placeholder]="
                                    'COMMON.ROOM_BOOKING_URL' | translate
                                "
                                [formField]="form.room_booking_url"
                            />
                            <div error>
                                {{ 'COMMON.URL_VALID' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                }
            </form>
        </fullscreen-modal-shell>
    `,
    imports: [
        CommonModule,
        TranslatePipe,
        IconComponent,
        FullscreenModalShellComponent,
        ImageListFieldComponent,
        FormField,
        TimezoneFieldComponent,
        FormFieldComponent,
        ChipListComponent,
        CounterComponent,
        SettingsToggleComponent,
        SelectComponent,
        OptionComponent,
        DurationFieldComponent,
        TooltipDirective,
    ],
})
export class RoomModalComponent extends AsyncHandler implements OnInit {
    private _data = inject<{
        room: Space;
    }>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, RoomModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);

    private _injector = inject(Injector);

    public readonly loading = signal(false);
    /** Whether the modal is creating a new system (vs editing an existing one) */
    public readonly is_new = !this._data.room?.id;
    /** List of levels for the active building */
    public readonly levels = this._org.active_levels;
    /** Group of form fields used for creating the system */
    private readonly _form_ref = generateSystemsFormFields(
        this._data.room as any,
        this._injector,
    );
    public form = this._form_ref.form;
    public model = this._form_ref.model;
    public readonly settings_model = signal({ setup: 0, breakdown: 0 });
    public settings_form = form(this.settings_model, {
        injector: this._injector,
    });
    /** Keys that add the typed text as a feature */
    public readonly separators = ['Enter', ',', ' '];

    public async ngOnInit() {
        const { details } = await showMetadata(
            this._org.organisation.id,
            'settings',
        );
        const overflow =
            getItemWithKeys(['events', 'overflow'], jsonRecord(details)) || {};
        if (this._data.room.id && overflow[this._data.room.id]) {
            patchSignalModel(this.settings_model, overflow[this._data.room.id]);
        }
    }

    public async save() {
        if (!this.form().valid())
            return notifyError(
                i18n('FORM.INVALID_FIELDS', {
                    field_list: getInvalidSignalFields(
                        this.form,
                        this.model,
                    ).join(', '),
                }),
            );
        if (!this.model().id) {
            patchSignalModel(this.model, {
                display_name: this.model().display_name || this.model().name,
                zones: unique([
                    this._org.organisation.id,
                    this._org.building.parent_id,
                    this._org.building.id,
                    `${this.model().zone?.id || this.model().zone || ''}`,
                ]).filter((_) => _),
            });
        }
        this.loading.set(true);
        this._dialog_ref.disableClose = true;
        // `zone` and `camera_snapshot_url` are form-only fields. The request
        // check of ts-client rejects a field that `System` does not have.
        const {
            zone: _zone,
            camera_snapshot_url: _url,
            ...data
        } = this.model();
        try {
            // Save the room first, so a new room has an ID for its
            // setup and breakdown times.
            const system = await (data.id
                ? systems
                      .update({
                          sys_id: data.id,
                          version: data.version ?? 0,
                          body: data,
                      })
                      .then(orThrow)
                : systems.create({ body: data }).then(orThrow));
            await this._saveOverflow(system.id).catch(() =>
                notifyWarn('Unable to save room setup and breakdown times'),
            );
            this._dialog_ref.close(true);
        } catch (e) {
            notifyError(`Failed to save room. ${errorText(e)}`);
        } finally {
            this._dialog_ref.disableClose = false;
            this.loading.set(false);
        }
    }

    /** Store the room's setup and breakdown times in the org settings. */
    private async _saveOverflow(system_id: string) {
        const stored = await showMetadata(
            this._org.organisation.id,
            'settings',
        );
        const details = jsonRecord<{ events: Record<string, unknown> }>(
            stored.details,
        );
        const overflow = getItemWithKeys(['events', 'overflow'], details) || {};
        overflow[system_id] = this.settings_model();
        await metadata
            .update({
                id: this._org.organisation.id,
                body: {
                    name: 'settings',
                    details: toJsonValue({
                        ...details,
                        events: { ...(details.events || {}), overflow },
                    }),
                    description: '',
                },
            })
            .then(orThrow);
    }

    public selectItemfromMap() {
        let level = this._org.levelWithID(this.model().zones);
        const ref = this._dialog.open(SelectMapItemModalComponent, {
            data: {
                location: this.model().map_id,
                level_id: level?.id,
            },
        });
        ref.closed.subscribe((d) => {
            if (!d) return;
            level = ref.componentInstance.level() || level;
            const zones = unique([
                this._org.organisation.id,
                this._org.building.parent_id,
                this._org.building.id,
                level?.id,
            ]);
            patchSignalModel(this.model, { map_id: d, zones });
        });
    }
}
