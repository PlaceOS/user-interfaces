import { Component, inject } from '@angular/core';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { ExploreStateService } from './explore-state.service';

@Component({
    selector: `explore-zoom-controls`,
    template: `
        <div
            class="bg-base-100 divide-base-300 border-base-300 flex flex-col divide-y overflow-hidden rounded-lg border shadow-md"
        >
            <button
                [attr.aria-label]="'EXPLORE.ZOOM_IN' | translate"
                z-in
                icon
                ripple
                class="hover:bg-base-200"
                (click)="zoomIn()"
                [appTooltip]="'EXPLORE.ZOOM_IN' | translate"
            >
                <icon>add</icon>
            </button>
            <button
                [attr.aria-label]="'EXPLORE.ZOOM_OUT' | translate"
                z-out
                icon
                ripple
                class="hover:bg-base-200"
                (click)="zoomOut()"
                [appTooltip]="'EXPLORE.ZOOM_OUT' | translate"
            >
                <icon>remove</icon>
            </button>
            <button
                [attr.aria-label]="'EXPLORE.ZOOM_RESET' | translate"
                reset
                icon
                ripple
                class="hover:bg-base-200"
                (click)="reset()"
                [appTooltip]="'EXPLORE.ZOOM_RESET' | translate"
            >
                <icon>autorenew</icon>
            </button>
        </div>
    `,
    styles: [``],
    imports: [TranslatePipe, IconComponent, TooltipDirective],
})
export class ExploreZoomControlComponent {
    private _state = inject(ExploreStateService);

    public readonly zoomIn = () =>
        this._state.setPositions(
            Math.min(10, this._state.positions.zoom * 1.2),
            this._state.positions.center,
        );
    public readonly zoomOut = () =>
        this._state.setPositions(
            Math.max(1, this._state.positions.zoom * (1 / 1.2)),
            this._state.positions.center,
        );
    public readonly reset = () =>
        this._state.setPositions(1, { x: 0.5, y: 0.5 });
}
