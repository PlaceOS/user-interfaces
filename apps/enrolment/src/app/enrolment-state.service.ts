import { Injectable, computed, effect, resource, signal } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { email, form, required, validate } from '@angular/forms/signals';
import { showBooking, updateBooking } from '@placeos/bookings';
import {
    Booking,
    CalendarEvent,
    notifyError,
    patchSignalModel,
} from '@placeos/common';
import { showEvent, updateEventMetadata } from '@placeos/events';
import { setToken, showMetadata } from '@placeos/ts-client';
import { showGuest, updateGuest } from '@placeos/users';
import { getUnixTime } from 'date-fns';

export type EnrolmentView =
    | 'event'
    | 'guest'
    | 'vip-guest'
    | 'error'
    | 'complete';

export interface VipGuestData {
    vip_title: string;
    vip_full_name: string;
    vip_contact_number: string;
    assistant_name: string;
    assistant_contact_number: string;
    protocol_officer_name: string;
    protocol_officer_contact_number: string;
    vehicle_plate_number: string;
    vehicle_plate_type: string;
    beverage_preference: 'none' | 'standard' | 'custom';
    beverage_notes: string;
}

export interface EnrolmentFormValue {
    name: string;
    email: string;
    organisation: string;
    phone: string;
    assistance_required: boolean;
    preferred_beverage: string;
    attachments: any[];
    vaccination_proof: any;
    accepted_terms_conditions: boolean;
}

/** `confirmation` settings from the building's `enrolment_app` metadata */
export interface ConfirmationSettings {
    closes_before_minutes?: number;
    closed_message?: string;
    change_request_email?: string;
}

/** Keeps only the confirmation settings that have the expected types */
export function parseConfirmationSettings(
    value: unknown,
): ConfirmationSettings {
    if (!value || typeof value !== 'object') return {};
    const raw = value as Record<string, unknown>;
    const settings: ConfirmationSettings = {};
    if (typeof raw['closes_before_minutes'] === 'number')
        settings.closes_before_minutes = raw['closes_before_minutes'];
    if (typeof raw['closed_message'] === 'string')
        settings.closed_message = raw['closed_message'];
    if (typeof raw['change_request_email'] === 'string')
        settings.change_request_email = raw['change_request_email'];
    return settings;
}

export function parseJWT(token: string) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
        atob(base64)
            .split('')
            .map((c) => {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join(''),
    );
    return JSON.parse(jsonPayload);
}

@Injectable({
    providedIn: 'root',
})
export class EnrolmentStateService {
    private _loading = signal('Loading your details...');
    private _error = signal('link');
    private _event_id = signal('');
    private _guest_id = signal('');
    private _system_id = '';
    private _booking_id = signal('');
    private _building_id = signal('');
    private _view = signal<EnrolmentView>('error');
    private _is_vip = signal(false);

