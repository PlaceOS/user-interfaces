import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import {
    BindingDirective,
    CustomTooltipData,
    IconComponent,
    SettingsToggleComponent,
    TranslatePipe,
} from '@placeos/components';

import { FormsModule } from '@angular/forms';
import { ControlStateService } from '../control-state.service';
import { execCommand } from '../exec-command';
import { popupColumnClasses } from './popup-columns';

/** Delay before a change goes to the other microphones of a control */
const SEND_DELAY = 100;

/**
 * One microphone control. Microphones that have the same name share a
 * control. The control shows the state of `mic`, and sends its changes to
 * `mic` and to `others`.
 */
interface MicGroup {
    /** Key of the control in the `volume` and `mute` maps */
    key: string | number;
    /** First microphone that has the name */
    mic: any;
    /** Later microphones that have the same name */
    others: any[];
    /** Whether the microphones are mixer channels of the `microphones` list */
    mixer: boolean;
}

/**
 * Group microphones by name, in list order. A microphone without a name
 * keeps its own control.
 * @param list Microphones to group
 * @param mixer Whether the list is the `microphones` list of the system
 */
function groupMicrophones(list: any[] | null, mixer: boolean): MicGroup[] {
    const groups: MicGroup[] = [];
    const by_name = new Map<string, MicGroup>();
    for (const [index, mic] of (list ?? []).entries()) {
        const group = mic?.name ? by_name.get(mic.name) : undefined;
        if (group) {
            group.others.push(mic);
            continue;
        }
        // Mixer channels have no ID, and their name is unique in the groups
        const key = mixer
            ? `mixer:${mic?.name || index}`
            : (mic?.id ?? `input:${index}`);
        const next = { key, mic, others: [], mixer };
        if (mic?.name) by_name.set(mic.name, next);
        groups.push(next);
    }
    return groups;
}

