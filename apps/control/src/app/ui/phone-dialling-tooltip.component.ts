import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    FormFieldComponent,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { ControlStateService } from '../control-state.service';
import { execCommand } from '../exec-command';
import { DialpadComponent } from './dialpad.component';

@Component({
    selector: 'phone-dialling-tooltip',
    template: `
        <div
            class="bg-base-100 my-2 flex flex-col items-center space-y-2 rounded-sm p-4 shadow-sm max-sm:my-0 max-sm:flex-1 max-sm:rounded-none max-sm:shadow-none"
        >
            <app-form-field class="h-13 w-full">
                <input
                    readonly
                    [ngModel]="system()?.phone"
                    [placeholder]="'FORM.PHONE' | translate"
                />
                @if (system()?.phone) {
                    <button
                        icon
                        ripple
                        suffix
                        [attr.aria-label]="'COMMON.CLEAR' | translate"
                        (click)="clear()"
                    >
                        <icon aria-hidden="true">close</icon>
                    </button>
                }
            </app-form-field>
            <dialpad [inline]="true" (pressed)="handleInput($event)"></dialpad>
            @if (!(system()?.offhook || system()?.ringing)) {
                <button btn ripple class="w-full" (click)="dialPhone()">
                    {{ 'APP.CONTROL.PHONE_DIAL' | translate }}
                </button>
            }
            @if (system()?.offhook || system()?.ringing) {
                <button btn ripple class="inverse w-full" (click)="hangup()">
                    {{ 'APP.CONTROL.PHONE_HANGUP' | translate }}
                </button>
            }
        </div>
    `,
    styles: [``],
    imports: [
        FormFieldComponent,
        IconComponent,
        TranslatePipe,
        DialpadComponent,
        FormsModule,
    ],
})
export class PhoneDiallingTooltipComponent {
    private _state = inject(ControlStateService);

    public readonly system = this._state.system;

    /** Send a dialpad key. A failure shows an error and does not reject. */
    public handleInput(char: string) {
        return execCommand(this._state.id, 'System', 'qsc_dial_pad', [char]);
    }

    /** Run a phone method. A failure shows an error and does not reject. */
    public action(method: string) {
        return execCommand(this._state.id, 'System', method);
    }

    public readonly dialPhone = () => this.action('qsc_dial_makecall');
    public readonly hangup = () => this.action('qsc_dial_hangup');
    public readonly clear = () => this.action('qsc_dial_pad_clear');
}
