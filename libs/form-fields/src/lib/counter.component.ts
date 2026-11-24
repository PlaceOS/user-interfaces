import {
    Component,
    computed,
    DestroyRef,
    DOCUMENT,
    inject,
    input,
    model,
    signal,
} from '@angular/core';
import { ControlValueAccessor, FormsModule } from '@angular/forms';
import { provideValueAccessor } from '@placeos/common/value-accessor';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

/** Event, or its modifier keys, for one counter step */
type StepEvent =
    | Event
    | Partial<Pick<MouseEvent, 'shiftKey' | 'ctrlKey' | 'metaKey'>>;

/** Steps in one change for the modifier keys of the event: shift 10, ctrl or cmd 100 */
function stepsFor(event?: StepEvent) {
    const keys = event as MouseEvent | undefined;
    if (keys?.ctrlKey || keys?.metaKey) return 100;
    if (keys?.shiftKey) return 10;
    return 1;
}

@Component({
    selector: 'a-counter',
    template: `
        <div
            counter
            class="flex items-center text-base"
            [class.gap-1]="compact()"
            [class.disabled]="disabled()"
        >
            @if (!compact()) {
                <button
                    decrease
                    icon
                    ripple
                    type="button"
                    class="border-secondary text-secondary z-10 h-12 w-12 rounded-l rounded-r-none border"
                    [disabled]="disabled() || at_min()"
                    (click)="remove($event)"
                    [attr.aria-label]="'COMMON.DECREASE' | translate"
                    [appTooltip]="decrease_text()"
                    [appTooltipDisabled]="disabled() || at_min()"
                >
                    <icon>remove</icon>
                </button>
            }
            <div
                value
                class="border-secondary relative z-0 -mx-px flex h-12 min-w-16 flex-1 items-center justify-center border focus-within:z-20"
                [class.rounded-none]="!compact()"
                [class.p-2]="!compact()"
                [class.rounded-sm]="compact()"
                [class.p-1]="compact()"
            >
                @if (!focused()) {
                    <span [class.px-3]="compact()">
                        {{
                            (render_fn() ? render_fn()(value()) : value()) ||
                                '0'
                        }}
                    </span>
                }
                <input
                    type="text"
                    inputmode="decimal"
                    class="absolute inset-0 h-full w-full min-w-0 rounded-none p-2 opacity-0 focus:opacity-100"
                    [attr.id]="input_id() || null"
                    [disabled]="disabled()"
                    [ngModel]="value()"
                    (ngModelChange)="value.set($event)"
                    (keydown)="onKeydown($event)"
                    (focus)="focused.set(true)"
                    (blur)="setValue(+value()); focused.set(false)"
                />
            </div>
            @if (compact()) {
                <div class="flex flex-col justify-center space-y-1">
                    <button
                        increase
                        icon
                        ripple
                        type="button"
                        class="border-secondary text-secondary z-10 h-5.5 w-5.5 min-w-0 rounded-sm border text-sm"
                        [disabled]="disabled() || at_max()"
                        (click)="add($event)"
                        [attr.aria-label]="'COMMON.INCREASE' | translate"
                        [appTooltip]="increase_text()"
                        [appTooltipDisabled]="disabled() || at_max()"
                        appTooltipPosition="above"
                    >
                        <icon>add</icon>
                    </button>
                    <button
                        decrease
                        icon
                        ripple
                        type="button"
                        class="border-secondary text-secondary z-10 h-5.5 w-5.5 min-w-0 rounded-sm border text-sm"
                        [disabled]="disabled() || at_min()"
                        (click)="remove($event)"
                        [attr.aria-label]="'COMMON.DECREASE' | translate"
                        [appTooltip]="decrease_text()"
                        [appTooltipDisabled]="disabled() || at_min()"
                    >
                        <icon>remove</icon>
                    </button>
                </div>
            } @else {
                <button
                    increase
                    icon
                    ripple
                    type="button"
                    class="border-secondary text-secondary z-10 h-12 w-12 rounded-l-none rounded-r border"
                    [disabled]="disabled() || at_max()"
                    (click)="add($event)"
                    [attr.aria-label]="'COMMON.INCREASE' | translate"
                    [appTooltip]="increase_text()"
                    [appTooltipDisabled]="disabled() || at_max()"
                >
                    <icon>add</icon>
                </button>
            }
        </div>
    `,
    styles: [
        `
            [counter].disabled {
                @apply pointer-events-none opacity-30;
            }
        `,
    ],
    providers: [provideValueAccessor(() => CounterComponent)],
    imports: [FormsModule, IconComponent, TooltipDirective, TranslatePipe],
})
export class CounterComponent implements ControlValueAccessor {
    /** Size of a single step */
    public readonly step = input(1);
    /** Maximum amount for the counter */
    public readonly max = input(999);
    /** Minimum amount for the counter */
    public readonly min = input(0);
    /** Custom function for rendering the counter value */
    public readonly render_fn = input<(v: number) => string>(undefined);
    /** ID of the editable input, so that a `<label for>` can name it */
    public readonly input_id = input<string>(undefined);
    /** Smaller layout with the step buttons stacked to the right */
    public readonly compact = input(false);
    /** Whether form control is disabled */
    public readonly disabled = model<boolean>(undefined);
    /** Current value of the counter */
    public readonly value = signal<number | undefined>(undefined);
    public readonly focused = signal(false);
    /** Steps in one change for the modifier keys held now */
    private readonly _held_steps = signal(1);
    /** Change that the increase button makes now, e.g. `+10` with shift held */
    public readonly increase_text = computed(() => this._changeText(1));
    /** Change that the decrease button makes now, e.g. `−0.01 m` */
    public readonly decrease_text = computed(() => this._changeText(-1));
    /** Whether the value cannot go lower */
    public readonly at_min = computed(
        () => (this.value() ?? this.min()) <= this.min(),
    );
    /** Whether the value cannot go higher */
    public readonly at_max = computed(
        () => (this.value() ?? this.min()) >= this.max(),
    );

