import { Component, computed, inject } from '@angular/core';
import {
    BindingDirective,
    IconComponent,
    MediaDurationPipe,
    TranslatePipe,
} from '@placeos/components';
import { ControlStateService } from './control-state.service';
import { PulseOnChangeDirective } from './ui/pulse-on-change.directive';
import { VolumeControlComponent } from './ui/volume-control.component';

@Component({
    selector: 'control-status-bar',
    template: `
        @if (capture_mod()) {
            <div
                recording
                animate.enter="motion-fade-in"
                class="divide-base-200 text-base-content flex items-center divide-x overflow-x-auto text-xs max-sm:w-full"
            >
                <div hidden>
                    <i
                        binding
                        [(model)]="rec_status"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="status"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_title"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="title"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_remaining"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="remaining"
                    ></i>
                    <i
                        binding
                        [(model)]="rec_next"
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        bind="next"
                    ></i>
                </div>
                <div
                    class="flex h-12 w-24 items-center justify-center p-2 text-center"
                >
                    {{ rec_title || '~Unnamed Recording~' }}
                </div>
                <div class="flex h-12 w-12 items-center justify-center">
                    <button
                        place-action="stop"
                        icon
                        [attr.aria-label]="
                            'APP.CONTROL.RECORDING_STOP' | translate
                        "
                        ripple
                        class="rounded-none"
                        [disabled]="!rec_status || rec_status === 'stopped'"
                        binding
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        onEvent="click"
                        exec="stop"
                    >
                        <icon aria-hidden="true">stop</icon>
                    </button>
                </div>
                <div class="flex h-12 w-12 items-center justify-center">
                    <button
                        [attr.place-action]="
                            rec_status === 'playing' ? 'pause' : 'start'
                        "
                        icon
                        [attr.aria-label]="
                            (rec_status === 'playing'
                                ? 'APP.CONTROL.RECORDING_PAUSE'
                                : 'APP.CONTROL.RECORDING_START'
                            ) | translate
                        "
                        ripple
                        class="rounded-none"
                        binding
                        [sys]="id"
                        [mod]="capture_mod()?.mod"
                        onEvent="click"
                        [exec]="rec_status === 'playing' ? 'pause' : 'start'"
                    >
                        <icon aria-hidden="true">{{
                            rec_status === 'playing' ? 'pause' : 'play_arrow'
                        }}</icon>
                    </button>
                </div>
                <div class="flex h-12 w-32 flex-col p-2">
                    <div
                        class="rounded-sm p-2 text-center uppercase transition-colors duration-(--motion-fast)"
                        [pulseOnChange]="rec_status"
                        [class.bg-error]="rec_status === 'playing'"
                        [class.text-error-content]="rec_status === 'playing'"
                        [class.bg-warning]="rec_status === 'paused'"
                        [class.text-warning-content]="rec_status === 'paused'"
                        [class.bg-base-300]="rec_status === 'stopped'"
                    >
                        {{
                            (rec_status === 'playing'
                                ? 'APP.CONTROL.STATE_RECORDING'
                                : rec_status === 'paused'
                                  ? 'APP.CONTROL.STATE_PAUSED'
                                  : 'APP.CONTROL.STATE_IDLE'
                            ) | translate
                        }}
                    </div>
                </div>
                <div class="h-12 p-2">
                    <label>{{ 'APP.CONTROL.REMAINING' | translate }}</label>
                    <div class="">{{ rec_remaining | mediaDuration }}</div>
                </div>
                <div class="h-12 p-2">
                    <label>{{
                        'APP.CONTROL.NEXT_RECORDING' | translate
                    }}</label>
                    <div class="">{{ rec_next | mediaDuration }}</div>
                </div>
            </div>
        }
        <div class="flex-1"></div>
        @if (has_master_audio() !== false) {
            <control-volume
                class="text-base-content w-full px-4 py-2 sm:w-lg sm:max-w-[50%]"
            />
        }
    `,
    styles: [
        `
            :host {
                display: flex;
                align-items: center;
                height: 3.5rem;
                overflow: hidden;
            }

            /* Phones put recording controls and volume on separate rows */
            @media (width < 40rem), (height < 30rem) {
                :host {
                    flex-wrap: wrap;
                    height: auto;
                    min-height: 3.5rem;
                }
            }
        `,
    ],
    imports: [
        BindingDirective,
        PulseOnChangeDirective,
        VolumeControlComponent,
        IconComponent,
        MediaDurationPipe,
        TranslatePipe,
    ],
})
export class ControlStatusBarComponent {
    private _state = inject(ControlStateService);

    public readonly has_master_audio = this._state.has_master_audio;

    public readonly capture_mod = computed(() => this._state.capture_list()[0]);

    public rec_status: string;
    public rec_title: string;
    public rec_remaining: number;
    public rec_next: number;

    public get id() {
        return this._state.id;
    }
}
