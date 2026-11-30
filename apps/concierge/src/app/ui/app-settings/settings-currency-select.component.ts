import { Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FieldTree, FormField } from '@angular/forms/signals';
import { buildCurrencyOptions } from '@placeos/common';
import {
    FormFieldComponent,
    OptionComponent,
    SelectComponent,
} from '@placeos/components';

/**
 * Currency select with a search box, used by the Concierge and Workplace
 * App Settings modals. The label gets the id `<field_id>-label`.
 *
 * `<settings-currency-select field_id="x-currency" [field]="form.currency" />`
 */
@Component({
    selector: 'settings-currency-select',
    template: `
        <label [attr.for]="field_id()" [id]="field_id() + '-label'"
            >Currency</label
        >
        <app-form-field class="w-full">
            <app-select
                [aria-labelledby]="field_id() + '-label'"
                [formField]="field()"
                placeholder="Select currency code"
                (openedChange)="onOpenedChange($event)"
            >
                <app-option disabled class="!h-auto !py-2">
                    <input
                        placeholder="Search currency code or name"
                        [(ngModel)]="filter"
                        [ngModelOptions]="{ standalone: true }"
                        (click)="$event.stopPropagation()"
                        (keydown)="$event.stopPropagation()"
                    />
                </app-option>
                @for (option of filtered_options(); track option.code) {
                    <app-option [value]="option.code">
                        {{ option.display_name }}
                    </app-option>
                }
                @if (!filtered_options().length) {
                    <app-option disabled>
                        No currencies match your search
                    </app-option>
                }
            </app-select>
            <div hint>ISO 4217 currency code for pricing</div>
        </app-form-field>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
    imports: [
        FormField,
        FormsModule,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
    ],
})
export class SettingsCurrencySelectComponent {
    /** Base id. The label gets `<field_id>-label`. */
    public readonly field_id = input.required<string>();
    /** Signal forms field that holds the ISO 4217 currency code. */
    public readonly field = input.required<FieldTree<string>>();

    public readonly filter = signal('');
    public readonly options = buildCurrencyOptions();
    public readonly filtered_options = computed(() => {
        const filter_text = this.filter().trim().toLowerCase();
        if (!filter_text) return this.options;
        return this.options.filter((option) =>
            option.search_text.includes(filter_text),
        );
    });

    /** Clear the search when the select panel closes. */
    public onOpenedChange(is_open: boolean) {
        if (!is_open) this.filter.set('');
    }
}