    constructor() {
        // Follow the modifier keys, so the tooltips show the change of a press
        const view = inject(DOCUMENT).defaultView;
        const track = (event: Event) => this._held_steps.set(stepsFor(event));
        const events = ['keydown', 'keyup', 'blur'] as const;
        for (const name of events) view?.addEventListener(name, track);
        inject(DestroyRef).onDestroy(() => {
            for (const name of events) view?.removeEventListener(name, track);
        });
    }

    /** Form control on change handler */
    private _onChange: (_: number) => void;
    /** Form control on touch handler */
    private _onTouch: (_: number) => void;

    /**
     * Add the `step` to the current value. Hold shift for 10 steps, or
     * ctrl/cmd for 100 steps.
     */
    public add(event?: StepEvent) {
        this.setValue(this._current() + this._stepSize(event));
    }

    /** Remove the `step` from the current value. Modifier keys work as for `add` */
    public remove(event?: StepEvent) {
        this.setValue(this._current() - this._stepSize(event));
    }

    /**
     * Current value as a number. While the user types, the input holds text,
     * so convert it. An empty value counts as the minimum.
     */
    private _current() {
        const value = this.value() as number | string | undefined;
        return value == null || value === '' ? this.min() : Number(value);
    }

    /** Step with ArrowUp and ArrowDown. Modifier keys work as for `add` */
    public onKeydown(event: KeyboardEvent) {
        if (event.key === 'ArrowUp') this.add(event);
        else if (event.key === 'ArrowDown') this.remove(event);
        else return;
        event.preventDefault();
    }

    /** Size of one change, from the modifier keys held for the event */
    private _stepSize(event?: StepEvent) {
        return (this.step() || 1) * stepsFor(event);
    }

    /**
     * Text of the change that a step button makes, in the format of the
     * value. Near the minimum or maximum it is the change that is left.
     */
    private _changeText(direction: 1 | -1) {
        const current = this._current();
        const size = this._held_steps() * (this.step() || 1);
        const change = this._bounded(current + direction * size) - current;
        // Remove floating point noise, e.g. 0.30000000000000004. Typed text
        // that is not a number has no change to show
        const amount = Number.isFinite(change)
            ? Number(Math.abs(change).toPrecision(12))
            : 0;
        const render = this.render_fn();
        return `${direction < 0 ? '−' : '+'}${render ? render(amount) : amount}`;
    }

    /** Value that `setValue` keeps: in the range and on a step */
    private _bounded(value: number) {
        // Text that is not a number resets to the minimum
        if (!Number.isFinite(value)) value = this.min();
        value = Math.min(Math.max(value, this.min()), this.max());
        if ((value / this.step()) % 1 !== 0) {
            value = Math.round(value * (1 / this.step())) / (1 / this.step());
        }
        return value;
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: number): void {
        new_value = this._bounded(new_value);
        this.value.set(new_value);
        /* istanbul ignore else */
        if (this._onChange) {
            this._onChange(new_value);
        }
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: number) {
        this.value.set(value);
    }

    public readonly registerOnChange = (fn) => (this._onChange = fn);
    public readonly registerOnTouched = (fn) => (this._onTouch = fn);
    public readonly setDisabledState = (d) => this.disabled.set(d);
}
