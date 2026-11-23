import { Injectable, signal } from '@angular/core';

import { metadata } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { log } from './general';

let _service: LocaleService;

export function setTranslationService(service: LocaleService) {
    _service = service;
}

export function i18nAvailable() {
    return !!_service;
}

export function i18n(key: string, args: Record<string, any> = {}, plural = 0) {
    if (!_service) return key;
    return _service.get(key, args, plural);
}

declare global {
    interface Window {
        i18n: (string, any) => string;
        clearLocaleDataStore: () => void;
    }
}

interface LocaleStore {
    cached_at: number;
    locale: string;
    mappings: Record<string, string>;
}

function removeNesting(value: any, path = ''): Record<string, string> {
    let out_object: Record<string, string> = {};
    for (const key in value) {
        const out_key = path ? [path, key].join('.') : key;
        if (value[key] instanceof Object) {
            out_object = {
                ...out_object,
                ...removeNesting(value[key], out_key),
            };
        } else {
            out_object[out_key] = `${value[key]}`;
        }
    }
    return out_object;
}

/**
 * Removes all localStorage items whose key includes the given substring.
 *
 * @param substring - The substring to search for in the keys.
 */
function removeLocalStorageKeysWithSubstring(substring: string): void {
    // Iterate backward to avoid issues if items are removed during iteration
    for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.includes(substring)) {
            localStorage.removeItem(key);
        }
    }
}

const STORE_KEY = 'APP.locale';

@Injectable({
    providedIn: 'root',
})
export class LocaleService {
    private _default_locale = 'en-AU';
    private _current_locale = this._default_locale;
    private _current_locale_short = this._current_locale.split('-')[0];
    /** Cached mappings older than this are discarded instead of displayed */
    private _max_cache_age = 7 * 24 * 60 * 60 * 1000;
    private _load_promises: Record<string, Promise<void>> = {};
    /** Locales that have been loaded from the API this session */
    private _loaded_locales: Record<string, boolean> = {};
    private readonly _changes = signal(0);

    private _locale_mappings: Record<string, Record<string, string>> = {};

    public locale_folder = 'assets/locale';
    public zone_id: string;
    public readonly changes = this._changes.asReadonly();

    constructor() {
        this._current_locale =
            localStorage.getItem(`${STORE_KEY}`) || this._default_locale;
        // The default locale is the fallback for missing keys. It is fetched
        // like any other locale, so show the cached copies until it loads.
        for (const locale of [this._current_locale, this._default_locale]) {
            const cached = this._cachedMappings(locale);
            if (cached) this._locale_mappings[locale] = cached;
        }
    }

    /** Resolves when the locales that are loading have finished */
    public async loaded() {
        await Promise.allSettled(Object.values(this._load_promises));
    }

    public init() {
        this.setLocale(
            localStorage.getItem(`${STORE_KEY}`) || this._default_locale,
        );
        if (window.debug) {
            window.clearLocaleDataStore = () => {
                removeLocalStorageKeysWithSubstring(STORE_KEY);
                location.reload();
            };
            window.i18n = i18n;
        }
    }

    public get(key: string, args: Record<string, any> = {}, plural = 0) {
        this.changes();
        let key_value = key;
        let value = key;
        const map = this._locale_mappings[this._current_locale] || {};
        const map_short =
            this._locale_mappings[this._current_locale_short] || {};
        const map_default = this._locale_mappings[this._default_locale] || {};
        if (plural) {
            key_value = `${key}_${plural}`;
            const any_key_value = `${key}_N`;
            value =
                // Check for exact plural
                map[key_value] ||
                map_short[key_value] ||
                map_default[key_value] ||
                // Check for catch-all plural
                map[any_key_value] ||
                map_short[any_key_value] ||
                map_default[any_key_value] ||
                // Check for key
                map[key] ||
                map_short[key] ||
                map_default[key] ||
                key;
        } else {
            value =
                map[key_value] ||
                map_short[key_value] ||
                map_default[key_value] ||
                key;
        }
        for (const id in args) {
            value = value
                .replace(`{{ ${id} }}`, args[id])
                .replace(`{{ ${id} }}`, args[id]);
        }
        return value || '';
    }

