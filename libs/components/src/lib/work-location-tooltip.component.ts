import { Component, OnInit, inject, signal } from '@angular/core';
import {
    WorktimePreference,
    currentUser,
    i18n,
    notifyError,
    reloadUserData,
    userSignal,
} from '@placeos/common';
import { users } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import {
    addDays,
    format,
    isBefore,
    parse,
    set,
    startOfDay,
    startOfMinute,
} from 'date-fns';

import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { WFHSettingsModalComponent } from 'libs/users/src/lib/wfh-settings-modal.component';
import { TooltipDirective } from './controls/tooltip.directive';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

/** Work overrides as the JSON body of the users API */
function workOverridesBody(overrides: Record<string, WorktimePreference>) {
    return Object.fromEntries(
        Object.entries(overrides).map(([date, { day_of_week, blocks }]) => [
            date,
            {
                day_of_week,
                blocks: blocks.map(({ start_time, end_time, location }) => ({
                    start_time,
                    end_time,
                    location,
                })),
            },
        ]),
    );
}

/**
 * Set the location of one time block in today's work preference. Saves the
 * change as a work override on the current user and returns the overrides.
 * If the save fails, shows an error and returns the overrides unchanged.
 */
export async function saveTodayWorkLocation(
    preference: WorktimePreference,
    index: number,
    location: string,
): Promise<Record<string, WorktimePreference>> {
    const user = currentUser();
    const date = format(Date.now(), 'yyyy-MM-dd');
    const new_overrides = {
        ...user.work_overrides,
        [date]: {
            ...preference,
            blocks: [
                ...preference.blocks.slice(0, index),
                { ...preference.blocks[index], location },
                ...preference.blocks.slice(index + 1),
            ],
        },
    };
    for (const key in new_overrides) {
        const key_date = parse(key, 'yyyy-MM-dd', new Date());
        if (
            !new_overrides[key].blocks.length ||
            isBefore(key_date, addDays(startOfDay(Date.now()), -1))
        ) {
            delete new_overrides[key];
        }
    }
    try {
        await users
            .update({
                id: user.id,
                body: { work_overrides: workOverridesBody(new_overrides) },
            })
            .then(orThrow);
    } catch {
        notifyError('Unable to save your work location.');
        return user.work_overrides;
    }
    reloadUserData();
    return new_overrides;
}

