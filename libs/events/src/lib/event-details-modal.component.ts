import {
    Component,
    computed,
    inject,
    OnInit,
    output,
    signal,
} from '@angular/core';
import { getUnixTime } from 'date-fns';

import { CommonModule, DatePipe } from '@angular/common';
import {
    Building,
    BuildingLevel,
    CalendarEvent,
    CateringItem,
    CateringOrder,
    formatRecurrence,
    fromEventRecurrence,
    getModule,
    getTimezoneOffsetString,
    i18n,
    notifyError,
    notifySuccess,
    settingSignal,
    SettingsService,
    Space,
} from '@placeos/common';

import { Dialog, DIALOG_DATA } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { OrganisationService } from '@placeos/common';
import { BindingDirective } from 'libs/components/src/lib/binding.directive';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { MENU_POSITIONS_END } from 'libs/components/src/lib/controls/overlay';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { ImageCarouselComponent } from 'libs/components/src/lib/image-carousel.component';
import { InteractiveMapComponent } from 'libs/components/src/lib/interactive-map.component';
import { MapLocateModalComponent } from 'libs/components/src/lib/map-locate-modal.component';
import { MapPinComponent } from 'libs/components/src/lib/map-pin.component';
import { StatusPillComponent } from 'libs/components/src/lib/status-pill.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { UserAvatarComponent } from 'libs/components/src/lib/user-avatar.component';
import { SpacePipe } from 'libs/events/src/lib/space.pipe';
import { UserPipe } from 'libs/users/src/lib/user.pipe';
import { AttendeeListComponent } from './attendee-list.component';
import { getEventMetadata } from './events.fn';

const EMPTY_ACTIONS: { id: string; name: string; icon: string }[] = [];

