import { Clipboard } from '@angular/cdk/clipboard';
import { Location } from '@angular/common';
import { ErrorHandler, inject, Injectable, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { SwUpdate } from '@angular/service-worker';
import { addHours } from 'date-fns';
import { filter } from 'rxjs/operators';

import {
    hasNewVersion,
    markInitialisationComplete,
    reloadForNewVersion,
    requestInitReload,
    setupCache,
} from './application';
import { AsyncHandler } from './async-handler.class';
import { requestScreenWakeLock } from './fixed-device-helpers';
import { firstTruthyValueFrom, log, setAppName, withTimeout } from './general';
import { GoogleAnalyticsService } from './google-analytics.service';
import { HotkeysService } from './hotkeys.service';
import { LocaleService, setTranslationService } from './locale.service';
import { MapsPeopleService } from './mapspeople.service';
import {
    bindNativeAuthRedirects,
    clearNativeApiKey,
    clearNativeDomain,
    clearNativePkceVerifier,
    closeNativeBrowser,
    consumeNativeAuthError,
    consumeNativeAuthRedirect,
    getIntuneAccount,
    getIntuneToken,
    getNativeApiKey,
    getNativeDomain,
    hideNativeStatusBar,
    isNativeApp,
    lookupNativeDomainByEmail,
    markNativeAuthRedirectConsumed,
    openNativeBrowser,
    restoreNativePkceVerifier,
    scheduleNativeRestart,
    setNativeAuthError,
    setNativeDomain,
    setNativeEmail,
    syncNativeManagedConfig,
} from './native-app';
import { notifySuccess } from './notifications';
import { OrganisationService } from './org/organisation.service';
import {
    authority,
    clientId,
    invalidateToken,
    isFixedDevice,
    isMock,
    placeSession,
    setApiKey,
    setToken,
    stopPlaceClient,
    token,
} from './place-client';
import {
    createNativeAuthUrl,
    mockModeRequested,
    pastedTokenKey,
    setupPlace,
} from './placeos';
import { RemoteDebugService } from './remote-debug';
import { initSentryFromSettings } from './sentry';
import { SettingsService } from './settings.service';
import {
    finishTeamsSignIn,
    startTeamsHost,
    teamsEntraToken,
} from './teams-host';
import { setInternalUserDomain } from './types/user.class';
import { currentUser, waitForCurrentUser } from './user-state';

const START_QUERY = location.search;
/** Longest startup waits on the authority before continuing without it */
const AUTHORITY_WAIT_MS = 10 * 1000;

declare global {
    interface Window {
        pasteToken: (t: string) => void;
    }
}

const LOADING_MESSAGE = signal('Loading...');
const NEEDS_DOMAIN = signal(false);
const DOMAIN_ERROR = signal('');
const AUTO_CONFIRM_DOMAIN = signal(false);

export function getLoadingMessage() {
    return LOADING_MESSAGE;
}

export function setLoadingMessage(message: string) {
    LOADING_MESSAGE.set(message);
}

/** Signal indicating the native domain overlay should be displayed. */
export function needsNativeDomain() {
    return NEEDS_DOMAIN;
}

/** Signal containing an error message to display in the domain overlay. */
export function nativeDomainError() {
    return DOMAIN_ERROR;
}

/**
 * Signal indicating the domain overlay can auto-accept its settings after a
 * period of no user activity — set when the MDM managed configuration
 * provides everything needed to run unattended.
 */
export function autoConfirmNativeDomain() {
    return AUTO_CONFIRM_DOMAIN;
}

/** Registers mock endpoints. May be async so apps can lazy load the mocks. */
type MocksInit = () => void | Promise<void>;

let _mocks: MocksInit | null = null;

/**
 * Sets the mock registration called by `PlaceOS_Service.init` when mock mode
 * is on. Pass a dynamic import so the mock data stays out of the main bundle.
 */
export function setMocks(value: MocksInit) {
    _mocks = value;
}

@Injectable({
    providedIn: 'root',
})
export class PlaceOS_Service extends AsyncHandler {
    private _analytics = inject(GoogleAnalyticsService, { optional: true });
    private _locale = inject(LocaleService, { optional: true });
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService); // For init
    private _cache = inject(SwUpdate);
    private _hotkey = inject(HotkeysService);
    private _clipboard = inject(Clipboard);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _location = inject(Location);
    private _maps = inject(MapsPeopleService);
    /** Reports startup failures to the console and Sentry */
    private _error_handler = inject(ErrorHandler);
    /** Injected here, so log capture starts with the app */
    private _remote_debug = inject(RemoteDebugService);

    private _zone = '';
    private _region = '';
    private _initial_token = '';
    private _domain_resolve: (() => void) | null = null;

    constructor() {
        super();
        // Started here, not in `init`, so errors during sign in are reported
        initSentryFromSettings();
    }

    private async _handleNativeAuthRedirect(url: string): Promise<void> {
        const callback_url = new URL(url);
        const params = callback_url.searchParams;
        await closeNativeBrowser();
        markNativeAuthRedirectConsumed(url);
        const error = params.get('error');
        if (error || !params.get('code')) {
            const message =
                params.get('error_description') ||
                error ||
                'Sign in failed. Please try again.';
            console.warn('[AUTH] Native sign in failed.', message);
            setNativeAuthError(message);
            location.replace(`${location.origin}${location.pathname}`);
            return;
        }
        // Stash the params where ts-client checks when the URL has none, in
        // case routing rewrites the URL before the auth flow reads it.
        sessionStorage.setItem(
            'ENGINE.auth.params',
            JSON.stringify({
                code: params.get('code'),
                state: params.get('state'),
            }),
        );
        console.warn('[AUTH] Reloading webview with auth code...');
        // Reload the webview with the OAuth params on the main URL so the
        // ts-client auth_code flow can pick up the `code` + `state` and
        // exchange them (using the PKCE verifier stored before sign-in).
        location.replace(
            `${location.origin}${location.pathname}?${params.toString()}`,
        );
    }

    public get debug() {
        return (
            window.debug && this._settings.get('app.allow_debugging') === true
        );
    }

    public get has_chat() {
        return this._settings.get('app.chat.enabled');
    }

    public get has_uploads() {
        return this._settings.get('app.has_uploads') || false;
    }

    public set mocks(value: MocksInit) {
        _mocks = value;
    }

    public setInitialToken(token: string) {
        this._initial_token = token || '';
    }

    /** Called by the native domain overlay once the user has set a domain. */
    public onNativeDomainSet(): void {
        NEEDS_DOMAIN.set(false);
        DOMAIN_ERROR.set('');
        AUTO_CONFIRM_DOMAIN.set(false);
        this._domain_resolve?.();
        this._domain_resolve = null;
    }

    public async init(options: { allow_mdm_restart?: boolean } = {}) {
        if (isNativeApp()) {
            // Native shells render fullscreen with the OS status bar hidden.
            hideNativeStatusBar();
            // Re-seed the PKCE verifier in case the OS killed the app (and
            // its sessionStorage) while the user was signing in externally.
            restoreNativePkceVerifier();
            await bindNativeAuthRedirects((url) => {
                this._handleNativeAuthRedirect(url).catch((error) =>
                    console.warn('[AUTH] Error handling redirect.', error),
                );
            });
            const launch_url = await consumeNativeAuthRedirect();
            if (launch_url) {
                await this._handleNativeAuthRedirect(launch_url);
                return;
            }
        }
        // Listen for service worker events before any async setup so update
        // notifications emitted during initialisation are not missed.
        setupCache(this._cache);
        log('APP', 'MOCKS:', _mocks);
        if (_mocks) {
            if (mockModeRequested()) {
                setLoadingMessage('Initializing mocks...');
                await _mocks();
            }
            this._hotkey.listen(['Control', 'Alt', 'Shift', 'KeyM'], () => {
                localStorage.setItem(
                    'mock',
                    `${localStorage.getItem('mock') !== 'true'}`,
                );
                location.reload();
            });
        } else {
            localStorage.removeItem('mock');
        }
        this._hotkey.listen(['Control', 'Alt', 'Shift', 'KeyD'], () => {
            this._settings.saveUserSetting(
                'dark_mode',
                !this._settings.get('dark_mode'),
            );
            notifySuccess('Toggled dark mode.');
        });
        this._hotkey.listen(['Control', 'Alt', 'Shift', 'KeyC'], () => {
            this._clipboard.copy(token());
            notifySuccess('Successfully copied token.');
        });
        this._hotkey.listen(['Control', 'Alt', 'Shift', 'KeyV'], () => {
            navigator.clipboard
                ?.readText()
                .then((tkn) => this._pasteToken(tkn));
        });
        this._hotkey.listen(['Control', 'Alt', 'Shift', 'KeyF'], () => {
            navigator.clipboard
                ?.readText()
                .then((tkn) => this._pasteToken(tkn));
        });
        window.pasteToken = (t) => this._pasteToken(t);
        setLoadingMessage('Checking params...');
        this._route.queryParamMap.subscribe((params) => {
            if (params.has('hide_nav'))
                localStorage.setItem('PlaceOS.hide_nav', 'true');
            if (params.has('lang')) {
                const locale = params.get('lang');
                this._locale?.setLocale(locale);
                localStorage.setItem('PLACEOS.locale', locale);
            }
            // A native app uses the key of its managed configuration
            if (params.has('x-api-key') && !isNativeApp()) {
                setApiKey(params.get('x-api-key'));
            }
            if (params.has('region_id')) {
                this._region = params.get('region_id');
            }
            if (params.has('building_id')) {
                this._zone = params.get('building_id');
            }
            if (this._region || this._zone) this._setZones();
        });
        setLoadingMessage('Initializing settings...');
        setTranslationService(this._locale);
        this._locale?.preload();
        /** Wait for settings to initialise */
        await firstTruthyValueFrom(this._settings.initialised);
        setAppName(this._settings.get('app.short_name'));
        const settings = this._settings.get('composer') || {};
        settings.app_name =
            this._settings.get('app.name') ||
            this._settings.get('app.short_name');
        settings.mock =
            !!this._settings.get('mock') ||
            (_mocks && location.origin.includes('demo.place.tech'));
        /** Add query parameters if removed due to hash routing */
        if (START_QUERY) {
            const query = Object.fromEntries(new URLSearchParams(START_QUERY));
            // The first navigation can still wait on a route guard here, so
            // the router state has no route yet. Read the route from the
            // browser URL, or the app opens at the root route.
            const url = this._router.parseUrl(this._location.path() || '/');
            url.queryParams = { ...query, ...url.queryParams };
            // A native app uses the key of its managed configuration
            if (isNativeApp()) delete url.queryParams['x-api-key'];
            this._router.navigateByUrl(url, { replaceUrl: true });
        }
        /** Apply any server settings pushed to the device via MDM. */
        let confirm_managed = false;
        if (isNativeApp()) {
            setLoadingMessage('Checking managed configuration...');
            const { config: managed, changed } =
                await syncNativeManagedConfig();
            if (managed) {
                if (options.allow_mdm_restart && managed.restart_enabled) {
                    scheduleNativeRestart(managed.restart_time);
                }
                // New settings are shown to the user for validation before
                // use, unless the MDM config opts out of interactive setup.
                confirm_managed =
                    changed &&
                    !!managed.domain &&
                    !managed.skip_interactive_setup;
                // When the MDM provides everything a panel app needs to run
                // unattended, the confirmation accepts itself after a period
                // of no user activity.
                AUTO_CONFIRM_DOMAIN.set(
                    confirm_managed &&
                        !!options.allow_mdm_restart &&
                        !!managed.api_key &&
                        !!managed.system_id,
                );
            }
        }
        /**
         * On an Intune-managed device, authenticate with the MS token from the
         * enrolled account and auto-configure the server from the user's email
         * domain. Falls through to the normal OAuth flow when not enrolled.
         */
        let intune_token = '';
        if (isNativeApp()) {
            setLoadingMessage('Checking managed account...');
            const account = await getIntuneAccount();
            if (account) {
                intune_token = await getIntuneToken(
                    account,
                    this._settings.get('app.intune.scopes') || undefined,
                );
                const email = `${account.username || ''}`.trim();
                // Only derive the domain when the MDM config didn't supply one.
                if (email && !getNativeDomain()) {
                    const domain = await lookupNativeDomainByEmail(email).catch(
                        () => '',
                    );
                    if (domain) {
                        setNativeDomain(domain);
                        setNativeEmail(email);
                    }
                }
            }
        }
        /** On native platforms, ensure we have a server domain before auth. */
        while (isNativeApp()) {
            let domain = getNativeDomain();
            while (!domain || confirm_managed) {
                confirm_managed = false;
                setLoadingMessage('Waiting for server configuration...');
                NEEDS_DOMAIN.set(true);
                await new Promise<void>((r) => (this._domain_resolve = r));
                domain = getNativeDomain();
            }
            settings.domain = domain;
            settings.protocol = 'https:';
            settings.use_domain = true;
            setLoadingMessage('Authenticating...');
            // The key of the managed configuration, or '' to remove a key
            // that the session kept: setupPlace applies it before the login,
            // so the first request uses it and the OAuth sign-in below is
            // skipped. When setup fails, stopPlaceClient below retires the
            // session, so a request still in flight cannot write tokens.
            const auth_error = await setupPlace(settings, undefined, {
                api_key: getNativeApiKey() || '',
                access_token: this._initial_token || undefined,
            })
                .then(() => null)
                .catch((_) => _);
            if (!auth_error) {
                // Authenticate with the Intune MS token. Set after setupPlace
                // so it's stored under the computed client ID, and makes
                // token() truthy so the OAuth sign-in below is skipped.
                // ponytail: the plugin returns no expiry — leave setToken's
                // default and re-acquire silently on the next launch.
                if (intune_token) setToken(intune_token);
                break;
            }
            log('APP', 'Auth failed, resetting domain.', auth_error, 'warn');
            stopPlaceClient();
            clearNativeDomain();
            clearNativeApiKey();
            DOMAIN_ERROR.set(
                `Unable to connect to "${domain}". The server may be unavailable, or the email address may be for a different server. Try again.`,
            );
        }
        if (isNativeApp() && !token()) {
            const boot_params = new URLSearchParams(START_QUERY);
            if (boot_params.has('code')) {
                // The exchange runs inside setupPlace — landing here with a
                // code in the URL means it was dropped or failed. The session
                // logs the reason, such as a state that is not its nonce.
                console.warn(
                    '[AUTH] Auth code was present on load but the token exchange did not complete.',
                );
            }
        }
        // Only open the sign-in browser when there is no valid token AND no
        // refresh token, as 6.x did: with a refresh token, such as after the
        // token endpoint failed for a moment, requests renew it later. A
        // native app is trusted, so the session keeps the refresh token in
        // local storage.
        const has_refresh_token = !!localStorage.getItem(
            `${clientId()}_refresh_token`,
        );
        if (isNativeApp() && !token() && !has_refresh_token && authority()) {
            const auth_error = consumeNativeAuthError();
            if (auth_error) {
                // Wait for the user to confirm via the overlay so a failed or
                // denied sign-in can't endlessly re-open the browser.
                setLoadingMessage('Waiting for sign in...');
                DOMAIN_ERROR.set(auth_error);
                NEEDS_DOMAIN.set(true);
                await new Promise<void>((r) => (this._domain_resolve = r));
            }
            setLoadingMessage('Opening sign in...');
            const auth_url = await createNativeAuthUrl(settings, clientId());
            console.warn(`[AUTH] Opening sign in: ${auth_url.split('?')[0]}`);
            await openNativeBrowser(auth_url);
            return;
        }
        if (!isNativeApp()) {
            // A Teams or Microsoft 365 tab cannot show the Microsoft login
            // page in its frame, so it signs in through the host instead.
            const teams_mode = await startTeamsHost();
            if (teams_mode) {
                settings.local_login = teams_mode === 'tab';
                // The tab and the sign-in window keep their trust and tokens
                // in their session storage. The local storage is shared with
                // the app outside Teams, which must not get them.
                settings.storage = 'session';
            }
            setLoadingMessage('Authenticating...');
            // Startup stops waiting for the login after AUTHORITY_WAIT_MS, so
            // a device with no network does not stay on the loading screen.
            // The client is configured before the wait, the login attempt
            // continues, and the client loads the authority again later.
            // A Teams tab waits for its SSO attempt in finishTeamsSignIn.
            await setupPlace(settings, AUTHORITY_WAIT_MS, {
                // A Teams tab signs in with the SSO token of the host
                entra_token: teams_mode === 'tab' ? teamsEntraToken : undefined,
                // Keep the tokens of the tab and the sign-in window over a
                // reload
                trusted: !!teams_mode,
                // A visitor kiosk token from the URL, for the first request
                access_token: this._initial_token || undefined,
            }).catch((_) => console.error(_));
            if (teams_mode) {
                setLoadingMessage('Waiting for Microsoft sign in...');
                if (!(await finishTeamsSignIn(teams_mode))) return;
            }
        }
        try {
            await withTimeout(
                this._org.waitUntilInitialised(),
                50_000,
                'Organisation loading timed out.',
            );
        } catch (error) {
            this._error_handler.handleError(error);
            requestInitReload();
            return;
        }
        if (this._locale) {
            this._locale.zone_id = this._org.organisation.id;
            this._locale.init();
        }
        setupCache(this._cache, this._settings.get('service_worker') || {});
        try {
            await withTimeout(
                waitForCurrentUser(),
                30_000,
                'Current user loading timed out.',
            );
        } catch (error) {
            this.onInitError(error);
            return;
        }
        clearNativePkceVerifier();
        this._initLocale();
        setInternalUserDomain(
            this._settings.get('app.internal_user_domain') ||
                `@${currentUser()?.email?.split('@')[1]}`,
        );
        this._initAnalytics();
        try {
            this._initFixedDevice();
        } catch {
            log(
                'APP',
                'Failed to initialise background services.',
                undefined,
                'warn',
            );
        }
        this._setZones();
        // Translations are fetched, so give them a moment to land before the
        // loading screen is removed. Untranslated keys are shown otherwise.
        if (this._locale) {
            await Promise.race([
                this._locale.loaded(),
                new Promise((resolve) => setTimeout(resolve, 5_000)),
            ]);
        }
        markInitialisationComplete();
    }

    /**
     * Report that the current user did not load, then restart startup. A
     * failed sign in is logged, not reported.
     */
    private onInitError(error: unknown) {
        // Without a token, the session goes to the login page. Requests fail
        // until the browser leaves the page, and a slow login page can take
        // longer than the wait. A reload would cancel that navigation, and
        // the login would start again.
        const status = placeSession()?.status();
        if (status?.kind === 'redirecting') {
            log('APP', 'User wait ended while the login page loads.');
            return;
        }
        // A failed sign in, such as a login frame that did not load, is the
        // cause, not an app error. The session logged it, and the reload
        // below tries the sign in again.
        if (status?.kind === 'signed_out' && status.error) {
            log(
                'APP',
                `User wait ended after sign in failed: ${status.error.kind}`,
                undefined,
                'warn',
                true,
            );
        } else {
            this._error_handler.handleError(error);
        }
        if (isMock() || currentUser()?.is_logged_in) return;
        // An API key that can't load the current user is likely invalid —
        // without this the key keeps token() truthy and the reload below
        // loops forever. Clear the setup config so the server overlay is
        // shown again after the reload.
        if (isNativeApp() && getNativeApiKey()) {
            clearNativeApiKey();
            clearNativeDomain();
            localStorage.removeItem(`${clientId()}_x-api-key`);
            invalidateToken();
        }
        // Keep a valid token on slow networks — the user fetch timing out
        // doesn't mean the token is bad, so just retry with a reload.
        else if (!token()) invalidateToken();
        // Routed rather than reloaded directly: an app that never manages to
        // load the current user would otherwise restart every thirty seconds
        // for as long as that keeps failing.
        requestInitReload();
    }

    private _initAnalytics() {
        const tracking_id = this._settings.get('app.analytics.tracking_id');
        if (!this._analytics) return;
        this._analytics.enabled =
            this._settings.get('app.analytics.enabled') !== false;
        if (!tracking_id || !this._analytics.enabled) return;
        setLoadingMessage('Initialising analytics...');
        try {
            this._analytics.init(tracking_id);
            this._analytics.load(tracking_id);
            this._analytics.setUser(currentUser().id);
        } catch (error) {
            // Startup gates on `markInitialisationComplete()`, so a throw here
            // would strand the loading screen on this message for good.
            log('APP', 'Failed to initialise analytics.', error, 'warn');
            return;
        }
        // GTM containers get one page view from `load()` and track history
        // changes on their own. Only GA4 needs a page view for each route.
        if (!tracking_id.startsWith('G-')) return;
        // Navigation may have completed while startup waited for user data.
        if (this._router.navigated) this._analytics.page(this._router.url);
        this.subscription(
            'analytics-router',
            this._router.events
                .pipe(
                    filter(
                        (event): event is NavigationEnd =>
                            event instanceof NavigationEnd,
                    ),
                )
                .subscribe((event: NavigationEnd) =>
                    this._analytics.page(event.urlAfterRedirects),
                ),
        );
    }

    private _initLocale() {
        setLoadingMessage('Loading locales...');
        try {
            let locale = localStorage.getItem('PLACEOS.locale');
            const locales = this._settings.get('app.locales') || [];
            if (locale) {
                this._locale?.setLocale(locale);
            } else {
                const list = navigator.languages;
                for (const lang of list) {
                    locale = locales.find((_) => _.id === lang);
                    if (!locale)
                        locale = locales.find((_) => lang.includes(_.id));
                    if (locale) {
                        this._locale?.setLocale(lang);
                        localStorage.setItem('PLACEOS.locale', lang);
                        break;
                    }
                }
            }
        } catch {
            log(
                'APP',
                'Failed to initialise locale service.',
                undefined,
                'warn',
            );
        }
    }

    /**
     * Uses a token from the clipboard, such as one copied from another app,
     * as `access` or `access|refresh`. The token can be for another account,
     * so the app reloads and the login uses it one time (see
     * `pastedTokenKey`).
     */
    private _pasteToken(tkn: string) {
        const [token, refresh_token] = tkn.split('|').map((_) => _.trim());
        if (!token) return;
        sessionStorage.setItem(
            pastedTokenKey(clientId()),
            JSON.stringify({
                token,
                refresh_token: refresh_token || null,
                expires_at: addHours(new Date(), 6).valueOf(),
            }),
        );
        notifySuccess('Successfully pasted token.');
        setTimeout(() => location.reload(), 2000);
    }

    private _checkReload() {
        if (!hasNewVersion()) return;
        setLoadingMessage('Checking for updates...');
        // Reloads rather than navigating: on a hash routed app the route is in
        // the hash, so going to the base path restarts the app somewhere else
        // entirely - a signage player lands on the display picker instead of
        // back on its content. Routed through the shared update reload so the
        // app's reload gate still applies.
        reloadForNewVersion();
    }

    private async _initFixedDevice() {
        if (!isFixedDevice()) return;
        setLoadingMessage('Initialising as fixed device...');
        this.interval(
            'auto-update-version',
            () => this._checkReload(),
            15 * 1000,
        );
        await requestScreenWakeLock();
    }

    private _setZones() {
        if (this._region || this._zone) {
            this._org.skipAutoSelection();
        }
        this.timeout(
            'set_building+region',
            async () => {
                const building_list = this._org.building_list();
                let bld = building_list.find((b) => b.id === this._zone);
                // Determine the target region: explicit region_id, or derived from building's parent
                const target_region_id = this._region || bld?.parent_id;
                const region = this._org.regions.find(
                    (b) => b.id === target_region_id,
                );
                if (region) await this._org.setRegion(region);
                if (!bld && this._zone) {
                    const building_list = this._org.building_list();
                    bld = building_list.find((b) => b.id === this._zone);
                }
                if (bld) this._org.setBuilding(bld, true);
            },
            1000,
        );
    }
}
