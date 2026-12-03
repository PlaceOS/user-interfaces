import {
    Component,
    computed,
    ElementRef,
    input,
    signal,
    viewChild,
} from '@angular/core';
import { ControlValueAccessor, FormControl } from '@angular/forms';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

interface ChipListControl<T> {
    value: T[];
    setValue(value: T[]): void;
}

/**
 * Add the comma separated text of a chip input to the list of items, then
 * clear the input
 * @param control Control that holds the list of items
 * @param input Text input of the chip list
 */
export function addChipItem<T = string>(
    control: ChipListControl<T> | FormControl<T[]>,
    input: HTMLInputElement,
): void {
    if (!control || !input) return;
    const item_list = uniqueChipItems(control.value || []);
    const new_items = `${input.value || ''}`
        .split(',')
        .map((item) => item.trim())
        .filter((item) => !!item) as T[];

    for (const item of new_items) {
        if (!item_list.includes(item)) {
            item_list.push(item);
        }
    }
    control.setValue(item_list);
    input.value = '';
}

/**
 * Remove tag from the list
 * @param existing_tag Tag to remove
 */
export function removeChipItem<T = string>(
    control: ChipListControl<T> | FormControl<T[]>,
    item: T,
    item_index?: number,
): void {
    if (!control) {
        return;
    }
    const item_list = [...(control.value || [])];
    const index = item_index ?? item_list.indexOf(item);

    if (index >= 0 && index < item_list.length) {
        item_list.splice(index, 1);
        control.setValue(item_list);
    }
}

export function uniqueChipItems<T = string>(items: T[]): T[] {
    return [...new Set(items)];
}

@Component({
    selector: 'item-list-field',
    template: `
        <app-form-field class="w-full">
            <div
                class="flex min-w-0 flex-1 flex-wrap items-center gap-2 py-2"
                role="list"
                [attr.aria-label]="
                    placeholder() || ('FORM.ITEM_LIST_PLACEHOLDER' | translate)
                "
            >
                @for (item of value(); track $index; let i = $index) {
                    <span class="chip" role="listitem">
                        <span class="chip-text">{{ item }}</span>
                        @if (!disabled()) {
                            <button
                                type="button"
                                class="chip-action"
                                [attr.aria-label]="
                                    'COMMON.REMOVE_ITEM' | translate: { item }
                                "
                                (click)="remove(item, i)"
                            >
                                <icon>cancel</icon>
                            </button>
                        }
                    </span>
                }
                <input
                    #search_field
                    class="chip-input"
                    [placeholder]="
                        placeholder() ||
                        ('FORM.ITEM_LIST_PLACEHOLDER' | translate)
                    "
                    [appAutocomplete]="auto"
                    [disabled]="disabled()"
                    (input)="search.set(search_field.value)"
                    (keydown)="onKeydown($event, search_field)"
                    (blur)="addOnBlur(search_field)"
                />
            </div>
        </app-form-field>
        <app-autocomplete
            #auto="appAutocomplete"
            (optionSelected)="addSuggestion($event.value)"
        >
            @for (option of matching_options(); track option) {
                <app-option [value]="option">{{ option }}</app-option>
            }
        </app-autocomplete>
    `,
    styles: [``],
    providers: [provideValueAccessor(() => ItemListFieldComponent)],
    imports: [
        FormFieldComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        IconComponent,
        TranslatePipe,
    ],
})
export class ItemListFieldComponent<
    T = string,
> implements ControlValueAccessor {
    /** Keys that add the typed text as an item */
    public readonly separators = input<string[]>(['Enter', ',']);

    public readonly placeholder = input('');
    /** Existing items to suggest as the user types. New items are still allowed. */
    public readonly options = input<T[]>([]);
    /** List of items stored */
    public readonly value = signal<T[]>([]);
    /** Whether form control is disabled */
    public readonly disabled = signal(false);
    /** Current contents of the search input */
    public readonly search = signal('');
    private readonly _search_field =
        viewChild<ElementRef<HTMLInputElement>>('search_field');
    private readonly _autocomplete = viewChild(AutocompleteTriggerDirective);

    /** Suggestions matching the search text, excluding items already added */
    public readonly matching_options = computed(() => {
        const search = this.search().trim().toLowerCase();
        const selected = new Set(
            this.value().map((item) => `${item}`.toLowerCase()),
        );
        return uniqueChipItems(this.options()).filter((option) => {
            const text = `${option}`.toLowerCase();
            return !selected.has(text) && (!search || text.includes(search));
        });
    });

    /** Form control on change handler */
    private _onChange: (_: T[]) => void;
    /** Form control on touch handler */
    private _onTouch: (_: T[]) => void;

    /**
     * Add the text of a separator key as an item. Ignored while a suggestion
     * is highlighted, as the key picks the suggestion instead.
     */
    public onKeydown(event: KeyboardEvent, input: HTMLInputElement) {
        if (!this.separators().includes(event.key)) return;
        if (event.defaultPrevented || this._autocomplete()?.active_id()) {
            return;
        }
        if (!input.value.trim()) return;
        event.preventDefault();
        this.add(input);
    }

    /**
     * Add the typed text when the input loses focus. Not while suggestions
     * show, so that partly typed text is not added in place of a suggestion.
     */
    public addOnBlur(input: HTMLInputElement) {
        if (!this.matching_options().length) this.add(input);
    }

    /** Add the comma separated text of the input to the list of items */
    public readonly add = (input: HTMLInputElement) => {
        addChipItem(
            { value: this.value(), setValue: (i) => this.setValue(i) },
            input,
        );
        this._clearSearch();
    };

    /** Add a suggestion picked from the autocomplete list */
    public addSuggestion(option: unknown) {
        // The options are the items of the `options` input
        this.setValue([...this.value(), option as T]);
        this._clearSearch();
    }

    /** Remove an item from the list */
    public readonly remove = (item: T, index?: number) =>
        removeChipItem(
            { value: this.value(), setValue: (i) => this.setValue(i) },
            item,
            index,
        );

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: T[]): void {
        const value = uniqueChipItems(new_value || []);
        this.value.set(value);
        /* istanbul ignore else */
        if (this._onChange) {
            this._onChange(value);
        }
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: T[]) {
        this.value.set(uniqueChipItems(value || []));
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function that is called when the control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange(fn: (_: T[]) => void): void {
        this._onChange = fn;
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function is called by the forms API on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched(fn: (_: T[]) => void): void {
        this._onTouch = fn;
    }

    public setDisabledState(disabled: boolean) {
        this.disabled.set(disabled);
    }

    /** Empty the search input so the next search starts fresh */
    private _clearSearch() {
        this.search.set('');
        const field = this._search_field();
        if (field) field.nativeElement.value = '';
    }
}
