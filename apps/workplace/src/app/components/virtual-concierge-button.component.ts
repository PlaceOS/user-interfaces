import { Dialog } from '@angular/cdk/dialog';
import { createGlobalPositionStrategy } from '@angular/cdk/overlay';
import { Component, computed, inject, Injector } from '@angular/core';
import { settingSignal } from '@placeos/common';
import {
    FullscreenEmbedComponent,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { SidebarEmbedComponent } from './sidebar-embed.component';

@Component({
    selector: 'virtual-concierge-button',
    template: `
        @if (virtual_concierge_url()) {
            <button
                icon
                ripple
                class="bg-base-100 border-base-300 fixed top-72 right-2 z-10 h-14 w-14 border shadow-md"
                [attr.aria-label]="
                    'APP.WORKPLACE.VIRTUAL_CONCIERGE' | translate
                "
                (click)="viewVirtualConcierge()"
            >
                @if (virtual_concierge_icon()) {
                    <img
                        class="z-10 h-12"
                        alt=""
                        [src]="virtual_concierge_icon()"
                    />
                } @else {
                    <icon class="text-3xl">support_agent</icon>
                }
            </button>
        }
    `,
    styles: [``],
    imports: [IconComponent, TranslatePipe],
})
export class VirtualConciergeButtonComponent {
    private readonly _dialog = inject(Dialog);
    private readonly _injector = inject(Injector);

    private readonly _configured_url = settingSignal(
        'virtual_concierge.url',
        '',
    );
    private readonly _legacy_url = settingSignal('virtual_concierge_url', '');

    public readonly virtual_concierge_url = computed(
        () => this._configured_url() || this._legacy_url(),
    );
    /** URL of the image for the button. A default icon shows when empty */
    public readonly virtual_concierge_icon = settingSignal(
        'virtual_concierge.icon',
        '',
    );
    public readonly virtual_concierge_display = settingSignal<
        'fullscreen' | 'sidebar'
    >('virtual_concierge.display', 'fullscreen');
    public readonly virtual_concierge_side = settingSignal<'left' | 'right'>(
        'virtual_concierge.side',
        'left',
    );

    public viewVirtualConcierge() {
        const url = this.virtual_concierge_url();
        const is_sidebar = this.virtual_concierge_display() === 'sidebar';
        const side = this.virtual_concierge_side();
        const position = createGlobalPositionStrategy(this._injector).top('0');
        if (side === 'right') position.right('0');
        else position.left('0');
        if (is_sidebar) {
            this._dialog.open(SidebarEmbedComponent, {
                data: { url, side },
                height: '100vh',
                width: '28rem',
                maxWidth: '100vw',
                positionStrategy: position,
                panelClass: [
                    'sidebar-embed-dialog',
                    `sidebar-embed-dialog-${side}`,
                ],
            });
            return;
        }
        this._dialog.open(FullscreenEmbedComponent, {
            data: url,
        });
    }
}
