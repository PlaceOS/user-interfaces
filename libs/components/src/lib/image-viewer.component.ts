import { DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, inject } from '@angular/core';
import { AuthenticatedImageDirective } from './authenticated-image.directive';
import { DialogCloseDirective } from './controls/dialog';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'image-viewer',
    template: `
        <div class="bg-base-200 h-screen w-screen">
            <img
                auth
                alt=""
                class="h-full w-full object-contain object-center"
                [source]="url"
            />
            <button
                class="bg-base-100 absolute top-1 right-1"
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </div>
    `,
    styles: [``],
    imports: [
        IconComponent,
        AuthenticatedImageDirective,
        DialogCloseDirective,
        TranslatePipe,
    ],
})
export class ImageViewerComponent {
    public readonly url = inject(DIALOG_DATA);
}
