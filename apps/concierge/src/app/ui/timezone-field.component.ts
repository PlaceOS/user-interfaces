import { Component, computed, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { TIMEZONES_IANA } from '@placeos/common/timezones';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    TranslatePipe,
} from '@placeos/components';

/**
 * Timezone input with a list of IANA timezones that match the typed text.
 * The input gets the id `field_id`.
 *
 * `<timezone-field field_id="room-modal-timezone" [field]="form.timezone" />`
 */
@Component({
    selector: 'timezone-field',
    template: `
        <label [attr.for]="field_id()">{{
            'COMMON.TIMEZONE' | translate
        }}</label>
        <app-form-field>
            <icon prefix class="text-2xl">search</icon>
            <input
                [id]="field_id()"
                [formField]="field()"
                [placeholder]="'COMMON.TIMEZONE' | translate"
                [appAutocomplete]="auto"
            />
        </app-form-field>
        <app-autocomplete #auto="appAutocomplete">
            @for (tz of filtered_timezones(); track tz) {
                <app-option [value]="tz">{{ tz }}</app-option>
            }
            @if (!filtered_timezones().length) {
                <app-option [disabled]="true">
                    {{ 'COMMON.TIMEZONE_EMPTY' | translate }}
                </app-option>
            }
        </app-autocomplete>
    `,
    host: { class: 'flex flex-col' },
    imports: [
        FormField,
        IconComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        FormFieldComponent,
        TranslatePipe,
    ],
})
export class TimezoneFieldComponent {
    /** Id of the input. The label points to it. */
    public readonly field_id = input.required<string>();
    /** Signal forms field that holds the IANA timezone name. */
    public readonly field = input.required<FieldTree<string>>();

    /** Timezones that contain the typed text, ignoring case */
    public readonly filtered_timezones = computed(() => {
        const text = (this.field()().value() || '').toLowerCase();
        return TIMEZONES_IANA.filter((tz) => tz.toLowerCase().includes(text));
    });
}
