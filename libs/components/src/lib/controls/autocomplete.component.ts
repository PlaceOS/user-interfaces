import { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import { CdkConnectedOverlay } from '@angular/cdk/overlay';
import {
    Component,
    computed,
    contentChildren,
    Directive,
    ElementRef,
    forwardRef,
    inject,
    Injector,
    input,
    OnDestroy,
    output,
    signal,
    Signal,
} from '@angular/core';
import { OPTION_HOST, OptionComponent, OptionHost } from './option.component';
import { PANEL_POSITIONS, VIEWPORT_MARGIN } from './overlay';
import { SelectChange } from './select.component';

let next_id = 0;

/**
 * List of suggestions for an input. Link it to the input with
 * `[appAutocomplete]`. The panel shows while the input has focus and the
 * list has options.
 */
@Component({
    selector: 'app-autocomplete',
    exportAs: 'appAutocomplete',
    template: `
        <!-- A popover next to the input, so the panel stays in the DOM of a
             dialog that the input is in -->
        <ng-template
            cdkConnectedOverlay
            [cdkConnectedOverlayOrigin]="origin()"
            [cdkConnectedOverlayOpen]="showing()"
            [cdkConnectedOverlayPositions]="positions"
            [cdkConnectedOverlayViewportMargin]="viewport_margin"
            [cdkConnectedOverlayPush]="true"
            [cdkConnectedOverlayWidth]="width()"
            cdkConnectedOverlayUsePopover="inline"
        >
            <div class="select-panel" role="listbox" [id]="panel_id">
                <ng-content />
            </div>
        </ng-template>
    `,
    imports: [CdkConnectedOverlay],
    providers: [
        {
            provide: OPTION_HOST,
            useExisting: forwardRef(() => AutocompleteComponent),
        },
    ],
})
export class AutocompleteComponent<T = unknown> implements OptionHost {
    public readonly panel_id = `app-autocomplete-${next_id++}`;
    public readonly positions = PANEL_POSITIONS;
    public readonly viewport_margin = VIEWPORT_MARGIN;
    public readonly options = contentChildren(OptionComponent<T>, {
        descendants: true,
    });
    /**
     * Text to write into the input for a picked value. Without it, only
     * text and number values are written.
     */
    public readonly displayWith = input<((value: T) => string) | null>(null);
    /** Emitted when the user picks an option */
    public readonly optionSelected = output<SelectChange<T>>();

    /** Input that the panel shows for. Set while the panel is open */
    public readonly trigger = signal<AutocompleteTriggerDirective<T> | null>(
        null,
    );
    /**
     * Whether the panel shows. Without options it stays closed, so keys
     * such as Escape go on to the dialog that the input is in.
     */
    public readonly showing = computed(
        () => !!this.trigger() && this.options().length > 0,
    );
    /** Element that the panel shows under */
    public readonly origin = signal<HTMLElement>(
        inject<ElementRef<HTMLElement>>(ElementRef).nativeElement,
    );
    public readonly width = signal(0);

    public readonly multiple = () => false;

    public isSelected() {
        return false;
    }

    public pick(option: OptionComponent<T>) {
        this.trigger()?.pick(option);
        this.optionSelected.emit({ value: option.value() });
    }

    /** Show the panel under `box` for the input */
    public show(trigger: AutocompleteTriggerDirective<T>, box: HTMLElement) {
        this.origin.set(box);
        this.width.set(box.getBoundingClientRect().width);
        this.trigger.set(trigger);
    }

    /** Hide the panel, if it shows for the input */
    public hide(trigger: AutocompleteTriggerDirective<T>) {
        if (this.trigger() === trigger) this.trigger.set(null);
    }
}

/**
 * Show the suggestions of an `app-autocomplete` for the input.
 * A picked text or number value (or the text from `displayWith`) is written
 * into the input, so `ngModel` and reactive forms get it.
 * Set `appAutocompleteConnectedTo` to place the panel under another element.
 */
@Directive({
    selector: 'input[appAutocomplete], textarea[appAutocomplete]',
    host: {
        '[attr.role]': 'panel() ? "combobox" : null',
        '[attr.autocomplete]': 'panel() ? "off" : null',
        '[attr.aria-autocomplete]': 'panel() ? "list" : null',
        '[attr.aria-expanded]': 'panel() ? showing() : null',
        '[attr.aria-controls]': 'showing() ? panel()?.panel_id : null',
        '[attr.aria-activedescendant]': 'active_id()',
        '(focus)': 'open()',
        '(click)': 'open()',
        '(input)': 'onInput()',
        '(blur)': 'close()',
        '(keydown)': 'onKeydown($event)',
    },
})
export class AutocompleteTriggerDirective<T = unknown> implements OnDestroy {
    private readonly _element =
        inject<ElementRef<HTMLInputElement>>(ElementRef);
    private readonly _injector = inject(Injector);
    private _key_manager: ActiveDescendantKeyManager<OptionComponent<T>>;
    /** Set while the input event of a picked value is dispatched */
    private _writing = false;

    /** Suggestions to show. Nothing shows while it is unset */
    public readonly panel = input<AutocompleteComponent<T> | undefined>(
        undefined,
        { alias: 'appAutocomplete' },
    );
    /** Element to place the panel under. It defaults to the form field box */
    public readonly connectedTo = input<
        HTMLElement | ElementRef<HTMLElement> | undefined
    >(undefined, { alias: 'appAutocompleteConnectedTo' });
    public readonly opened = signal(false);
    /** Whether the panel is open and has options to show */
    public readonly showing = computed(
        () => this.opened() && !!this.panel()?.showing(),
    );
    public readonly active_id = signal<string | null>(null);

    public open() {
        const panel = this.panel();
        const host = this._element.nativeElement;
        if (!panel || this.opened() || host.readOnly) return;
        const connected = this.connectedTo();
        const box =
            (connected instanceof ElementRef
                ? connected.nativeElement
                : connected) ??
            host.closest<HTMLElement>('.field-box') ??
            host;
        panel.show(this, box);
        this._key_manager = new ActiveDescendantKeyManager(
            panel.options as Signal<OptionComponent<T>[]>,
            this._injector,
        ).withWrap();
        this._key_manager.change.subscribe(() =>
            this.active_id.set(this._key_manager.activeItem?.id ?? null),
        );
        this.opened.set(true);
    }

    public close() {
        if (!this.opened()) return;
        this.panel()?.hide(this);
        // Clear the active option's highlight before the manager goes
        this._key_manager?.setActiveItem(-1);
        this._key_manager?.destroy();
        this._key_manager = undefined;
        this.active_id.set(null);
        this.opened.set(false);
    }

    public onInput() {
        if (this._writing) return;
        this.open();
        this._key_manager?.setActiveItem(-1);
    }

    public onKeydown(keyboard_event: Event) {
        const event = keyboard_event as KeyboardEvent;
        // With no options there is nothing to close, so Escape goes on,
        // e.g. to close the dialog that the input is in
        if (event.key === 'Escape' && this.showing()) {
            event.preventDefault();
            event.stopPropagation();
            this.close();
        } else if (event.key === 'Enter' && this._key_manager?.activeItem) {
            event.preventDefault();
            this._key_manager.activeItem.pickOption();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            this.open();
            this._key_manager?.onKeydown(event);
        }
    }

    public ngOnDestroy() {
        this.close();
    }

    /** Write the text of a picked option into the input, then close */
    public pick(option: OptionComponent<T>) {
        const value = option.value();
        const display = this.panel()?.displayWith();
        const text = display
            ? display(value)
            : typeof value === 'string' || typeof value === 'number'
              ? `${value}`
              : null;
        if (text !== null) {
            const element = this._element.nativeElement;
            element.value = text ?? '';
            this._writing = true;
            element.dispatchEvent(new Event('input', { bubbles: true }));
            this._writing = false;
        }
        this.close();
    }
}
