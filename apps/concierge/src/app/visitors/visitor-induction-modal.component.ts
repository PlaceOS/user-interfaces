import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '@placeos/common';
import { DialogCloseDirective } from '@placeos/components';

@Component({
    selector: 'visitor-induction-modal',
    template: `
        <div
            class="bg-base-100 relative flex w-lg flex-col items-center overflow-hidden rounded-sm p-4 shadow-sm"
        >
            <p class="my-4">
                Please read the induction information below before proceeding
            </p>
            <div
                class="border-base-300 max-h-[50vh] w-full overflow-x-hidden overflow-y-auto rounded-sm border p-4 text-sm whitespace-pre-wrap opacity-70"
            >
                {{ induction_details }}
            </div>
            <label class="my-4 flex items-center gap-2">
                <input type="checkbox" [(ngModel)]="agree" />
                I agree
            </label>
            <div class="flex items-center justify-center space-x-2">
                <button
                    btn
                    ripple
                    class="clear w-32 underline"
                    [appDialogClose]="false"
                >
                    Decline
                </button>
                <button
                    btn
                    ripple
                    class="w-32"
                    [disabled]="!agree()"
                    [appDialogClose]="true"
                >
                    Accept
                </button>
            </div>
        </div>
    `,
    styles: [``],
    imports: [DialogCloseDirective, FormsModule],
})
export class VisitorInductionModalComponent {
    private _settings = inject(SettingsService);

    public readonly agree = signal(false);

    public get induction_details() {
        return this._settings.get('app.induction_details');
    }

    public get is_enabled() {
        return (
            this._settings.get('app.induction_enabled') &&
            this._settings.get('app.induction_details')
        );
    }
}
