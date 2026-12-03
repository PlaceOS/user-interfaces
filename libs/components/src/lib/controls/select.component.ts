import { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import {
    CdkConnectedOverlay,
    FlexibleConnectedPositionStrategyOrigin,
} from '@angular/cdk/overlay';
import {
    afterEveryRender,
    booleanAttribute,
    Component,
    computed,
    contentChild,
    contentChildren,
    Directive,
    ElementRef,
    forwardRef,
    inject,
    Injector,
    input,
    model,
    output,
    signal,
    Signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OPTION_HOST, OptionComponent, OptionHost } from './option.component';
import { PANEL_POSITIONS, VIEWPORT_MARGIN } from './overlay';

/** Custom content for the closed select. Put it inside `app-select`. */
// oxlint-disable-next-line @angular-eslint/directive-selector -- an element, so it can be projected into the select like the content it marks
@Directive({ selector: 'app-select-trigger' })
export class SelectTriggerDirective {}

/** Emitted when the user changes the value of a select */
export interface SelectChange<T = unknown> {
    value: T;
}

/** Compares an option value with the selected value */
export type SelectCompare = (option: unknown, selected: unknown) => boolean;

const SAME_VALUE: SelectCompare = (a, b) => a === b;

/** Keys from a search input in the panel that move through the options */
const PANEL_KEYS = ['ArrowUp', 'ArrowDown', 'Enter', 'Escape', 'Tab'];

let next_id = 0;

/**
 * Drop-down list of `app-option`s.
 * Works with `ngModel`, reactive forms, `[formField]` and `[(value)]`.
 * Add `multiple` to select more than one value. The value is then an array.
 * Put a search input in an element with the `select-search` attribute. It
 * shows above the options and stays in view as they scroll.
 */
@Component({
    selector: 'app-select',
    template: `
        <span class="select-value">
            @if (empty()) {
                <span class="select-placeholder">{{ placeholder() }}</span>
            } @else if (custom_trigger()) {
                <ng-content select="app-select-trigger" />
            } @else {
                {{ display() }}
            }
        </span>
        <span class="select-arrow" aria-hidden="true"></span>
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="opened()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayMinWidth]="width()"
            [cdkConnectedOverlayDisposeOnNavigation]="true"
            cdkConnectedOverlayUsePopover="inline"
            (overlayOutsideClick)="onOutsideClick($event)"
            (detach)="close()"
        >
            <div class="select-panel" (keydown)="onPanelKeydown($event)">
                <ng-content select="[select-search]" />
                <div
                    role="listbox"
                    [id]="panel_id"
                    [attr.aria-multiselectable]="multiple()"
                >
                    <ng-content />
                </div>
            </div>
        </ng-template>
    `,
    imports: [CdkConnectedOverlay],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SelectComponent),
            multi: true,
        },
        {
            provide: OPTION_HOST,
            useExisting: forwardRef(() => SelectComponent),
        },
    ],
    host: {
        role: 'combobox',
        'aria-haspopup': 'listbox',
        '[attr.tabindex]': 'is_disabled() ? -1 : 0',
        '[attr.aria-disabled]': 'is_disabled()',
        '[attr.aria-expanded]': 'opened()',
        '[attr.aria-controls]': 'opened() ? panel_id : null',
        '[attr.aria-activedescendant]': 'active_id()',
        '[class.disabled]': 'is_disabled()',
        '(click)': 'toggle()',
        '(keydown)': 'onKeydown($event)',
        '(blur)': 'onBlur()',
    },
})
export class SelectComponent<T = unknown>
    implements ControlValueAccessor, OptionHost
{
    private readonly _element = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _injector = inject(Injector);
    private _key_manager: ActiveDescendantKeyManager<OptionComponent>;
    private _onChange: (value: T) => void = () => undefined;
    private _onTouched: () => void = () => undefined;

    public readonly panel_id = `app-select-panel-${next_id++}`;
    public readonly positions = PANEL_POSITIONS;
    public readonly viewport_margin = VIEWPORT_MARGIN;

    /** Selected value. An array of option values when `multiple` is set */
    public readonly value = model<T>();
    public readonly placeholder = input('');
    public readonly multiple = input(false, { transform: booleanAttribute });
    public readonly disabled = input(false, { transform: booleanAttribute });
    /** Compares an option value with the selected value. It defaults to `===` */
    public readonly compareWith = input<SelectCompare>(SAME_VALUE);
    /** Emitted when the user changes the value */
    public readonly selectionChange = output<SelectChange<T>>();
    /** Emitted when the panel opens or closes */
    public readonly openedChange = output<boolean>();

    public readonly options = contentChildren(OptionComponent, {
        descendants: true,
    });
    public readonly custom_trigger = contentChild(SelectTriggerDirective);
    public readonly opened = signal(false);
    public readonly width = signal(0);
    public readonly origin = signal<FlexibleConnectedPositionStrategyOrigin>(
        this._element,
    );
    public readonly active_id = signal<string | null>(null);
    private readonly _form_disabled = signal(false);
    public readonly is_disabled = computed(
        () => this.disabled() || this._form_disabled(),
    );

    public readonly selected = computed(() =>
        this.options().filter((option) => this.isSelected(option)),
    );
    private readonly _display = signal('');
    /**
     * True when the select shows its placeholder. A selected option with an
     * empty value and a label, such as "All buildings", shows its label.
     */
    public readonly empty = computed(() => {
        const value: unknown = this.value();
        if (Array.isArray(value)) return !value.length;
        const blank = value === undefined || value === null || value === '';
        return blank && !this._display();
    });
    /** `aria-label` that the select wrote from the placeholder */
    private _placeholder_label: string | null = null;
    /** Text of the selected options */
    public readonly display = this._display.asReadonly();

    constructor() {
        // Read the DOM after each render: the text of an option can change
        // without a signal, e.g. when its translation loads
        afterEveryRender(() => {
            const text = this.selected()
                .map((option) => option.getLabel())
                .join(', ');
            if (text !== this._display()) this._display.set(text);
            this._labelFromPlaceholder();
        });
    }

    /**
     * A combobox does not take its name from its text, so use the
     * placeholder when the page gives the select no label. A label that the
     * page sets later replaces it.
     */
    private _labelFromPlaceholder() {
        const host = this._element.nativeElement;
        const current = host.getAttribute('aria-label');
        const own =
            this._placeholder_label !== null &&
            current === this._placeholder_label;
        if (!own) {
            this._placeholder_label = null;
            if (current !== null || host.hasAttribute('aria-labelledby')) {
                return;
            }
        }
        const placeholder = host.hasAttribute('aria-labelledby')
            ? ''
            : this.placeholder();
        if (!placeholder) {
            if (own) host.removeAttribute('aria-label');
            this._placeholder_label = null;
        } else if (placeholder !== current) {
            host.setAttribute('aria-label', placeholder);
            this._placeholder_label = placeholder;
        }
    }

    public isSelected(option: OptionComponent): boolean {
        const value: unknown = this.value();
        const same = this.compareWith();
        return this.multiple() && Array.isArray(value)
            ? value.some((item) => same(option.value(), item))
            : same(option.value(), value);
    }

    public pick(option: OptionComponent) {
        const option_value = option.value();
        if (this.multiple()) {
            const value: unknown = this.value();
            const list: unknown[] = Array.isArray(value) ? value : [];
            const same = this.compareWith();
            const next = list.some((item) => same(option_value, item))
                ? list.filter((item) => !same(option_value, item))
                : [...list, option_value];
            this._setValue(next as T);
            this._key_manager?.setActiveItem(option);
            return;
        }
        this._setValue(option_value as T);
        this.close();
    }

    public open() {
        if (this.opened() || this.is_disabled()) return;
        const host = this._element.nativeElement;
        const box = host.closest<HTMLElement>('.field-box') ?? host;
        this.origin.set(box);
        this.width.set(box.getBoundingClientRect().width);
        this._key_manager = new ActiveDescendantKeyManager(
            this.options as Signal<OptionComponent[]>,
            this._injector,
        )
            .withWrap()
            .withTypeAhead();
        this._key_manager.change.subscribe(() =>
            this.active_id.set(this._key_manager.activeItem?.id ?? null),
        );
        this.opened.set(true);
        this.openedChange.emit(true);
        // Options are in the DOM once the overlay renders
        requestAnimationFrame(() => {
            // The panel can close before this frame
            const first = this.selected()[0];
            if (first) this._key_manager?.setActiveItem(first);
            else this._key_manager?.setFirstItemActive();
        });
    }

    public close() {
        if (!this.opened()) return;
        // Focus in the panel, e.g. on its search input, goes back to the
        // select. A click elsewhere has already moved focus out of it.
        const doc = this._element.nativeElement.ownerDocument;
        const panel = doc.getElementById(this.panel_id)?.parentElement;
        const refocus = !!panel?.contains(doc.activeElement);
        this.opened.set(false);
        this.active_id.set(null);
        // Clear the active option's highlight before the manager goes
        this._key_manager?.setActiveItem(-1);
        this._key_manager?.destroy();
        this._key_manager = undefined;
        // The user has been to the select, so its errors may show
        this._onTouched();
        this.openedChange.emit(false);
        if (refocus) this.focus();
    }

    public toggle() {
        if (this.opened()) this.close();
        else this.open();
    }

    public focus() {
        this._element.nativeElement.focus();
    }

    /** Close on a click outside the panel. A click on the select toggles it */
    public onOutsideClick(event: MouseEvent) {
        const target = event.target as Node;
        if (!this._element.nativeElement.contains(target)) this.close();
    }

    public onBlur() {
        if (!this.opened()) this._onTouched();
    }

    public onKeydown(keyboard_event: Event) {
        const event = keyboard_event as KeyboardEvent;
        if (this.is_disabled()) return;
        const key = event.key;
        if (!this.opened()) {
            if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(key)) {
                event.preventDefault();
                this.open();
            }
            return;
        }
        if (key === 'Escape' || key === 'Tab') {
            if (key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
            }
            this.close();
        } else if (key === 'Enter' || (key === ' ' && !this._typing())) {
            event.preventDefault();
            this._key_manager?.activeItem?.click();
        } else {
            this._key_manager?.onKeydown(event);
        }
    }

    /**
     * Keys from the `select-search` input. The input is in the panel, not in
     * the select, so the keys that move through the options come here.
     */
    public onPanelKeydown(event: KeyboardEvent) {
        if (!PANEL_KEYS.includes(event.key) || event.ctrlKey || event.metaKey) {
            return;
        }
        this.onKeydown(event);
    }

    public writeValue(value: T) {
        this.value.set(value);
    }

    public registerOnChange(fn: (value: T) => void) {
        this._onChange = fn;
    }

    public registerOnTouched(fn: () => void) {
        this._onTouched = fn;
    }

    public setDisabledState(disabled: boolean) {
        this._form_disabled.set(disabled);
    }

    private _setValue(value: T) {
        this.value.set(value);
        this._onChange(value);
        this.selectionChange.emit({ value });
    }

    /** Whether a typeahead search is in progress, so space is part of it */
    private _typing() {
        return !!this._key_manager?.isTyping();
    }
}
