import { Injectable, signal } from '@angular/core';
import {
    authority,
    placeFetch,
    requestTokenFromOpener,
    setToken,
    startPlaceClient,
    toJsonValue,
    token,
    withTimeout,
    type RequestOptions,
} from '@placeos/common';
import {
    browserEnvironment,
    metadata as metadata_v7,
    type AuthEnvironment,
} from '@placeos/ts-client';
import { CallFailed, orThrow } from '@placeos/ts-client/compat';

import type { Floorplan } from './types';

const SETTINGS_KEY = 'MAP_BUILDER.placeos';
/** Path of the authority of the domain, relative to the page origin */
const AUTHORITY_PATH = '/auth/authority';
const FLOORPLAN_METADATA_KEY = 'map-studio';
const PLACEOS_REQUEST_TIMEOUT = 10 * 1000;
const HANDOFF_MIN_DELAY_MS = 30 * 1000;
/** Parallel signed-out calls in this time start one login navigation */
const LOGIN_COOLDOWN_MS = 5 * 1000;
/** Items per request, and the most pages read for one list query */
const PAGE_SIZE = 100;
const PAGE_LIMIT = 50;

/**
 * Copy of `floorplan` without the fields that only this browser keeps: IDs,
 * the PlaceOS level link, the source file details and the creation time.
 * Used for floorplan metadata sent to or read from PlaceOS.
 */
export function withoutLocalFields(
    floorplan: Partial<Floorplan> = {},
): Partial<Floorplan> {
    const data = { ...floorplan };
    delete data.id;
    delete data.project_id;
    delete data.level_zone_id;
    delete data.source_image_path;
    delete data.source_type;
    delete data.created_at;
    return data;
}

/**
 * Sends a request with `send` and reads the response with `read`. Rejects
 * after `PLACEOS_REQUEST_TIMEOUT`, and then cancels the request.
 * @param send `fetch`, or `placeFetch` for a request with the session
 * credential
 */
/**
 * The browser environment of the login session, with the authority that
 * `init` already loaded. The session reads it from there, so the page does
 * not request `/auth/authority` two times. Later reads of the authority, such
 * as after a token renewal fails, go to the server.
 */
function environmentWithAuthority(body: string): AuthEnvironment {
    const environment = browserEnvironment();
    let preloaded: string | null = body;
    return {
        ...environment,
        fetch: (url, init) => {
            if (preloaded === null || url !== AUTHORITY_PATH) {
                return environment.fetch(url, init);
            }
            const response = new Response(preloaded, {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            });
            preloaded = null;
            return Promise.resolve(response);
        },
    };
}

function fetchWithDeadline<T>(
    input: string,
    init: RequestInit,
    read: (response: Response) => T | Promise<T>,
    send: (input: string, init: RequestInit) => Promise<Response> = fetch,
): Promise<T> {
    const controller = new AbortController();
    // The signal of the caller also cancels the request
    const caller_signal = init.signal;
    if (caller_signal?.aborted) controller.abort();
    caller_signal?.addEventListener('abort', () => controller.abort(), {
        once: true,
        signal: controller.signal,
    });
    const request = send(input, { ...init, signal: controller.signal }).then(
        read,
    );
    return withTimeout(
        request,
        PLACEOS_REQUEST_TIMEOUT,
        'PlaceOS request timed out.',
    ).finally(() => controller.abort());
}

export interface PlaceOSSettings {
    domain: string;
    api_key: string;
}

/** Engine API response with a non-2xx status */
export class PlaceOSRequestError extends Error {
    constructor(
        public readonly status: number,
        message: string,
    ) {
        super(message);
    }
}

/**
 * The floorplan object in metadata `details`. 6.x parsed `details` that the
 * API gave as a JSON string, and 7.x gives the string, so this parses it.
 * Null when `details` is not an object.
 */
function floorplanDetails(details: unknown): Partial<Floorplan> | null {
    if (typeof details === 'string') {
        try {
            details = JSON.parse(details);
        } catch {
            return null;
        }
    }
    if (!details || typeof details !== 'object' || Array.isArray(details)) {
        return null;
    }
    return details as Partial<Floorplan>;
}

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Whether an API key may go to `domain`: https, or http on a loopback host */
function isSecureDomain(domain: string): boolean {
    try {
        const { protocol, hostname } = new URL(domain);
        return (
            protocol === 'https:' ||
            (protocol === 'http:' && LOOPBACK_HOSTS.has(hostname))
        );
    } catch {
        return false;
    }
}