    public readonly model = signal<EnrolmentFormValue>({
        name: '',
        email: '',
        organisation: '',
        phone: '',
        assistance_required: false,
        preferred_beverage: '',
        attachments: [],
        vaccination_proof: null,
        accepted_terms_conditions: false,
    });

    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.email);
        email(p.email);
        required(p.organisation);
        validate(p.accepted_terms_conditions, ({ value }) =>
            value() ? undefined : { kind: 'required' },
        );
    });

    public readonly vip_form = new FormGroup({
        vip_title: new FormControl(''),
        vip_full_name: new FormControl(''),
        vip_contact_number: new FormControl(''),
        assistant_name: new FormControl(''),
        assistant_contact_number: new FormControl(''),
        protocol_officer_name: new FormControl(''),
        protocol_officer_contact_number: new FormControl(''),
        vehicle_plate_number: new FormControl(''),
        vehicle_plate_type: new FormControl(''),
        beverage_preference: new FormControl<'none' | 'standard' | 'custom'>(
            'none',
        ),
        beverage_notes: new FormControl(''),
    });

    private readonly _guest = resource({
        params: () => this._guest_id() || undefined,
        loader: async ({ params: id }) => {
            this._loading.set('Loading your details...');
            const guest = await showGuest(id).catch(() => null);
            if (!guest) this.setError('guest');
            else patchSignalModel(this.model, { ...guest });
            return guest;
        },
    });

    private readonly _event = resource({
        params: () => ({
            id: this._event_id(),
            guest: this._guest.value(),
            error: this._error(),
        }),
        loader: async ({ params }) => {
            if (!params.guest || !params.id || params.error) return undefined;
            this._loading.set('Loading your meeting details...');
            const event = await showEvent(params.id).catch(() => null);
            this._checkEvent(event, params.guest.id);
            return event;
        },
    });

    private readonly _vip_booking = resource({
        params: () => this._booking_id() || undefined,
        loader: async ({ params: id }) => {
            this._loading.set('Loading your VIP details...');
            return showBooking(id).catch(() => {
                this.setError('booking');
                return null;
            });
        },
    });

    private readonly _confirmation_settings = resource({
        params: () => this._building_id() || undefined,
        loader: async ({ params: building }) => {
            const metadata = await showMetadata(building, 'enrolment_app');
            const details = metadata.details as Record<string, unknown>;
            return parseConfirmationSettings(details?.['confirmation']);
        },
    });

    /** Uses the configured change email, else the host when the settings are missing or failed */
    public readonly change_request_url = computed(() => {
        // Wait while loading so the host does not get a request meant for the configured address
        if (this._confirmation_settings.isLoading()) return '';
        const configured = this._confirmation_settings.hasValue()
            ? this._confirmation_settings.value().change_request_email?.trim()
            : '';
        const recipient =
            configured || this.vip_booking()?.user_email || this.event()?.host;
        if (!recipient) return '';
        const reference =
            this._booking_id() || this.event()?.title || this._event_id();
        return `mailto:${encodeURIComponent(recipient).replace(/%40/g, '@')}?subject=${encodeURIComponent('Appointment change request: ' + reference)}`;
    });

    public unavailableChangeRequest() {
        notifyError(
            this._confirmation_settings.error()
                ? 'The meeting contact could not be loaded. Please try again.'
                : 'No meeting contact is available yet. Please try again or contact your host.',
        );
        this._confirmation_settings.reload();
    }

    public readonly guest = computed(() => this._guest.value());
    public readonly event = computed(() => this._event.value());
    public readonly vip_booking = computed(() => this._vip_booking.value());

    public readonly loading = this._loading.asReadonly();
    public readonly error = this._error.asReadonly();
    public readonly view = this._view.asReadonly();
    public readonly is_vip = this._is_vip.asReadonly();

    constructor() {
        effect(() => {
            const booking = this._vip_booking.value();
            if (booking) this._checkVipBooking(booking);
        });
    }

    public setView(value: EnrolmentView) {
        this._view.set(value);
    }

    public setError(error_name: string) {
        this._error.set(error_name);
        this._view.set('error');
        this._loading.set('');
    }

    public async confirmGuest() {
        this.form().markAsTouched();
        if (!this.form().valid()) return;
        await this._submit('Confirming your appointment...', async () => {
            const guest = this.guest();
            const event = this.event();
            if (!guest || !event || !this._system_id)
                throw new Error('Your appointment could not be retrieved.');
            this._checkConfirmationWindow(event.date);
            await updateGuest(guest.id, { ...guest, ...this.model() });
            await updateEventMetadata(this._event_id(), this._system_id, {
                [`guest_confirmed_${guest.id}`]: true,
            });
            this._view.set('complete');
        });
    }

    private async _submit(label: string, action: () => Promise<void>) {
        if (this._loading()) return;
        this._loading.set(label);
        try {
            await action();
        } catch (error) {
            const reason =
                error instanceof Response
                    ? await error.json().catch(() => null)
                    : error;
            const message =
                typeof reason === 'string'
                    ? reason
                    : reason?.error || reason?.message;
            notifyError(
                typeof message === 'string' && message.trim()
                    ? message
                    : 'Unable to submit your details. Please try again or contact your host.',
            );
        } finally {
            this._loading.set('');
        }
    }

    public handleUserToken(token: string) {
        const data = parseJWT(token);
        const user = data.u;
        const [event_id] = user.r;
        const booking_id = user.b || data.booking_id;
        if (user && getUnixTime(Date.now()) <= data.exp) {
            setToken(token, data.exp * 1000);
            this._building_id.set(
                user.r.find(
                    (id) => typeof id === 'string' && id.startsWith('zone-'),
                ) || '',
            );
            this._error.set('');
            if (booking_id) {
                this._is_vip.set(true);
                this._booking_id.set(booking_id);
            } else {
                this._system_id =
                    user.r.find(
                        (id) => typeof id === 'string' && id.startsWith('sys-'),
                    ) || '';
                this._event_id.set(event_id);
                this._guest_id.set(user.e);
            }
        } else {
            this.setError('link');
        }
    }

    public async confirmVip() {
        await this._submit('Confirming your visit...', async () => {
            this.vip_form.markAllAsTouched();
            const booking = this._vip_booking.value();
            if (!booking)
                throw new Error('Your booking could not be retrieved.');
            const vip_data = this.vip_form.getRawValue();
            if (!vip_data.vip_full_name?.trim())
                throw new Error('Please enter the VIP’s full name.');
            this._checkConfirmationWindow(booking.date);
            await updateBooking(booking.id, {
                extension_data: {
                    vip_confirmed: true,
                    vip_title: vip_data.vip_title,
                    vip_full_name: vip_data.vip_full_name,
                    vip_contact_number: vip_data.vip_contact_number,
                    assistant_name: vip_data.assistant_name,
                    assistant_contact_number: vip_data.assistant_contact_number,
                    protocol_officer_name: vip_data.protocol_officer_name,
                    protocol_officer_contact_number:
                        vip_data.protocol_officer_contact_number,
                    vehicle_plate_number: vip_data.vehicle_plate_number,
                    vehicle_plate_type: vip_data.vehicle_plate_type,
                    beverage_preference: vip_data.beverage_preference,
                    beverage_notes:
                        vip_data.beverage_preference === 'custom'
                            ? vip_data.beverage_notes
                            : '',
                },
            });
            this._view.set('complete');
        });
    }

    private _checkConfirmationWindow(start: number) {
        if (this._confirmation_settings.status() !== 'resolved') {
            if (this._confirmation_settings.error())
                this._confirmation_settings.reload();
            throw new Error(
                'The confirmation settings are unavailable. Please try again or contact your host.',
            );
        }
        const settings = this._confirmation_settings.value();
        const minutes = settings.closes_before_minutes ?? 60;
        if (!Number.isSafeInteger(minutes) || minutes < 0)
            throw new Error(
                'The confirmation deadline is misconfigured. Please contact your host.',
            );
        if (getUnixTime(start) - getUnixTime(Date.now()) < minutes * 60) {
            const deadline = new Date(start - minutes * 60000);
            throw new Error(
                settings.closed_message?.trim() ||
                    `The deadline for confirming this appointment was ${deadline.toLocaleString()} (your local time). Please contact your host.`,
            );
        }
    }

    private _checkEvent(event: CalendarEvent, guest_id: string) {
        // confirmGuest stores this flag in the event metadata
        const metadata = event?.extension_data as Record<string, unknown>;
        if (!event) this.setError('meeting');
        else if (event.state === 'done') this.setError('link');
        else if (event.status === 'declined') this.setError('cancelled');
        else if (metadata?.[`guest_confirmed_${guest_id}`] === true)
            this._view.set('complete');
        else if (this._view() !== 'event') this._view.set('guest');
        this._loading.set('');
    }

    private _checkVipBooking(booking: Booking) {
        if (!booking) return this.setError('booking');
        if (booking.checked_out_at) return this.setError('checked_out');
        if (booking.status === 'declined' || booking.rejected) {
            return this.setError('cancelled');
        }
        const ext = booking.extension_data || {};
        if (ext.vip_confirmed === true) {
            this._view.set('complete');
            this._loading.set('');
            return;
        }
        const guest = booking.attendees.find(
            (attendee) =>
                attendee.email?.toLowerCase() ===
                booking.asset_id.toLowerCase(),
        );
        const beverage = (ext.beverage_preference ?? ext.welcome_beverage ?? '')
            .trim()
            .toLowerCase();
        this.vip_form.patchValue({
            vip_title: ext.vip_title ?? '',
            vip_full_name:
                ext.vip_full_name ?? (guest?.name || booking.asset_name || ''),
            vip_contact_number:
                ext.vip_contact_number ?? (ext.phone || guest?.phone || ''),
            assistant_name: ext.assistant_name ?? ext.vip_assistant_name ?? '',
            assistant_contact_number: ext.assistant_contact_number ?? '',
            protocol_officer_name: ext.protocol_officer_name ?? '',
            protocol_officer_contact_number:
                ext.protocol_officer_contact_number ?? '',
            vehicle_plate_number: ext.vehicle_plate_number ?? '',
            vehicle_plate_type: ext.vehicle_plate_type ?? '',
            beverage_preference:
                beverage === 'standard' || beverage === 'custom'
                    ? beverage
                    : 'none',
            beverage_notes:
                beverage === 'custom'
                    ? (ext.beverage_notes ?? ext.welcome_beverage_custom ?? '')
                    : '',
        });
        this._view.set('vip-guest');
        this._loading.set('');
    }
}
