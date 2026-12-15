import {
    effect,
    untracked,
    type Injector,
    type Signal,
    type WritableSignal,
} from '@angular/core';
import type { AbstractControl, FormGroup } from '@angular/forms';
import { CallFailed } from '@placeos/ts-client/compat';
import {
    addDays,
    addHours,
    addMinutes,
    differenceInMinutes,
    formatDuration as duration,
    isSameDay,
    roundToNearestMinutes,
    set,
    startOfDay,
} from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';
import { first, lastValueFrom, Observable, Subscription, take } from 'rxjs';
import { i18n, i18nAvailable } from './locale.service';
import { notifyWarn } from './notifications';
import { endOfDayInTimezone, startOfDayInTimezone } from './timezone-helpers';
import { HashMap } from './types';

/**
 * Flag set by date/time field components to indicate the next `date`
 * value change was triggered by the user (not a programmatic patch).
 * Read and cleared by {@link setupFormTimeSync} to decide whether to
 * show the bookable-hours warning.
 */
let _user_date_change = false;
let _user_date_change_timeout: ReturnType<typeof setTimeout>;

/** Mark the next date value change as user-initiated. */
export function markUserDateChange(): void {
    _user_date_change = true;
    if (_user_date_change_timeout) clearTimeout(_user_date_change_timeout);
    _user_date_change_timeout = setTimeout(
        () => (_user_date_change = false),
        300,
    );
}

/** Available console output streams. */
export type ConsoleStream = 'debug' | 'warn' | 'log' | 'error' | 'info';

declare global {
    interface Window {
        debug: boolean;
        jest: unknown;
    }
}

let _app_name = 'APP';
let _debug_logging = false;

export function setAppName(name: string) {
    _app_name = name;
}

/** Short name of the application, as set by `setAppName` */
export function appName() {
    return _app_name;
}

/**
 * Print `log` lines also when `window.debug` is off. Remote logs turn this
 * on while a request at the `debug` level is active.
 */
export function setDebugLogging(enabled: boolean) {
    _debug_logging = enabled;
}

/**
 * Log data to the browser console
 * @param type Type of message
 * @param msg Message body
 * @param args array of argments to log to the console
 * @param stream Stream to emit the console on. 'debug', 'log', 'warn' or 'error'
 * @param force Whether to force message to be emitted when debug is disabled
 */
export function log(
    type: string,
    msg: string,
    args?: unknown,
    stream: ConsoleStream = 'debug',
    force = false,
    app_name: string = _app_name,
) {
    if (window.jest) return;
    if (window.debug || force || _debug_logging) {
        const colors: string[] = [
            'color: #E91E63',
            'color: #3F51B5',
            'color: default',
        ];
        if (args) {
            console[stream](
                `%c[${app_name}]%c[${type}] %c${msg}`,
                ...colors,
                args,
            );
        } else {
            console[stream](`%c[${app_name}]%c[${type}] %c${msg}`, ...colors);
        }
    }
}

export function scoped_log(scope: string) {
    const logger = (msg: string, ...args: any) =>
        log(scope, msg, args, 'debug');
    ((logger.debug = (msg: string, ...args: any) =>
        log(scope, msg, args, 'debug')),
        (logger.info = (msg: string, ...args: any) =>
            log(scope, msg, args, 'info')));
    logger.error = (msg: string, ...args: any) =>
        log(scope, msg, args, 'error');
    logger.warn = (msg: string, ...args: any) => log(scope, msg, args, 'warn');
    logger.log = (msg: string, ...args: any) => log(scope, msg, args, 'log');
    return logger;
}

/**
 * Pad the start of a string or number with given character
 * @param value String or number to pad
 * @param length Length of the final string
 * @param character Character to pad output string with. Defaults to `0`.
 */
export function padLength(
    value: number | string,
    length = 2,
    character = '0',
): string {
    return `${value}`.padStart(length, character);
}

/**
 * Get item from the nested object
 * @param keys List of sub-keys to search for
 * @param map Object to search
 */
export function getItemWithKeys(keys: string[], map: HashMap) {
    const key = keys[0];
    if (map && typeof map === 'object' && key in map) {
        return keys.length > 1
            ? getItemWithKeys(keys.slice(1), map[key] || {})
            : map[key];
    }
    return null;
}

/**
 * Add the item to the list, or remove it if the list already has it.
 * Returns a new array, e.g. for toggling an ID in a favourites setting.
 */
export function toggleListItem<T>(list: readonly T[], item: T): T[] {
    return list.includes(item)
        ? list.filter((_) => _ !== item)
        : [...list, item];
}

/**
 * Removes the keys of `object` whose value is one of `remove`, such as
 * `[undefined, null, '']`. Changes `object` and returns it.
 */
export function cleanObject<T extends object>(
    object: T,
    remove: readonly unknown[],
): T {
    for (const key of Object.keys(object)) {
        if (remove.includes(object[key])) delete object[key];
    }
    return object;
}

/**
 * Remove duplicates from the given array
 * @param array List of items to remove duplicates from
 * @param key Key on array objects to compare for uniqueness
 */
export function unique<T = any>(array: T[] = [], key = ''): T[] {
    const keys = new Set();
    return array.filter((el) => {
        const id = key ? el[key] : el;
        if (keys.has(id)) return false;
        keys.add(id);
        return true;
    });
}

/**
 * Generate a random number
 * @param ceil Biggest value to generate not inclusive
 * @param floor Smallest value to generate. Defaults to 0
 */
export function randomInt(ceil: number, floor = 0) {
    return Math.floor(Math.random() * (ceil - floor)) + floor;
}

/**
 * Generate a random string
 * @param length Length of the string
 * @param chars Available characters to use in the string
 */
export function randomString(
    length: number,
    chars = 'abcdefghijklmnopqrstwvxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
) {
    let str = '';
    for (let i = 0; i < length; i++) {
        str += chars[randomInt(chars.length)];
    }
    return str;
}

/**
 * Parse raw CSV data into a JSON object
 * @param csv CSV data to parse
 */
export function csvToJson(csv: string, delimiter = ','): HashMap[] {
    // The pattern matches an empty string at `^` forever, so stop here
    if (!csv) return [];
    const escaped_delimiter = delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const objPattern = new RegExp(
        `(${escaped_delimiter}|\\r?\\n|\\r|^)(?:"([^"]*(?:""[^"]*)*)"|([^${escaped_delimiter}\\r\\n]*))`,
        'gi',
    );
    let arrMatches = null;
    const arrData = [[]];
    while ((arrMatches = objPattern.exec(csv))) {
        if (arrMatches[1].length && arrMatches[1] !== delimiter)
            arrData.push([]);
        arrData[arrData.length - 1].push(
            arrMatches[2]
                ? arrMatches[2]?.replace(new RegExp('""', 'g'), '"')
                : arrMatches[3],
        );
    }
    const headers: string[] = (arrData.splice(0, 1)[0] || []).map(
        (header, index) => {
            const value = header || '';
            return index === 0 ? value.replace(/^\uFEFF/, '') : value;
        },
    );
    const elements = arrData.map((row) => {
        const element = {};
        for (let i = 0; i < row.length; i++) {
            const key = (headers[i] || '').split(' ').join('_').toLowerCase();
            try {
                element[key] = JSON.parse(row[i]?.replace('|', ','));
            } catch {
                element[key] = row[i] || '';
            }
            if (element[key] === 'TRUE' || element[key] === 'FALSE')
                element[key] = element[key] === 'TRUE';
        }
        return element;
    });
    return elements;
}

