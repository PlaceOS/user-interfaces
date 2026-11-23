import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { users } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { addDays, set, startOfMinute, startOfWeek } from 'date-fns';

import {
    currentUser,
    i18n,
    notifyError,
    reloadUserData,
    WorktimeBlock,
    WorktimePreference,
} from '@placeos/common';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { TimeFieldComponent } from 'libs/form-fields/src/lib/time-field.component';

@Component({
    selector: `wfh-settings-modal`,
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{ 'COMMON.WORK_LOCATION_SETTINGS' | translate }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                    class="bg-base-200"
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main
                class="relative flex max-h-[calc(100vh-9rem)] w-160 max-w-full flex-col space-y-2 overflow-x-hidden overflow-y-auto rounded-sm px-2 py-4 sm:max-h-[65vh] sm:p-4"
            >
                <div
                    class="border-base-300 relative mb-4 flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                >
                    @for (day of days; track day) {
                        <div class="flex flex-1 flex-col items-center pt-2">
                            <div class="text-xs font-bold uppercase">
                                {{ day | date: 'EEE' }}
                            </div>
                            <input
                                type="checkbox"
                                class="my-3"
                                [attr.aria-label]="day | date: 'EEEE'"
                                [ngModel]="weekdays_enabled()[day.getDay()]"
                                (ngModelChange)="
                                    setWeekdayEnabled(day.getDay(), $event);
                                    $event && initialiseDay(day.getDay())
                                "
                            />
                        </div>
                    }
                    <h3
                        class="bg-base-100 absolute top-0 left-2 -translate-y-1/2 px-2"
                    >
                        {{ 'COMMON.WORK_DAYS' | translate }}
                    </h3>
                </div>
                @if (has_working_days()) {
                    <div
                        class="border-base-300 relative flex w-full flex-col items-center justify-between space-y-4 rounded-sm border px-2 pt-6 pb-4 sm:px-4"
                    >
                        @for (day of days; track day) {
                            @if (weekdays_enabled()[day.getDay()]) {
                                <div
                                    class="border-base-200 relative flex w-full items-center justify-between space-x-2 rounded-sm border p-2"
                                >
                                    <div class="w-1/2 flex-1 space-y-2 pt-2">
                                        @for (
                                            block of settings()[day.getDay()]
                                                .blocks;
                                            track block;
                                            let i = $index
                                        ) {
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(
                                                            block.start_time
                                                        )
                                                    "
                                                    (ngModelChange)="
                                                        setStartTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            (i > 0
                                                                ? settings()[
                                                                      day.getDay()
                                                                  ].blocks[
                                                                      i - 1
                                                                  ]?.end_time
                                                                : 0) || 0
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <a-time-field
                                                    [ngModel]="
                                                        timeFrom(block.end_time)
                                                    "
                                                    (ngModelChange)="
                                                        setEndTime(
                                                            block,
                                                            day.getDay(),
                                                            $event
                                                        )
                                                    "
                                                    [from]="
                                                        timeFrom(
                                                            block.start_time +
                                                                0.25
                                                        )
                                                    "
                                                    [no_error]="true"
                                                    class="w-1/4 flex-1"
                                                ></a-time-field>
                                                <app-form-field
                                                    class="no-subscript w-1/4 flex-1"
                                                >
                                                    <app-select
                                                        [(ngModel)]="
                                                            block.location
                                                        "
                                                    >
                                                        @for (
                                                            type of options();
                                                            track type
                                                        ) {
                                                            <app-option
                                                                [value]="
                                                                    type.id
                                                                "
                                                            >
                                                                {{ type.name }}
                                                            </app-option>
                                                        }
                                                    </app-select>
                                                </app-form-field>
                                                @if (i === 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_ADD'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        (click)="
                                                            addBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                        class="border-base-400 h-12 w-12 rounded-sm border"
                                                    >
                                                        <icon>add</icon>
                                                    </button>
                                                }
                                                @if (i !== 0) {
                                                    <button
                                                        [attr.aria-label]="
                                                            'COMMON.WORK_BLOCK_REMOVE'
                                                                | translate
                                                        "
                                                        icon
                                                        ripple
                                                        class="border-error text-error h-12 w-12 rounded-sm border"
                                                        (click)="
                                                            removeBlock(
                                                                settings()[
                                                                    day.getDay()
                                                                ],
                                                                i
                                                            )
                                                        "
                                                    >
                                                        <icon>delete</icon>
                                                    </button>
                                                }
                                            </div>
                                        }
                                    </div>
                                    <h3
                                        class="border-base-200 bg-base-100 bg-opacity-50 absolute top-0 left-2 -translate-y-1/2 rounded-sm border px-2 text-sm font-medium"
                                    >
                                        {{ day | date: 'EEEE' }}
                                    </h3>
                                </div>
                            }
                        }
                        <h3
                            class="bg-base-100 absolute top-0 left-2 m-0! -translate-y-1/2 px-2"
                        >
                            {{ 'COMMON.WORK_HOURS' | translate }}
                        </h3>
                    </div>
                } @else {
                    <div
                        class="flex flex-col items-center justify-center space-y-4 px-8 py-16"
                    >
                        <img src="assets/icons/no-results.svg" class="m-auto" />
                        <p class="opacity-30">
                            {{ 'COMMON.WORK_SETTINGS_EMPTY' | translate }}
                        </p>
                    </div>
                }
            </main>
        } @else {
            <div
                loading
                class="bg-base-100 relative flex h-72 w-[24rem] flex-col items-center justify-center space-y-2 overflow-hidden rounded-sm text-center"
            >
                <app-spinner [diameter]="32"></app-spinner>
                <p class="opacity-30">
                    {{ 'COMMON.WORK_SETTINGS_SAVE' | translate }}
                </p>
            </div>
        }
        @if (!loading()) {
            <footer class="border-base-200 flex justify-end border-t px-4 py-2">
                <button btn ripple class="w-48" (click)="saveChanges()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `,
    styles: [``],
    imports: [
        CommonModule,
        DialogCloseDirective,
        TranslatePipe,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        TimeFieldComponent,
        FormsModule,
        IconComponent,
        SpinnerComponent,
    ],
})
export class WFHSettingsModalComponent implements OnInit {
    private _data = inject<{
        local?: boolean;
        preferences?: WorktimePreference[];
    }>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, WFHSettingsModalComponent>>(DialogRef);