/** Plain message for a failed connection test */
function connectionMessage(error: unknown): string {
    if (error instanceof PlaceOSRequestError) {
        if (error.status === 401 || error.status === 403) {
            return 'PlaceOS rejected the API key. Check the key and its permissions.';
        }
        if (error.status === 404) {
            return 'No PlaceOS API was found at this domain. Check the domain.';
        }
        return `PlaceOS returned an error (${error.status}). Try again later.`;
    }
    // fetch rejects with a TypeError when the host cannot be reached
    if (error instanceof TypeError) {
        return 'Cannot reach the PlaceOS domain. Check the address and your network connection.';
    }
    return error instanceof Error ? error.message : 'Connection failed';
}

/**
 * `domain` when the app is served by a PlaceOS domain and the user is signed
 * in through it, `manual` when a domain and API key have to be entered.
 */
export type PlaceOSAuthMode = 'checking' | 'domain' | 'manual';

export interface PlaceOSConfig {
    configured: boolean;
    domain: string;
    has_key: boolean;
}

export interface PlaceOSAiConfig {
    system_id: string;
    model: string;
}

interface LlmChoice {
    message?: { content?: string };
}

export interface PlaceOSUser {
    name: string;
    email: string;
    sys_admin: boolean;
}

export interface PlaceOSZone {
    id: string;
    name: string;
    description: string;
    tags: string[];
    display_name: string;
    map_id: string;
    parent_id: string;
    capacity: number;
    timezone: string;
}

export interface PlaceOSSystem {
    id: string;
    name: string;
    map_id: string;
    bookable: boolean;
    capacity: number;
    zones: string[];
    display_name: string;
    features: string[];
}

interface PlaceOSUpload {
    id: string;
    upload_url: string;
    upload_headers: Record<string, string>;
}

function loadSettings(): PlaceOSSettings {
    try {
        return {
            domain: '',
            api_key: '',
            ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'),
        };
    } catch {
        return { domain: '', api_key: '' };
    }
}

/**
 * Talks to the PlaceOS engine API directly from the browser.
 *
 * When the app is served from a PlaceOS domain — the authority resolves on the
 * current origin — authentication goes through that domain's OAuth flow. Failing
 * that the requests are signed with a domain and API key held in local storage.
 */
@Injectable({ providedIn: 'root' })
export class PlaceOSService {
    private readonly _settings = signal<PlaceOSSettings>(loadSettings());
    private readonly _mode = signal<PlaceOSAuthMode>('checking');
    private _handoff_timer?: ReturnType<typeof setTimeout>;

    /** Current connection settings */
    public readonly settings = this._settings.asReadonly();
    /** How requests to the engine API are being authenticated */
    public readonly mode = this._mode.asReadonly();

    /**
     * Works out which authentication method applies, running the domain OAuth
     * flow if an authority is available on the current origin.
     */
    public async init(): Promise<void> {
        const body = await fetchWithDeadline(
            AUTHORITY_PATH,
            { credentials: 'same-origin' },
            (resp) => (resp.ok ? resp.text() : null),
        ).catch(() => null);
        if (body === null) return this._mode.set('manual');
        // Not `setupPlace`: Map Studio has no mock mode, and it asks the
        // opener for a token before it sends the user to the login page.
        const { session } = startPlaceClient({
            base_url: '',
            mock: false,
            headers: {},
            auth: {
                environment: environmentWithAuthority(body),
                redirect_uri: new URL(
                    'oauth-resp.html',
                    document.baseURI,
                ).toString(),
                scope: 'public',
                grant: { kind: 'code' },
                handle_login: false,
                use_frame: true,
            },
        });
        try {
            await withTimeout(
                session.start(),
                PLACEOS_REQUEST_TIMEOUT,
                'PlaceOS setup timed out.',
            );
            const login_url = this._loginUrl();
            if (!token()) await this._useOpenerToken();
            // The mode stays `checking` while the page goes to the login
            if (!token()) return this.goToLogin(login_url);
            this._mode.set('domain');
        } catch {
            this._mode.set('manual');
        }
    }

    /**
     * The login page of the authority, with this page as the return URL.
     * Throws when the authority did not load, or when the URL is not a web
     * page, such as a `javascript:` URL.
     */
    private _loginUrl(): string {
        const login_url = authority()?.login_url;
        if (!login_url) throw new Error('PlaceOS authority failed.');
        const url = login_url.replace(
            '{{url}}',
            encodeURIComponent(location.href),
        );
        const { protocol } = new URL(url, location.href);
        if (protocol !== 'http:' && protocol !== 'https:') {
            throw new Error('PlaceOS login URL is not HTTP.');
        }
        return url;
    }