export function loadTextFileFromInputEvent(event: InputEvent) {
    return new Promise<string>((resolve, reject) => {
        /* istanbul ignore else */
        if (event.target) {
            const element = event.target as HTMLInputElement;
            const file = element.files[0];
            /* istanbul ignore else */
            if (file) {
                const reader = new FileReader();
                reader.readAsText(file, 'UTF-8');
                reader.addEventListener('load', (evt) => {
                    resolve((evt.srcElement as any).result);
                    element.value = '';
                });
                reader.addEventListener('error', (_) => {
                    this.loading = '';
                    reject(['Error loading file', _]);
                });
            }
        }
    });
}

/**
 * Convert javascript array to CSV string
 * @param json Javascript array to convert
 */
export function jsonToCsv(json: HashMap[], seperator = ',') {
    if (json instanceof Array && json.length > 0) {
        // every column, rows can have different keys (e.g. custom desk fields)
        const valid_keys = [
            ...new Set(json.flatMap((item) => Object.keys(item || {}))),
        ];
        const map_cell = (value: unknown) => {
            if (value === null || value === undefined) return '';
            if (typeof value === 'object') return JSON.stringify(value);
            return `${value}`;
        };
        const escape_cell = (value: string) => {
            const escaped_value = value.replace(/"/g, '""');
            const should_wrap =
                escaped_value.includes(seperator) ||
                escaped_value.includes('"') ||
                escaped_value.includes('\n') ||
                escaped_value.includes('\r');
            return should_wrap ? `"${escaped_value}"` : escaped_value;
        };
        const header_row = valid_keys
            .map((key) => escape_cell(key))
            .join(seperator);
        const rows = json.map((item) =>
            valid_keys
                .map((key) => escape_cell(map_cell(item[key])))
                .join(seperator),
        );
        return [header_row, ...rows].join('\r\n');
    }
    return '';
}

function textFileType(filename: string) {
    if (filename.endsWith('.csv')) return 'text/csv';
    if (filename.endsWith('.tsv')) return 'text/tab-separated-values';
    return 'text/plain';
}

/**
 * Downloads a file to the users computer with the given filename and contents
 * @param filename Name of the file to download
 * @param contents Contents of the file to download
 */
export function downloadFile(filename: string, contents: string) {
    const lower_filename = filename.toLowerCase();
    const file_type = textFileType(lower_filename);
    const should_prefix_bom =
        lower_filename.endsWith('.csv') || lower_filename.endsWith('.tsv');
    const data = `${should_prefix_bom ? '\uFEFF' : ''}${contents}`;
    const element = document.createElement('a');
    const use_blob_url = !!window.URL?.createObjectURL;
    if (use_blob_url) {
        const blob = new Blob([data], { type: `${file_type};charset=utf-8` });
        const object_url = window.URL.createObjectURL(blob);
        element.setAttribute('href', object_url);
        setTimeout(() => window.URL.revokeObjectURL(object_url), 0);
    } else {
        element.setAttribute(
            'href',
            `data:${file_type};charset=utf-8,${encodeURIComponent(data)}`,
        );
    }
    element.setAttribute('download', filename);

    element.style.display = 'none';
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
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

/* istanbul ignore next */
/**
 * Flatten nested array
 * @param an_array Array to flatten
 */
export function flatten<T = any>(an_array: any[]): T[] {
    return an_array.flat(Infinity) as T[];
}

/**
 * Check whether two time periods intersect with each other
 * @param start1 Unix epoch in ms of the first period's start time
 * @param end1 Unix epoch in ms of the first period's end time
 * @param start2 Unix epoch in ms of the second period's start time
 * @param end2 Unix epoch in ms of the second period's end time
 */
export function timePeriodsIntersect(
    s1: number,
    e1: number,
    s2: number,
    e2: number,
) {
    return (
        (s1 >= s2 && s1 < e2) ||
        (s2 >= s1 && s2 < e1) || // Check start time
        (e1 > s2 && e1 <= e2) ||
        (e2 > s1 && e2 <= e1) // Check end time
    );
}

const seed = xmur3('PlaceOS');
const rand = sfc32(0x9e3779b9, 0x243f6a88, 0xb7e15162, seed());

export function predictableRandomInt(ceil = 100, floor = 0) {
    return Math.floor(rand() * (ceil - floor)) + floor;
}

// https://stackoverflow.com/questions/521295/seeding-the-random-number-generator-in-javascript
function xmur3(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++)
        ((h = Math.imul(h ^ str.charCodeAt(i), 3432918353)),
            (h = (h << 13) | (h >>> 19)));
    return function () {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        return (h ^= h >>> 16) >>> 0;
    };
}

function sfc32(a, b, c, d) {
    return function () {
        a >>>= 0;
        b >>>= 0;
        c >>>= 0;
        d >>>= 0;
        let t = (a + b) | 0;
        a = b ^ (b >>> 9);
        b = (c + (c << 3)) | 0;
        c = (c << 21) | (c >>> 11);
        d = (d + 1) | 0;
        t = (t + d) | 0;
        c = (c + t) | 0;
        return (t >>> 0) / 4294967296;
    };
}

/**
 * Structural `instanceof FormGroup` check, so this file does not load
 * `@angular/forms` into every app's initial bundle. A `FormArray` has an
 * array of controls and is not treated as a group.
 */
function isFormGroup(control: AbstractControl): control is FormGroup {
    const controls = (control as FormGroup).controls;
    return (
        !!controls && typeof controls === 'object' && !Array.isArray(controls)
    );
}

export function getInvalidFields(
    form: FormGroup,
    mappings: Record<string, string> = {},
    prefix = '',
) {
    let invalid = [];
    for (const key in form.controls) {
        if (isFormGroup(form.controls[key])) {
            invalid = [
                ...invalid,
                ...getInvalidFields(
                    form.controls[key] as FormGroup,
                    mappings,
                    `${key}.`,
                ),
            ];
        } else if (form.controls[key].invalid) {
            invalid.push(`${prefix}${key}`);
        }
    }
    return invalid.map((field) => mappings[field] || field);
}

export function removeEmptyFields(obj: Record<string, any>) {
    for (const key in obj) {
        if (obj[key] === undefined || obj[key] === null || obj[key] === '') {
            delete obj[key];
        }
    }
}

export function capitalizeFirstLetter(word: string): string {
    return `${word[0].toUpperCase()}${word.substring(1)}`;
}

export function isMobileSafari() {
    return (
        [
            'iPad Simulator',
            'iPhone Simulator',
            'iPod Simulator',
            'iPad',
            'iPhone',
            'iPod',
        ].includes(navigator.platform) ||
        // iPad on iOS 13 detection
        (navigator.userAgent.includes('Mac') && 'ontouchend' in document)
    );
}

// Calculate the distance between geographical cooridinates
export function calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
): number {
    const radius = 6371; // Earth's radius in kilometers

    const dLat = degreesToRadians(lat2 - lat1);
    const dLon = degreesToRadians(lon2 - lon1);

    lat1 = degreesToRadians(lat1);
    lat2 = degreesToRadians(lat2);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.sin(dLon / 2) *
            Math.sin(dLon / 2) *
            Math.cos(lat1) *
            Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return radius * c;
}

function degreesToRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

//////////////////////////////////////////
//////   Colour Conversion Utils   ///////
//////////////////////////////////////////

export function hexToRgb(hex: string): RGB {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
}

export type RGB = [number, number, number];

export function interpolateColors(rgb1: RGB, rgb2: RGB, fraction: number): RGB {
    const r = rgb1[0] + (rgb2[0] - rgb1[0]) * fraction;
    const g = rgb1[1] + (rgb2[1] - rgb1[1]) * fraction;
    const b = rgb1[2] + (rgb2[2] - rgb1[2]) * fraction;
    return [Math.round(r), Math.round(g), Math.round(b)];
}

export function rgbToHex(r: number, g: number, b: number): string {
    function componentToHex(c) {
        const hex = c.toString(16);
        return hex.length == 1 ? '0' + hex : hex;
    }
    return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

export function shiftColorTowards(
    hex1: string,
    hex2: string,
    fraction: number,
) {
    const rgb1 = hexToRgb(hex1);
    const rgb2 = hexToRgb(hex2);
    const resultRgb = interpolateColors(rgb1, rgb2, fraction);
    return rgbToHex(resultRgb[0], resultRgb[1], resultRgb[2]);
}

/**
 * Parse `url` and return it only when it uses http or https. Relative URLs
 * resolve against `base`. Without `base`, only absolute URLs parse. Use it to
 * refuse schemes such as `javascript:` and `data:` before a URL is stored or
 * loaded in an iframe.
 */
export function parseWebUrl(url: string, base?: string): URL | null {
    try {
        const parsed = new URL(url, base);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
            ? parsed
            : null;
    } catch {
        return null;
    }
}

/**
 * Remove a query parameter from the page URL without a reload. Use it after
 * reading a secret such as `x-api-key`, so the secret does not stay in the
 * browser history or in links that people copy.
 */
export function removeUrlParam(name: string) {
    const url = new URL(location.href);
    if (!url.searchParams.has(name)) return;
    url.searchParams.delete(name);
    history.replaceState(history.state, '', url);
}

/**
 * Text content of an HTML string. Parsed into an inert document, so scripts
 * and event handlers in the string do not run.
 */
export function extractTextFromHTML(html_string: string) {
    const doc = new DOMParser().parseFromString(html_string, 'text/html');
    return doc.body.textContent || '';
}

/**
 * Shuffle the items in array into random order
 * @param array List of items to shuffle
 */
export function shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

/**
 * Shuffle the items in array into random order with a specific item as the first
 * @param array List of items to shuffle
 * @param first_index Index of the item in the list to set as first
 */
export function shuffleArrayWithFirstItem(array: any[], first_index: number) {
    // Move the specified item to the beginning
    const firstItem = array.splice(first_index, 1)[0];
    array.unshift(firstItem);

    // Shuffle the rest of the array (starting from index 1)
    for (let i = array.length - 1; i > 1; i--) {
        const j = Math.floor(Math.random() * (i - 1)) + 1;
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

export function formatDuration(
    {
        days,
        hours,
        minutes,
        seconds,
    }: {
        days?: number;
        hours?: number;
        minutes?: number;
        seconds?: number;
    },
    { zero }: { zero?: boolean } = {},
): string {
    if (!i18nAvailable()) {
        return duration({ days, hours, minutes, seconds }, { zero });
    }
    const value = [];
    if (days || (zero && days === 0))
        value.push(
            `${i18n(days === 1 ? 'COMMON.TIME_DAY' : 'COMMON.TIME_DAYS', { days })}`,
        );
    if (hours || (zero && hours === 0))
        value.push(
            `${i18n(hours === 1 ? 'COMMON.TIME_HOUR' : 'COMMON.TIME_HOURS', { hours })}`,
        );
    if (minutes || (zero && minutes === 0))
        value.push(
            `${i18n(minutes === 1 ? 'COMMON.TIME_MINUTE' : 'COMMON.TIME_MINUTES', { minutes })}`,
        );
    if (seconds || (zero && seconds === 0))
        value.push(
            `${i18n(seconds === 1 ? 'COMMON.TIME_SECOND' : 'COMMON.TIME_SECONDS', { seconds })}`,
        );
    return value.join(' ');
}

/**
 * Create a promise that returns the next value returned by the given observable
 * @param obs Observable to use
 */
export function nextValueFrom<T = any>(obs: Observable<T>): Promise<T> {
    return obs ? lastValueFrom(obs.pipe(take(1))) : Promise.resolve(null);
}

/**
 * Create a promise that returns the first truthy value returned by the given observable
 * @param obs Observable to use
 */
export function firstTruthyValueFrom<T = any>(obs: Observable<T>): Promise<T> {
    return obs
        ? lastValueFrom(obs.pipe(first((_) => !!_)))
        : Promise.resolve(null);
}

/**
 * Reject a promise if it does not settle within the specified time.
 * `on_timeout` runs before the rejection, so the caller can abandon the work
 * that the promise waits on (for example, abort a fetch).
 */
export function withTimeout<T>(
    promise: Promise<T>,
    timeout_ms: number,
    message = 'Operation timed out.',
    on_timeout?: () => void,
): Promise<T> {
    if (timeout_ms <= 0) return promise;
    return new Promise<T>((resolve, reject) => {
        const timer = setTimeout(() => {
            on_timeout?.();
            reject(new Error(message));
        }, timeout_ms);
        promise.then(
            (value) => {
                clearTimeout(timer);
                resolve(value);
            },
            (error) => {
                clearTimeout(timer);
                reject(error);
            },
        );
    });
}

/**
 * Map `items` with `fn`, with at most `limit` calls in progress at one time.
 * The results have the order of `items`. `fn` must not reject.
 */
export async function mapWithLimit<T, R>(
    items: readonly T[],
    limit: number,
    fn: (item: T) => Promise<R>,
): Promise<R[]> {
    const results = new Array<R>(items.length);
    let next = 0;
    const worker = async () => {
        while (next < items.length) {
            const index = next++;
            results[index] = await fn(items[index]);
        }
    };
    const count = Math.max(1, Math.min(limit, items.length));
    await Promise.all(Array.from({ length: count }, worker));
    return results;
}

export interface BookableHoursRange {
    /** Earliest allowed booking hour (0–24). For example, `8` means 8:00 AM. */
    start: number;
    /** Latest allowed booking hour (0–24). For example, `17` means 5:00 PM. */
    end: number;
}

export function getAllDayTimeRange(
    date: number,
    timezone = '',
    start?: number | null,
    end?: number | null,
) {
    const day_start = startOfDayInTimezone(date, timezone);
    if (start == null || end == null) {
        const period_end = endOfDayInTimezone(day_start, timezone);
        return {
            date: day_start,
            duration: Math.max(0, differenceInMinutes(period_end, day_start)),
            date_end: period_end,
        };
    }
    const range_start = Math.max(0, Math.min(23, start));
    const range_end = Math.max(range_start + 1, Math.min(24, end));
    const period_end = addHours(day_start, range_end).valueOf();
    const period_start = addHours(day_start, range_start).valueOf();
    return {
        date: period_start,
        duration: Math.max(0, differenceInMinutes(period_end, period_start)),
        date_end: period_end,
    };
}

/**
 * Given the current time and a bookable_hours range, returns the next available
 * booking start time (as ms epoch). If the current time falls within the
 * bookable window it is returned unchanged (rounded up to the nearest 5 min).
 * If it falls outside, the start of the next bookable window is returned.
 *
 * @param bookable_hours  The bookable window (hours of the day, 0–24).
 * @param now             Reference timestamp (ms epoch). Defaults to `Date.now()`.
 * @param timezone        IANA timezone for wall-clock calculations. Empty = local.
 * @param min_duration    When > 0, the effective end of the bookable window is
 *                        shifted earlier by this many minutes so that a booking
 *                        of at least `min_duration` can still fit. For example
 *                        with `end = 17` (17:00) and `min_duration = 30`,
 *                        any time after 16:30 is treated as outside the
 *                        window.
 * @returns ms epoch of the next available booking time, or `undefined` if no
 *          adjustment is needed (bookable_hours is not set)
 */
export function getNextBookableTime(
    bookable_hours: BookableHoursRange | undefined | null,
    now: number = Date.now(),
    timezone = '',
    min_duration = 0,
): number | undefined {
    if (!bookable_hours) return undefined;
    const { start, end } = bookable_hours;
    if (start == null || end == null) return undefined;

    const start_minutes = start * 60;
    const end_minutes = end * 60;
    const effective_end =
        min_duration > 0 ? end_minutes - min_duration : end_minutes;
    const time = timezone ? toZonedTime(now, timezone) : new Date(now);
    const current_minutes = time.getHours() * 60 + time.getMinutes();

    const within_window =
        current_minutes >= start_minutes &&
        (current_minutes < effective_end ||
            (min_duration > 0 && current_minutes === effective_end));

    if (within_window) {
        // Within bookable hours — return now rounded up to nearest 5 min
        return roundToNearestMinutes(now, {
            nearestTo: 5,
            roundingMethod: 'ceil',
        }).valueOf();
    }

    // Outside bookable hours — advance to the start of the next window
    const base_day =
        current_minutes < start_minutes
            ? startOfDay(time)
            : addDays(startOfDay(time), 1);
    // Convert wall-clock result back to UTC epoch when timezone-aware
    const wall_clock_ms = base_day.getTime() + start_minutes * 60 * 1000;
    return timezone
        ? fromZonedTime(wall_clock_ms, timezone).valueOf()
        : wall_clock_ms;
}

/**
 * @param min_duration  When > 0, the effective end of the window is reduced by
 *                      this many minutes so that a booking of at least
 *                      `min_duration` can still fit. Passed through to
 *                      {@link getNextBookableTime} when advancing to the next day.
 */
export function alignDateToBookableHours(
    date: number,
    bookable_hours: BookableHoursRange | undefined | null,
    fallback_date?: number,
    timezone = '',
    min_duration = 0,
): number {
    if (!date || !bookable_hours) return date;
    const { start, end } = bookable_hours;
    if (start == null || end == null) return date;

    const start_minutes = start * 60;
    const end_minutes = end * 60;
    const effective_end =
        min_duration > 0 ? end_minutes - min_duration : end_minutes;
    const base_date = timezone ? toZonedTime(date, timezone) : new Date(date);
    const timestamp = (local: Date) =>
        timezone ? fromZonedTime(local, timezone).valueOf() : local.valueOf();
    const reference = timezone
        ? toZonedTime(fallback_date || date, timezone)
        : new Date(fallback_date || date);
    const adjusted_time = set(base_date, {
        hours: reference.getHours(),
        minutes: reference.getMinutes(),
        seconds: reference.getSeconds(),
        milliseconds: reference.getMilliseconds(),
    });
    const adjusted_date =
        !fallback_date || fallback_date === date
            ? date
            : timestamp(adjusted_time);
    const adjusted_minutes =
        adjusted_time.getHours() * 60 + adjusted_time.getMinutes();

    const within_window =
        adjusted_minutes >= start_minutes &&
        (adjusted_minutes < effective_end ||
            (min_duration > 0 && adjusted_minutes === effective_end));

    if (within_window) {
        return adjusted_date;
    }

    if (adjusted_minutes >= effective_end && adjusted_date <= Date.now()) {
        return (
            getNextBookableTime(
                bookable_hours,
                adjusted_date,
                timezone,
                min_duration,
            ) || adjusted_date
        );
    }

    return timestamp(
        set(base_date, {
            hours: Math.floor(start),
            minutes: Math.round(start_minutes % 60),
            seconds: 0,
            milliseconds: 0,
        }),
    );
}

export function isWithinBookableHours(
    date: Date | number,
    bookable_hours: BookableHoursRange | undefined | null,
    timezone = '',
): boolean {
    if (!bookable_hours) return true;
    const { start, end } = bookable_hours;
    if (start == null || end == null) return true;
    const time = timezone ? toZonedTime(date, timezone) : new Date(date);
    const minutes = time.getHours() * 60 + time.getMinutes();
    return minutes >= start * 60 && minutes < end * 60;
}

// ---------------------------------------------------------------------------
// Form time synchronisation
// ---------------------------------------------------------------------------

/** Configuration for {@link setupFormTimeSync}. */
export interface FormTimeSyncOptions {
    /**
     * Minimum allowed duration in minutes.
     * When `date_end` is set such that the gap is smaller than this value,
     * both `date_end` and `duration` are clamped to this minimum.
     * @default 30
     */
    min_duration?: number;

    /**
     * Maximum allowed duration in minutes. When a duration exceeding this value
     * is set (directly or via `date_end`), it is clamped down.
     * Set to `0` or `undefined` to disable the upper bound.
     * @default 0 (no limit)
     */
    max_duration?: number;

    /**
     * Default duration in minutes applied when `all_day` is toggled OFF.
     * @default 60
     */
    default_duration?: number;

    /**
     * Explicit duration values in minutes that are allowed even when they fall
     * outside the configured min/max bounds.
     */
    custom_duration_options?: number[];

    /**
     * Granularity in minutes to which computed times are rounded (using ceil).
     * @default 5
     */
    round_to?: number;

    /**
     * Bookable hours range (hours of the day, 0–24). When set, the `date`
     * handler will snap new-form dates to the next bookable window via
     * {@link getNextBookableTime}, and dates set outside the window are
     * aligned via {@link alignDateToBookableHours}.
     * Set to `null`/`undefined` to disable bookable-hours enforcement.
     */
    bookable_hours?: BookableHoursRange | null;

    /**
     * IANA timezone identifier used for bookable-hours calculations.
     * When empty the local timezone is used.
     * @default ''
     */
    timezone?: string;

    /** Optional start hour to use when `all_day` is enabled. */
    all_day_start?: number | null;

    /** Optional end hour to use when `all_day` is enabled. */
    all_day_end?: number | null;

    /**
     * Optional callback invoked whenever date, duration, or date_end changes.
     * Use this for form-specific side effects (e.g. updating catering times).
     */
    on_time_change?: () => void;
}

/** Handle returned by {@link setupFormTimeSync}. */
export interface FormTimeSyncHandle {
    /** Active subscriptions – unsubscribe all to tear down the sync. */
    subscriptions: Subscription[];

    /**
     * Update the options at runtime (e.g. when settings change or the booking
     * type switches). Only the provided keys are merged; omitted keys keep
     * their current value. The current duration is re-clamped to the new
     * bounds immediately. If `bookable_hours` changes, the current date is
     * re-aligned to the new window.
     */
    updateOptions: (patch: Partial<FormTimeSyncOptions>) => void;
}

/**
 * Wire up the bidirectional synchronisation between `date`, `duration`, and
 * `date_end` form controls. This is the single source of truth for the time
 * sync rules shared by both the event form and the booking form.
 *
 * **Rules enforced:**
 * 1. When `duration` changes → clamp to [min, max], then `date_end` = ceil₅(date + duration).
 * 2. When `date_end` changes → if gap < min_duration clamp up; if gap > max_duration clamp down;
 *    otherwise recalculate `duration`.
 * 3. When `date` changes → recalculate `date_end` from current duration;
 *    if date is in the past and the form has no `id`, snap to now (ceil₅).
 * 4. When `all_day` is toggled ON → apply the configured all-day period if one exists.
 *    When toggled OFF → reset `duration` to `default_duration`.
 *
 * @returns A {@link FormTimeSyncHandle} with the active subscriptions and an
 *          `updateOptions` function for runtime reconfiguration.
 */
/**
 * Result of a signal-forms generator: the writable model signal that holds
 * the raw value, and the {@link https://angular.dev | FieldTree} produced by
 * `form()` for binding/validation. The `_time_sync` and any lock signals are
 * attached to `form` by the generator for the owning service to drive.
 */
export interface SignalFormRef<T, F = any> {
    /** Writable signal holding the raw form value (the `getRawValue` equivalent). */
    model: WritableSignal<T>;
    /** FieldTree from `form(model, schema)` used for template binding + state. */
    form: F;
}

/**
 * Coerce invalid empty values written to a signal-forms model back to a typed
 * default. Signal-forms removes or degrades a sub-field the moment a defined
 * field becomes `undefined` or a non-nullable object field becomes `null`,
 * which permanently breaks any `[formField]` bound to it (`this.field() is not
 * a function`). Wrapping the model's `set`/`update` keeps every key defined at
 * the write boundary, adding no reactive surface (so it can never feed a
 * change-detection loop).
 */
export function guardModelUndefinedWrites<T extends object>(
    model: WritableSignal<T>,
    defaults: T,
): void {
    const sanitize = (value: T): T => {
        for (const key of Object.keys(defaults)) {
            const default_value = defaults[key];
            const current_value = value[key];
            if (
                current_value === undefined ||
                (current_value === null && default_value !== null)
            ) {
                value[key] = default_value;
            }
        }
        return value;
    };
    const set = model.set.bind(model);
    const update = model.update.bind(model);
    model.set = (value: T) => set(sanitize({ ...value }));
    model.update = (fn: (current: T) => T) =>
        update((current) => sanitize({ ...fn(current) }));
}

/**
 * Signal-forms replacement for `control.valueChanges.subscribe`. Runs
 * `handler` whenever the value selected from `model` changes (compared with
 * `Object.is`). The selected field's previous value is captured *before*
 * `handler` runs so that handlers which write back to other fields don't
 * re-trigger themselves — the equivalent of the old `{ emitEvent: false }`.
 *
 * Returns a teardown. Falls back to a no-op when created outside an Angular
 * injection context and no `injector` is supplied (e.g. forms built bare in
 * unit tests).
 */
export function onFieldChange<T, V>(
    model: Signal<T>,
    select: (value: T) => V,
    handler: (current: V, previous: V) => void,
    injector?: Injector,
): { destroy: () => void } {
    let previous = select(untracked(model));
    const body = () => {
        const current = select(model());
        if (Object.is(current, previous)) return;
        const prior = previous;
        previous = current;
        handler(current, prior);
    };
    try {
        const ref = injector ? effect(body, { injector }) : effect(body);
        return { destroy: () => ref.destroy() };
    } catch {
        return { destroy: () => {} };
    }
}

/**
 * Signal-forms equivalent of {@link getInvalidFields}: returns the list of
 * top-level field keys whose field state is currently invalid, mapped through
 * the optional friendly-name `mappings`. The form value is read via `model`.
 */
export function getInvalidSignalFields<T extends object>(
    form: unknown,
    model: Signal<T>,
    mappings: Record<string, string> = {},
): string[] {
    const value = untracked(model) as Record<string, unknown>;
    const invalid: string[] = [];
    for (const key of Object.keys(value || {})) {
        const field = form?.[key];
        try {
            if (typeof field === 'function' && field()?.invalid?.()) {
                invalid.push(key);
            }
        } catch {
            // Field has no state — skip.
        }
    }
    return invalid.map((field) => mappings[field] || field);
}

/**
 * Signal-forms equivalent of `FormGroup.patchValue`: writes the keys of
 * `partial` that already exist in the model and leaves every other field
 * untouched. Unknown keys are ignored, matching reactive `patchValue`.
 */
export function patchSignalModel<T extends object>(
    model: WritableSignal<T>,
    partial: Partial<T> | Record<string, unknown> | null | undefined,
): void {
    if (!partial) return;
    model.update((current) => {
        const next = { ...current } as Record<string, unknown>;
        for (const key of Object.keys(partial)) {
            if (key in current) next[key] = partial[key];
        }
        return next as T;
    });
}

/** Subset of a form model that the time sync reads and writes. */
export interface TimeSyncModel {
    id?: string;
    date?: number;
    duration?: number;
    date_end?: number;
    all_day?: boolean;
}

export function setupFormTimeSync<T extends TimeSyncModel>(
    model: WritableSignal<T>,
    options: FormTimeSyncOptions = {},
    injector?: Injector,
): FormTimeSyncHandle {
    let min_duration = options.min_duration ?? 30;
    let max_duration = options.max_duration ?? 0;
    let default_duration = options.default_duration ?? 60;
    let custom_duration_options = [
        ...new Set(
            (options.custom_duration_options || [])
                .map((_) => Math.round(+_ || 0))
                .filter((_) => _ > 0),
        ),
    ].sort((a, b) => a - b);
    let bookable_hours: BookableHoursRange | null =
        options.bookable_hours ?? null;
    let timezone = options.timezone ?? '';
    let all_day_start = options.all_day_start;
    let all_day_end = options.all_day_end;
    const round_to = options.round_to ?? 5;
    const on_change = options.on_time_change;

    /** Read the current model value without creating a reactive dependency. */
    const snap = (): T => untracked(model);
    const finiteNumber = (value: unknown): number | undefined => {
        const number = Number(value);
        return Number.isFinite(number) ? number : undefined;
    };
    const sameValue = (a: unknown, b: unknown) => Object.is(a, b);
    const normaliseTimeValue = (value: unknown) => finiteNumber(value) ?? 0;
    /**
     * Tracks the last-applied date/duration/date_end/all_day so that each
     * field effect only reacts to a change in its own field and programmatic
     * writes never re-trigger the sibling effects (the signal equivalent of
     * the old `{ emitEvent: false }` patches).
     */
    const prev: {
        date?: number;
        duration?: number;
        date_end?: number;
        all_day?: boolean;
    } = {
        date: finiteNumber(snap().date),
        duration: finiteNumber(snap().duration),
        date_end: finiteNumber(snap().date_end),
        all_day: snap().all_day,
    };
    let timed_window:
        | { date: number; duration: number; date_end: number }
        | undefined;
    const refreshPrev = () => {
        const s = snap();
        prev.date = finiteNumber(s.date);
        prev.duration = finiteNumber(s.duration);
        prev.date_end = finiteNumber(s.date_end);
        prev.all_day = s.all_day;
    };
    // Re-entrancy guard. The duration↔date_end effects both read and write the
    // model, so a configuration where they can't reach a mutual fixed point
    // (e.g. a bookable window whose remaining minutes aren't a multiple of
    // `round_to`, so the ceil-rounded end and the clamped duration never agree)
    // makes them rewrite each other forever — an unbounded `model.update`
    // storm that hangs change detection and exhausts memory. Cap the number of
    // model-mutating patches per synchronous burst; once exceeded, accept the
    // current value as settled so the form degrades gracefully instead of
    // freezing the tab. The counter resets on the next event-loop turn, so
    // genuine user edits always start fresh.
    const MAX_SYNC_PATCHES = 12;
    let sync_patches = 0;
    let reset_scheduled = false;
    /** Apply a patch to the model and refresh the change-tracking snapshot. */
    const applyPatch = (patch: Partial<T>) => {
        const current = snap();
        const safe_patch = { ...patch } as Record<string, unknown>;
        for (const key of ['date', 'duration', 'date_end']) {
            if (key in safe_patch) {
                safe_patch[key] = normaliseTimeValue(safe_patch[key]);
            }
        }
        const keys = Object.keys(safe_patch);
        if (keys.every((key) => sameValue(current[key], safe_patch[key]))) {
            refreshPrev();
            return false;
        }
        if (sync_patches >= MAX_SYNC_PATCHES) {
            console.warn(
                'setupFormTimeSync: aborting runaway time-sync corrections',
                safe_patch,
            );
            refreshPrev();
            return false;
        }
        sync_patches++;
        if (!reset_scheduled) {
            reset_scheduled = true;
            setTimeout(() => {
                sync_patches = 0;
                reset_scheduled = false;
            });
        }
        model.update((value) => ({ ...value, ...(safe_patch as Partial<T>) }));
        refreshPrev();
        return true;
    };

    const effective_min_duration = () =>
        Math.min(min_duration, ...custom_duration_options);

    const is_custom_duration = (dur: number) =>
        custom_duration_options.includes(Math.round(+dur || 0));

    const roundCeil = (date: number | Date): number =>
        roundToNearestMinutes(date, {
            nearestTo: round_to as 5,
            roundingMethod: 'ceil',
        }).valueOf();

    /**
     * Minutes remaining in the bookable window from `start` until the end of
     * bookable hours on the same day. Returns `Infinity` when no bookable
     * hours are configured, the form has no start date, or the form item
     * already exists (existing items may legitimately fall outside the
     * window).
     */
    const bookableWindowRemaining = (start: number): number => {
        start = normaliseTimeValue(start);
        if (!bookable_hours || !start || snap().id)
            return Number.POSITIVE_INFINITY;
        const time = timezone ? toZonedTime(start, timezone) : new Date(start);
        const start_minutes = time.getHours() * 60 + time.getMinutes();
        const end_minutes = bookable_hours.end * 60;
        const remaining = Math.max(0, end_minutes - start_minutes);
        // Floor to the rounding grid so a window-capped duration and the
        // ceil-rounded `date_end` share a fixed point (otherwise the two time
        // effects rewrite each other indefinitely — see the applyPatch guard).
        return Math.floor(remaining / round_to) * round_to;
    };

    /**
     * Clamp a duration value to [min_duration, max_duration]. When bookable
     * hours are configured the duration is also capped so the booking never
     * extends past the end of the bookable window on its start day, even if
     * that means falling below `min_duration`.
     */
    const clampDuration = (dur: number, start?: number): number => {
        dur = normaliseTimeValue(dur);
        start = normaliseTimeValue(start);
        if (is_custom_duration(dur)) {
            const window = bookableWindowRemaining(start);
            if (window <= 0) return dur;
            return Math.min(dur, window);
        }
        let clamped = Math.max(dur, min_duration);
        if (max_duration > 0) clamped = Math.min(clamped, max_duration);
        const window = bookableWindowRemaining(start);
        if (window > 0) clamped = Math.min(clamped, window);
        return clamped;
    };

    /**
     * If bookable hours are configured and the form represents a new item
     * (no `id`), snap `date` into the bookable window. Existing items are
     * left untouched because they may legitimately fall outside the window.
     * Returns the (potentially adjusted) date.
     */
    const alignToBookableHours = (
        date: number,
        preserve_calendar_day = false,
    ): number => {
        date = normaliseTimeValue(date);
        if (!bookable_hours || !date || snap().id) return date;
        if (preserve_calendar_day) {
            return alignDateToBookableHours(
                date,
                bookable_hours,
                date,
                timezone,
                effective_min_duration(),
            );
        }
        const next = getNextBookableTime(
            bookable_hours,
            date,
            timezone,
            effective_min_duration(),
        );
        if (next != null && next !== date && _user_date_change) {
            notifyWarn(i18n('COMMON.BOOKABLE_HOURS_ERROR'));
            _user_date_change = false;
        }
        return next ?? date;
    };

    /** Check whether date and date_end fall on different calendar days. */
    const isMultiday = (date: number, date_end: number): boolean => {
        date = normaliseTimeValue(date);
        date_end = normaliseTimeValue(date_end);
        if (!date || !date_end) return false;
        const d = timezone ? toZonedTime(date, timezone) : new Date(date);
        const e = timezone
            ? toZonedTime(date_end, timezone)
            : new Date(date_end);
        return !isSameDay(d, e);
    };

    /**
     * For multiday bookings, align the end time so it falls within bookable
     * hours on the end-date's day. Only the wall-clock time is adjusted;
     * the calendar date is preserved.
     */
    const alignEndToBookableHours = (date_end: number): number => {
        date_end = normaliseTimeValue(date_end);
        if (!bookable_hours || !date_end || snap().id) return date_end;
        const time = timezone
            ? toZonedTime(date_end, timezone)
            : new Date(date_end);
        const end_minutes = time.getHours() * 60 + time.getMinutes();
        const bh_start_minutes = bookable_hours.start * 60;
        const bh_end_minutes = bookable_hours.end * 60;
        if (end_minutes >= bh_start_minutes && end_minutes <= bh_end_minutes) {
            return date_end;
        }
        // Snap to the end of the bookable window on the same day
        if (end_minutes > bh_end_minutes) {
            const snapped = set(time, {
                hours: bookable_hours.end,
                minutes: 0,
                seconds: 0,
                milliseconds: 0,
            });
            return timezone
                ? fromZonedTime(snapped, timezone).valueOf()
                : snapped.valueOf();
        }
        // Before start — snap to the start of the bookable window
        const snapped = set(time, {
            hours: bookable_hours.start,
            minutes: 0,
            seconds: 0,
            milliseconds: 0,
        });
        return timezone
            ? fromZonedTime(snapped, timezone).valueOf()
            : snapped.valueOf();
    };

    const subscriptions: Subscription[] = [];

    /**
     * Create an effect that runs `handler` only when the field selected by
     * `select` actually changes. All four time effects depend on the whole
     * model signal (a field read is coarse), so the explicit per-field gate
     * is what keeps each stream isolated. Falls back to a no-op when no
     * injection context is available (e.g. forms built outside Angular DI in
     * unit tests) — `updateOptions` still works in that case.
     */
    const fieldEffect = (
        select: (value: T) => number | boolean,
        handler: () => void,
    ) => {
        const body = () => {
            const current = select(model());
            if (sameValue(current, select(prev as T))) return;
            try {
                handler();
            } finally {
                refreshPrev();
            }
        };
        try {
            const ref = injector ? effect(body, { injector }) : effect(body);
            subscriptions.push({
                unsubscribe: () => ref.destroy(),
            } as Subscription);
        } catch {
            // No injection context — skip live syncing.
        }
    };

    // duration → date_end (with min/max enforcement)
    fieldEffect(
        (v) => v.duration,
        () => {
            const s = snap();
            if (s.all_day) return;
            const dur = normaliseTimeValue(s.duration);
            const date = normaliseTimeValue(s.date);
            if (!date) return;
            const new_end = roundCeil(addMinutes(date, dur));
            const multiday = isMultiday(date, new_end);
            if (multiday) {
                // For multiday, skip duration clamping; just align end
                // time to bookable hours on the end day
                const aligned_end = alignEndToBookableHours(new_end);
                const actual_dur = differenceInMinutes(aligned_end, date);
                const patch: Partial<T> = {
                    date_end: aligned_end,
                } as Partial<T>;
                if (actual_dur !== dur)
                    (patch as TimeSyncModel).duration = actual_dur;
                applyPatch(patch);
            } else {
                const clamped = clampDuration(dur, date);
                const clamped_end = roundCeil(addMinutes(date, clamped));
                const patch: Partial<T> = {
                    date_end: clamped_end,
                } as Partial<T>;
                if (clamped !== dur)
                    (patch as TimeSyncModel).duration = clamped;
                applyPatch(patch);
            }
            on_change?.();
        },
    );

    // date_end → duration (with min/max enforcement)
    fieldEffect(
        (v) => v.date_end,
        () => {
            const s = snap();
            if (s.all_day) return;
            const end = normaliseTimeValue(s.date_end);
            const date = normaliseTimeValue(s.date);
            if (!date || !end) return;
            const raw = differenceInMinutes(end, date);
            const multiday = isMultiday(date, end);
            if (multiday) {
                // For multiday bookings, align end time to bookable
                // hours on the end day but don't apply max_duration
                const aligned_end = alignEndToBookableHours(end);
                const actual_dur = differenceInMinutes(aligned_end, date);
                if (aligned_end !== end) {
                    applyPatch({
                        date_end: aligned_end,
                        duration: actual_dur,
                    } as Partial<T>);
                } else {
                    applyPatch({ duration: raw } as Partial<T>);
                }
            } else {
                const clamped = clampDuration(raw, date);
                if (clamped !== raw) {
                    applyPatch({
                        date_end: roundCeil(addMinutes(date, clamped)),
                        duration: clamped,
                    } as Partial<T>);
                } else {
                    applyPatch({ duration: raw } as Partial<T>);
                }
            }
            on_change?.();
        },
    );

    // date → date_end + past-date snap + bookable-hours alignment
    fieldEffect(
        (v) => v.date,
        () => {
            const date = normaliseTimeValue(snap().date);
            const last_date = normaliseTimeValue(prev.date);
            const previous_time = timezone
                ? toZonedTime(last_date, timezone)
                : new Date(last_date);
            const next_time = timezone
                ? toZonedTime(date, timezone)
                : new Date(date);
            const calendar_day_changed =
                !!last_date && !!date && !isSameDay(previous_time, next_time);
            const aligned = alignToBookableHours(date, calendar_day_changed);
            let effective = aligned !== date ? aligned : date;
            const is_all_day = snap().all_day;
            const has_id = !!snap().id;
            if (is_all_day && effective < Date.now() && !has_id) {
                // Keep new all-day bookings off past days; the time range
                // below still resolves to the start of the day.
                const snapped = roundCeil(Date.now());
                effective = alignToBookableHours(snapped) || snapped;
            }
            if (is_all_day) {
                applyPatch(
                    getAllDayTimeRange(
                        effective,
                        timezone,
                        all_day_start,
                        all_day_end,
                    ) as Partial<T>,
                );
                on_change?.();
                return;
            }
            const expected_end = roundCeil(
                addMinutes(effective, normaliseTimeValue(snap().duration)),
            );
            const multiday = isMultiday(effective, expected_end);
            if (multiday) {
                const current_end = normaliseTimeValue(snap().date_end);
                if (current_end <= effective) {
                    // End date is now at or before the new start —
                    // advance it using start + duration
                    const new_end =
                        alignEndToBookableHours(expected_end) || expected_end;
                    applyPatch({
                        date_end: new_end,
                        duration: differenceInMinutes(new_end, effective),
                    } as Partial<T>);
                } else {
                    // Preserve the existing end date/time
                    // but align its wall-clock time to bookable hours
                    const aligned_end = alignEndToBookableHours(current_end);
                    if (aligned_end !== current_end) {
                        applyPatch({
                            date_end: aligned_end,
                            duration: differenceInMinutes(
                                aligned_end,
                                effective,
                            ),
                        } as Partial<T>);
                    } else {
                        applyPatch({
                            duration: differenceInMinutes(
                                current_end,
                                effective,
                            ),
                        } as Partial<T>);
                    }
                }
            } else {
                const duration = normaliseTimeValue(snap().duration);
                const capped = clampDuration(duration, effective);
                const capped_end =
                    capped === duration
                        ? expected_end
                        : roundCeil(addMinutes(effective, capped));
                const patch: Partial<T> = {
                    date_end: capped_end,
                } as Partial<T>;
                if (capped !== duration)
                    (patch as TimeSyncModel).duration = capped;
                applyPatch(patch);
            }
            if (effective < Date.now() && !has_id) {
                const snapped = roundCeil(Date.now());
                applyPatch({
                    date: alignToBookableHours(snapped) || snapped,
                } as Partial<T>);
            } else if (aligned !== date) {
                applyPatch({ date: aligned } as Partial<T>);
            }
            on_change?.();
        },
    );

    // all_day toggle
    fieldEffect(
        (v) => v.all_day,
        () => {
            const all_day = snap().all_day;
            if (all_day) {
                timed_window = {
                    date: normaliseTimeValue(snap().date),
                    duration: normaliseTimeValue(snap().duration),
                    date_end: normaliseTimeValue(snap().date_end),
                };
                applyPatch(
                    getAllDayTimeRange(
                        normaliseTimeValue(snap().date),
                        timezone,
                        all_day_start,
                        all_day_end,
                    ) as Partial<T>,
                );
            } else if (
                timed_window &&
                !isMultiday(timed_window.date, normaliseTimeValue(snap().date))
            ) {
                applyPatch(timed_window as Partial<T>);
                timed_window = undefined;
            } else {
                timed_window = undefined;
                const date = normaliseTimeValue(snap().date);
                const duration = normaliseTimeValue(snap().duration);
                const date_end = normaliseTimeValue(snap().date_end);
                const explicit_window =
                    !sameValue(duration, normaliseTimeValue(prev.duration)) ||
                    !sameValue(date_end, normaliseTimeValue(prev.date_end));
                if (explicit_window) return;
                const dur = clampDuration(default_duration, date);
                applyPatch({
                    duration: dur,
                    date_end: roundCeil(addMinutes(date, dur)),
                } as Partial<T>);
            }
            on_change?.();
        },
    );

    const handle: FormTimeSyncHandle = {
        subscriptions,
        updateOptions(patch: Partial<FormTimeSyncOptions>) {
            if (patch.min_duration != null) min_duration = patch.min_duration;
            if (patch.max_duration != null) max_duration = patch.max_duration;
            if (patch.default_duration != null)
                default_duration = patch.default_duration;
            if (patch.custom_duration_options != null) {
                custom_duration_options = [
                    ...new Set(
                        (patch.custom_duration_options || [])
                            .map((_) => Math.round(+_ || 0))
                            .filter((_) => _ > 0),
                    ),
                ].sort((a, b) => a - b);
            }
            if (patch.bookable_hours !== undefined)
                bookable_hours = patch.bookable_hours ?? null;
            if (patch.timezone != null) timezone = patch.timezone;
            if (patch.all_day_start !== undefined)
                all_day_start = patch.all_day_start;
            if (patch.all_day_end !== undefined)
                all_day_end = patch.all_day_end;

            if (snap().all_day && snap().date) {
                applyPatch(
                    getAllDayTimeRange(
                        normaliseTimeValue(snap().date),
                        timezone,
                        all_day_start,
                        all_day_end,
                    ) as Partial<T>,
                );
                on_change?.();
                return;
            }

            // Re-clamp the current duration to the new bounds
            if (!snap().all_day) {
                const date = normaliseTimeValue(snap().date);
                const date_end = normaliseTimeValue(snap().date_end);
                const multiday = isMultiday(date, date_end);
                if (!multiday) {
                    const current = normaliseTimeValue(snap().duration);
                    const clamped = clampDuration(current, date);
                    if (clamped !== current) {
                        applyPatch({
                            duration: clamped,
                            date_end: roundCeil(addMinutes(date, clamped)),
                        } as Partial<T>);
                        on_change?.();
                    }
                }
            }

            // Re-align the current date to the (possibly new) bookable window
            if (bookable_hours && !snap().all_day) {
                const date = normaliseTimeValue(snap().date);
                const date_end = normaliseTimeValue(snap().date_end);
                const multiday = isMultiday(date, date_end);
                const aligned = alignToBookableHours(date);
                if (aligned !== date) {
                    if (multiday) {
                        // For multiday, align start to bookable hours
                        // and also align end to bookable hours on its day
                        const aligned_end = alignEndToBookableHours(date_end);
                        applyPatch({
                            date: aligned,
                            date_end: aligned_end,
                            duration: differenceInMinutes(aligned_end, aligned),
                        } as Partial<T>);
                    } else {
                        applyPatch({
                            date: aligned,
                            date_end: roundCeil(
                                addMinutes(
                                    aligned,
                                    normaliseTimeValue(snap().duration),
                                ),
                            ),
                        } as Partial<T>);
                    }
                    on_change?.();
                } else if (multiday) {
                    // Start is fine, but also align end to bookable hours
                    const aligned_end = alignEndToBookableHours(date_end);
                    if (aligned_end !== date_end) {
                        applyPatch({
                            date_end: aligned_end,
                            duration: differenceInMinutes(aligned_end, date),
                        } as Partial<T>);
                        on_change?.();
                    }
                }
            }
        },
    };

    return handle;
}

/**
 * Retrieve the {@link FormTimeSyncHandle} that was attached to a form by
 * {@link setupFormTimeSync} (when called from `generateEventForm` or
 * `generateBookingForm`). Returns `undefined` if no handle is attached.
 */
export function getFormTimeSyncHandle(
    form: { _time_sync?: FormTimeSyncHandle } | null | undefined,
): FormTimeSyncHandle | undefined {
    return form?._time_sync;
}

/**
 * Extract a readable message from a thrown value. API failures arrive as
 * strings, `Error` instances, or nested `{ error: { message } }` objects, so
 * callers cannot rely on a single shape. Returns an empty string when no
 * message is found, letting the caller pick its own fallback text.
 */
export function errorMessage(error: unknown): string {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message || '';
    const value = error as { error?: any; message?: unknown };
    if (typeof value?.error === 'string') return value.error;
    if (typeof value?.message === 'string') return value.message;
    if (typeof value?.error?.message === 'string') return value.error.message;
    return '';
}

/**
 * An error for a log. A failed ts-client call (`CallFailed`) gives only its
 * kind and HTTP status, because its message and body can hold personal
 * data. Other values stay the same.
 */
export function loggableError(error: unknown): unknown {
    if (!(error instanceof CallFailed)) return error;
    return { kind: error.error.kind, status: error.status };
}

/**
 * Async form of {@link errorMessage} that also reads failed API requests: a
 * `CallFailed` of a ts-client call (`.then(orThrow)`), or a fetch `Response`.
 * It reads the message from a JSON or plain text body, and falls back to the
 * HTTP status when the body has no readable message.
 */
export async function responseErrorMessage(error: unknown): Promise<string> {
    if (error instanceof CallFailed && error.error.kind === 'http') {
        const { body, text, status } = error.error;
        // An HTML body, such as a proxy error page, is not a message
        const plain = text?.trim() ?? '';
        const readable = plain && !plain.startsWith('<') ? plain : '';
        return errorMessage(body) || readable || `${status}`;
    }
    if (!(error instanceof Response)) return errorMessage(error);
    const type = (error.headers.get('content-type') || '').toLowerCase();
    const body = await error
        .clone()
        .text()
        .catch(() => '');
    let message = '';
    if (type.includes('json')) {
        try {
            message = errorMessage(JSON.parse(body));
        } catch {
            message = '';
        }
    } else if (type.includes('text/plain')) {
        message = body.trim();
    }
    return message || `${error.status} ${error.statusText}`.trim();
}