@Component({
    selector: 'event-details-modal',
    template: `
        <div
            class="bg-base-100 sm:bg-base-200 h-screen w-screen space-y-2 overflow-auto pb-2 sm:relative sm:inset-auto sm:h-auto sm:max-h-[80vh] sm:w-204 sm:rounded-sm print:min-h-screen print:w-screen print:overflow-visible"
        >
            <div
                class="border-base-200 bg-base-100 max-h-screen flex-col items-center pb-4 sm:flex sm:max-h-[80vh] sm:border-b sm:px-16 print:border-none"
            >
                <i
                    binding
                    [(model)]="room_status"
                    [sys]="space()?.id"
                    mod="Bookings"
                    bind="status"
                ></i>
                @if (!event()?.system?.images?.length) {
                    <div class="block h-8 w-full sm:hidden"></div>
                }
                @if (event()?.system?.images?.length) {
                    <div
                        class="bg-neutral h-64 w-full overflow-hidden sm:rounded-b print:hidden"
                    >
                        <image-carousel
                            [images]="event()?.system?.images"
                            class="h-64 w-full"
                        ></image-carousel>
                    </div>
                }
                <h3
                    title
                    class="mt-2 w-full px-3 text-xl font-medium"
                    [class.pt-4]="!event()?.system?.images?.length"
                >
                    {{ event().title }}
                </h3>
                <div class="w-full items-center justify-between sm:flex">
                    <div class="m-2 flex items-center space-x-2">
                        <status-pill [status]="event_status()">
                            <div
                                class="flex flex-col leading-tight"
                                [class.pr-4]="timezone() && tz()"
                            >
                                <div>{{ period() }}</div>
                                @if (timezone() && tz()) {
                                    <div class="text-xs opacity-30">
                                        {{ period_tz() }}
                                    </div>
                                }
                            </div>
                        </status-pill>
                        @if (event().recurring_event_id) {
                            <icon
                                class="text-2xl"
                                [label]="recurr_tooltip()"
                                [appTooltip]="recurr_tooltip()"
                                >event_repeat</icon
                            >
                        }
                    </div>
                    @if (event().state !== 'done') {
                        <div
                            actions
                            class="flex items-center space-x-2 px-2 print:hidden"
                        >
                            @if (
                                room_status() &&
                                event()?.can_check_in &&
                                room_status() !== 'free'
                            ) {
                                <button
                                    btn
                                    ripple
                                    class="h-10 flex-1"
                                    [class.bg-success]="
                                        room_status() !== 'pending'
                                    "
                                    [class.border-none]="
                                        room_status() !== 'pending'
                                    "
                                    [class.pointer-events-none]="
                                        room_status() !== 'pending'
                                    "
                                    [disabled]="checking_in()"
                                    (click)="checkin()"
                                >
                                    <div
                                        class="flex items-center justify-center space-x-2"
                                    >
                                        <icon class="text-2xl">{{
                                            room_status() === 'pending'
                                                ? 'arrow_back'
                                                : 'done'
                                        }}</icon>
                                        <div class="pr-4">
                                            {{
                                                (room_status() === 'pending'
                                                    ? 'COMMON.CHECK_IN'
                                                    : 'COMMON.CHECKED_IN'
                                                ) | translate
                                            }}
                                        </div>
                                    </div>
                                </button>
                            }
                            @if (allow_edit()) {
                                <button
                                    [attr.aria-label]="
                                        'COMMON.MORE_OPTIONS' | translate
                                    "
                                    icon
                                    ripple
                                    [cdkMenuTriggerFor]="menu"
                                    [cdkMenuPosition]="menu_positions"
                                    class="bg-secondary h-12 w-12 rounded-sm text-white"
                                >
                                    <icon>more_horiz</icon>
                                </button>
                            }
                        </div>
                    }
                </div>
            </div>
            <div class="flex-wrap sm:flex sm:px-12">
                <div
                    class="border-base-200 sm:bg-base-100 min-w-1/3 grow-3 space-y-2 rounded-sm sm:m-2 sm:w-[16rem] sm:border sm:p-4"
                >
                    <h3 class="mt-2 mb-2 px-3 text-lg font-medium">
                        {{ 'COMMON.DETAILS' | translate }}
                    </h3>
                    <div class="flex items-center space-x-2 px-2">
                        <icon>event</icon>
                        <div class="flex flex-col leading-tight">
                            <div>
                                {{ event().date | date: 'EEEE, dd LLLL y' }}
                            </div>
                            @if (timezone() && tz() && !tz_date_same()) {
                                <div class="text-xs opacity-30">
                                    {{
                                        event().date
                                            | date: 'EEEE, dd LLLL y (z)' : tz()
                                    }}
                                </div>
                            }
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 px-2">
                        <icon>schedule</icon>
                        <div class="flex flex-col leading-tight">
                            <div>{{ period() }}</div>
                            @if (timezone() && tz()) {
                                <div class="text-xs opacity-30">
                                    {{ period_tz() }}
                                </div>
                            }
                        </div>
                    </div>
                    <div class="flex items-center space-x-2 px-2">
                        <icon>map</icon>
                        <div>
                            @if (level()) {
                                {{ level()?.display_name || level()?.name }},
                            }
                            {{
                                event()?.system?.display_name ||
                                    event()?.system?.name ||
                                    event()?.location
                            }}
                        </div>
                    </div>
                    @if (building()) {
                        <div class="flex items-center space-x-2 px-2">
                            <icon>place</icon>
                            <div>
                                {{
                                    building()?.display_name ||
                                        building()?.name
                                }},
                                {{ building()?.address }}
                            </div>
                        </div>
                    }
                    @if (event().creator !== event().host) {
                        @let creator =
                            (event().creator | user | async)?.name ||
                            event().creator;
                        <div class="flex items-center space-x-2 px-2">
                            <icon
                                [label]="
                                    'CALENDAR_EVENT.CREATED_BY' | translate
                                "
                                [appTooltip]="
                                    'CALENDAR_EVENT.CREATED_BY' | translate
                                "
                                >person</icon
                            >
                            <div>
                                {{ creator }}
                            </div>
                        </div>
                    }
                    @if (
                        event().visibility && event().visibility !== 'normal'
                    ) {
                        <div class="flex items-center space-x-2 px-2">
                            <icon [appTooltip]="'COMMON.VISIBILITY' | translate"
                                >visibility</icon
                            >
                            <div>
                                {{
                                    'COMMON.VISIBILITY_' +
                                        (event().visibility | uppercase)
                                        | translate
                                }}
                            </div>
                        </div>
                    }
                </div>
                <div
                    class="border-base-200 sm:bg-base-100 mt-4 min-w-1/3 grow-3 rounded-sm sm:m-2 sm:w-[16rem] sm:border sm:p-4"
                >
                    <div
                        class="border-base-200 mx-3 flex items-center justify-between border-t sm:border-none"
                    >
                        <h3 class="text-lg font-medium">
                            {{ 'CALENDAR_EVENT.ATTENDEES' | translate }}
                        </h3>
                        <button
                            ripple
                            show-attendees
                            class="clear text-xs underline print:hidden"
                            (click)="show_attendees.set(true)"
                        >
                            {{ 'COMMON.VIEW_ALL' | translate }}
                        </button>
                    </div>
                    <div class="flex items-center p-1">
                        <div
                            class="flex flex-1 flex-col items-center justify-center space-y-1"
                        >
                            <div class="text-lg">{{ accept_count() || 0 }}</div>
                            <div class="text-sm uppercase">
                                {{ 'COMMON.YES' | translate }}
                            </div>
                        </div>
                        <div
                            class="flex flex-1 flex-col items-center justify-center space-y-1"
                        >
                            <div class="text-lg">
                                {{ declined_count() || 0 }}
                            </div>
                            <div class="text-sm uppercase">
                                {{ 'COMMON.NO' | translate }}
                            </div>
                        </div>
                        <div
                            class="flex flex-1 flex-col items-center justify-center space-y-1"
                        >
                            <div class="text-lg">
                                {{ pending_count() || 0 }}
                            </div>
                            <div class="text-sm uppercase">
                                {{ 'COMMON.PENDING' | translate }}
                            </div>
                        </div>
                    </div>
                    <div class="hidden print:block">
                        @for (user of event().attendees; track user) {
                            @if (user.email !== event().host) {
                                <div
                                    class="flex items-center space-x-2 px-2"
                                    attendee
                                >
                                    <a-user-avatar
                                        [user]="user"
                                    ></a-user-avatar>
                                    <div class="w-px flex-1 text-sm">
                                        <div class="w-full truncate">
                                            {{ user?.name }}
                                        </div>
                                        <div
                                            class="w-full truncate opacity-60"
                                            [title]="user.email"
                                        >
                                            {{ user.email }}
                                        </div>
                                    </div>
                                </div>
                            }
                        }
                    </div>
                    <h3
                        class="border-base-200 mx-3 mt-2 border-t pt-2 text-lg font-medium"
                    >
                        {{ 'FORM.HOST' | translate }}
                    </h3>
                    <div class="flex items-center space-x-2 px-2" host>
                        @let host =
                            (event().host | user: 'email-prefix' | async)
                                ?.name || host_name();
                        <a-user-avatar
                            [user]="event().organiser"
                        ></a-user-avatar>
                        <div class="w-px flex-1 text-sm">
                            <div class="w-full truncate">{{ host }}</div>
                            <div
                                class="w-full truncate opacity-60"
                                [title]="event().host"
                            >
                                {{ event().host }}
                            </div>
                        </div>
                    </div>
                </div>
                @if (has_catering()) {
                    <div
                        class="border-base-200 sm:bg-base-100 mt-4 min-w-1/3 grow-3 rounded-sm sm:m-2 sm:w-[16rem] sm:border sm:p-4"
                    >
                        <h3 class="mx-3 my-2 text-lg font-medium">
                            {{ 'RESOURCE.CATERING' | translate }}
                        </h3>
                        <div class="flex flex-col space-y-2">
                            @for (
                                order of event().valid_catering;
                                track order
                            ) {
                                <div
                                    order
                                    class="border-base-300 bg-base-100 overflow-hidden rounded-xl border"
                                >
                                    <div
                                        class="flex items-center space-x-2 p-3"
                                    >
                                        <div class="flex-1">
                                            <div
                                                class="mb-1 flex items-center space-x-1 text-xs opacity-60"
                                            >
                                                <icon class="text-lg"
                                                    >meeting_room</icon
                                                >
                                                <span>{{
                                                    cateringRoomLabel(order)
                                                }}</span>
                                            </div>
                                            <div class="text-sm">
                                                {{
                                                    'CALENDAR_EVENT.CATERING_ORDER_AT'
                                                        | translate
                                                            : {
                                                                  time:
                                                                      order.deliver_at
                                                                      | date
                                                                          : 'MMM d, ' +
                                                                                time_format(),
                                                              }
                                                }}
                                            </div>
                                            <div
                                                class="flex items-center space-x-2"
                                            >
                                                <div class="text-xs opacity-60">
                                                    {{
                                                        'CALENDAR_EVENT.CATERING_ORDER_DETAILS'
                                                            | translate
                                                                : {
                                                                      count: order.item_count,
                                                                      cost:
                                                                          order.total_cost /
                                                                              100
                                                                          | currency
                                                                              : currency_code,
                                                                  }
                                                    }}
                                                </div>
                                                @if (order.caterer) {
                                                    <div
                                                        class="bg-base-200 rounded-sm px-2 py-1 text-xs"
                                                    >
                                                        {{ order.caterer }}
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                        <button
                                            icon
                                            ripple
                                            class="print:hidden"
                                            [appTooltip]="
                                                (show_order()[order.id]
                                                    ? 'CALENDAR_EVENT.CATERING_ORDER_HIDE'
                                                    : 'CALENDAR_EVENT.CATERING_ORDER_SHOW'
                                                ) | translate
                                            "
                                            [attr.aria-label]="
                                                (show_order()[order.id]
                                                    ? 'CALENDAR_EVENT.CATERING_ORDER_HIDE'
                                                    : 'CALENDAR_EVENT.CATERING_ORDER_SHOW'
                                                ) | translate
                                            "
                                            (click)="toggleOrder(order.id)"
                                        >
                                            <icon>
                                                {{
                                                    show_order()[order.id]
                                                        ? 'expand_less'
                                                        : 'expand_more'
                                                }}
                                            </icon>
                                        </button>
                                    </div>
                                    <div
                                        class="contract-expand divide-base-100 bg-base-200 flex flex-col divide-y"
                                        [class.contract-collapsed]="
                                            !print() && !show_order()[order.id]
                                        "
                                    >
                                        @for (item of order.items; track item) {
                                            <div
                                                class="flex items-center space-x-2 px-3 py-1 hover:opacity-90"
                                            >
                                                <div
                                                    class="flex flex-1 items-center"
                                                >
                                                    <span class="text-sm">{{
                                                        item.name || 'Item'
                                                    }}</span>
                                                    @if (
                                                        item.option_list?.length
                                                    ) {
                                                        <span
                                                            class="ml-4 text-xs font-normal opacity-60"
                                                            [appTooltip]="
                                                                optionList(item)
                                                            "
                                                        >
                                                            {{
                                                                'CALENDAR_EVENT.CATERING_ORDER_OPTION_COUNT'
                                                                    | translate
                                                                        : {
                                                                              count:
                                                                                  item
                                                                                      .option_list
                                                                                      ?.length ||
                                                                                  '0',
                                                                          }
                                                            }}
                                                        </span>
                                                    }
                                                </div>
                                                <div
                                                    class="bg-success text-success-content rounded-sm px-2 py-1 text-xs"
                                                >
                                                    x{{ item.quantity }}
                                                </div>
                                                <div
                                                    class="bg-info text-info-content rounded-sm px-2 py-1 text-xs"
                                                >
                                                    {{
                                                        item.unit_price_with_options /
                                                            100
                                                            | currency
                                                                : currency_code
                                                    }}
                                                    ea
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                }
                <button
                    map
                    class="border-base-200 sm:bg-base-100 relative m-2 mt-4 h-64 w-[calc(100%-1rem)] min-w-1/3 grow-3 overflow-hidden rounded-sm border p-2 sm:mt-2 sm:h-48 sm:w-[16rem]"
                    (click)="viewLocation()"
                >
                    @if (!hide_map()) {
                        <interactive-map
                            class="pointer-events-none"
                            [src]="level()?.map_id"
                            [features]="features()"
                            [options]="{
                                disable_pan: true,
                                disable_zoom: true,
                            }"
                        ></interactive-map>
                    }
                </button>
                @if (raw_body()) {
                    <div
                        class="border-base-200 sm:bg-base-100 mt-4 min-w-1/3 grow-3 rounded-sm sm:m-2 sm:w-[16rem] sm:border sm:p-4"
                    >
                        <h3
                            class="border-base-200 mx-3 border-t text-lg font-medium sm:border-none"
                        >
                            {{ 'FORM.NOTES' | translate }}
                        </h3>
                        @if (raw_body()) {
                            <div
                                notes
                                class="mx-4 max-w-full overflow-hidden"
                                [innerHTML]="body() || empty_notes"
                            ></div>
                        }
                    </div>
                }
                @if (has_assets()) {
                    <div
                        class="border-base-200 sm:bg-base-100 mt-4 min-w-1/3 grow-3 rounded-sm sm:m-2 sm:w-[16rem] sm:border sm:p-4"
                    >
                        <h3 class="mx-3 pt-2 text-lg font-medium">
                            {{ 'RESOURCE.ASSETS' | translate }} ({{
                                event().valid_assets?.length || 0
                            }})
                        </h3>
                        <div class="flex flex-col space-y-2">
                            @for (
                                request of event().valid_assets;
                                track request
                            ) {
                                <div
                                    request
                                    class="border-base-300 bg-base-100 overflow-hidden rounded-xl border"
                                >
                                    <button
                                        ripple
                                        class="flex w-full items-center space-x-2 p-3"
                                        (click)="toggleRequest(request.id)"
                                    >
                                        <div class="flex-1 text-left">
                                            <div class="text-sm">
                                                {{
                                                    'BOOKINGS.ASSETS_REQUESTED_FOR'
                                                        | translate
                                                            : {
                                                                  time:
                                                                      request.deliver_at
                                                                      | date
                                                                          : 'MMM d, ' +
                                                                                time_format(),
                                                              }
                                                }}
                                            </div>
                                        </div>
                                        <div
                                            class="flex h-8 w-8 items-center justify-center rounded-full print:hidden"
                                            [class.bg-success]="
                                                request.state === 'approved'
                                            "
                                            [class.text-success-content]="
                                                request.state === 'approved'
                                            "
                                            [class.bg-warning]="
                                                request.state !== 'approved' &&
                                                request.state !== 'rejected'
                                            "
                                            [class.text-warning-content]="
                                                request.state !== 'approved' &&
                                                request.state !== 'rejected'
                                            "
                                            [class.bg-error]="
                                                request.state === 'rejected'
                                            "
                                            [class.text-error-content]="
                                                request.state === 'rejected'
                                            "
                                            [appTooltip]="
                                                request.state || 'Tentative'
                                            "
                                        >
                                            <icon
                                                [label]="
                                                    request.state || 'Tentative'
                                                "
                                            >
                                                {{
                                                    request.state === 'approved'
                                                        ? 'done'
                                                        : request.state ===
                                                            'rejected'
                                                          ? 'close'
                                                          : 'schedule'
                                                }}
                                            </icon>
                                        </div>
                                        <div
                                            class="flex h-8 w-8 items-center justify-center rounded-full print:hidden"
                                        >
                                            <icon class="text-2xl">
                                                {{
                                                    show_request()[request.id]
                                                        ? 'expand_less'
                                                        : 'expand_more'
                                                }}
                                            </icon>
                                        </div>
                                    </button>
                                    <div
                                        class="contract-expand divide-base-100 bg-base-200 flex flex-col divide-y"
                                        [class.contract-collapsed]="
                                            !print() &&
                                            !show_request()[request.id]
                                        "
                                    >
                                        @for (
                                            item of request.items;
                                            track item
                                        ) {
                                            <div
                                                class="flex items-center space-x-2 px-3 py-1 hover:opacity-90"
                                            >
                                                <div
                                                    class="flex flex-1 items-center"
                                                >
                                                    <span class="text-sm">{{
                                                        item.name || 'Item'
                                                    }}</span>
                                                </div>
                                                <div
                                                    class="bg-success text-success-content rounded-sm px-2 py-1 text-xs"
                                                >
                                                    x{{ item.quantity }}
                                                </div>
                                            </div>
                                        }
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                }
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    default
                    ripple
                    appDialogClose
                    class="absolute top-2 left-2 print:hidden"
                >
                    <icon>close</icon>
                </button>
                @if (show_attendees()) {
                    <div class="absolute inset-0 z-50">
                        <attendee-list
                            [list]="event().attendees"
                            [host]="event().host"
                            (click)="show_attendees.set(false)"
                        ></attendee-list>
                    </div>
                }
            </div>
            <ng-template #menu
                ><div cdkMenu>
                    @if (!hide_edit()) {
                        <button
                            cdkMenuItem
                            appDialogClose
                            (click)="edit ? edit(event()) : ''"
                            [appTooltip]="!can_edit() ? no_edit_message() : ''"
                            [disabled]="!can_edit()"
                        >
                            <div
                                class="flex items-center space-x-2 pr-2 text-base"
                            >
                                <icon class="text-2xl">edit</icon>
                                <div>
                                    {{
                                        'CALENDAR_EVENT.ACTION_EDIT' | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    }
                    @if (can_cancel) {
                        <button cdkMenuItem (click)="remove(event(), false)">
                            <div
                                class="flex items-center space-x-2 pr-2 text-base"
                            >
                                <icon class="text-error text-2xl">delete</icon>
                                <div>
                                    {{
                                        'CALENDAR_EVENT.ACTION_DELETE'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    }
                    @if (is_concierge) {
                        <button cdkMenuItem (click)="printEvent()">
                            <div
                                class="flex items-center space-x-2 pr-2 text-base"
                            >
                                <icon class="text-2xl">print</icon>
                                <div>
                                    {{
                                        'CALENDAR_EVENT.ACTION_PRINT'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    }
                    @if (
                        event().state !== 'done' && event().recurring_event_id
                    ) {
                        <button cdkMenuItem (click)="remove(event(), true)">
                            <div
                                class="flex items-center space-x-2 pr-2 text-base"
                            >
                                <icon class="text-error text-2xl">delete</icon>
                                <div>
                                    {{
                                        'CALENDAR_EVENT.ACTION_DELETE_SERIES'
                                            | translate
                                    }}
                                </div>
                            </div>
                        </button>
                    }
                    @for (act of custom_actions(); track act) {
                        <button cdkMenuItem (click)="action.emit(act.id)">
                            <div
                                class="flex items-center space-x-2 pr-2 text-base"
                            >
                                <icon class="text-2xl">{{ act.icon }}</icon>
                                <div>{{ act.name }}</div>
                            </div>
                        </button>
                    }
                </div></ng-template
            >
        </div>
    `,
    styles: [``],
    providers: [SpacePipe],
    imports: [
        CommonModule,
        TranslatePipe,
        IconComponent,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        DialogCloseDirective,
        AttendeeListComponent,
        InteractiveMapComponent,
        UserAvatarComponent,
        StatusPillComponent,
        ImageCarouselComponent,
        BindingDirective,
        TooltipDirective,
        UserPipe,
    ],
})
export class EventDetailsModalComponent implements OnInit {
    public readonly menu_positions = MENU_POSITIONS_END;
    private _data = inject<{
        event: CalendarEvent;
        edit_fn: (i) => void;
        remove_fn: (i, s) => void;
    }>(DIALOG_DATA);
    private _org = inject(OrganisationService);
    private _space_pipe = inject(SpacePipe);
    private _settings = inject(SettingsService);
    private _dialog = inject(Dialog);