    /**
     * When a signed-out metadata call last started the login navigation. The
     * user can stay on the page at the unload prompt, so a later call can try
     * again after `LOGIN_COOLDOWN_MS`.
     */
    private _login_started_at = 0;

    /** Sends the browser to the login page of the authority */
    public goToLogin(url: string): void {
        location.assign(url);
    }

    /**
     * Signs in with the token of the app that opened this tab, such as
     * Concierge, and asks it again shortly before that token expires.
     */
    private async _useOpenerToken(): Promise<void> {
        const handed = await requestTokenFromOpener();
        if (!handed) return;
        if (handed.expires_at && handed.expires_at <= Date.now()) return;
        setToken(handed.token, handed.expires_at);
        if (!handed.expires_at) return;
        clearTimeout(this._handoff_timer);
        this._handoff_timer = setTimeout(
            () => void this._useOpenerToken(),
            Math.max(handed.expires_at - Date.now(), HANDOFF_MIN_DELAY_MS),
        );
    }

    public get config(): PlaceOSConfig {
        const { domain, api_key } = this._settings();
        if (this._mode() === 'domain') {
            return {
                configured: true,
                domain: authority()?.domain || location.host,
                has_key: false,
            };
        }
        return {
            configured: !!api_key,
            domain,
            has_key: !!api_key,
        };
    }

    /** Map Studio AI is intentionally available only on configured authorities. */
    public get aiConfig(): PlaceOSAiConfig | null {
        if (this._mode() !== 'domain') return null;
        const config = authority()?.config?.['map_builder'];
        if (!config || typeof config !== 'object') return null;
        const values = config as Record<string, unknown>;
        const system_id = values['llm_system_id'];
        const model = values['llm_model'];
        return typeof system_id === 'string' &&
            system_id &&
            typeof model === 'string' &&
            model
            ? { system_id, model }
            : null;
    }

    public setConfig(domain: string, api_key: string): void {
        const settings = { domain: domain.replace(/\/$/, ''), api_key };
        this._settings.set(settings);
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }

    /** Forgets the stored domain and API key */
    public clearConfig(): void {
        this._settings.set({ domain: '', api_key: '' });
        localStorage.removeItem(SETTINGS_KEY);
    }

    /**
     * Checks credentials by fetching the current user. Tests `settings` when
     * given, without storing them, and the stored credentials otherwise.
     */
    public async testConnection(settings?: PlaceOSSettings): Promise<{
        ok: boolean;
        user?: PlaceOSUser;
        error?: string;
    }> {
        try {
            const user = await this._request<PlaceOSUser>(
                '/users/current',
                {},
                {},
                settings && {
                    ...settings,
                    domain: settings.domain.replace(/\/$/, ''),
                },
            );
            return {
                ok: true,
                user: {
                    name: user.name,
                    email: user.email,
                    sys_admin: user.sys_admin,
                },
            };
        } catch (error) {
            return { ok: false, error: connectionMessage(error) };
        }
    }

    // ── Zones ───────────────────────────────────────────────────────────────

    /**
     * Every matching zone, reading one page after another. `options.signal`
     * cancels the requests.
     */
    public getZones(
        tags?: string,
        parent_id?: string,
        options: RequestOptions = {},
    ): Promise<PlaceOSZone[]> {
        return this._requestAll<PlaceOSZone>(
            '/zones',
            {
                ...(tags ? { tags } : {}),
                ...(parent_id ? { parent_id } : {}),
            },
            options,
        );
    }

    public async getActiveOrganisation(): Promise<PlaceOSZone | null> {
        const organisations = await this.getZones('org');
        const configured = authority()?.config?.['org_zone'];
        return (
            organisations.find((zone) => zone.id === configured) ??
            organisations[0] ??
            null
        );
    }

    public getZone(id: string): Promise<PlaceOSZone> {
        return this._request<PlaceOSZone>(`/zones/${encodeURIComponent(id)}`);
    }

    public updateZone(
        id: string,
        data: Partial<PlaceOSZone>,
    ): Promise<PlaceOSZone> {
        return this._request<PlaceOSZone>(
            `/zones/${encodeURIComponent(id)}`,
            {},
            {
                method: 'PUT',
                body: JSON.stringify(data),
            },
        );
    }

