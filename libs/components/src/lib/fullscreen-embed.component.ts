import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { DialogCloseDirective } from './controls/dialog';
import { IconComponent } from './icon.component';
import { SafePipe } from './safe.pipe';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'fullscreen-embed',
    template: `
        <div class="bg-base-200 relative h-screen w-screen">
            <button
                icon
                ripple
                appDialogClose
                class="border-base-300 bg-base-100 absolute top-2 right-2 rounded border"
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
            <iframe
                class="h-full w-full"
                [title]="'APP.WORKPLACE.EMBED_TITLE' | translate"
                [src]="embed_url() | safe: 'resource'"
            ></iframe>
        </div>
    `,
    styles: [``],
    imports: [IconComponent, SafePipe, TranslatePipe, DialogCloseDirective],
})
export class FullscreenEmbedComponent {
    private _data: string = inject(DIALOG_DATA);
    public readonly embed_url = signal(this._data);
}