    public readonly action = output<any>();
    public readonly edit = this._data.edit_fn;

    public readonly empty_notes =
        '<div class="p-4 w-full rounded-md bg-base-200 text-center"><span class="opacity-30">No notes</span></div>';
    public readonly show_order = signal<Record<string, boolean>>({});
    public readonly show_request = signal<Record<string, boolean>>({});
    public readonly room_status = signal('');
    /** Whether a check-in request is in progress */
    public readonly checking_in = signal(false);
    public readonly hide_map = signal(false);
    public readonly hide_edit = signal(false);
    public readonly raw_body = signal('');
    public readonly print = signal(false);
    public readonly show_attendees = signal(false);
    public readonly event = signal(new CalendarEvent(this._data.event));
    public readonly no_edit_message = signal(
        'Editing bookings long than \n a day is not available',
    );
    public readonly features = computed(() => [
        {
            location: this.space().map_id || this.event()?.system?.map_id,
            content: MapPinComponent,
        },
    ]);

    public remove(event: CalendarEvent, remove_series?: boolean) {
        if (event?.state === 'done') return;
        if (!remove_series && !this.can_cancel) return;
        this._data.remove_fn(event, remove_series);
    }

    public get can_cancel() {
        const event = this.event();
        return (
            event.state !== 'done' &&
            !(
                this.is_concierge &&
                this.room_status() === 'busy' &&
                event.date <= Date.now()
            )
        );
    }
    public readonly has_catering = computed(
        () => this.event()?.ext('catering')?.length > 0,
    );