@Component({
    selector: 'work-location-tooltip',
    template: `
        <div
            class="bg-base-100 relative -top-12 -right-1 flex w-74 flex-col overflow-hidden rounded-sm shadow-sm"
        >
            <div class="flex items-center justify-between px-2">
                <h3 class="px-2 py-4 font-medium">
                    {{ 'COMMON.WORK_LOCATION' | translate }}
                </h3>
                <button
                    [attr.aria-label]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    icon
                    ripple
                    [appTooltip]="'COMMON.WORK_LOCATION_EDIT' | translate"
                    appTooltipPosition="left"
                    class="hover:bg-base-200"
                    (click)="editSettings()"
                >
                    <icon>edit_note</icon>
                </button>
            </div>
            <h3 class="px-4 text-sm font-medium">
                {{ now | date: 'fullDate' }}
            </h3>
            @if (active_preference?.blocks?.length) {
                <div class="pb-2">
                    @for (
                        block of active_preference?.blocks;
                        track block;
                        let i = $index
                    ) {
                        <div
                            class="relative flex items-center px-4 py-2"
                            [class.opacity-30]="now > timeFrom(block.end_time)"
                        >
                            <div
                                class="bg-base-200 z-20 flex h-10 w-10 items-center justify-center rounded-full"
                                [class.bg-base-200]="
                                    now < timeFrom(block.start_time) ||
                                    now > timeFrom(block.end_time)
                                "
                                [class.bg-info]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                                [class.text-info-content]="
                                    now >= timeFrom(block.start_time) &&
                                    now <= timeFrom(block.end_time)
                                "
                            >
                                <icon class="text-2xl">{{
                                    location_icon(timeFrom(block.start_time))
                                }}</icon>
                            </div>
                            <div class="ml-2 flex-1">
                                <button
                                    ripple
                                    class="hover:bg-base-200 flex items-center space-x-2 rounded-sm px-2 py-1 font-medium"
                                    [cdkMenuTriggerFor]="work_menu"
                                >
                                    <div>
                                        {{
                                            location(timeFrom(block.start_time))
                                        }}
                                    </div>
                                    <icon>expand_more</icon>
                                </button>
                                <ng-template #work_menu
                                    ><div cdkMenu>
                                        @for (loc of locations(); track loc) {
                                            <button
                                                cdkMenuItem
                                                (click)="setLocation(i, loc.id)"
                                            >
                                                <div
                                                    class="flex items-center space-x-2"
                                                >
                                                    <icon class="text-2xl">{{
                                                        loc.icon
                                                    }}</icon>
                                                    <div class="pr-8">
                                                        {{
                                                            loc.name | translate
                                                        }}
                                                    </div>
                                                </div>
                                            </button>
                                        }
                                    </div></ng-template
                                >
                                <div class="px-2 text-xs opacity-60">
                                    {{
                                        timeFrom(block.start_time)
                                            | date: 'shortTime'
                                    }}
                                    &ndash;
                                    {{
                                        timeFrom(block.end_time)
                                            | date: 'shortTime'
                                    }}
                                </div>
                            </div>
                            @if (i > 0) {
                                <div
                                    class="border-base-200 absolute -top-2 left-7 h-4 w-0 -translate-x-px border-l-2 border-dashed"
                                ></div>
                            }
                        </div>
                    }
                </div>
            } @else {
                <div
                    class="flex w-full flex-col items-center justify-center space-y-2 p-8 opacity-30"
                >
                    <icon class="text-6xl">event_busy</icon>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EMPTY' | translate }}
                    </p>
                    <p class="text-center text-sm">
                        {{ 'COMMON.WORK_LOCATION_EDIT_INFO' | translate }}
                    </p>
                </div>
            }
        </div>
    `,
    styles: [``],
    imports: [
        CommonModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        TooltipDirective,
        TranslatePipe,
        IconComponent,
    ],
})
export class WorkLocationTooltipComponent implements OnInit {
    private _dialog = inject(Dialog);
    /** Labels read the user signal, so they update when the user reloads */
    private _user = userSignal();

    public readonly locations = signal([]);
    public readonly settings = signal<WorktimePreference[]>(undefined);
    public readonly overrides = signal<Record<string, WorktimePreference>>({});

    public get active_preference() {
        const date = format(new Date(), 'yyyy-MM-dd');
        if (this.overrides()[date]) return this.overrides()[date];
        return this.settings()?.find(
            (pref) => pref.day_of_week === new Date().getDay(),
        );
    }

    public get now() {
        return startOfMinute(Date.now()).getTime();
    }

    public ngOnInit() {
        const user = currentUser();
        this.settings.set(user.work_preferences);
        this.overrides.set(user.work_overrides);
        this.locations.set([
            { id: 'wfo', name: i18n('COMMON.WORK_OFFICE'), icon: 'business' },
            { id: 'wfh', name: i18n('COMMON.WORK_HOME'), icon: 'home' },
            { id: 'aol', name: i18n('COMMON.WORK_LEAVE'), icon: 'event_busy' },
            { id: 'sick', name: i18n('COMMON.WORK_SICK'), icon: 'sick' },
        ]);
    }

    public location_icon(time: number) {
        return this._user().location_icon(time + 1 * 60 * 1000);
    }

    public location(time: number) {
        return this._user().location_name_time(time + 1 * 60 * 1000);
    }

    public timeFrom(hours: number) {
        return startOfMinute(
            set(new Date(), {
                hours: Math.floor(hours),
                minutes: (hours * 60) % 60,
                seconds: 0,
                milliseconds: 0,
            }),
        ).getTime();
    }

    public editSettings() {
        this._dialog.open(WFHSettingsModalComponent);
    }

    public async setLocation(index: number, location: string) {
        this.overrides.set(
            await saveTodayWorkLocation(
                this.active_preference,
                index,
                location,
            ),
        );
    }
}
