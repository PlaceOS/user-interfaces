import {
    Component,
    OnInit,
    computed,
    inject,
    output,
    signal,
} from '@angular/core';
import {
    CalendarEvent,
    DialogEvent,
    SettingsService,
    currentUser,
    i18n,
    notifyError,
    notifySuccess,
} from '@placeos/common';
import { EventFormService } from '@placeos/events';

import { FormsModule } from '@angular/forms';
import { FormField } from '@angular/forms/signals';
import { AssetListFieldComponent } from '@placeos/assets';
import {
    CateringListFieldComponent,
    CateringOrderStateService,
} from '@placeos/catering';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    RichTextInputComponent,
    SpaceListFieldComponent,
    UserListFieldComponent,
} from '@placeos/form-fields';

import { DIALOG_DATA, Dialog, DialogRef } from '@angular/cdk/dialog';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MeetingFormDetailsComponent } from 'libs/events/src/lib/meeting-form-details.component';
import { checkMeetingDate } from '../ui/building-time';
import { confirmDiscard } from '../ui/unsaved-changes.guard';

@Component({
    selector: 'event-book-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.ROOMS_BOOK_EDIT'
                    : 'APP.CONCIERGE.ROOMS_BOOK_NEW'
                ) | translate
            "
            [loading]="loading() ? ('CALENDAR_EVENT.LOADING' | translate) : ''"
            [confirm_text]="
                (model().id
                    ? 'COMMON.SAVE'
                    : 'APP.WORKPLACE.COLLEAGUE_NEW_MEETING'
                ) | translate
            "
            (confirm)="save()"
        >
            <form cdkScrollable>
                <section class="p-2">
                    <h3 class="flex items-center space-x-2">
                        <div
                            class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                        >
                            1
                        </div>
                        <div class="text-xl">
                            {{ 'COMMON.DETAILS' | translate }}
                        </div>
                        <div class="w-px flex-1"></div>
                        <button
                            type="button"
                            icon
                            name="toggle-details-meeting"
                            ripple
                            [attr.aria-label]="'COMMON.DETAILS' | translate"
                            [attr.aria-expanded]="!hide_block().details"
                            (click)="
                                hide_block.update((b) => ({
                                    ...b,
                                    details: !b.details,
                                }))
                            "
                        >
                            <icon>{{
                                hide_block().details
                                    ? 'expand_more'
                                    : 'expand_less'
                            }}</icon>
                        </button>
                    </h3>
                    <div
                        class="contract-expand"
                        [class.contract-collapsed]="hide_block().details"
                        [inert]="hide_block().details"
                    >
                        <meeting-form-details
                            class="mt-4"
                            [form]="form"
                        ></meeting-form-details>
                    </div>
                </section>
                <section class="p-2">
                    <h3 class="flex items-center space-x-2">
                        <div
                            class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                        >
                            2
                        </div>
                        <div class="text-xl">
                            {{ 'RESOURCE.ROOM' | translate }}
                        </div>
                        @if (
                            hide_block().resources && model().resources?.length
                        ) {
                            <span class="truncate text-sm opacity-70">{{
                                room_names()
                            }}</span>
                        }
                        <div class="w-px flex-1"></div>
                        <button
                            type="button"
                            icon
                            name="toggle-spaces-meeting"
                            ripple
                            [attr.aria-label]="'RESOURCE.ROOM' | translate"
                            [attr.aria-expanded]="!hide_block().resources"
                            (click)="
                                hide_block.update((b) => ({
                                    ...b,
                                    resources: !b.resources,
                                }))
                            "
                        >
                            <icon>{{
                                hide_block().resources
                                    ? 'expand_more'
                                    : 'expand_less'
                            }}</icon>
                        </button>
                    </h3>
                    <div
                        class="contract-expand flex flex-col items-center"
                        [class.contract-collapsed]="hide_block().resources"
                        [inert]="hide_block().resources"
                    >
                        @if (
                            !strict_capacity_check &&
                            total_capacity &&
                            total_capacity <= model().attendees?.length
                        ) {
                            <div
                                class="bg-warning text-warning-content mx-auto my-2 inline-flex rounded-sm p-2 text-xs shadow-sm"
                            >
                                {{
                                    'CALENDAR_EVENT.CAPACITY_WARNING'
                                        | translate
                                }}
                            </div>
                        }
                        <space-list-field
                            class="w-full"
                            [formField]="form.resources"
                            [multiday]="allow_multiday"
                        ></space-list-field>
                    </div>
                </section>
                @if (!hide_attendees) {
                    <section class="p-2">
                        <h3 class="flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                            >
                                3
                            </div>
                            <div class="text-xl">
                                {{ 'CALENDAR_EVENT.ATTENDEES' | translate }}
                            </div>
                            @if (
                                hide_block().attendees &&
                                model().attendees?.length
                            ) {
                                <span class="truncate text-sm opacity-70">{{
                                    model().attendees.length
                                }}</span>
                            }
                            <div class="w-px flex-1"></div>
                            <button
                                type="button"
                                icon
                                name="toggle-attendees-meeting"
                                ripple
                                [attr.aria-label]="
                                    'CALENDAR_EVENT.ATTENDEES' | translate
                                "
                                [attr.aria-expanded]="!hide_block().attendees"
                                (click)="
                                    hide_block.update((b) => ({
                                        ...b,
                                        attendees: !b.attendees,
                                    }))
                                "
                            >
                                <icon>{{
                                    hide_block().attendees
                                        ? 'expand_more'
                                        : 'expand_less'
                                }}</icon>
                            </button>
                        </h3>
                        <div
                            class="contract-expand"
                            [class.contract-collapsed]="hide_block().attendees"
                            [inert]="hide_block().attendees"
                        >
                            <a-user-list-field
                                class="mt-4"
                                [formField]="form.attendees"
                                [guests]="allow_externals"
                                [flags]="true"
                            ></a-user-list-field>
                            @if (can_notify_new_attendees_only()) {
                                <label class="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="notify-new-attendees-only"
                                        [(ngModel)]="notify_new_attendees_only"
                                        [ngModelOptions]="{ standalone: true }"
                                    />
                                    {{
                                        'CALENDAR_EVENT.NOTIFY_NEW_ATTENDEES_ONLY'
                                            | translate
                                    }}
                                </label>
                            }
                        </div>
                    </section>
                }
                @if (has_catering()) {
                    <section class="p-2">
                        <h3 class="flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                            >
                                4
                            </div>
                            <div class="text-xl">
                                {{ 'RESOURCE.CATERING' | translate }}
                            </div>
                            @if (
                                hide_block().catering &&
                                model().catering?.length
                            ) {
                                <span class="truncate text-sm opacity-70">{{
                                    model().catering.length
                                }}</span>
                            }
                            <div class="w-px flex-1"></div>
                            <button
                                type="button"
                                icon
                                name="toggle-catering-meeting"
                                ripple
                                [attr.aria-label]="
                                    'RESOURCE.CATERING' | translate
                                "
                                [attr.aria-expanded]="!hide_block().catering"
                                (click)="
                                    hide_block.update((b) => ({
                                        ...b,
                                        catering: !b.catering,
                                    }))
                                "
                            >
                                <icon>{{
                                    hide_block().catering
                                        ? 'expand_more'
                                        : 'expand_less'
                                }}</icon>
                            </button>
                        </h3>
                        <div
                            class="contract-expand"
                            [class.contract-collapsed]="hide_block().catering"
                            [inert]="hide_block().catering"
                        >
                            <catering-list-field
                                [formField]="form.catering"
                                [options]="{
                                    date: model().date,
                                    duration: model().duration,
                                    all_day: model().all_day,
                                    zone_id: model()?.resources?.length
                                        ? model()?.resources[0]?.level
                                              ?.parent_id
                                        : '',
                                }"
                            ></catering-list-field>
                            @if (model().catering?.length && has_codes()) {
                                <app-form-field class="mt-2 w-full">
                                    <app-select
                                        [formField]="form.catering_charge_code"
                                        [placeholder]="
                                            'CATERING.CHARGE_CODE' | translate
                                        "
                                    >
                                        <input
                                            #input
                                            class="border-base-200 bg-base-100 sticky top-0 z-50 w-full rounded-none border-x-0 border-t-0 border-b px-4 py-3 text-base focus:border-b"
                                            [(ngModel)]="code_filter"
                                            [ngModelOptions]="{
                                                standalone: true,
                                            }"
                                            [placeholder]="
                                                'CALENDAR_EVENT.CATERING_CHARGE_CODE_SEARCH'
                                                    | translate
                                            "
                                        />
                                        <app-option class="hidden"></app-option>
                                        @for (
                                            code of filtered_codes();
                                            track code
                                        ) {
                                            <app-option [value]="code">
                                                {{ code }}
                                            </app-option>
                                        }
                                    </app-select>
                                    <div error>
                                        {{
                                            'CALENDAR_EVENT.CATERING_CHARGE_CODE_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            }
                            @if (model().catering?.length) {
                                <app-form-field
                                    class="w-full"
                                    [class.mt-2]="
                                        !(
                                            model().catering?.length &&
                                            has_codes()
                                        )
                                    "
                                >
                                    <textarea
                                        [formField]="form.catering_notes"
                                        [placeholder]="
                                            'CALENDAR_EVENT.CATERING_NOTES'
                                                | translate
                                        "
                                    ></textarea>
                                    <div error>
                                        {{
                                            'CALENDAR_EVENT.CATERING_NOTES_REQUIRED'
                                                | translate
                                        }}
                                    </div>
                                </app-form-field>
                            }
                        </div>
                    </section>
                }
                @if (has_assets) {
                    <section class="p-2">
                        <h3 class="flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                            >
                                {{ !has_catering() ? '4' : '5' }}
                            </div>
                            <div class="text-xl">
                                {{ 'RESOURCE.ASSETS' | translate }}
                            </div>
                            @if (
                                hide_block().assets && model().assets?.length
                            ) {
                                <span class="truncate text-sm opacity-70">{{
                                    model().assets.length
                                }}</span>
                            }
                            <div class="w-px flex-1"></div>
                            <button
                                type="button"
                                icon
                                name="toggle-assets-meeting"
                                ripple
                                [attr.aria-label]="
                                    'RESOURCE.ASSETS' | translate
                                "
                                [attr.aria-expanded]="!hide_block().assets"
                                (click)="
                                    hide_block.update((b) => ({
                                        ...b,
                                        assets: !b.assets,
                                    }))
                                "
                            >
                                <icon>{{
                                    hide_block().assets
                                        ? 'expand_more'
                                        : 'expand_less'
                                }}</icon>
                            </button>
                        </h3>
                        <div
                            class="contract-expand"
                            [class.contract-collapsed]="hide_block().assets"
                            [inert]="hide_block().assets"
                        >
                            <asset-list-field
                                [options]="{
                                    date: model().date,
                                    duration: model().duration,
                                    all_day: model().all_day,
                                    zone_id: model()?.resources?.length
                                        ? model()?.resources[0]?.level
                                              ?.parent_id
                                        : '',
                                }"
                                [formField]="form.assets"
                            ></asset-list-field>
                        </div>
                    </section>
                }
                @if (!hide_notes) {
                    <section class="p-2">
                        <h3 class="mb-4 flex items-center space-x-2">
                            <div
                                class="bg-base-200 flex h-6 w-6 items-center justify-center rounded-full"
                            >
                                {{
                                    !has_catering() || !has_assets
                                        ? !has_catering() && !has_assets
                                            ? '4'
                                            : '5'
                                        : '6'
                                }}
                            </div>
                            <div class="text-xl">
                                {{ 'FORM.NOTES' | translate }}
                            </div>
                            <div class="flex-1"></div>
                            <button
                                type="button"
                                icon
                                ripple
                                [attr.aria-label]="'FORM.NOTES' | translate"
                                [attr.aria-expanded]="!hide_block().notes"
                                (click)="
                                    hide_block.update((b) => ({
                                        ...b,
                                        notes: !b.notes,
                                    }))
                                "
                            >
                                <icon>{{
                                    hide_block().notes
                                        ? 'expand_more'
                                        : 'expand_less'
                                }}</icon>
                            </button>
                        </h3>
                        <div
                            class="flex w-full flex-col"
                            [class.hidden]="hide_block().notes"
                            [inert]="hide_block().notes"
                        >
                            <label
                                for="event-book-modal-notes"
                                id="event-book-modal-notes-label"
                            >
                                {{ 'CALENDAR_EVENT.NOTES_INFO' | translate }}
                            </label>
                            <rich-text-input
                                role="group"
                                aria-labelledby="event-book-modal-notes-label"
                                [formField]="form.body"
                                [placeholder]="
                                    'CALENDAR_EVENT.NOTES_INFO' | translate
                                "
                            ></rich-text-input>
                        </div>
                    </section>
                }
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [
        `
            /* Let the form scroll between the shell header and its fixed actions. */
            form {
                max-height: calc(100dvh - 10.5rem);
                overflow-y: auto;
            }
        `,
    ],
    imports: [
        FullscreenModalShellComponent,
        CdkScrollable,
        RichTextInputComponent,
        SpaceListFieldComponent,
        AssetListFieldComponent,
        CateringListFieldComponent,
        FormFieldComponent,
        TranslatePipe,
        IconComponent,
        FormField,
        MeetingFormDetailsComponent,
        UserListFieldComponent,
        OptionComponent,
        FormsModule,
        SelectComponent,
    ],
})
export class EventBookModalComponent implements OnInit {
    private _data = inject<{
        event: CalendarEvent;
    }>(DIALOG_DATA);
    private readonly _dialog = inject(Dialog);
    private _initial_body = '';
    private _closing = false;
    private _confirming = false;
    private _event_form = inject(EventFormService);
    private _settings = inject(SettingsService);
    private _catering = inject(CateringOrderStateService);
    private _dialog_ref =
        inject<DialogRef<unknown, EventBookModalComponent>>(DialogRef);