    public cateringRoomLabel(order: CateringOrder) {
        if (!order.system_id) {
            return i18n('CALENDAR_EVENT.ROOM_REQUIRED');
        }
        const room = this.event().resources.find(
            (space) =>
                space.id === order.system_id || space.email === order.system_id,
        );
        if (!room) return i18n('CALENDAR_EVENT.ROOM_REQUIRED');
        const location = this._org.locationWithID(room.zones).label;
        return [location, room.display_name || room.name]
            .filter((_) => !!_)
            .join(' / ');
    }
    public readonly has_assets = computed(
        () =>
            !!this.event()?.linked_bookings?.find(
                (_) => _.booking_type === 'asset-request',
            ),
    );

    public get is_concierge() {
        return this._settings.app_name.toLowerCase().includes('concierge');
    }

    public readonly can_edit = computed(() => {
        return true;
        // return (
        //     this.event.duration <= 24 * 60 ||
        //     this._settings.get('app.events.allow_multiday')
        // );
    });

    public readonly space = signal(new Space());
    public readonly level = computed(
        () => this._org.levelWithID(this.space().zones) || new BuildingLevel(),
    );
    public readonly building = computed(
        () =>
            this._org.buildings.find((b) =>
                this.space().zones.includes(b.id),
            ) || new Building(),
    );
    public readonly timezone = computed(() =>
        settingSignal('events.use_building_timezone')()
            ? this._org.building.timezone
            : '',
    );
    public readonly tz = computed(() => {
        const tz = this.timezone();
        if (!tz) return '';
        const tz_offset = getTimezoneOffsetString(tz);
        return tz_offset === this._local_tz ? '' : tz_offset;
    });