    public readonly options = signal<
        { id: string; name: string; icon: string }[]
    >([]);
    public readonly option = signal('');
    public readonly settings = signal<WorktimePreference[]>([]);
    public readonly weekdays_enabled = signal<Record<number, boolean>>({});
    public readonly loading = signal(false);
    public readonly days = new Array(7)
        .fill(0)
        .map((_, idx) => addDays(startOfWeek(addDays(Date.now(), 30)), idx));

    public readonly has_working_days = computed(() => {
        const weekdays_enabled = this.weekdays_enabled();
        return Object.keys(weekdays_enabled).some(
            (day) => weekdays_enabled[day],
        );
    });

    public readonly now = computed(() => startOfMinute(Date.now()).getTime());

    public ngOnInit() {
        const user = currentUser();
        const prefs = this._data?.local
            ? this._data.preferences
            : user.work_preferences;
        // Index by day of week, as the template and save look days up by
        // index. Copy each block so edits do not change the caller's data.
        const settings: WorktimePreference[] = [];
        const weekdays_enabled: Record<number, boolean> = {};
        for (const pref of prefs || []) {
            if (!pref) continue;
            const blocks = (pref.blocks || []).map((block) => ({ ...block }));
            settings[pref.day_of_week] = { ...pref, blocks };
            if (blocks.length) weekdays_enabled[pref.day_of_week] = true;
        }
        this.settings.set(settings);
        this.weekdays_enabled.set(weekdays_enabled);
        const options = [
            { id: 'wfo', name: i18n('COMMON.WORK_OFFICE'), icon: 'business' },
            { id: 'wfh', name: i18n('COMMON.WORK_HOME'), icon: 'home' },
            { id: 'aol', name: i18n('COMMON.WORK_LEAVE'), icon: 'event_busy' },
        ];
        this.options.set(options);
        this.option.set(options[0].id);
    }