    public readonly event = output<DialogEvent>();
    public readonly loading = signal(false);
    public readonly hide_block = signal<Record<string, boolean>>({
        catering: !this._data.event?.extension_data?.catering?.length,
        notes: !this._data.event?.body,
        assets: !this._data.event?.extension_data?.assets?.length,
    });
    public readonly code_filter = signal('');
    public readonly can_notify_new_attendees_only =
        this._event_form.can_notify_new_attendees_only;
    public readonly notify_new_attendees_only =
        this._event_form.notify_new_attendees_only;

    private readonly _charge_codes = this._catering.charge_codes;

    public readonly has_catering = computed(
        () => this._catering.available_menu().length > 0,
    );

    public readonly has_codes = computed(
        () => this._catering.charge_codes().length > 0,
    );

    public readonly filtered_codes = computed(() =>
        this._charge_codes().filter((_) =>
            _.toLowerCase().includes(this.code_filter().toLowerCase()),
        ),
    );

    public get form() {
        return this._event_form.form;
    }

    public get model() {
        return this._event_form.model;
    }

    public get has_assets() {
        return !!this._settings.get('app.events.has_assets');
    }

    public get hide_notes() {
        return !!this._settings.get('app.events.hide_notes');
    }

    public get hide_attendees() {
        return !!this._settings.get('app.events.hide_attendees');
    }