    public async getFloorplanMetadata(
        level_id: string,
    ): Promise<Partial<Floorplan> | null> {
        const metadata = await metadata_v7
            .show({ id: level_id, name: FLOORPLAN_METADATA_KEY })
            .then(orThrow)
            .catch((error: unknown) => this._loginOnSignedOut(error))
            .then((data) => data[FLOORPLAN_METADATA_KEY]);
        const floorplan = floorplanDetails(metadata?.details);
        if (!floorplan) return null;
        // The API gives Unix seconds
        if (metadata.updated_at > 0) {
            floorplan.updated_at = new Date(
                metadata.updated_at * 1000,
            ).toISOString();
        }
        return floorplan;
    }

    public async saveFloorplanMetadata(
        level_id: string,
        floorplan: Floorplan,
    ): Promise<string> {
        const details = withoutLocalFields(floorplan);
        // Imports keep the same SVG, often megabytes, in both fields. Send it
        // once; reimport only reads svg_output when there is no svg_source.
        if (details.svg_output === details.svg_source)
            delete details.svg_output;
        details.updated_at = floorplan.updated_at || new Date().toISOString();
        const metadata = await metadata_v7
            .update({
                id: level_id,
                body: {
                    parent_id: level_id,
                    name: FLOORPLAN_METADATA_KEY,
                    description: 'Map Studio floorplan',
                    details: toJsonValue(details),
                },
            })
            .then(orThrow)
            .catch((error: unknown) => this._loginOnSignedOut(error));
        // The API gives Unix seconds
        return metadata?.updated_at > 0
            ? new Date(metadata.updated_at * 1000).toISOString()
            : details.updated_at;
    }

    /**
     * Rethrows `error` from a floorplan metadata call. On the domain, a 511
     * first sends the browser to the login page, as 6.x did with
     * `handle_login`. So does `auth_missing`: the session dropped its token
     * after a 511 of another request and could not renew it. Parallel calls
     * start the navigation one time in `LOGIN_COOLDOWN_MS`. Other errors, and a 401, only go to the
     * caller.
     */
    private _loginOnSignedOut(error: unknown): never {
        const signed_out =
            this._mode() === 'domain' &&
            error instanceof CallFailed &&
            (error.status === 511 || error.error.kind === 'auth_missing');
        const now = Date.now();
        if (signed_out && now - this._login_started_at > LOGIN_COOLDOWN_MS) {
            try {
                this.goToLogin(this._loginUrl());
                this._login_started_at = now;
            } catch {
                // No usable login URL: the caller still gets the error
            }
        }
        throw error;
    }

    /** The level's current `map_id` and its SVG; null when the level has no map. */
    public async getLevelMap(
        level_id: string,
    ): Promise<{ map_id: string; svg: string } | null> {
        const map_id = (await this.getZone(level_id)).map_id;
        if (!map_id) return null;

        const on_domain = this._mode() === 'domain';
        const { domain, api_key } = this._settings();
        const api = new URL(
            `${on_domain ? location.origin : domain}/`,
            location.href,
        );
        // One leading slash is relative to the domain; `//host` is another host
        const url = new URL(map_id.replace(/^\/(?![/\\])/, ''), api);
        // Credentials go only to the PlaceOS host. Zone editors set map_id,
        // and a value such as `///host/map.svg` resolves to another origin.
        const same_host = url.origin === api.origin;
        const response =
            same_host && on_domain
                ? await placeFetch(url.href)
                : await fetch(url.href, {
                      headers: same_host ? { 'X-API-Key': api_key } : {},
                  });
        if (!response.ok) {
            throw new Error(`Failed to load level SVG: ${response.status}`);
        }
        const svg = await response.text();
        if (!/<svg[\s>]/i.test(svg)) {
            throw new Error('The level map is not an SVG');
        }
        return { map_id, svg };
    }

    // ── Systems ─────────────────────────────────────────────────────────────

    /** Every matching system. `options.signal` cancels the requests. */
    public getSystems(
        zone_id?: string,
        bookable?: boolean,
        options: RequestOptions = {},
    ): Promise<PlaceOSSystem[]> {
        return this._requestAll<PlaceOSSystem>(
            '/systems',
            {
                ...(zone_id ? { zone_id } : {}),
                ...(bookable === undefined ? {} : { bookable: `${bookable}` }),
            },
            options,
        );
    }

    public updateSystem(
        id: string,
        data: Partial<PlaceOSSystem>,
    ): Promise<PlaceOSSystem> {
        return this._request<PlaceOSSystem>(
            `/systems/${encodeURIComponent(id)}`,
            {},
            {
                method: 'PUT',
                body: JSON.stringify(data),
            },
        );
    }