    public timeFrom(hours: number) {
        return startOfMinute(
            set(addDays(new Date(), 1), {
                hours: Math.floor(hours),
                minutes: (hours * 60) % 60,
            }),
        ).getTime();
    }

    public fromTime(time: number) {
        const date = new Date(time);
        return date.getHours() + date.getMinutes() / 60;
    }

    public initialiseDay(day: number) {
        const settings = this.settings();
        if (!settings[day]) settings[day] = { day_of_week: day, blocks: [] };
        if (!settings[day].blocks) settings[day].blocks = [];
        if (settings[day].blocks.length === 0) {
            this.addBlock(settings[day], 0);
        }
        this.settings.set([...settings]);
    }

    public addBlock(pref: WorktimePreference, index: number) {
        pref.blocks.splice(index + 1, 0, {
            start_time: 9,
            end_time: 17,
            location: 'wfo',
        });
        this.cleanupBlocks(pref);
        this.settings.update((settings) => [...settings]);
    }

    public removeBlock(pref: WorktimePreference, index: number) {
        if (pref.blocks.length <= 1) return;
        pref.blocks.splice(index, 1);
        this.settings.update((settings) => [...settings]);
    }

    public setEndTime(block: WorktimeBlock, day: number, time: number) {
        setTimeout(() => {
            block.end_time = this.fromTime(time);
            this.cleanupBlocks(this.settings()[day]);
            this.settings.update((settings) => [...settings]);
        }, 50);
    }

    public setStartTime(block: WorktimeBlock, day: number, time: number) {
        setTimeout(() => {
            block.start_time = this.fromTime(time);
            this.cleanupBlocks(this.settings()[day]);
            this.settings.update((settings) => [...settings]);
        }, 50);
    }

    public cleanupBlocks(pref: WorktimePreference) {
        if (!pref?.blocks?.length) return;
        for (let i = 0; i < pref.blocks.length; i++) {
            const block = pref.blocks[i];
            if (i > 0) {
                if (block.start_time < pref.blocks[i - 1].end_time) {
                    block.start_time = pref.blocks[i - 1].end_time;
                }
            }
            if (block.end_time <= block.start_time) {
                block.end_time = block.start_time + 1;
            }
        }
    }

    public async saveChanges(close = true) {
        this.loading.set(true);
        this._dialog_ref.disableClose = true;
        const new_settings = new Array(7)
            .fill(0)
            .map((_, idx) => ({ day_of_week: idx, blocks: [] }));
        for (const day of this.days) {
            const day_of_week = day.getDay();
            if (this.weekdays_enabled()[day_of_week]) {
                new_settings[day_of_week] = {
                    day_of_week: day_of_week,
                    blocks: this.settings()[day_of_week].blocks,
                };
            }
        }
        if (!this._data?.local) {
            try {
                const user = await users.current().then(orThrow);
                // A PATCH of the changed fields. The v7 user has `null` for
                // absent fields, which the server would save.
                await users
                    .update({
                        id: user.id,
                        body: {
                            groups: user.groups.filter(
                                (_) => !_.startsWith('placeos_'),
                            ),
                            work_preferences: new_settings.map((pref) => ({
                                day_of_week: pref.day_of_week,
                                blocks: pref.blocks.map(
                                    ({ start_time, end_time, location }) => ({
                                        start_time,
                                        end_time,
                                        location,
                                    }),
                                ),
                            })),
                        },
                    })
                    .then(orThrow);
            } catch (error) {
                notifyError('Unable to save user work preferences.');
                throw error;
            } finally {
                this.loading.set(false);
                this._dialog_ref.disableClose = false;
            }
        } else {
            this.loading.set(false);
            this._dialog_ref.disableClose = false;
        }
        if (close) {
            if (!this._data?.local) reloadUserData();
            this._dialog_ref.close(new_settings);
        }
    }

    public setWeekdayEnabled(day: number, enabled: boolean) {
        this.weekdays_enabled.update((current) => ({
            ...current,
            [day]: enabled,
        }));
    }
}
