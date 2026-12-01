import { Dialog } from '@angular/cdk/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { Component, inject } from '@angular/core';
import { IconComponent, TranslatePipe } from '@placeos/components';
import {
    isSearchShortcut,
    openSearchPalette,
    searchPaletteOpen,
} from './search-palette.component';

/**
 * Search button of the topbar. It opens the search palette, also with ⌘K or
 * Ctrl+K. The topbar stays on the page in sidebar mode, so this shortcut also
 * serves the sidebar.
 */
@Component({
    selector: 'global-search',
    host: { '(window:keydown)': 'onShortcut($event)' },
    template: `
        <button
            icon
            ripple
            type="button"
            name="global-search"
            aria-haspopup="dialog"
            class="h-10 w-10 rounded-full"
            [class.bg-base-200]="!active()"
            [class.bg-secondary]="active()"
            [class.text-secondary-content]="active()"
            [attr.aria-expanded]="active()"
            [attr.aria-label]="'APP.WORKPLACE.GLOBAL_SEARCH_LABEL' | translate"
            (click)="open()"
        >
            <icon class="text-2xl">search</icon>
        </button>
    `,
    styles: [
        `
            :host {
                display: block;
                width: 3rem;
            }
        `,
    ],
    imports: [IconComponent, TranslatePipe],
})
export class GlobalSearchComponent {
    private _dialog = inject(Dialog);
    private _overlay = inject(Overlay);

    /** Whether the palette shows, so the button shows as pressed */
    public readonly active = searchPaletteOpen();

    public open() {
        openSearchPalette(this._dialog, this._overlay);
    }

    public onShortcut(event: KeyboardEvent) {
        if (!isSearchShortcut(event)) return;
        event.preventDefault();
        this.open();
    }
}