    public get default_locale() {
        return this._default_locale;
    }

    public get locale(): string {
        return this._current_locale;
    }

    public getLocaleShort(): string {
        return this._current_locale_short;
    }

    public setLocale(locale: string) {
        this._current_locale = locale;
        this._current_locale_short = this._current_locale.split('-')[0];
        this._changes.update((value) => value + 1);
        for (const id of [locale, this._default_locale]) {
            if (!this._loaded_locales[id] && !this._load_promises[id]) {
                this._load_promises[id] = this._loadLocale(id);
            }
        }
        localStorage.setItem(`${STORE_KEY}`, locale);
        // Screen readers use the page language to pick a voice
        document.documentElement.lang = locale;
        log('LOCALE', `Locale set to "${locale}"`);
    }

    /**
     * Load the locale files bundled with the app, without zone overrides.
     * PlaceOS_Service calls this at startup so text shown before the server
     * connects is translated. `init()` loads the overrides later.
     */
    public async preload() {
        const ids = new Set([this._current_locale, this._default_locale]);
        const pending = [...ids]
            .filter((id) => !this._locale_mappings[id])
            .map(async (id) => {
                const resp = await fetch(`${this.locale_folder}/${id}.json`);
                if (!resp.ok) return;
                const values = removeNesting(await resp.json());
                // A full load can finish first. Keep its overrides.
                if (this._locale_mappings[id]) return;
                this._locale_mappings[id] = values;
                this._changes.update((value) => value + 1);
            });
        await Promise.allSettled(pending);
    }

    private async _loadLocale(locale: string) {
        // Display the mappings from the last load while the latest are on
        // their way, so text isn't left untranslated until the fetch lands.
        const cached = this._cachedMappings(locale);
        if (cached && !this._locale_mappings[locale]) {
            this._locale_mappings[locale] = cached;
            this._changes.update((value) => value + 1);
        }
        let locale_data: unknown;
        try {
            const resp = await fetch(`${this.locale_folder}/${locale}.json`);
            if (!resp.ok) throw resp;
            locale_data = await resp.json();
        } catch (error) {
            // An error response or a network failure. Any cached mappings are
            // left in place, and a later setLocale can load the locale again.
            delete this._load_promises[locale];
            return console.error(
                `Failed to load locale file for "${locale}".`,
                error,
            );
        }
        const base_locale_values = removeNesting(locale_data);
        const override_locale_values = removeNesting(
            await this._loadOverrides(locale),
        );
        this._locale_mappings[locale] = {
            ...base_locale_values,
            ...override_locale_values,
        };
        if (!window.debug) {
            const store: LocaleStore = {
                cached_at: Date.now(),
                locale,
                mappings: this._locale_mappings[locale],
            };
            localStorage.setItem(
                `${STORE_KEY}.${locale}`,
                JSON.stringify(store),
            );
        }
        this._loaded_locales[locale] = true;
        this._changes.update((value) => value + 1);
        delete this._load_promises[locale];
    }

    /**
     * Zone metadata values that replace the locale file values.
     * Returns no values when the request fails, so the locale file still loads.
     */
    private async _loadOverrides(locale: string) {
        if (!this.zone_id) return {};
        try {
            const name = `locale_${locale}`;
            const map = await metadata
                .show({ id: this.zone_id, name })
                .then(orThrow);
            return map[name]?.details ?? {};
        } catch (error) {
            console.error(
                `Failed to load locale overrides for "${locale}".`,
                error,
            );
            return {};
        }
    }

    /** Mappings stored by the last load of the locale, if still usable */
    private _cachedMappings(locale: string): Record<string, string> | null {
        const key = `${STORE_KEY}.${locale}`;
        try {
            const store: LocaleStore = JSON.parse(
                localStorage.getItem(key) || 'null',
            );
            if (
                !store?.cached_at ||
                store.cached_at + this._max_cache_age < Date.now()
            ) {
                localStorage.removeItem(key);
                return null;
            }
            return store.mappings;
        } catch {
            localStorage.removeItem(key);
            return null;
        }
    }
}