    public readonly tz_date_same = computed(() => {
        return !this._date
            .transform(this.event().date, 'yyyy-MM-dd', this.tz())
            .localeCompare(
                this._date.transform(this.event().date, 'yyyy-MM-dd'),
            );
    });

    public readonly accept_count = computed(
        () =>
            this.event().attendees?.reduce(
                (count, user) =>
                    (count += user.response_status === 'accepted' ? 1 : 0),
                0,
            ) || 0,
    );
    public readonly declined_count = computed(
        () =>
            this.event().attendees?.reduce(
                (count, user) =>
                    (count += user.response_status === 'declined' ? 1 : 0),
                0,
            ) || 0,
    );
    public readonly pending_count = computed(
        () =>
            this.event().attendees?.reduce(
                (count, user) =>
                    (count +=
                        user.response_status === 'tentative' ||
                        user.response_status === 'needsAction'
                            ? 1
                            : 0),
                0,
            ) || 0,
    );

    public readonly host_name = computed(() => {
        const event = this.event();
        const host_email = event.host.toLowerCase();
        const host_attendee = event.attendees.find(
            ({ email }) => email.toLowerCase() === host_email,
        );
        return host_attendee?.name || event.host;
    });

    public readonly body = computed(() =>
        (this.event().body || '').replace(/\\n\\n\[ID\|.*\]/gm, ''),
    );

