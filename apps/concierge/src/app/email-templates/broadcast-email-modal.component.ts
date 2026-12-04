import { DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    signal,
    untracked,
} from '@angular/core';
import { form, FormField, required, validate } from '@angular/forms/signals';
import { queryAllBookings } from '@placeos/bookings';
import {
    currentUser,
    notifyError,
    notifySuccess,
    OrganisationService,
    SettingsService,
    User,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    OptionComponent,
    SelectComponent,
} from '@placeos/components';
import { queryAllEvents } from '@placeos/events';
import { UserListFieldComponent } from '@placeos/form-fields';
import { getUnixTime } from 'date-fns';
import { buildingDayEnd, buildingDayStart } from '../ui/building-time';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

type BroadcastRecipientGroup = 'rooms' | 'desks' | 'parking' | 'all' | 'custom';

@Component({
    selector: 'broadcast-email-modal',
    template: `
        <fullscreen-modal-shell
            heading="Broadcast Email"
            [loading]="loading()"
            confirm_text="Send Email"
            [confirm_disabled]="send_disabled()"
            (confirm)="sendEmail()"
        >
            <form class="mx-auto flex max-w-3xl flex-col">
                <label
                    for="broadcast-email-modal-subject"
                    [class.error]="
                        form.subject().invalid() && form.subject().touched()
                    "
                >
                    Subject<span>*</span>
                </label>
                <app-form-field>
                    <input
                        id="broadcast-email-modal-subject"
                        [formField]="form.subject"
                        placeholder="Email subject"
                    />
                    @if (form.subject().invalid() && form.subject().touched()) {
                        <div error>A subject line is required</div>
                    }
                </app-form-field>

                <label
                    for="broadcast-email-modal-recipient_group"
                    [class.error]="
                        form.recipient_group().invalid() &&
                        form.recipient_group().touched()
                    "
                    id="broadcast-email-modal-recipient_group-label"
                >
                    Send to<span>*</span>
                </label>
                <app-form-field>
                    <app-select
                        aria-labelledby="broadcast-email-modal-recipient_group-label"
                        [formField]="form.recipient_group"
                    >
                        @for (option of recipient_options; track option.id) {
                            <app-option [value]="option.id">
                                {{ option.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
                @if (model().recipient_group !== 'custom') {
                    <div class="-mt-4 mb-4 text-sm opacity-70">
                        Recipients are resolved from today's bookings for the
                        active building or region.
                    </div>
                }

                @if (model().recipient_group === 'custom') {
                    <label
                        [class.error]="
                            form.recipients().invalid() &&
                            form.recipients().touched()
                        "
                    >
                        Recipients<span>*</span>
                    </label>
                    <a-user-list-field
                        [formField]="form.recipients"
                        [hide_actions]="true"
                    ></a-user-list-field>
                    @if (
                        form.recipients().invalid() &&
                        form.recipients().touched()
                    ) {
                        <div class="text-error -mt-4 mb-4 text-sm">
                            @if (recipientsHasError('required')) {
                                At least one recipient is required
                            } @else if (recipientsHasError('invalidEmails')) {
                                Some email addresses are invalid
                            }
                        </div>
                    }
                }

                <div class="border-base-200 bg-base-100 mb-4 rounded border">
                    <div
                        class="flex items-center justify-between px-4 py-3 text-sm"
                    >
                        <span class="opacity-70">Recipients</span>
                        @if (resolving_recipients()) {
                            <span>Loading...</span>
                        } @else {
                            <span>{{ recipient_count() }}</span>
                        }
                    </div>
                    @if (!resolving_recipients() && recipient_count()) {
                        <ul
                            class="border-base-200 max-h-40 overflow-y-auto border-t px-4 py-2 text-sm"
                        >
                            @for (email of recipients(); track email) {
                                <li class="truncate py-1">{{ email }}</li>
                            }
                        </ul>
                    } @else if (!resolving_recipients()) {
                        <div
                            class="border-base-200 border-t px-4 py-3 text-sm opacity-70"
                        >
                            No recipients found
                        </div>
                    }
                </div>

                <label
                    for="broadcast-email-modal-message_plaintext"
                    [class.error]="
                        form.message_plaintext().invalid() &&
                        form.message_plaintext().touched()
                    "
                >
                    Plaintext body<span>*</span>
                </label>
                <app-form-field>
                    <textarea
                        id="broadcast-email-modal-message_plaintext"
                        rows="12"
                        [formField]="form.message_plaintext"
                        placeholder="Plaintext email body"
                    ></textarea>
                    @if (
                        form.message_plaintext().invalid() &&
                        form.message_plaintext().touched()
                    ) {
                        <div error>A plaintext body is required</div>
                    }
                </app-form-field>
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FormField,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FullscreenModalShellComponent,
        UserListFieldComponent,
    ],
})
export class BroadcastEmailModalComponent {
    private _dialog_ref =
        inject<DialogRef<unknown, BroadcastEmailModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);

    public readonly loading = signal('');
    public readonly resolving_recipients = signal(false);
    public readonly recipients = signal<string[]>([]);
    public readonly recipient_count = computed(() => this.recipients().length);
    private _recipient_request = 0;
    /** Cancels the recipient requests of the last update */
    private _recipient_controller?: AbortController;
    public readonly recipient_options: {
        id: BroadcastRecipientGroup;
        name: string;
    }[] = [
        { id: 'rooms', name: 'All room hosts & attendees' },
        { id: 'desks', name: 'All desk hosts' },
        { id: 'parking', name: 'All parking hosts' },
        { id: 'all', name: 'All room, desk & parking users' },
        { id: 'custom', name: 'Custom list' },
    ];

    public readonly model = signal({
        subject: '',
        recipient_group: 'custom' as BroadcastRecipientGroup,
        recipients: [] as User[],
        message_plaintext: '',
    });

    public readonly form = form(this.model, (p) => {
        required(p.subject);
        required(p.recipient_group);
        required(p.message_plaintext);
        validate(p.recipients, ({ value }) => {
            const list = value() || [];
            if (!list.length) return { kind: 'required' };
            if (list.some((user) => !EMAIL_REGEX.test(user.email)))
                return { kind: 'invalidEmails' };
            return undefined;
        });
    });

    public readonly send_disabled = computed(() => {
        const is_custom = this.model().recipient_group === 'custom';
        return (
            !!this.loading() ||
            this.resolving_recipients() ||
            this.form.subject().invalid() ||
            this.form.message_plaintext().invalid() ||
            this.form.recipient_group().invalid() ||
            (is_custom && this.form.recipients().invalid()) ||
            !this.recipient_count()
        );
    });

    constructor() {
        // Re-resolve recipients whenever the group or the custom list changes.
        effect(() => {
            this.form.recipient_group().value();
            this.form.recipients().value();
            untracked(() => this.updateRecipients());
        });
        inject(DestroyRef).onDestroy(() => this._recipient_controller?.abort());
    }

    public recipientsHasError(kind: string): boolean {
        return this.form
            .recipients()
            .errors()
            .some((error) => error.kind === kind);
    }

    public async sendEmail() {
        this.form().markAsTouched();
        await this.updateRecipients();
        if (this.send_disabled()) return;
        const mod = this._org.module('smtp', 'Mailer');
        if (!mod) {
            return notifyError(
                'Mailing system is not configured for this application',
            );
        }
        const { subject, message_plaintext } = this.model();
        const recipient_list = this.recipients();
        if (!recipient_list.length) {
            notifyError('No matching recipients found.');
            return;
        }
        // Recipients go in BCC so they cannot see each other's addresses.
        const sender = currentUser()?.email;
        if (!sender) {
            notifyError('Unable to determine the sender email address.');
            return;
        }
        this.loading.set('Sending email...');
        try {
            await mod.execute('send_mail', [
                sender,
                subject,
                message_plaintext,
                null, // message_html
                [], // resource attachments
                [], // attachments
                [], // cc
                recipient_list, // bcc
            ]);
            notifySuccess('Broadcast email sent.');
            this._dialog_ref.close(true);
        } catch (error) {
            notifyError(`Failed to send broadcast email. Error: ${error}`);
        } finally {
            this.loading.set('');
        }
    }

    /** Find the recipients. A new call cancels the requests of the last call. */
    public async updateRecipients() {
        const request_id = ++this._recipient_request;
        this._recipient_controller?.abort();
        const controller = new AbortController();
        this._recipient_controller = controller;
        const recipient_group = this.model().recipient_group;
        if (recipient_group === 'custom') {
            this.resolving_recipients.set(false);
            this.recipients.set(
                this._validEmails(
                    this.model().recipients.map((user) => user.email),
                ),
            );
            return;
        }
        this.resolving_recipients.set(true);
        try {
            const recipient_list = await this._recipientList(controller.signal);
            if (request_id === this._recipient_request) {
                this.recipients.set(recipient_list);
            }
        } finally {
            if (request_id === this._recipient_request) {
                this.resolving_recipients.set(false);
            }
        }
    }

    private async _recipientList(signal: AbortSignal) {
        const recipient_group = this.model().recipient_group;
        if (recipient_group === 'custom') {
            return this._validEmails(
                this.model().recipients.map((user) => user.email),
            );
        }
        const period_start = buildingDayStart(Date.now(), this._timezone());
        const period_end = buildingDayEnd(Date.now(), this._timezone());
        const query = {
            period_start: getUnixTime(period_start),
            period_end: getUnixTime(period_end),
            limit: 200,
        };
        const zone_ids = this._activeZoneIds().join(',');
        const rooms_request =
            recipient_group === 'rooms' || recipient_group === 'all'
                ? queryAllEvents({ ...query, zone_ids }, { signal }).catch(
                      () => [],
                  )
                : Promise.resolve([]);
        const desks_request =
            recipient_group === 'desks' || recipient_group === 'all'
                ? queryAllBookings(
                      {
                          ...query,
                          zones: zone_ids,
                          type: 'desk',
                          include_checked_out: true,
                      },
                      { signal },
                  ).catch(() => [])
                : Promise.resolve([]);
        const parking_request =
            recipient_group === 'parking' || recipient_group === 'all'
                ? queryAllBookings(
                      {
                          ...query,
                          zones: zone_ids,
                          type: 'parking',
                          include_checked_out: true,
                      },
                      { signal },
                  ).catch(() => [])
                : Promise.resolve([]);
        const [rooms, desks, parking] = await Promise.all([
            rooms_request,
            desks_request,
            parking_request,
        ]);
        return this._validEmails([
            ...rooms.flatMap((event) => {
                const room_emails = new Set(
                    [event.system, ...(event.resources || [])]
                        .map((room) => room?.email?.trim().toLowerCase())
                        .filter((email) => !!email),
                );
                return [
                    event.host,
                    ...(event.attendees || [])
                        .filter((user) => !user.resource)
                        .map((user) => user.email),
                ].filter(
                    (email) => !room_emails.has(email.trim().toLowerCase()),
                );
            }),
            ...desks.flatMap((booking) => [
                booking.user_email,
                booking.booked_by_email,
            ]),
            ...parking.flatMap((booking) => [
                booking.user_email,
                booking.booked_by_email,
            ]),
        ]);
    }

    private _validEmails(emails: string[]) {
        const email_set = new Set<string>();
        for (const email of emails) {
            const value = (email || '').trim().toLowerCase();
            if (EMAIL_REGEX.test(value)) email_set.add(value);
        }
        return [...email_set];
    }

    private _activeZoneIds() {
        const default_zones = this._settings.get('app.use_region')
            ? this._org.buildingsForRegion(this._org.region).map((_) => _.id)
            : [this._org.building?.id];
        return default_zones.filter((zone_id) => !!zone_id);
    }

    /** Timezone that booking times use, or '' for the browser timezone */
    private _timezone(): string {
        return this._settings.get('app.bookings.use_building_timezone')
            ? this._org.building?.timezone || ''
            : '';
    }
}