    public get allow_externals() {
        return this._settings.get('app.events.allow_externals');
    }

    public get strict_capacity_check() {
        return this._settings.get('app.events.strict_capacity_check');
    }

    public readonly room_names = computed(() =>
        this.model()
            .resources.map((room) => room.display_name || room.name)
            .join(', '),
    );

    public get total_capacity() {
        return this.model().resources?.reduce((c, i) => c + i.capacity, 0) || 0;
    }

    public get allow_multiday() {
        return (
            this._settings.get('app.events.allow_multiday') ||
            this._event_form.is_multiday
        );
    }

    public get attendee_count() {
        const user = currentUser();
        let count = this.model().attendees?.length || 0;
        if (
            !this.model().attendees.find(
                (_) => _.email.toLowerCase() === user.email.toLowerCase(),
            )
        ) {
            count += 1;
        }
        return count;
    }

    /** CDK checks this for the close button, Escape and backdrop clicks. */
    public canClose() {
        if (this._closing) return true;
        if (this.loading() || this._confirming) return false;
        if (!this.hasUnsavedChanges()) return true;
        void this.requestClose();
        return false;
    }

    public hasUnsavedChanges() {
        // The rich-text editor can mark an empty body dirty on initialisation.
        const value = this.model();
        const keys = Object.keys(value) as (keyof typeof value)[];
        return (
            this.notify_new_attendees_only() ||
            keys.some((key) =>
                key === 'body'
                    ? value.body !== this._initial_body
                    : this.form[key]?.().dirty(),
            )
        );
    }