    public readonly allow_edit = computed(
        () => !settingSignal('events.booking_unavailable')(),
    );

    public readonly custom_actions = settingSignal(
        'events.custom_actions',
        EMPTY_ACTIONS,
    );

    private readonly _use_24_hour = settingSignal<boolean>(
        'use_24_hour_time',
        false,
    );
    public readonly time_format = computed(() =>
        this._use_24_hour() ? 'HH:mm' : 'h:mm a',
    );

    public get currency_code() {
        return this._org.currency_code;
    }

    public readonly event_status = computed(() => {
        if (this.event()?.state === 'done') return 'neutral';
        if (this.event()?.status === 'approved') return 'success';
        if (this.event()?.status === 'tentative') return 'warning';
        if (this.event()?.status === 'declined') return 'error';
        return 'warning';
    });
    private _local_tz = getTimezoneOffsetString(
        Intl.DateTimeFormat().resolvedOptions().timeZone,
    );

    public ngOnInit() {
        const doc = new DOMParser().parseFromString(
            this.event().body,
            'text/html',
        );
        this.raw_body.set((doc.body.textContent || '').trim());
        this._load().then();
        this.no_edit_message.set(i18n('CALENDAR_EVENT.NO_LONG_EDIT_MSG'));
    }

    public readonly period = computed(() =>
        this.event()?.all_day ? 'All Day' : this.formattedTime(),
    );
    public readonly period_tz = computed(() => this.formattedTime(this.tz()));

