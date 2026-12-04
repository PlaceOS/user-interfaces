import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, resource } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    CalendarEvent,
    i18n,
    jsonEqual,
    notifyError,
    notifySuccess,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe,
    openConfirmModal,
} from '@placeos/components';
import { queryEvents } from '@placeos/events';
import { endOfDay, format, getUnixTime } from 'date-fns';
import { ControlStateService } from '../control-state.service';
import { errorText } from '../error-text';

@Component({
    selector: 'select-meeting-modal',
    template: `
        <div class="bg-base-100 fixed inset-0">
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
                class="absolute top-2 right-2"
            >
                <icon aria-hidden="true">close</icon>
            </button>
            <div class="mx-auto w-160 max-w-full p-2">
                <h2 class="my-4 w-full text-center text-2xl font-medium">
                    {{ 'APP.CONTROL.MEETING_SELECT' | translate }}
                </h2>
                <div class="w-full">
                    <label for="calendar">User calendar:</label>
                    <app-form-field class="w-full">
                        <app-select
                            [ngModel]="calendar()"
                            (ngModelChange)="setCalendar($event)"
                        >
                            @for (cal of calendars(); track cal) {
                                <app-option [value]="cal">
                                    {{ cal.name || cal.summary }}
                                </app-option>
                            }
                        </app-select>
                        <div hint>
                            {{ 'APP.CONTROL.MEETING_JOIN_INFO' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <h3 class="my-4 w-full font-medium">
                    {{
                        'APP.CONTROL.MEETING_COUNT'
                            | translate: { count: events()?.length || '0' }
                    }}
                </h3>
                @if (!loading()) {
                    @if (events()?.length) {
                        <div class="space-y-2 overflow-auto">
                            @for (event of events(); track event) {
                                <button
                                    btn
                                    ripple
                                    class="border-base-200 flex w-full items-center rounded-sm border p-4"
                                    (click)="select(event)"
                                >
                                    <div
                                        class="w-1/2 flex-1 truncate text-left"
                                    >
                                        {{ event?.title }}
                                    </div>
                                    <div class="text-sm opacity-60">
                                        {{ event?.date | date: 'shortTime' }}
                                    </div>
                                </button>
                            }
                        </div>
                    } @else {
                        <div
                            class="flex h-32 w-full items-center justify-center opacity-40"
                        >
                            {{ 'APP.CONTROL.MEETINGS_EMPTY' | translate }}
                        </div>
                    }
                } @else {
                    <div
                        class="flex h-32 w-full items-center justify-center opacity-40"
                    >
                        <app-spinner [diameter]="32"></app-spinner>
                        <p>{{ 'APP.CONTROL.MEETINGS_LOADING' | translate }}</p>
                    </div>
                }
            </div>
        </div>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        SpinnerComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        IconComponent,
        DatePipe,
    ],
})
export class SelectMeetingModalComponent {
    private _service = inject(ControlStateService);
    private _dialog = inject(Dialog);
    private _dialog_ref =
        inject<DialogRef<unknown, SelectMeetingModalComponent>>(DialogRef);

    public readonly calendars = this._service.calendars;
    public readonly calendar = this._service.calendar;

    /** Today's joinable events for the active calendar. Loads only while the modal is open */
    // Compared by value, so a new object of the same calendar does not load
    // the events again
    private readonly _events_params = computed(
        () => ({
            url: this._service.meeting_url(),
            calendar_id: this.calendar()?.id || '',
        }),
        { equal: jsonEqual },
    );
    private readonly _events = resource({
        params: () => this._events_params(),
        loader: async ({ params: { url, calendar_id }, abortSignal }) => {
            if (!calendar_id || !url) return [] as CalendarEvent[];
            const list = await queryEvents(
                {
                    period_start: getUnixTime(Date.now()),
                    period_end: getUnixTime(endOfDay(Date.now())),
                    calendars: calendar_id,
                },
                { signal: abortSignal },
            );
            return list.filter((_) => _.meeting_url?.startsWith(url));
        },
    });
    public readonly events = computed(() =>
        this._events.hasValue() ? this._events.value() : [],
    );
    public readonly loading = this._events.isLoading;

    public readonly setCalendar = (c: any) => this._service.setCalendar(c);

    public readonly select = async (e: CalendarEvent) => {
        const details = await openConfirmModal(
            {
                title: i18n('APP.CONTROL.MEETING_JOIN_TITLE'),
                content: i18n('APP.CONTROL.MEETING_JOIN_MSG', {
                    name: e.organiser?.name,
                    time: format(e.date, 'h:mm a'),
                }),
                icon: { content: 'login' },
            },
            this._dialog,
        );
        if (details.reason !== 'done') return;
        details.loading(i18n('APP.CONTROL.MEETING_JOIN_LOADING'));
        try {
            await this._service.setEvent(e);
        } catch (error) {
            notifyError(
                i18n('APP.CONTROL.MEETING_JOIN_ERROR', {
                    error: errorText(error),
                }),
            );
            return;
        } finally {
            details.close();
        }
        notifySuccess(i18n('APP.CONTROL.MEETING_JOIN_SUCCESS'));
        this._dialog_ref.close();
    };
}
