import { Component, computed, inject } from '@angular/core';
import { IconComponent, TranslatePipe } from '@placeos/components';

import { ControlStateService } from '../control-state.service';

/**
 * Mute button and slider for the master volume of the active room.
 * Used by the status bar and the video wall page. The parent hides it when
 * the room has no master audio.
 */
@Component({
    selector: 'control-volume',
    template: `
        <button
            icon
            ripple
            mute
            type="button"
            [attr.aria-label]="'APP.CONTROL.MUTE' | translate"
            [attr.aria-pressed]="!!system()?.mute"
            (click)="toggleMute()"
        >
            <icon aria-hidden="true">{{ volume_icon() }}</icon>
        </button>
        <input
            #slider
            type="range"
            min="0"
            max="100"
            step="1"
            class="min-w-0 flex-1 transition-opacity duration-(--motion-fast)"
            [class.opacity-50]="system()?.mute"
            [attr.aria-label]="'APP.CONTROL.VOLUME' | translate"
            [value]="system()?.volume || 0"
            (input)="setVolume(slider.valueAsNumber)"
        />
    `,
    styles: [
        `
            :host {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
        `,
    ],
    imports: [IconComponent, TranslatePipe],
})
export class VolumeControlComponent {
    private _state = inject(ControlStateService);

    public readonly system = this._state.system;

    public readonly volume_icon = computed(() => {
        const sys = this.system();
        if (sys?.mute) return 'volume_off';
        return sys?.volume > 0 ? 'volume_up' : 'volume_mute';
    });

    /** Set the master volume. Moving the slider while muted also unmutes. */
    public setVolume(value: number) {
        if (this.system()?.mute) this._state.setMute(false);
        this._state.setVolume(value);
    }

    public toggleMute() {
        this._state.setMute(!this.system()?.mute);
    }
}
