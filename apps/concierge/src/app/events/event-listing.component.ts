import { Clipboard } from '@angular/cdk/clipboard';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
    CalendarEvent,
    i18n,
    notifyError,
    notifyInfo,
    SettingsService,
    User,
} from '@placeos/common';
import {
    AuthenticatedImageDirective,
    BuildingPipe,
    CustomTooltipComponent,
    IconComponent,
    LevelPipe,
    ProgressBarComponent,
    SimpleTableComponent,
    TranslatePipe,
} from '@placeos/components';
import { publicEventLink, SpacePipe } from '@placeos/events';
import { format } from 'date-fns';
import { AttendeeListComponent } from 'libs/events/src/lib/attendee-list.component';
import { EventStateService } from './event-state.service';

@Component({
    selector: 'event-listing',
    template: `
        <app-progress-bar class="w-full" [class.opacity-0]="!loading()" />
        <!-- The table fills the page and scrolls itself. Columns fold into
             the row details until the rest fit, so it does not scroll sideways. -->
        <simple-table
            class="min-h-0 flex-1 pb-16 text-sm"
            [fill]="true"
            [data]="sorted_events()"
            [group_by]="dayKey"
            [group_template]="day_header"
            [empty_message]="'APP.CONCIERGE.EVENTS_EMPTY' | translate"
            [columns]="[
                {
                    key: 'date',
                    name: 'Event',
                    content: event_template,
                    size: 'minmax(14rem, 1fr)',
                    sticky: 'start',
                },
                {
                    key: 'level',
                    name: 'RESOURCE.LEVEL' | translate,
                    content: level_template,
                    size: '8rem',
                    priority: 3,
                    sortable: false,
                },
                {
                    key: 'room',
                    name: 'RESOURCE.ROOM' | translate,
                    content: room_template,
                    size: '12rem',
                    priority: 2,
                    sortable: false,
                },
                {
                    key: 'interested',
                    name: 'CALENDAR_EVENT.GROUP_INTERESTED' | translate,
                    content: interested_template,
                    size: '6rem',
                    priority: 6,
                    sortable: false,
                },
                {
                    key: 'attending',
                    name: 'CALENDAR_EVENT.GROUP_ATTENDING_FIELD' | translate,
                    content: attending_template,
                    size: '6rem',
                    priority: 5,
                    sortable: false,
                },
                {
                    key: 'state',
                    name: 'COMMON.STATUS' | translate,
                    content: status_template,
                    size: '8.5rem',
                    priority: 1,
                },
                {
                    key: 'permission',
                    name: 'COMMON.PUBLISHED' | translate,
                    content: published_template,
                    size: '6rem',
                    priority: 4,
                    sortable: false,
                },
                {
                    key: 'actions',
                    name: ' ',
                    content: actions_template,
                    size: '3.25rem',
                    sortable: false,
                    sticky: 'end',
                },
            ]"
            [sortable]="true"
        />
        <ng-template #day_header let-rows="rows">
            <span class="font-medium">
                {{ rows[0].date | date: 'EEEE, d MMMM' }}
            </span>
            <span class="opacity-60">
                {{
                    'APP.CONCIERGE.EVENTS_COUNT'
                        | translate: { count: rows.length }
                }}
            </span>
        </ng-template>
        <ng-template #event_template let-item="row">
            <div class="flex items-center space-x-2 px-3 py-2">
                <div
                    class="border-base-200 bg-base-200 flex h-12 w-12 items-center justify-center overflow-hidden rounded-sm border"
                >
                    <img
                        alt=""
                        *ngIf="item.images?.length"
                        auth
                        [source]="item.images[0]"
                        class="min-h-full min-w-full object-cover"
                    />
                </div>
                <div details class="flex flex-col">
                    <div class="text-sm">{{ item.title }}</div>
                    <div class="text-xs opacity-70">
                        {{ item.date | date: 'EEEE, ' + time_format }} &ndash;
                        {{
                            item.date + item.duration * 60 * 1000
                                | date: time_format + ' (z)'
                        }}
                    </div>
                    <div class="text-xs">
                        {{
                            (
                                (item.linked_event?.system_id | space | async)
                                    ?.zones | building
                            )?.address
                        }}
                    </div>
                </div>
            </div>
        </ng-template>
        <ng-template #level_template let-item="row">
            <div class="p-4">
                {{
                    ((room(item)?.email | space | async)?.zones | level)
                        ?.display_name
                }}
                <span *ngIf="!room(item)?.email" class="opacity-70">
                    {{ 'COMMON.LEVEL_EMPTY' | translate }}
                </span>
            </div>
        </ng-template>
        <ng-template #room_template let-item="row">
            <div class="p-4">
                {{ (room(item)?.email | space | async)?.display_name }}
                <span *ngIf="!room(item)?.email" class="opacity-70">
                    {{ 'COMMON.ROOM_EMPTY' | translate }}
                </span>
            </div>
        </ng-template>
        <ng-template #interested_template let-item="row">
            <button
                icon
                default
                ripple
                customTooltip
                [content]="view_attendees"
                class="mx-auto"
                [disabled]="!attendeeCount(item.attendees)"
                [attr.aria-label]="
                    attendeeCount(item.attendees) +
                    ' ' +
                    ('CALENDAR_EVENT.GROUP_INTERESTED' | translate)
                "
            >
                {{ attendeeCount(item.attendees) || 0 }}
            </button>
            <ng-template #view_attendees>
                <div
                    class="bg-base-100 relative h-112 w-[20rem] overflow-auto rounded-sm shadow-sm"
                >
                    <attendee-list
                        [list]="attendeeList(item.attendees)"
                        [host]="item.user_email || item.host"
                        [show_host]="false"
                        [hide_close]="true"
                        [mark_external]="true"
                        [custom_title]="
                            'CALENDAR_EVENT.GROUP_INTERESTED' | translate
                        "
                    ></attendee-list>
                </div>
            </ng-template>
        </ng-template>
        <ng-template #attending_template let-item="row">
            <button
                icon
                default
                ripple
                customTooltip
                [content]="view_attendees"
                class="mx-auto"
                [disabled]="!checkedInCount(item.attendees)"
                [attr.aria-label]="
                    'CALENDAR_EVENT.GROUP_ATTENDING'
                        | translate: { count: checkedInCount(item.attendees) }
                "
            >
                {{ checkedInCount(item.attendees) }}
            </button>
            <ng-template #view_attendees>
                <div
                    class="bg-base-100 relative h-112 w-[20rem] overflow-auto rounded-sm shadow-sm"
                >
                    <attendee-list
                        [show_host]="false"
                        [list]="checkedInList(item.attendees)"
                        [host]="item.user_email || item.host"
                        [hide_close]="true"
                        [mark_external]="true"
                    ></attendee-list>
                </div>
            </ng-template>
        </ng-template>
        <ng-template #published_template let-data="data">
            <div
                *ngIf="data !== 'PRIVATE' && data !== 'private'"
                class="bg-success text-success-content mx-auto flex h-8 w-8 items-center justify-center rounded-sm text-2xl"
            >
                <icon [label]="'COMMON.YES' | translate">done</icon>
            </div>
        </ng-template>
        <ng-template #status_template let-item="row">
            <div class="p-4">
                <div
                    class="rounded-full px-4 py-1"
                    [class.bg-success]="
                        item.state !== 'done' &&
                        item.state !== 'in_progress' &&
                        item.state !== 'started'
                    "
                    [class.text-success-content]="
                        item.state !== 'done' &&
                        item.state !== 'in_progress' &&
                        item.state !== 'started'
                    "
                    [class.bg-warning]="
                        item.state === 'in_progress' || item.state === 'started'
                    "
                    [class.text-warning-content]="
                        item.state === 'in_progress' || item.state === 'started'
                    "
                    [class.bg-base-200]="item.state === 'done'"
                    [class.text-base-content]="item.state === 'done'"
                >
                    {{
                        (item.state === 'done'
                            ? 'COMMON.STATE_DONE'
                            : item.state === 'in_progress' ||
                                item.state === 'started'
                              ? 'COMMON.STATE_IN_PROGRESS'
                              : 'COMMON.STATE_ACTIVE'
                        ) | translate
                    }}
                </div>
            </div>
        </ng-template>
        <ng-template #actions_template let-row="row">
            <button
                icon
                default
                ripple
                class="mx-auto"
                [cdkMenuTriggerFor]="menu"
                [attr.aria-label]="'COMMON.MORE_OPTIONS' | translate"
            >
                <icon>more_vert</icon>
            </button>
            <ng-template #menu
                ><div cdkMenu>
                    <button cdkMenuItem [disabled]="true">
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl"> confirmation_number </icon>
                            <div class="mr-2">
                                {{ 'APP.CONCIERGE.EVENTS_PROMOTE' | translate }}
                            </div>
                        </div>
                    </button>
                    <button cdkMenuItem (click)="viewEvent(row)">
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">visibility</icon>
                            <div class="mr-2">
                                {{ 'APP.CONCIERGE.EVENTS_VIEW' | translate }}
                            </div>
                        </div>
                    </button>
                    @if (row.state !== 'done') {
                        <a
                            cdkMenuItem
                            [routerLink]="[
                                '/entertainment',
                                'events',
                                'manage',
                                row?.id,
                            ]"
                        >
                            <div class="flex items-center space-x-2">
                                <icon class="text-2xl">edit</icon>
                                <div class="mr-2">
                                    {{
                                        'APP.CONCIERGE.EVENTS_EDIT' | translate
                                    }}
                                </div>
                            </div>
                        </a>
                    }
                    <button
                        cdkMenuItem
                        [disabled]="row.view_access !== 'PUBLIC'"
                        (click)="copyPublicLink(row)"
                    >
                        <div class="flex items-center space-x-2">
                            <icon class="text-2xl">content_copy</icon>
                            <div class="mr-2">
                                {{
                                    'APP.CONCIERGE.EVENTS_COPY_URL' | translate
                                }}
                            </div>
                        </div>
                    </button>
                    @if (row.state !== 'done') {
                        <button cdkMenuItem (click)="removeEvent(row)">
                            <div class="flex items-center space-x-2">
                                <icon class="text-error text-2xl">delete</icon>
                                <div class="mr-2">
                                    {{
                                        'APP.CONCIERGE.EVENTS_REMOVE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    }
                </div></ng-template
            >
        </ng-template>
    `,
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }
        `,
    ],
    imports: [
        CommonModule,
        SimpleTableComponent,
        SpacePipe,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        RouterModule,
        TranslatePipe,
        AttendeeListComponent,
        ProgressBarComponent,
        AuthenticatedImageDirective,
        LevelPipe,
        BuildingPipe,
        CustomTooltipComponent,
    ],
})
export class EventListingComponent {
    private _settings = inject(SettingsService);
    private _state = inject(EventStateService);
    private _clipboard = inject(Clipboard);

    public readonly loading = this._state.loading;
    public readonly event_list = this._state.event_list;
    /** Events by start time, so that each day's events are together */
    public readonly sorted_events = computed(() =>
        [...this.event_list()].sort((a, b) => a.date - b.date),
    );
    /** Day of an event, to group the table rows */
    public readonly dayKey = (event: CalendarEvent) =>
        format(event.date, 'yyyy-MM-dd');
    public readonly time_format = this._settings.time_format;

    public readonly viewEvent = (event: any) => this._state.viewEvent(event);
    public readonly removeEvent = (event: any) =>
        this._state.removeEvent(event);

    /** Copy the public app link of a public event to the clipboard */
    public async copyPublicLink(event: CalendarEvent) {
        const space = await new SpacePipe().transform(this._state.calendar);
        const link = publicEventLink(
            event,
            space?.id,
            this._settings.get('app.public_url_path'),
        );
        if (link && this._clipboard.copy(link)) {
            notifyInfo(i18n('CALENDAR_EVENT.GROUP_COPY_URL_SUCCESS'));
        } else {
            notifyError(i18n('CALENDAR_EVENT.GROUP_COPY_URL_ERROR'));
        }
    }

    public room(item: CalendarEvent) {
        return item.resources.find((_) => _.email !== this._state.calendar);
    }

    public attendeeCount(attendees: User[]) {
        if (!attendees?.length) return 0;
        return attendees.filter(
            (user: User) => user.email !== this._state.calendar,
        ).length;
    }

    public attendeeList(attendees: User[]) {
        if (!attendees?.length) return [];
        return attendees.filter(
            (user: User) => user.email !== this._state.calendar,
        );
    }

    public checkedInCount(attendees: User[]) {
        if (!attendees?.length) return 0;
        return attendees.filter((user: User) => user.checked_in).length;
    }

    public checkedInList(attendees: User[]) {
        if (!attendees?.length) return [];
        return attendees.filter((user: User) => user.checked_in);
    }
}