    private _date: DatePipe = new DatePipe('en');

    public formattedTime(tz?: string) {
        const date = this.event().date;
        const date_end = this.event().date_end;
        const all_day = this.event().all_day;
        const tz_format = this._date.transform(date, 'zzzz', tz);
        const start_date = this._date.transform(date, 'MMM d', tz);
        const start_time = this._date.transform(date, this.time_format(), tz);
        const end_date = this._date.transform(date_end, 'MMM d', tz);
        const end_time = this._date.transform(date_end, this.time_format(), tz);
        const is_multiday = this.event()?.duration > 24 * 60;

        if (is_multiday) {
            return `${start_date}${all_day ? '' : ', ' + start_time} - ${end_date}${all_day ? '' : ', ' + end_time}`;
        } else if (all_day) {
            return 'All Day';
        }
        return `${start_time} - ${end_time} ${'(' + tz_format + ')'}`;
    }

    public optionList(item: CateringItem) {
        return item.option_list?.map((_) => _.name).join('\n');
    }

    public toggleOrder(id: string) {
        this.show_order.update((show_order) => ({
            ...show_order,
            [id]: !show_order[id],
        }));
    }

    public toggleRequest(id: string) {
        this.show_request.update((show_request) => ({
            ...show_request,
            [id]: !show_request[id],
        }));
    }

