import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import {
    DialogCloseDirective,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { SourceSelectComponent } from './source-select.component';

export class SourceSelectModalData {
    output: string;
}

@Component({
    selector: 'source-select-modal',
    template: `
        <div
            class="bg-base-100 fixed inset-0 flex flex-col items-center overflow-auto px-8 py-16"
        >
            <source-select [output]="output" (source)="close()"></source-select>
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                class="absolute top-8 right-8"
            >
                <icon aria-hidden="true">close</icon>
            </button>
        </div>
    `,
    imports: [
        TranslatePipe,
        DialogCloseDirective,
        IconComponent,
        SourceSelectComponent,
    ],
})
export class SourceSelectModalComponent {
    private _data = inject<SourceSelectModalData>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, SourceSelectModalComponent>>(DialogRef);

    public readonly output = this._data.output;

    public close() {
        this._dialog_ref.close();
    }
}