@Component({
    selector: 'microphone-tooltip',
    template: `
        <div
            class="bg-base-100 my-2 flex flex-col items-center space-y-5 overflow-x-hidden overflow-y-auto rounded-sm p-2 shadow-sm max-sm:my-0 max-sm:max-w-none max-sm:flex-1 max-sm:rounded-none max-sm:shadow-none sm:max-h-[65vh]"
        >
            <h3
                class="bg-base-200 sticky top-0 z-20 w-full rounded-sm px-4 py-2 text-xl font-medium shadow-[0_-0.5rem_0_var(--base-100)] max-sm:hidden"
            >
                {{ 'APP.CONTROL.ACTION_MICS' | translate }}
            </h3>
            @if (mic_groups().length || mixer_groups().length) {
                <div class="grid w-full gap-x-2 gap-y-5" [class]="columns()">
                    @for (group of mic_groups(); track group.key) {
                        @let mic = group.mic;
                        <div
                            class="border-base-300 relative max-w-md min-w-[20rem] rounded-sm border p-2 max-sm:w-full max-sm:max-w-none max-sm:min-w-0"
                        >
                            <div
                                class="bg-base-100 absolute top-0 left-2 -translate-y-1/2 rounded-full rounded-sm px-2 py-1 text-sm font-medium"
                            >
                                {{ mic.name }}
                            </div>
                            @if (mic.rooms) {
                                <div class="flex flex-wrap">
                                    @for (room of mic.rooms; track room.name) {
                                        <div hidden>
                                            <i
                                                binding
                                                [sys]="id"
                                                [mod]="mic.module_id || mic.mod"
                                                [bind]="mic.binding"
                                                [(model)]="room.state"
                                            ></i>
                                        </div>
                                        <settings-toggle
                                            class="m-1 flex-1"
                                            [toggle]="true"
                                            [ngModel]="
                                                room.state !== mic.falsy_value
                                            "
                                            (ngModelChange)="
                                                setRoomMute(
                                                    mic.name,
                                                    room.name,
                                                    !$event
                                                )
                                            "
                                        >
                                            {{ room.name }}
                                        </settings-toggle>
                                    }
                                </div>
                            }
                            <div
                                class="mt-1 flex w-64 items-center space-x-2 p-4 max-sm:w-full"
                                [attr.name]="mic.id"
                            >
                                <button
                                    mute
                                    icon
                                    ripple
                                    [attr.aria-label]="
                                        'APP.CONTROL.MUTE_NAME'
                                            | translate: { name: mic.name }
                                    "
                                    [attr.aria-pressed]="!!mute[mic.id]"
                                    (click)="toggleMute(mic.id)"
                                >
                                    <icon aria-hidden="true">{{
                                        mute[mic.id]
                                            ? 'volume_off'
                                            : volume[mic.id] > 0
                                              ? 'volume_up'
                                              : 'volume_mute'
                                    }}</icon>
                                </button>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="1"
                                    class="flex-1"
                                    [attr.aria-label]="
                                        'APP.CONTROL.VOLUME_NAME'
                                            | translate: { name: mic.name }
                                    "
                                    [ngModel]="
                                        !mute[mic.id] ? volume[mic.id] : 0
                                    "
                                    (ngModelChange)="
                                        setVolume(mic.id, $event); onChange()
                                    "
                                />
                            </div>
                            @if (mic?.mod) {
                                <div hidden>
                                    <i
                                        binding
                                        [sys]="id"
                                        [mod]="mic.mod"
                                        bind="volume"
                                        exec="volume"
                                        [ignore]="changing()"
                                        [(model)]="volume[mic.id]"
                                    ></i>
                                    <i
                                        binding
                                        [sys]="id"
                                        [mod]="mic.mod"
                                        bind="mute"
                                        exec="mute"
                                        [(model)]="mute[mic.id]"
                                    ></i>
                                </div>
                            }
                        </div>
                    }
                    @for (group of mixer_groups(); track group.key) {
                        @let mic = group.mic;
                        @let key = group.key;
                        <div
                            class="border-base-300 relative max-w-md min-w-[20rem] rounded-sm border p-2 max-sm:w-full max-sm:max-w-none max-sm:min-w-0"
                        >
                            <div
                                class="bg-base-100 absolute top-0 left-2 -translate-y-1/2 rounded-full rounded-sm px-2 py-1 text-sm font-medium"
                            >
                                {{ mic.name }}
                            </div>
                            @if (mic.rooms) {
                                <div class="mt-2 flex flex-wrap">
                                    @for (room of mic.rooms; track room.name) {
                                        <div hidden>
                                            <i
                                                binding
                                                [sys]="id"
                                                [mod]="mic.module_id || mic.mod"
                                                [bind]="mic.binding"
                                                [(model)]="room.state"
                                            ></i>
                                        </div>
                                        <settings-toggle
                                            class="m-1 min-w-[40%] flex-1"
                                            [toggle]="true"
                                            [ngModel]="
                                                room.state !== mic.falsy_value
                                            "
                                            (ngModelChange)="
                                                setRoomMute(
                                                    mic.name,
                                                    room.name,
                                                    !$event
                                                )
                                            "
                                        >
                                            {{ room.name }}
                                        </settings-toggle>
                                    }
                                </div>
                            }
                            <div
                                class="mt-1 flex min-w-64 items-center space-x-2 pr-4"
                                [attr.name]="mic.name"
                            >
                                <button
                                    mute
                                    icon
                                    ripple
                                    [disabled]="!mic.mute_id?.length"
                                    [attr.aria-label]="
                                        'APP.CONTROL.MUTE_NAME'
                                            | translate: { name: mic.name }
                                    "
                                    [attr.aria-pressed]="!!mute[key]"
                                    (click)="toggleMute(key)"
                                >
                                    <icon aria-hidden="true">{{
                                        mute[key]
                                            ? 'volume_off'
                                            : volume[key] > 0
                                              ? 'volume_up'
                                              : 'volume_mute'
                                    }}</icon>
                                </button>
                                <input
                                    type="range"
                                    step="1"
                                    [min]="mic.min_level || 0"
                                    [max]="mic.max_level || 100"
                                    [disabled]="!mic.level_id?.length"
                                    class="flex-1"
                                    [attr.aria-label]="
                                        'APP.CONTROL.VOLUME_NAME'
                                            | translate: { name: mic.name }
                                    "
                                    [ngModel]="!mute[key] ? volume[key] : 0"
                                    (ngModelChange)="
                                        setVolume(key, $event); onChange()
                                    "
                                />
                            </div>
                            @if (mic.module_id) {
                                <div hidden>
                                    <i
                                        binding
                                        [sys]="id"
                                        [mod]="mic.module_id"
                                        [bind]="mic.level_feedback"
                                        exec="fader"
                                        [ignore]="changing()"
                                        [params]="[mic.level_id, volume[key]]"
                                        [(model)]="volume[key]"
                                    ></i>
                                    <i
                                        binding
                                        [sys]="id"
                                        [mod]="mic.module_id"
                                        [bind]="mic.mute_feedback"
                                        exec="mute"
                                        [params]="[mic.mute_id, mute[key]]"
                                        [(model)]="mute[key]"
                                    ></i>
                                </div>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div class="flex items-center justify-center p-8">
                    <p>{{ 'APP.CONTROL.MICS_EMPTY' | translate }}</p>
                </div>
            }
        </div>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        BindingDirective,
        FormsModule,
        SettingsToggleComponent,
        IconComponent,
    ],
})
export class MicrophoneTooltipComponent {
    private _state = inject(ControlStateService);
    private _tooltip = inject(CustomTooltipData);

    private _change_timeout: any;
    private _send_timeouts: Record<string, ReturnType<typeof setTimeout>> = {};

    /** Controls of the microphone inputs. Inputs with the same name share one */
    public readonly mic_groups = computed(() =>
        groupMicrophones(this._state.mic_list(), false),
    );
    /** Controls of the mixer microphones. The same name shares one control */
    public readonly mixer_groups = computed(() =>
        groupMicrophones(this._state.microphones(), true),
    );
    /** Grid column classes. One column for each 3 controls, up to 3 */
    public readonly columns = computed(() =>
        popupColumnClasses(
            this.mic_groups().length + this.mixer_groups().length,
            3,
        ),
    );
    /** Mapping of microphones to their volume */
    public readonly volume: Record<string | number, number> = {};
    /** Mapping of microphones to their mute state */
    public readonly mute: Record<string | number, boolean> = {};
    /** Close the tooltip */
    public readonly close = () => this._tooltip.close();

    public readonly changing = signal(false);

    public get id(): string {
        return this._state.id;
    }

    constructor() {
        inject(DestroyRef).onDestroy(() => {
            clearTimeout(this._change_timeout);
            for (const key in this._send_timeouts) {
                clearTimeout(this._send_timeouts[key]);
            }
        });
    }

    public setRoomMute(mic_name: string, room_name: string, state: boolean) {
        return execCommand(this.id, 'System', 'mic_room_selection', [
            mic_name,
            room_name,
            state,
        ]);
    }

    /** Set the level of a control. This unmutes the control */
    public setVolume(key: number | string, value: number) {
        const was_muted = !!this.mute[key];
        this.volume[key] = value;
        this.mute[key] = false;
        this._sendToOthers(key, 'volume');
        if (was_muted) this._sendToOthers(key, 'mute');
    }

    public toggleMute(key: number | string) {
        this.mute[key] = !this.mute[key];
        this._sendToOthers(key, 'mute');
    }

    /**
     * Send the level or mute state of a control to its other microphones.
     * The binding of the first microphone sends the change to that one.
     * Changes within the delay send once, with the last value, to the
     * microphones that share the control at that time.
     */
    private _sendToOthers(key: number | string, state: 'volume' | 'mute') {
        const name = `${state}:${key}`;
        if (this._send_timeouts[name]) return;
        this._send_timeouts[name] = setTimeout(() => {
            delete this._send_timeouts[name];
            const group = [...this.mic_groups(), ...this.mixer_groups()].find(
                (_) => _.key === key,
            );
            const value =
                state === 'volume' ? this.volume[key] : this.mute[key];
            for (const mic of group?.others ?? []) {
                if (!group.mixer) {
                    if (mic?.mod) execCommand(this.id, mic.mod, state, [value]);
                    continue;
                }
                const control_id =
                    state === 'volume' ? mic?.level_id : mic?.mute_id;
                if (!mic?.module_id || !control_id?.length) continue;
                execCommand(
                    this.id,
                    mic.module_id,
                    state === 'volume' ? 'fader' : 'mute',
                    [control_id, value],
                );
            }
        }, SEND_DELAY);
    }

    public onChange() {
        this.changing.set(true);
        clearTimeout(this._change_timeout);
        this._change_timeout = setTimeout(() => this.changing.set(false), 1000);
    }
}
