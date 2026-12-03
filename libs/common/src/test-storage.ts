class InMemoryStorage implements Storage {
    private _items = new Map<string, string>();

    get length() {
        return this._items.size;
    }

    clear() {
        this._items.clear();
    }

    getItem(key: string) {
        return this._items.get(key) ?? null;
    }

    key(index: number) {
        return Array.from(this._items.keys())[index] ?? null;
    }

    removeItem(key: string) {
        this._items.delete(key);
    }

    setItem(key: string, value: string) {
        this._items.set(key, value);
    }
}

/** The storage globals of the jsdom window that Vitest exposes as `jsdom`. */
interface JsdomStorageWindow {
    Storage: typeof Storage;
    localStorage: Storage;
    sessionStorage: Storage;
}

/**
 * Makes `Storage`, `localStorage` and `sessionStorage` usable in unit tests.
 * Call it from each test setup file. Prefers the jsdom storage, so that jsdom
 * accepts it as the `storageArea` of a `StorageEvent`. Falls back to an
 * in-memory storage when no jsdom window is available.
 */
export function installTestStorage() {
    // Node 25 and later define their own `localStorage`, `sessionStorage` and
    // `Storage` globals, so Vitest does not copy the jsdom ones onto the
    // global object. Without `--localstorage-file` the Node storage is
    // undefined.
    const jsdom_window = (
        globalThis as { jsdom?: { window: JsdomStorageWindow } }
    ).jsdom?.window;
    if (jsdom_window && globalThis.localStorage !== jsdom_window.localStorage) {
        for (const key of [
            'Storage',
            'localStorage',
            'sessionStorage',
        ] as const) {
            Object.defineProperty(globalThis, key, {
                value: jsdom_window[key],
                configurable: true,
                writable: true,
            });
        }
        return;
    }

    const needs_storage =
        typeof globalThis.localStorage === 'undefined' ||
        typeof globalThis.sessionStorage === 'undefined';

    if (needs_storage || typeof globalThis.Storage === 'undefined') {
        globalThis.Storage = InMemoryStorage;
    }

    if (typeof globalThis.localStorage === 'undefined') {
        Object.defineProperty(globalThis, 'localStorage', {
            value: new InMemoryStorage(),
        });
    }

    if (typeof globalThis.sessionStorage === 'undefined') {
        Object.defineProperty(globalThis, 'sessionStorage', {
            value: new InMemoryStorage(),
        });
    }
}

installTestStorage();
