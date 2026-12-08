import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import {
    type JsonRecord,
    OrganisationService,
    i18n,
    isJsonRecord,
    notifyError,
    notifySuccess,
} from '@placeos/common';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    InlineNoteComponent,
    OptionComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import {
    type ControlSystem,
    type JsonValue,
    metadata as metadata_v7,
    modules,
    systems,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { debounceTime, from, map, of, switchMap } from 'rxjs';
import { showMetadata, toJsonValue } from '../metadata';
import { type AppSettingsZone } from '../ui/app-settings/app-settings.utilities';
import { errorText } from '../ui/modal-actions';

/** Name of the zone metadata that holds the bindings */
export const BINDINGS_METADATA = 'bindings';
/** Results of each search request, for systems and for modules */
const SEARCH_LIMIT = 10;
/** Shortest text that starts a search */
const SEARCH_MIN_LENGTH = 2;

/**
 * A binding that the apps read. Keep this list in sync with the
 * `OrganisationService.binding()` and `module()` calls of the apps.
 */
export interface KnownBinding {
    key: string;
    /** Module that the apps use when the binding does not set one */
    module_hint: string;
    /** Field that holds the system ID in a new object binding. Default `id` */
    id_field?: 'id' | 'system_id' | 'sys';
    /**
     * Fields that the reader needs. The binding is always saved as an
     * object, and a `module` here is used when the row has no module.
     */
    defaults?: JsonRecord;
    /** The reader has no default module, so the row must set one */
    module_required?: boolean;
}

/** Bindings that the apps read, shown even when the zone does not set them */
export const KNOWN_BINDINGS: readonly KnownBinding[] = [
    { key: 'approvals', module_hint: 'RoomBookingApproval' },
    { key: 'area_management', module_hint: 'AreaManagement' },
    { key: 'catering', module_hint: 'Catering' },
    { key: 'chat_room', module_hint: '' },
    { key: 'contact_tracing', module_hint: '' },
    { key: 'desks', module_hint: 'DeskControl' },
    // Explore reads `system_id`, `module` and `priority` from the binding
    {
        key: 'location_services',
        module_hint: 'LocationServices',
        id_field: 'system_id',
        defaults: { module: 'LocationServices', priority: [] },
    },
    { key: 'lockers', module_hint: 'Lockers / LockerLocations' },
    // Workplace reads `{ sys, module, index }`
    {
        key: 'occupancy',
        module_hint: '',
        id_field: 'sys',
        defaults: {},
        module_required: true,
    },
    { key: 'payments', module_hint: 'Payments' },
    { key: 'remote_debug', module_hint: 'RemoteDebug' },
    { key: 'smtp', module_hint: 'Mailer' },
    { key: 'visitor_access', module_hint: 'VisitorAccess' },
];

/** Fields of an object binding that the readers take the system ID from */
const ID_FIELDS = ['id', 'system_id', 'sys'] as const;
/** Fields of an object binding that the readers take the module name from */
const MODULE_FIELDS = ['mod', 'module'] as const;
/** Most system names that one call looks up */
const MAX_NAME_LOOKUPS = 50;

/** One binding in the form */
export interface BindingRow {
    key: string;
    /** System ID */
    id: string;
    /** Module name. Empty uses the module that the app expects */
    mod: string;
    /** Stored value. Saved again as it is while `id` and `mod` do not change */
    stored: JsonValue | null;
    /** Whether an app reads this binding. Its name cannot change */
    known: boolean;
}

/** Find the known binding with the name `key` */
export function knownBinding(key: string): KnownBinding | undefined {
    return KNOWN_BINDINGS.find((item) => item.key === key);
}

/**
 * Rows for the stored bindings `details` and for each known binding that
 * `details` does not set, sorted by name. A binding is a system ID, or an
 * object with the system ID in `id`, `system_id` or `sys` and the module in
 * `mod` or `module`.
 */
export function bindingRows(details: JsonValue): BindingRow[] {
    const stored = isJsonRecord(details) ? details : {};
    const rows: BindingRow[] = Object.entries(stored).map(([key, value]) => ({
        key,
        ...bindingTarget(value),
        stored: value,
        known: !!knownBinding(key),
    }));
    for (const { key } of KNOWN_BINDINGS) {
        if (key in stored) continue;
        rows.push({ key, id: '', mod: '', stored: null, known: true });
    }
    return rows.sort((a, b) => a.key.localeCompare(b.key));
}

/** System ID and module of a stored binding */
function bindingTarget(value: JsonValue): { id: string; mod: string } {
    const text = (item: JsonValue | undefined) =>
        typeof item === 'string' ? item : '';
    if (!isJsonRecord(value)) return { id: text(value), mod: '' };
    const first = (fields: readonly string[]) =>
        fields.map((field) => text(value[field])).find(Boolean) ?? '';
    return { id: first(ID_FIELDS), mod: first(MODULE_FIELDS) };
}

/**
 * Stored value of a binding row. A row without a module saves the system
 * ID only. An object keeps the fields of the stored object and updates the
 * ID and module fields that it already uses. A known binding with
 * `defaults` also gets the fields that its reader reads.
 */
function bindingValue(row: BindingRow, id: string, mod: string): JsonValue {
    const known = knownBinding(row.key);
    const raw = isJsonRecord(row.stored) ? row.stored : null;
    if (!raw && !mod && !known?.defaults) return id;
    // The default module only fills in a missing module, after the merge
    const { module: default_module, ...needed } = known?.defaults ?? {};
    const value: Record<string, JsonValue> = { ...needed, ...raw };
    const reader_id = known?.defaults ? [known.id_field ?? 'id'] : [];
    const reader_mod = known?.defaults ? ['module'] : [];
    const id_fields = fieldsToSet(value, ID_FIELDS, reader_id, 'id');
    for (const field of id_fields) value[field] = id;
    const mod_fields = fieldsToSet(value, MODULE_FIELDS, reader_mod, 'module');
    for (const field of MODULE_FIELDS) delete value[field];
    const module = mod || default_module;
    if (typeof module === 'string' && module) {
        for (const field of mod_fields) value[field] = module;
    }
    return value;
}

/**
 * Fields of `value` to write: the `aliases` it already has and the fields
 * that its reader reads, or `fallback` when there are none.
 */
function fieldsToSet(
    value: Record<string, JsonValue>,
    aliases: readonly string[],
    reader: readonly string[],
    fallback: string,
): string[] {
    const fields = new Set([
        ...aliases.filter((field) => field in value),
        ...reader,
    ]);
    return fields.size ? [...fields] : [fallback];
}

/**
 * Bindings `details` to save for `rows`. A row whose system ID and module
 * did not change saves its stored value. Rows without a system ID and a
 * module are skipped. Returns `null` when a row has a module but no system
 * ID, a system ID but no name, no module that its reader needs, or the same
 * name as another row.
 */
export function bindingDetails(
    rows: readonly BindingRow[],
): Record<string, JsonValue> | null {
    const details: Record<string, JsonValue> = {};
    for (const row of rows) {
        const key = row.key.trim();
        const id = row.id.trim();
        const mod = row.mod.trim();
        const initial = bindingTarget(row.stored);
        const unchanged = row.id === initial.id && row.mod === initial.mod;
        if (row.stored !== null && unchanged) {
            if (!key || key in details) return null;
            details[key] = row.stored;
            continue;
        }
        if (!id && !mod) continue;
        if (!key || !id || key in details) return null;
        if (!mod && knownBinding(key)?.module_required) return null;
        details[key] = bindingValue(row, id, mod);
    }
    return details;
}

/** A system, or a module of a system, that the search found */
export interface SystemSearchResult {
    /** System ID */
    id: string;
    /** System name */
    name: string;
    /** Module name. Empty for a system match */
    mod: string;
}

/**
 * Names of the systems `ids`, by ID. A system that does not exist gets
 * `null`. A system that fails to load for another reason is left out.
 */
export async function systemNames(
    ids: readonly string[],
): Promise<Record<string, string | null>> {
    const names: Record<string, string | null> = {};
    await Promise.all(
        ids.slice(0, MAX_NAME_LOOKUPS).map((id) =>
            systems
                .show({ sys_id: id })
                .then(orThrow)
                .then((sys) => (names[id] = sys.display_name || sys.name || id))
                .catch((e: { status?: number | null }) => {
                    if (e?.status === 404) names[id] = null;
                }),
        ),
    );
    return names;
}

/**
 * Systems whose name matches `text`, and the systems of modules whose name
 * matches `text`. Only a logic module has `control_system_id`, so the
 * systems of other modules are found with `module_id`. A failed request
 * gives no results for its part. Each system and module pair shows once.
 */
export async function searchSystems(
    text: string,
): Promise<SystemSearchResult[]> {
    const [system_list, module_list] = await Promise.all([
        systems
            .query({ q: text, limit: SEARCH_LIMIT })
            .then(orThrow)
            .catch(() => []),
        modules
            .query({ q: text, limit: SEARCH_LIMIT })
            .then(orThrow)
            .catch(() => []),
    ]);
    const systemResult = (sys: ControlSystem, mod = '') => ({
        id: sys.id ?? '',
        name: sys.display_name || sys.name || '',
        mod,
    });
    const module_results = await Promise.all(
        module_list.map(async (item) => {
            const mod = item.custom_name || item.name || '';
            if (item.control_system_id) {
                const name = item.control_system?.name || '';
                return [{ id: item.control_system_id, name, mod }];
            }
            if (!item.id) return [];
            const list = await systems
                .query({ module_id: item.id, limit: SEARCH_LIMIT })
                .then(orThrow)
                .catch(() => []);
            return list.map((sys) => systemResult(sys, mod));
        }),
    );
    // Modules with the same name in one system give the same result
    const seen = new Set<string>();
    return [
        ...system_list.map((sys) => systemResult(sys)),
        ...module_results.flat(),
    ].filter((result) => {
        const key = `${result.id}|${result.mod}`;
        if (!result.id || seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

/**
 * Edit the system bindings of an organisation or building zone. Open it with
 * the zone as the dialog data. Applications use a binding to find the system
 * (and module) for a feature, such as `location_services`.
 */
@Component({
    selector: 'system-bindings-modal',
    template: `
        <header
            class="bg-base-200 m-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none px-4 py-2"
        >
            <h3 class="flex items-center text-xl font-medium">
                {{ 'APP.CONCIERGE.BINDINGS_HEADER' | translate }}
                <span
                    class="bg-base-300 ml-2 rounded-sm px-2 py-1 font-mono text-xs"
                >
                    {{ zone.display_name || zone.name }}
                </span>
            </h3>
            @if (!loading()) {
                <button
                    icon
                    ripple
                    appDialogClose
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                >
                    <icon class="text-2xl">close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <main
                class="flex max-h-[65vh] w-3xl max-w-[90vw] flex-col gap-2 overflow-auto px-4"
            >
                <app-inline-note>
                    {{ 'APP.CONCIERGE.BINDINGS_INFO' | translate }}
                </app-inline-note>
                @for (row of rows(); track $index; let i = $index) {
                    <div class="flex w-full items-center gap-2">
                        <app-form-field class="no-subscript w-48">
                            <input
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_NAME' | translate
                                "
                                [placeholder]="
                                    'APP.CONCIERGE.BINDINGS_NAME' | translate
                                "
                                [readonly]="row.known"
                                [class.font-medium]="row.known"
                                [ngModel]="row.key"
                                (ngModelChange)="updateRow(i, { key: $event })"
                            />
                        </app-form-field>
                        <app-form-field class="no-subscript flex-1">
                            <icon prefix class="text-2xl">search</icon>
                            <input
                                class="font-mono"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_SYSTEM' | translate
                                "
                                [placeholder]="
                                    'APP.CONCIERGE.BINDINGS_SYSTEM_SEARCH'
                                        | translate
                                "
                                [ngModel]="row.id"
                                (ngModelChange)="onSystemInput(i, $event)"
                                (change)="lookupNames([row.id])"
                                [appAutocomplete]="auto"
                            />
                            @if (search().index === i && searching()) {
                                <app-spinner suffix [diameter]="24" />
                            } @else if (names()[row.id.trim()]; as name) {
                                <span
                                    suffix
                                    class="max-w-48 truncate pr-2 text-xs opacity-60"
                                    [title]="name"
                                    >{{ name }}</span
                                >
                            } @else if (names()[row.id.trim()] === null) {
                                <icon
                                    suffix
                                    class="text-warning pr-2 text-2xl"
                                    [appTooltip]="
                                        'APP.CONCIERGE.BINDINGS_NOT_FOUND'
                                            | translate
                                    "
                                    [attr.aria-label]="
                                        'APP.CONCIERGE.BINDINGS_NOT_FOUND'
                                            | translate
                                    "
                                    >warning</icon
                                >
                            }
                        </app-form-field>
                        <app-autocomplete
                            #auto="appAutocomplete"
                            [displayWith]="resultId"
                            (optionSelected)="pick(i, $event.value)"
                        >
                            @if (
                                search().index === i &&
                                results().index === i &&
                                results().text === row.id.trim()
                            ) {
                                @for (
                                    result of results().list;
                                    track result.id + result.mod
                                ) {
                                    <app-option [value]="result">
                                        <div class="leading-tight">
                                            <div>
                                                {{ result.name || result.id }}
                                            </div>
                                            <div
                                                class="font-mono text-[0.625rem] opacity-70"
                                            >
                                                {{ result.id }}
                                                @if (result.mod) {
                                                    · {{ result.mod }}
                                                }
                                            </div>
                                        </div>
                                    </app-option>
                                }
                                @if (!results().list.length && results().text) {
                                    <app-option [disabled]="true">
                                        {{
                                            'APP.CONCIERGE.BINDINGS_SEARCH_EMPTY'
                                                | translate
                                        }}
                                    </app-option>
                                }
                            }
                        </app-autocomplete>
                        <app-form-field class="no-subscript w-48">
                            <input
                                class="font-mono"
                                [attr.aria-label]="
                                    'APP.CONCIERGE.BINDINGS_MODULE' | translate
                                "
                                [placeholder]="
                                    moduleHint(row.key) ||
                                    ('APP.CONCIERGE.BINDINGS_MODULE'
                                        | translate)
                                "
                                [ngModel]="row.mod"
                                (ngModelChange)="updateRow(i, { mod: $event })"
                            />
                        </app-form-field>
                        <button
                            icon
                            ripple
                            class="text-error"
                            [appTooltip]="
                                'APP.CONCIERGE.BINDINGS_REMOVE' | translate
                            "
                            [attr.aria-label]="
                                'APP.CONCIERGE.BINDINGS_REMOVE' | translate
                            "
                            (click)="removeRow(i)"
                        >
                            <icon class="text-2xl">delete</icon>
                        </button>
                    </div>
                }
                <button btn ripple class="inverse w-full" (click)="addRow()">
                    {{ 'APP.CONCIERGE.BINDINGS_ADD' | translate }}
                </button>
            </main>
            <footer
                class="border-base-200 mt-2 flex justify-end border-t px-4 py-2"
            >
                <button btn ripple class="w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        } @else {
            <main
                class="flex flex-col items-center justify-center space-y-2 p-32"
            >
                <app-spinner [diameter]="48" />
                <p>{{ loading() }}</p>
            </main>
        }
    `,
    imports: [
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        DialogCloseDirective,
        FormFieldComponent,
        FormsModule,
        IconComponent,
        InlineNoteComponent,
        OptionComponent,
        SpinnerComponent,
        TooltipDirective,
        TranslatePipe,
    ],
})
export class SystemBindingsModalComponent implements OnInit {
    private _org = inject(OrganisationService);
    private _dialog_ref =
        inject<DialogRef<unknown, SystemBindingsModalComponent>>(DialogRef);

    /** Organisation or building zone that holds the bindings */
    public readonly zone = inject<AppSettingsZone>(DIALOG_DATA);

    public readonly loading = signal('');
    public readonly rows = signal<BindingRow[]>([]);
    /** System names by ID. `null` for a system that does not exist */
    public readonly names = signal<Record<string, string | null>>({});
    /** Description of the stored bindings metadata, kept on save */
    private _description = '';
    /** Latest search text, and the row whose system input has it */
    public readonly search = signal({ index: -1, text: '' });
    /** Search results, with the row and text that they are for */
    public readonly results = toSignal(
        toObservable(this.search).pipe(
            debounceTime(300),
            switchMap(({ index, text }) =>
                text.length < SEARCH_MIN_LENGTH
                    ? of({ index, text: '', list: [] as SystemSearchResult[] })
                    : from(searchSystems(text)).pipe(
                          map((list) => ({ index, text, list })),
                      ),
            ),
        ),
        {
            initialValue: {
                index: -1,
                text: '',
                list: [] as SystemSearchResult[],
            },
        },
    );
    /** Whether the results are not for the latest search text yet */
    public readonly searching = computed(() => {
        const { index, text } = this.search();
        const results = this.results();
        return (
            text.length >= SEARCH_MIN_LENGTH &&
            (results.index !== index || results.text !== text)
        );
    });

    public readonly resultId = (result: SystemSearchResult) => result.id;

    public readonly moduleHint = (key: string) =>
        knownBinding(key)?.module_hint ?? '';

    public async ngOnInit() {
        this.loading.set(i18n('APP.CONCIERGE.BINDINGS_LOADING'));
        try {
            const stored = await showMetadata(this.zone.id, BINDINGS_METADATA);
            this._description = stored.description || '';
            this.rows.set(bindingRows(stored.details));
            this.lookupNames(this.rows().map((row) => row.id));
        } catch (e) {
            notifyError(
                i18n('APP.CONCIERGE.BINDINGS_LOAD_ERROR', {
                    error: errorText(e),
                }),
            );
            this._dialog_ref.close();
        } finally {
            this.loading.set('');
        }
    }

    public addRow() {
        this.rows.update((rows) => [
            ...rows,
            { key: '', id: '', mod: '', stored: null, known: false },
        ]);
    }

    /** Remove a binding. A known binding stays in the list without a value */
    public removeRow(index: number) {
        // The rows after it move up, so a pending search would show on another row
        this.search.set({ index: -1, text: '' });
        this.rows.update((rows) =>
            rows.flatMap((row, i) => {
                if (i !== index) return [row];
                if (!row.known) return [];
                return [{ ...row, id: '', mod: '', stored: null }];
            }),
        );
    }

    /** Load the names of the systems `ids` that are not loaded yet */
    public async lookupNames(ids: readonly string[]) {
        const loaded = this.names();
        const missing = [
            ...new Set(ids.map((id) => id.trim()).filter(Boolean)),
        ].filter((id) => !(id in loaded));
        if (!missing.length) return;
        const names = await systemNames(missing);
        this.names.update((current) => ({ ...current, ...names }));
    }

    public updateRow(index: number, change: Partial<BindingRow>) {
        this.rows.update((rows) =>
            rows.map((row, i) => (i === index ? { ...row, ...change } : row)),
        );
    }

    /** Keep the typed text as the system ID and search with it */
    public onSystemInput(index: number, text: string) {
        this.updateRow(index, { id: text });
        this.search.set({ index, text: text.trim() });
    }

    /** Use the system of a search result, and its module for a module match */
    public pick(index: number, result: SystemSearchResult) {
        // The autocomplete writes the picked ID to the input. Do not search with it
        this.search.set({ index: -1, text: '' });
        const row = this.rows()[index];
        this.updateRow(index, {
            id: result.id,
            mod: result.mod || row?.mod || '',
        });
        if (result.name) {
            this.names.update((names) => ({
                ...names,
                [result.id]: result.name,
            }));
        }
    }

    public async save() {
        const details = bindingDetails(this.rows());
        if (!details) {
            notifyError(i18n('APP.CONCIERGE.BINDINGS_INVALID'));
            return;
        }
        this.loading.set(i18n('APP.CONCIERGE.BINDINGS_SAVING'));
        try {
            await metadata_v7
                .update({
                    id: this.zone.id,
                    body: {
                        name: BINDINGS_METADATA,
                        details: toJsonValue(details),
                        description: this._description,
                    },
                })
                .then(orThrow);
            this._applyBindings(details);
            notifySuccess(i18n('APP.CONCIERGE.BINDINGS_SAVED'));
            this._dialog_ref.close();
        } catch (e) {
            notifyError(
                i18n('APP.CONCIERGE.BINDINGS_SAVE_ERROR', {
                    error: errorText(e),
                }),
            );
        } finally {
            this.loading.set('');
        }
    }

    /** Use the saved bindings in this app without a reload */
    private _applyBindings(details: Record<string, JsonValue>) {
        const zone =
            this._org.organisation?.id === this.zone.id
                ? this._org.organisation
                : this._org.find(this.zone.id);
        if (!zone) return;
        (zone as { bindings: Record<string, JsonValue> }).bindings = details;
    }
}