    // ── AI ──────────────────────────────────────────────────────────────────

    /** Sends one floor-plan image and prompt through the authority's LLM_1. */
    public async analyzeImage(
        prompt: string,
        image: string,
        media_type = 'image/jpeg',
    ): Promise<string> {
        const config = this.aiConfig;
        if (!config) throw new Error('Map Studio AI is not configured');

        const choices = await this._request<LlmChoice[]>(
            `/systems/${encodeURIComponent(config.system_id)}/LLM_1/chat`,
            {},
            {
                method: 'POST',
                body: JSON.stringify([
                    config.model,
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: prompt },
                            {
                                type: 'image_url',
                                image,
                                media_type,
                                detail: 'high',
                            },
                        ],
                    },
                    { type: 'json_object' },
                    16_000,
                ]),
            },
        );
        const content = choices[0]?.message?.content;
        if (!content) throw new Error('The AI returned no analysis');
        return content;
    }

    // ── Uploads ─────────────────────────────────────────────────────────────

    /**
     * Publishes a generated map to PlaceOS storage. Three steps: reserve the
     * upload, PUT the contents at the signed URL, then mark it complete.
     */
    public async uploadSvg(
        svg_content: string,
        filename: string,
    ): Promise<{ upload_id: string; file_url: string }> {
        const blob = new Blob([svg_content], { type: 'image/svg+xml' });
        const upload = await this._request<PlaceOSUpload>(
            '/uploads',
            {},
            {
                method: 'POST',
                body: JSON.stringify({
                    file_name: filename,
                    file_size: blob.size,
                    file_mime: 'image/svg+xml',
                    public: true,
                }),
            },
        );

        const stored = await fetch(upload.upload_url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'image/svg+xml',
                ...upload.upload_headers,
            },
            body: svg_content,
        });
        if (!stored.ok)
            throw new Error(`Upload to storage failed: ${stored.status}`);

        const finalised = await this._request<{ public_url?: string }>(
            `/uploads/${encodeURIComponent(upload.id)}`,
            {},
            { method: 'PUT', body: JSON.stringify({ upload_complete: true }) },
        );

        return {
            upload_id: upload.id,
            file_url:
                finalised.public_url ??
                `/api/engine/v2/uploads/${upload.id}/url`,
        };
    }

    /** Reads every page of a list endpoint, up to {@link PAGE_LIMIT} pages */
    private async _requestAll<T>(
        path: string,
        params: Record<string, string>,
        { signal }: RequestOptions = {},
    ): Promise<T[]> {
        const items: T[] = [];
        for (let page = 0; page < PAGE_LIMIT; page++) {
            const results = await this._request<T[]>(
                path,
                {
                    ...params,
                    limit: `${PAGE_SIZE}`,
                    offset: `${page * PAGE_SIZE}`,
                },
                { signal },
            );
            items.push(...results);
            if (results.length < PAGE_SIZE) break;
        }
        return items;
    }

    private async _request<T>(
        path: string,
        params: Record<string, string> = {},
        options: RequestInit = {},
        settings: PlaceOSSettings = this._settings(),
    ): Promise<T> {
        const { domain, api_key } = settings;
        const on_domain = this._mode() === 'domain';
        if (!on_domain && !api_key) throw new Error('PlaceOS not configured');
        // A blank domain means this page's own origin
        if (!on_domain && !isSecureDomain(domain || location.origin))
            throw new Error('Enter the PlaceOS domain as an https:// address.');
        const query = new URLSearchParams(params).toString();
        // On the domain, `placeFetch` sends the session credential. After a
        // 401 or 511 it sends one time again if the session has a new
        // credential. A status that stays is an error to the caller, as in
        // 6.x.
        return fetchWithDeadline(
            `${on_domain ? '' : domain}/api/engine/v2${path}${query ? `?${query}` : ''}`,
            {
                ...options,
                headers: {
                    ...(on_domain ? {} : { 'X-API-Key': api_key }),
                    'Content-Type': 'application/json',
                    ...(options.headers ?? {}),
                },
            },
            async (response) => {
                if (!response.ok) {
                    const detail = await response.text().catch(() => '');
                    throw new PlaceOSRequestError(
                        response.status,
                        `PlaceOS ${response.status}: ${detail || response.statusText}`,
                    );
                }
                return response.json() as Promise<T>;
            },
            on_domain ? placeFetch : fetch,
        );
    }
}
