import {
    afterNextRender,
    Component,
    DestroyRef,
    ElementRef,
    inject,
    viewChild,
} from '@angular/core';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import {
    OutdoorMapComponent,
    OutdoorMapPadding,
} from 'libs/components/src/lib/outdoor-map.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

import { ExploreWayfindingService } from './explore-wayfinding.service';

/**
 * Street map of a route between buildings: the walk outside, with the plans
 * of the levels the route leaves and enters by. Shown over the map while
 * `ExploreWayfindingService.outdoor` is on. The map under it must be inert.
 * Focus goes to its Close button when it opens, and back to the control
 * that opened it when it closes.
 */
@Component({
    selector: 'explore-outdoor-view',
    template: `
        <section
            class="bg-base-100 absolute inset-0"
            [attr.aria-label]="'EXPLORE.WAYFINDING_OUTSIDE' | translate"
        >
            <!-- Before the map, so Tab goes from Close to the map -->
            <button
                #close
                icon
                ripple
                close
                class="bg-base-100 border-base-300 absolute top-2 left-2 z-10 border shadow"
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                (click)="wayfinding.showOutdoor(false)"
            >
                <icon>close</icon>
            </button>
            @if (wayfinding.outdoor_view(); as view) {
                <outdoor-map
                    class="absolute inset-0"
                    [overlays]="view.overlays"
                    [lines]="view.lines"
                    [padding]="padding"
                />
            }
        </section>
    `,
    imports: [IconComponent, OutdoorMapComponent, TranslatePipe],
})
export class ExploreOutdoorViewComponent {
    public readonly wayfinding = inject(ExploreWayfindingService);
    private readonly _close =
        viewChild.required<ElementRef<HTMLElement>>('close');
    /**
     * Keeps the route clear of the directions panel: on the right on wide
     * screens, and over the bottom half on phones
     */
    public readonly padding: OutdoorMapPadding = matchMedia(
        '(min-width: 768px)',
    ).matches
        ? { top: 64, right: 368, bottom: 48, left: 64 }
        : { top: 64, right: 48, bottom: Math.round(innerHeight / 2), left: 48 };

    constructor() {
        const opener = document.activeElement;
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        afterNextRender(() => this._close().nativeElement.focus());
        inject(DestroyRef).onDestroy(() => {
            // Only when focus is in this view, not when the user moved it
            const active = document.activeElement;
            const inside =
                !active || active === document.body || host.contains(active);
            if (inside && opener instanceof HTMLElement && opener.isConnected) {
                opener.focus();
            }
        });
    }
}
