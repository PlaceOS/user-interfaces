import { computed, Injectable, signal } from '@angular/core';
import {
    configure,
    createClient,
    type DomainAuthority,
    type JsonValue,
    public_events,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { isSystemEvent } from './public-event.helpers';

declare global {
    interface Window {
        grecaptcha?: {
            ready: (callback: () => void) => void;
            execute: (
                key: string,
                options: { action: string },
            ) => Promise<string>;
        };
    }
}

export interface PublicEvent {
    id?: string;
    event_id?: string;
    calendar_event_id?: string;
    uid?: string;
    name?: string;
    title?: string;
    summary?: string;
    display_name?: string;
    description?: string;
    body?: string;
    details?: string;
    is_system_event?: boolean;
    location?: string;
    location_name?: string;
    space_name?: string;
    event_start?: string | number;
    date_start?: string | number;
    start?: string | number;
    starts_at?: string | number;
    event_end?: string | number;
    date_end?: string | number;
    end?: string | number;
    ends_at?: string | number;
    [name: string]: unknown;
}

export interface GuestDetails {
    name: string;
    email: string;
}

const GUEST_STORAGE_KEY = 'PLACEOS.public.guest';
/** Key of the guest token: `{ token, expires_at_ms }` as JSON */
const TOKEN_STORAGE_KEY = 'PLACEOS.public.token';
/**
 * Keys of the guest token of 6.x. 6.x stored it with the client ID, which is
 * `''` in this app, as the key prefix.
 */
const LEGACY_TOKEN_STORAGE_KEYS = ['_access_token', '_expires_at'];
/** Lifetime of a guest token from `public_events.guestToken` */
const GUEST_TOKEN_LIFETIME_MS = 2 * 60 * 60 * 1000;

/** A guest token and the time it expires, in ms since the epoch */
interface GuestToken {
    token: string;
    expires_at_ms: number;
}

/**
 * The guest token in `storage` that is not expired, or null. Removes a
 * token that is expired or not valid, so it does not stay in the storage.
 */
function storedGuestToken(storage: Storage): GuestToken | null {
    const guest_token = readGuestToken(storage);
    if (!guest_token) storage.removeItem(TOKEN_STORAGE_KEY);
    return guest_token;
}

function readGuestToken(storage: Storage): GuestToken | null {
    try {
        const value: unknown = JSON.parse(
            storage.getItem(TOKEN_STORAGE_KEY) || 'null',
        );
        if (
            value &&
            typeof value === 'object' &&
            'token' in value &&
            'expires_at_ms' in value &&
            typeof value.token === 'string' &&
            typeof value.expires_at_ms === 'number' &&
            Date.now() < value.expires_at_ms
        ) {
            return { token: value.token, expires_at_ms: value.expires_at_ms };
        }
    } catch {
        return null;
    }
    return null;
}

/** Rejects a guest access request that `forgetGuest` made out of date */
class GuestForgottenError extends Error {}

@Injectable({ providedIn: 'root' })
export class PublicEventsService {
    private _guest_remembered = !!this._rememberedGuestDetails();
    /**
     * Token of this tab's guest. Read from storage only at startup, so a
     * guest that another tab stores does not change the token of this tab.
     */
    private _guest_token = storedGuestToken(
        this._guest_remembered ? localStorage : sessionStorage,
    );
    /** Changed by `forgetGuest`, so pending requests do not store the old guest */
    private _guest_version = 0;
    /** Events source of the loaded `events`. Empty until a load succeeds. */
    private _events_system_id = '';

    public readonly authority = signal<DomainAuthority | null>(null);
    public readonly loading = signal('');
    public readonly error = signal('');
    public readonly events = signal<PublicEvent[]>([]);
    public readonly guest = signal<GuestDetails | null>(
        this._storedGuestDetails(),
    );
    public readonly authenticated = computed(() => !!this.guest());
    public readonly logo_url = computed(() => {
        const config = this.authority()?.config || {};
        const public_config = this._configMap(config['public']);
        const events_config = this._configMap(config['public_events']);
        const app_config = this._configMap(config['app']);
        return `${
            events_config['logo'] ||
            events_config['logo_light'] ||
            public_config['logo'] ||
            public_config['logo_light'] ||
            app_config['logo_light'] ||
            app_config['logo'] ||
            config['logo_light'] ||
            config['logo'] ||
            'assets/logo-light.svg'
        }`;
    });
    public readonly default_system_id = computed(() => {
        const config = this.authority()?.config || {};
        const public_config = this._configMap(config['public']);
        const events_config = this._configMap(config['public_events']);
        return `${
            events_config['system_id'] ||
            events_config['default_system'] ||
            public_config['system_id'] ||
            public_config['default_system'] ||
            config['public_events_system_id'] ||
            config['default_public_events_system_id'] ||
            config['default_system'] ||
            config['system_id'] ||
            ''
        }`;
    });

    private readonly _recaptcha_key = computed(
        () => `${this.authority()?.config?.['recaptcha_key'] || ''}`,
    );

    /** Requests a guest token. A new guest has no token to send yet. */
    private readonly _anonymous_client = createClient({
        base_url: '',
        auth: { kind: 'none' },
        missing_fields: 'zero',
    });

    constructor() {
        // The app has no PlaceOS login. Requests send the guest token.
        // `missing_fields: 'zero'` accepts an older server, as in
        // `startPlaceClient`.
        configure({
            base_url: '',
            auth: { kind: 'bearer', token: () => this._guestToken() || null },
            missing_fields: 'zero',
        });
        // All tabs share a remembered guest in the local storage. When
        // another tab forgets it, this tab forgets it too, so it does not
        // keep using the token of that guest.
        const onStorage = (event: StorageEvent) => {
            if (event.storageArea !== localStorage) return;
            if (!this._guest_remembered) return;
            const removed =
                event.key === null ||
                (event.key === GUEST_STORAGE_KEY && event.newValue === null);
            if (removed) this._dropGuest();
        };
        // The service is a root service, so it lives as long as the page
        window.addEventListener('storage', onStorage);
    }

    /** Authority load in progress, shared by the pages that open at once */
    private _authority_load?: Promise<void>;

    /**
     * Loads the PlaceOS authority once. Calls at the same time share one
     * request. A failure shows in `error`, and the next call tries again.
     */
    public init() {
        if (this.authority()) return Promise.resolve();
        this._authority_load ??= this._loadAuthority().finally(
            () => (this._authority_load = undefined),
        );
        return this._authority_load;
    }

    private async _loadAuthority() {
        try {
            const resp = await fetch('/auth/authority');
            if (!resp.ok) throw new Error('Unable to load PlaceOS authority.');
            this.authority.set((await resp.json()) as DomainAuthority);
            // Returning guests with a valid token do not need the check yet
            if (!this._guestToken()) this._addRecaptcha(this._recaptcha_key());
        } catch (err) {
            this.error.set(this._message(err));
        }
    }

    public async requestGuestAccess(
        system_id: string,
        details: GuestDetails,
        remember = false,
    ) {
        const version = this._guest_version;
        this.error.set('');
        this.loading.set('Checking guest access...');
        try {
            const captcha = await this._runRecaptcha('public_events');
            const token = await public_events
                .guestToken(
                    {
                        system_id,
                        body: {
                            ...details,
                            captcha,
                        },
                    },
                    { client: this._anonymous_client },
                )
                .then(orThrow);
            if (!token) throw new Error('Guest access response was invalid.');
            if (version !== this._guest_version)
                throw new GuestForgottenError();
            this._storeGuestToken(token, remember);
            this._storeGuestDetails(details, remember);
            this._guest_remembered = remember;
            this.guest.set(details);
        } catch (err) {
            this.error.set(this._message(err));
            throw err;
        } finally {
            this.loading.set('');
        }
    }

    /**
     * Loads the events of `system_id`. The loaded list is kept, so moving
     * between the list and an event does not load it again. Set `refresh`
     * to load it again.
     */
    public async loadEvents(system_id: string, refresh = false) {
        this.error.set('');
        if (!refresh && system_id === this._events_system_id) return;
        try {
            await this._ensureGuestAccess(system_id);
            this.loading.set('Loading public events...');
            const events = await public_events
                .query({ system_id, limit: 100 })
                .then(orThrow);
            this.events.set(
                events
                    .flatMap((value) => readPublicEvent(value) ?? [])
                    .filter((event) => !isSystemEvent(event)),
            );
            this._events_system_id = system_id;
        } catch (err) {
            this.error.set(this._message(err));
        } finally {
            this.loading.set('');
        }
    }

    public async register(system_id: string, event_id: string) {
        const guest = this.guest();
        if (!guest) throw new Error('Guest details are required.');
        this.error.set('');
        await this._ensureGuestAccess(system_id);
        this.loading.set('Registering for event...');
        try {
            return await public_events
                .register({
                    system_id,
                    body: {
                        event_id,
                        ...guest,
                    },
                })
                .then(orThrow);
        } catch (err) {
            this.error.set(this._message(err));
            throw err;
        } finally {
            this.loading.set('');
        }
    }

    /**
     * Forgets the guest on this device. Removes the guest details and the
     * guest token from local and session storage, so the next visitor
     * must enter their own details. Also removes the guest token of 6.x.
     */
    public forgetGuest() {
        const keys = [
            TOKEN_STORAGE_KEY,
            GUEST_STORAGE_KEY,
            ...LEGACY_TOKEN_STORAGE_KEYS,
        ];
        for (const key of keys) {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        }
        this._dropGuest();
    }

    /** Forgets the guest of this tab. The storage does not change. */
    private _dropGuest() {
        this._guest_token = null;
        this._guest_remembered = false;
        this._guest_version += 1;
        this.guest.set(null);
        this.events.set([]);
        this._events_system_id = '';
    }

    private _addRecaptcha(key: string) {
        if (!key || document.getElementById('placeos-recaptcha')) return;
        const script = document.createElement('script');
        script.id = 'placeos-recaptcha';
        script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
        document.body.appendChild(script);
    }

    private _runRecaptcha(action: string): Promise<string> {
        const key = this._recaptcha_key();
        if (!key) return Promise.resolve('');
        this._addRecaptcha(key);
        return new Promise((resolve, reject) => {
            const attempt = (tries = 0) => {
                if (window.grecaptcha) {
                    const grecaptcha = window.grecaptcha;
                    window.grecaptcha.ready(() => {
                        grecaptcha.execute(key, { action }).then((token) => {
                            if (!token) {
                                reject(
                                    new Error(
                                        'Guest access check returned no response.',
                                    ),
                                );
                                return;
                            }
                            resolve(token);
                        }, reject);
                    });
                    return;
                }
                if (tries > 20) {
                    reject(new Error('Guest access check failed to load.'));
                    return;
                }
                setTimeout(() => attempt(tries + 1), 250);
            };
            attempt();
        });
    }

    /** Error text to show. A forgotten guest shows no error. */
    private _message(err: unknown) {
        if (err instanceof GuestForgottenError) return '';
        return err instanceof Error ? err.message : `${err}`;
    }

    private async _ensureGuestAccess(system_id: string) {
        if (this._guestToken()) return;
        const guest = this.guest();
        if (!guest) throw new Error('Guest details are required.');
        await this.requestGuestAccess(system_id, guest, this._guest_remembered);
    }

    /**
     * The token of this tab's guest that is not expired, or `''`. Another
     * tab can keep the token of a different guest in local storage.
     */
    private _guestToken(): string {
        const guest_token = this._guest_token;
        return guest_token && Date.now() < guest_token.expires_at_ms
            ? guest_token.token
            : '';
    }

    private _configMap(value: unknown): Record<string, unknown> {
        return value && typeof value === 'object'
            ? (value as Record<string, unknown>)
            : {};
    }

    private _storedGuestDetails(): GuestDetails | null {
        return this._rememberedGuestDetails() || this._sessionGuestDetails();
    }

    private _rememberedGuestDetails(): GuestDetails | null {
        return this._parseGuestDetails(localStorage.getItem(GUEST_STORAGE_KEY));
    }

    private _sessionGuestDetails(): GuestDetails | null {
        return this._parseGuestDetails(
            sessionStorage.getItem(GUEST_STORAGE_KEY),
        );
    }

    /**
     * Makes `token` the token of this tab, and keeps it in one storage
     * only, as the guest details
     */
    private _storeGuestToken(token: string, remember: boolean) {
        const storage = remember ? localStorage : sessionStorage;
        const other_storage = remember ? sessionStorage : localStorage;
        this._guest_token = {
            token,
            expires_at_ms: Date.now() + GUEST_TOKEN_LIFETIME_MS,
        };
        storage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(this._guest_token));
        other_storage.removeItem(TOKEN_STORAGE_KEY);
    }

    private _storeGuestDetails(details: GuestDetails, remember: boolean) {
        const storage = remember ? localStorage : sessionStorage;
        const other_storage = remember ? sessionStorage : localStorage;
        storage.setItem(GUEST_STORAGE_KEY, JSON.stringify(details));
        other_storage.removeItem(GUEST_STORAGE_KEY);
    }

    private _parseGuestDetails(value: string | null): GuestDetails | null {
        try {
            const details: unknown = JSON.parse(value || 'null');
            if (!details || typeof details !== 'object') return null;
            const { name, email } = details as Record<string, unknown>;
            return typeof name === 'string' &&
                !!name.trim() &&
                typeof email === 'string' &&
                !!email.trim()
                ? { name, email }
                : null;
        } catch {
            return null;
        }
    }
}

/**
 * Reads an event of `public_events.query`. The API document has no schema for
 * the events, so the app keeps the fields with a text, number or boolean
 * value, and ignores an item that is not an object.
 */
function readPublicEvent(value: JsonValue): PublicEvent | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return null;
    }
    const event: PublicEvent = {};
    for (const [key, field] of Object.entries(value)) {
        if (
            typeof field === 'string' ||
            typeof field === 'number' ||
            typeof field === 'boolean'
        ) {
            event[key] = field;
        }
    }
    return event;
}
