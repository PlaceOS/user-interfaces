import {
    Component,
    computed,
    contentChild,
    ElementRef,
    inject,
} from '@angular/core';
import { FormField } from '@angular/forms/signals';

/**
 * Outlined box for an input, textarea, `app-select` or `app-chip-list`.
 *
 * Content slots:
 * - `[prefix]` and `[suffix]` go before and after the control
 * - `[error]` shows below the box when the control is touched and invalid
 * - `[hint]` shows below the box otherwise
 *
 * The error state comes from a `[formField]` control, or from the
 * `ng-touched` and `ng-invalid` classes that `ngModel` and reactive forms add.
 * Add the `no-subscript` class to remove the space for errors and hints.
 * Put the label in a `<label for>` above the field. The styles are in
 * `shared/styles/application.css`.
 */
@Component({
    selector: 'app-form-field',
    template: `
        <div class="field-box">
            <ng-content select="[prefix]" />
            <ng-content />
            <ng-content select="[suffix]" />
        </div>
        <div class="field-subscript">
            <ng-content select="[error], [hint]" />
        </div>
    `,
    host: {
        '[class.field-invalid]': 'invalid()',
        '(click)': 'focusControl($event)',
    },
})
export class FormFieldComponent {
    private readonly _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _field = contentChild(FormField, { descendants: true });

    /** Whether the signal form control is touched and invalid */
    public readonly invalid = computed(() => {
        const state = this._field()?.state();
        return !!state && state.touched() && state.invalid();
    });

    /** Focus the control on a click on the box outside of it */
    public focusControl(event: MouseEvent) {
        const target = event.target as HTMLElement;
        if (!target.classList.contains('field-box')) return;
        this._element.nativeElement
            .querySelector<HTMLElement>('input, textarea, app-select')
            ?.focus();
    }
}
