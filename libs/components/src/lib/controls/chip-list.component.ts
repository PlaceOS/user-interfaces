import {
    booleanAttribute,
    Component,
    computed,
    forwardRef,
    input,
    model,
    signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconComponent } from '../icon.component';
import { TranslatePipe } from '../translate.pipe';

/**
 * Editable list of text items, shown as chips with a text input after them.
 * The user adds an item with a separator key or when the input loses focus.
 * Works with `ngModel`, reactive forms, `[formField]` and `[(value)]`.
 * Put it inside an `app-form-field` for the outlined box.
 * For lists of other values, use `.chip` elements in the template instead.
 */
@Component({
    selector: 'app-chip-list',
    template: `
        @for (item of list(); track item) {
            <span class="chip" role="listitem">
                <span class="chip-text">{{ item }}</span>
                @if (!is_disabled()) {
                    <button
                        type="button"
                        class="chip-action"
                        [attr.aria-label]="
                            ('COMMON.REMOVE' | translate) + ' ' + item
                        "
                        (click)="remove(item)"
                    >
                        <icon>cancel</icon>
                    </button>
                }
            </span>
        }
        <input
            #text_input
            class="chip-input"
            [id]="inputId()"
            [placeholder]="placeholder()"
            [disabled]="is_disabled()"
            (keydown)="onKeydown($event, text_input)"
            (blur)="addText(text_input)"
        />
    `,
    imports: [IconComponent, TranslatePipe],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => ChipListComponent),
            multi: true,
        },
    ],
    host: { role: 'list' },
})
export class ChipListComponent implements ControlValueAccessor {
    private _onChange: (value: readonly string[]) => void = () => undefined;
    private _onTouched: () => void = () => undefined;

    /** List of items */
    public readonly value = model<readonly string[]>([]);
    public readonly placeholder = input('');
    /** `id` of the text input, for a `label[for]` */
    public readonly inputId = input<string | null>(null);
    /** Keys that add the text in the input as an item */
    public readonly separators = input<string[]>(['Enter', ',']);
    public readonly disabled = input(false, { transform: booleanAttribute });

    public readonly list = computed(() => this.value() || []);
    private readonly _form_disabled = signal(false);
    public readonly is_disabled = computed(
        () => this.disabled() || this._form_disabled(),
    );

    public onKeydown(event: KeyboardEvent, element: HTMLInputElement) {
        if (this.separators().includes(event.key)) {
            if (!element.value.trim()) return;
            event.preventDefault();
            this.addText(element);
        } else if (event.key === 'Backspace' && !element.value) {
            // A held key removes the text only, not the items after it
            if (event.repeat) return;
            const items = this.list();
            if (items.length) this.remove(items[items.length - 1]);
        }
    }

    /** Add the text of the input as an item and clear the input */
    public addText(element: HTMLInputElement) {
        this._onTouched();
        const item = element.value.trim();
        if (!item) return;
        if (!this.list().includes(item)) this._set([...this.list(), item]);
        element.value = '';
    }

    public remove(item: string) {
        this._set(this.list().filter((existing) => existing !== item));
    }

    public writeValue(value: readonly string[]) {
        this.value.set(value || []);
    }

    public registerOnChange(fn: (value: readonly string[]) => void) {
        this._onChange = fn;
    }

    public registerOnTouched(fn: () => void) {
        this._onTouched = fn;
    }

    public setDisabledState(disabled: boolean) {
        this._form_disabled.set(disabled);
    }

    private _set(value: string[]) {
        this.value.set(value);
        this._onChange(value);
    }
}