    public readonly recurr_tooltip = computed(
        () =>
            formatRecurrence(
                fromEventRecurrence(this.event().recurrence),
                this.event()?.date,
            ) || i18n('CALENDAR_EVENT.RECURRING_TOOLTIP'),
    );

    public async checkin() {
        const id = this.space()?.id;
        if (!id) {
            notifyError(i18n('CALENDAR_EVENT.CHECK_IN_UNAVAILABLE'));
            return;
        }
        if (this.checking_in()) return;
        this.checking_in.set(true);
        try {
            await getModule(id, 'Bookings').execute('checkin', [
                getUnixTime(this.event().date),
            ]);
            this.room_status.set('busy');
            notifySuccess(i18n('BOOKINGS.CHECK_IN_SUCCESS'));
        } catch {
            notifyError(i18n('BOOKINGS.CHECK_IN_ERROR'));
        } finally {
            this.checking_in.set(false);
        }
    }

    private async _load() {
        this.space.set(
            await this._space_pipe.transform(
                this.event().system?.id || this.event().system?.email,
            ),
        );
        const doc = new DOMParser().parseFromString(
            this.event().body,
            'text/html',
        );
        this.raw_body.set((doc.body.textContent || '').trim());
        if (
            this.event().extension_data.catering?.length ||
            this.event().extension_data.assets?.length
        ) {
            return;
        }
        // The client rejects an empty id, and the metadata is optional
        const event_id = this.event().id;
        const space_id = this.space()?.id;
        if (!event_id || !space_id) return;
        const metadata = await getEventMetadata(event_id, space_id).catch(
            () => null,
        );
        if (metadata) {
            this.event.set(
                new CalendarEvent({
                    ...this.event(),
                    extension_data: {
                        ...this.event().extension_data,
                        ...metadata,
                    },
                }),
            );
        }
    }

    public status(id: string): string {
        const booking = this.event().linked_bookings.find(
            (_) => _.asset_id === id,
        );
        if (booking.status) return booking.status;
        return booking
            ? booking.approved
                ? 'approved'
                : booking.rejected
                  ? 'rejected'
                  : 'pending'
            : 'pending';
    }

    public viewLocation() {
        this.hide_map.set(true);
        const ref = this._dialog.open(MapLocateModalComponent, {
            width: '100vw',
            height: '100vh',
            maxWidth: '100vw',
            maxHeight: '100vh',
            panelClass: 'fullscreen-dialog',
            data: { item: this.space() },
        });
        ref.closed.subscribe(() => this.hide_map.set(false));
    }

    public printEvent() {
        this.print.set(true);
        setTimeout(() => {
            window.print();
            setTimeout(() => this.print.set(false), 100);
        }, 300);
    }
}
