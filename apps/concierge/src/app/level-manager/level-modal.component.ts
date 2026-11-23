import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import {
    authority,
    BuildingLevel,
    getInvalidSignalFields,
    i18n,
    notifyError,
    OrganisationService,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    OptionComponent,
    SelectComponent,
    SettingsToggleComponent,
    TranslatePipe,
} from '@placeos/components';
import { zones } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { errorText } from '../ui/modal-actions';

@Component({
    selector: 'level-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.LEVELS_EDIT'
                    : 'APP.CONCIERGE.LEVELS_NEW'
                ) | translate
            "
            [loading]="
                loading() ? ('APP.CONCIERGE.LEVELS_SAVING' | translate) : ''
            "
            (confirm)="save()"
        >
            <form system>
                <div class="flex flex-col">
                    <label
                        for="level-modal-zone"
                        [class.error]="
                            form.parent_id().invalid() &&
                            form.parent_id().touched()
                        "
                        id="level-modal-zone-label"
                    >
                        {{ 'RESOURCE.BUILDING' | translate }}<span>*</span>
                    </label>
                    <app-form-field>
                        <app-select
                            aria-labelledby="level-modal-zone-label"
                            [formField]="form.parent_id"
                            [placeholder]="'COMMON.BUILDING_SELECT' | translate"
                        >
                            @for (
                                building of building_list();
                                track building.id
                            ) {
                                <app-option [value]="building.id">
                                    {{ building.display_name || building.name }}
                                </app-option>
                            }
                        </app-select>
                        <div error>
                            {{
                                'APP.CONCIERGE.LEVELS_BUILDING_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="level-modal-display-name">{{
                        'FORM.DISPLAY_NAME' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="level-modal-display-name"
                            [placeholder]="'FORM.DISPLAY_NAME' | translate"
                            [formField]="form.display_name"
                        />
                    </app-form-field>
                </div>
                <div class="flex space-x-4 pb-4">
                    <settings-toggle
                        class="flex-1"
                        [label]="'APP.CONCIERGE.LEVELS_HAS_PARKING' | translate"
                        [formField]="form.parking"
                    >
                    </settings-toggle>
                    <div class="flex-1"></div>
                </div>
                <div class="flex flex-col">
                    <label for="level-modal-map-id">{{
                        'APP.CONCIERGE.LEVELS_MAP_URL' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="level-modal-map-id"
                            [placeholder]="
                                'APP.CONCIERGE.LEVELS_MAP_URL_PLACEHOLDER'
                                    | translate
                            "
                            [formField]="form.map_id"
                        />
                    </app-form-field>
                </div>
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        FormFieldComponent,
        FormField,
        SettingsToggleComponent,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
    ],
})
export class LevelModalComponent {
    private _org = inject(OrganisationService);
    private _data = inject<BuildingLevel | undefined>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, LevelModalComponent>>(DialogRef);

    public readonly loading = signal(false);
    public readonly building_list = this._org.building_list;

    public readonly model = signal({
        id: this._data?.id || '',
        display_name: this._data?.display_name || '',
        parent_id: this._data?.parent_id || '',
        map_id: this._data?.map_id || '',
        parking: this._data?.tags?.includes('parking') || false,
    });

    public readonly form = form(this.model, (p) => {
        required(p.display_name);
        required(p.parent_id);
        required(p.map_id);
    });

    public async save() {
        this.form().markAsTouched();
        if (!this.form().valid()) {
            return notifyError(
                i18n('FORM.INVALID_FIELDS', {
                    field_list: getInvalidSignalFields(
                        this.form,
                        this.model,
                    ).join(', '),
                }),
            );
        }
        this.loading.set(true);
        const data: any = this.model();
        data.tags = data.parking ? ['level', 'parking'] : ['level'];
        const body = {
            ...data,
            name: `LEVEL ${authority()?.description} ${data.display_name}`,
        };
        try {
            const resp = await (data.id
                ? zones.update({ id: data.id, body }).then(orThrow)
                : zones.create({ body }).then(orThrow));
            this._dialog_ref.close(resp);
        } catch (e) {
            notifyError(`Failed to save level. ${errorText(e)}`);
        } finally {
            this.loading.set(false);
        }
    }
}
