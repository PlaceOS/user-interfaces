import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import {
    AsyncHandler,
    getInvalidSignalFields,
    notifyError,
    saveShortURL,
    ShortURL,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    SettingsToggleComponent,
    TranslatePipe,
} from '@placeos/components';
import { RichTextInputComponent } from '@placeos/form-fields';
import { errorText } from '../ui/modal-actions';

@Component({
    selector: 'short-url-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.URLS_EDIT'
                    : 'APP.CONCIERGE.URLS_ADD'
                ) | translate
            "
            (confirm)="save()"
            [loading]="
                loading() ? ('APP.CONCIERGE.URLS_SAVING' | translate) : ''
            "
        >
            <form>
                <div class="flex flex-col">
                    <label for="url-modal-name">
                        {{ 'FORM.NAME' | translate }}<span>*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="url-modal-name"
                            placeholder="Name"
                            [formField]="form.name"
                        />
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label for="url-modal-uri">
                        {{ 'APP.CONCIERGE.URLS_URI' | translate }}<span>*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="url-modal-uri"
                            [placeholder]="'APP.CONCIERGE.URLS_URI' | translate"
                            [formField]="form.uri"
                        />
                    </app-form-field>
                </div>
                <div class="flex flex-col">
                    <label
                        for="url-modal-description"
                        id="url-modal-description-label"
                    >
                        {{ 'COMMON.DESCRIPTION' | translate }}
                    </label>
                    <rich-text-input
                        role="group"
                        aria-labelledby="url-modal-description-label"
                        [formField]="form.description"
                        placeholder="URL description..."
                    ></rich-text-input>
                </div>
                <div class="item-center flex space-x-4 py-4">
                    <settings-toggle
                        class="flex-1"
                        [label]="'COMMON.ENABLED' | translate"
                        [formField]="form.enabled"
                    >
                    </settings-toggle>
                    <div class="flex-1"></div>
                </div>
                <!-- <div class="flex flex-col" *ngIf="form.controls.valid_from">
            <label for="url-modal-uri" >{{ 'APP.CONCIERGE.VALID_FROM' | translate }}</label>
            <a-date-field formControlName="valid_from"></a-date-field>
          </div>
          <div class="flex flex-col" *ngIf="form.controls.valid_to">
            <label for="url-modal-uri" >
              {{'COMMON.VALID_UNTIL' | translate}}<span>*</span>
            </label>
            <a-date-field
              formControlName="valid_until"
              [from]="form.value.valid_from"
            ></a-date-field>
          </div> -->
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        SettingsToggleComponent,
        RichTextInputComponent,
        FormFieldComponent,
        TranslatePipe,
        FormField,
    ],
})
export class ShortUrlModalComponent extends AsyncHandler {
    private _data = inject<ShortURL | undefined>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, ShortUrlModalComponent>>(DialogRef);

    public readonly loading = signal(false);

    public readonly model = signal({
        id: this._data?.id || '',
        name: this._data?.name || '',
        description: this._data?.description || '',
        uri: this._data?.uri || '',
        enabled: this._data?.enabled ?? true,
    });

    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.uri);
    });

    public async save() {
        this.form().markAsTouched();
        if (!this.form().valid()) {
            return notifyError(
                `Some form fields are invalid. [${getInvalidSignalFields(
                    this.form,
                    this.model,
                ).join(', ')}]`,
            );
        }
        const data: any = this.model();
        this.loading.set(true);
        try {
            this._dialog_ref.close(await saveShortURL(data));
        } catch (e) {
            notifyError(`Error saving Short URL: ${errorText(e)}`);
        } finally {
            this.loading.set(false);
        }
    }
}
