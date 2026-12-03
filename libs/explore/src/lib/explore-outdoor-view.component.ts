import { Component, inject } from '@angular/core';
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
 */
@Component({
    selector: 'explore-outdoor-view',
    template: `
        <section
            class="bg-base-100 absolute inset-0"
            [attr.aria-label]="'EXPLORE.WAYFINDING_OUTSIDE' | translate"
        >
            @if (wayfinding.outdoor_view(); as view) {
                <outdoor-map
                    class="absolute inset-0"
                    [overlays]="view.overlays"
                    [lines]="view.lines"
                    [padding]="padding"
                />
            }
            <button
                icon
                ripple
                close
                class="bg-base-100 border-base-300 absolute top-2 left-2 border shadow"
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                (click)="wayfinding.showOutdoor(false)"
            >
                <icon>close</icon>
            </button>
        </section>
    `,
    imports: [IconComponent, OutdoorMapComponent, TranslatePipe],
})
export class ExploreOutdoorViewComponent {
    public readonly wayfinding = inject(ExploreWayfindingService);
    /**
     * Keeps the route clear of the directions panel: on the right on wide
     * screens, and over the bottom half on phones
     */
    public readonly padding: OutdoorMapPadding = matchMedia(
        '(min-width: 768px)',
    ).matches
        ? { top: 64, right: 368, bottom: 48, left: 64 }
        : { top: 64, right: 48, bottom: Math.round(innerHeight / 2), left: 48 };
}