    /** Wait for the decision before navigation can reset the shared form. */
    public async requestClose() {
        if (this.loading() || this._confirming) return false;
        this._confirming = true;
        try {
            if (
                this.hasUnsavedChanges() &&
                !(await confirmDiscard(this._dialog))
            )
                return false;
            this._close();
            return true;
        } catch (error) {
            notifyError(error);
            return false;
        } finally {
            this._confirming = false;
        }
    }

    private _close() {
        this._closing = true;
        this._dialog_ref.close();
    }

    public ngOnInit() {
        this._event_form.newForm(this._data.event);
        this._initial_body = this.model().body;
    }

    /**
     * Save the booking. On failure, show the error and keep the modal open.
     * The template calls this without a handler, so it must not reject.
     */
    public async save() {
        const { id, date, date_end, timezone } = this.model();
        // An end at midnight belongs to the preceding booking day.
        const last_instant = Math.max(date, (date_end || date) - 1);
        if (!id && !checkMeetingDate(last_instant, this._settings, timezone)) {
            this.hide_block.update((blocks) => ({ ...blocks, details: false }));
            return;
        }
        this.loading.set(true);
        if (!this.model().host) {
            this.model.update((m) => ({
                ...m,
                host: currentUser().email,
            }));
        }
        let event: CalendarEvent;
        try {
            event = await this._event_form.postForm();
        } catch (e) {
            this.hide_block.set({});
            notifyError(e);
            this.loading.set(false);
            return;
        }
        this.event.emit({ reason: 'done', metadata: event });
        notifySuccess(i18n('CALENDAR_EVENT.SUCCESS'));
        this._close();
        this.loading.set(false);
    }
}
