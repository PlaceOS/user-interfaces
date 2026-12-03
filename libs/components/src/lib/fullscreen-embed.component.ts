import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { DialogCloseDirective } from './controls/dialog';
import { IconComponent } from './icon.component';
import { SafePipe } from './safe.pipe';
import { TranslatePipe } from './translate.pipe';

/**
 * Shows a page full screen in a dialog. Open it with the page URL as the
 * dialog data. The close button is at the top left, because embedded apps
 * usually put their own actions at the top right.
 */
@Component({
    selector: 'fullscreen-embed',
    template: `
        <div class="bg-base-200 relative h-screen w-screen">
            <button
                icon
                ripple
                appDialogClose
                class="border-base-300 bg-base-100 absolute top-[calc(env(safe-area-inset-top)+0.5rem)] left-[calc(env(safe-area-inset-left)+0.5rem)] rounded border"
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
