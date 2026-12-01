import { Component, inject, signal } from '@angular/core';
import { SettingsService, Space } from '@placeos/common';
import { generateQRCode } from '@placeos/common/qr-code';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

const DEFAULT_PATH = `workplace/#/explore?space={{id}}`;

@Component({
    selector: 'explore-book-qr',
    template: `
        <header>
            <h2 class="truncate">
                {{
                    'EXPLORE.BOOK_RESOURCE' | translate: { name: space()?.name }
                }}
            </h2>
            <div class="flex-1"></div>
            <button
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                icon
                ripple
                appDialogClose
            >
                <icon>close</icon>
            </button>
        </header>
        <main class="p-4">
            <img class="m-auto h-64 w-64" [src]="qr_code()" />
        </main>
    `,
    styles: [``],
    imports: [TranslatePipe, IconComponent, DialogCloseDirective],
})
export class ExploreBookQrComponent {
    _data = inject<{
        space: Space;
    }>(DIALOG_DATA);
    private _settings = inject(SettingsService);

    public readonly space = signal(this._data.space);
    public readonly qr_code = signal(
        generateQRCode(
            `${location.origin}${(
                this._settings.get('app.booking_qr_path') || DEFAULT_PATH
            ).replace('{{id}}', this._data.space?.email)}`,
        ),
    );
}
