import {
    computed,
    debounced,
    effect,
    inject,
    Injectable,
    Injector,
    resource,
    type ResourceStatus,
    signal,
    type Signal,
    untracked,
    type WritableSignal,
} from '@angular/core';
import { Event, NavigationEnd, Router } from '@angular/router';
import {
    AsyncHandler,
    Booking,
    BookingClash,
    BookingRuleset,
    BookingType,
    cleanObject,
    currentUser,
    currentUserCanApprove,
    currentUserIsLoaded,
    currentUserLoaded,
    errorMessage,
    firstValueWhere,
    getAllDayTimeRange,
    getInvalidSignalFields,
    GuestUser,
    i18n,
    isEmptyUser,
    isMock,
    isWithinBookableHours,
    jsonEqual,
    notifyError,
    notifyWarn,
    OrganisationService,
    type RequestOptions,
    responseErrorMessage,
    rulesForResource,
    SETTING_KEYS,
    settingSignal,
    SettingsService,
    unique,
    User,
    user_group_names,
} from '@placeos/common';
import { metadata, users, type Zone } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { addDays, addMinutes, endOfDay, format, getUnixTime } from 'date-fns';
import { openRecurringClashModal } from 'libs/components/src/lib/recurring-clash-modal.component';
import { CalendarService } from 'libs/events/src/lib/calendar.service';
import { removeEventGuest } from 'libs/events/src/lib/events.fn';
import {
    bookingAttachments,
    bookingFormValue,
    type BookingFormValue,
    bookingHostUser,
    generateBookingForm,
} from './booking-form.model';
import {
    bookingSaveQuery,
    buildBookingExtensionData,
    formBookingData,
    formExtensionData,
} from './booking-form.payload';
import type {
    BookingAsset,
    BookingFlowOptions,
    BookingFlowView,
    GroupBookingFailure,
} from './booking-form.types';
import {
    groupName,
    isGroupBooking,
    mapGroupMembers,
    mapGroupMembersFromBookings,
    mapGroupMembersFromExtension,
    matchGroupSiblings,
    rollbackGroupBookings,
    visitorMemberPatch,
} from './booking-group.utilities';
import { BookingLinkModalComponent } from './booking-link-modal.component';
import {
    hasAssignedDesk,
    loadDeskResources,
    loadMetadataResources,
    loadParkingResources,
} from './booking-resource.loaders';
import {
    findResourceById,
    nearbyResources,
    pickAutoAllocatedResource,
    preferredAllocationPool,
    reserveResource,
    resourceReserved,
} from './booking-resource.utilities';
import { isParkingBlockout, loadLockerResources } from './booking.utilities';
import {
    bookedResourceList,
    findBookingClashes,
    queryBookings,
    removeBooking,
    saveBooking,
    updateBooking,
} from './bookings.fn';
import { DeskQuestionsModalComponent } from './desk-questions-modal.component';

import { Dialog } from '@angular/cdk/dialog';
import { AssetStateService } from 'libs/assets/src/lib/asset-state.service';
import { validateAssetRequestsForResource } from 'libs/assets/src/lib/assets.fn';
import { findDeskByLegacyId } from 'libs/assets/src/lib/desk-assets.fn';
import { openConfirmModal } from 'libs/components/src/lib/confirm-modal.component';
import { bookingLineItems } from 'libs/payments/src/lib/payment-line-items';
import type { Payment } from 'libs/payments/src/lib/payment.types';
import { PaymentsService } from 'libs/payments/src/lib/payments.service';

const BOOKING_TYPES = ['desk', 'parking', 'locker', 'catering'];

const STORAGE_KEYS = {
    booking_form: 'PLACEOS.booking_form',
    booking_form_options: 'PLACEOS.booking_form_options',
    booking_form_filters: 'PLACEOS.booking_form_filters',
    last_booked_booking: 'PLACEOS.last_booked_booking',
    last_booked_count: 'PLACEOS.last_booked_count',
    last_group_booking_ids: 'PLACEOS.last_group_booking_ids',
    last_group_booking_errors: 'PLACEOS.last_group_booking_errors',
} as const;

/** Whether a resource has finished loading for its current params */
function resourceSettled(ref: { status: Signal<ResourceStatus> }) {
    const status = ref.status();
    return status === 'resolved' || status === 'local' || status === 'error';
}

function bookingOptionsMatch(a: BookingFlowOptions, b: BookingFlowOptions) {
    const keys = Array.from(
        new Set([
            ...(Object.keys(a) as (keyof BookingFlowOptions)[]),
            ...(Object.keys(b) as (keyof BookingFlowOptions)[]),
        ]),
    );
    return keys.every((key) => a[key] === b[key]);
}

const AVAILABILITY_SELECTION_FIELDS = new Set([
    'resources',
    'booking_asset',
    'asset_id',
    'asset_name',
    'map_id',
    'name',
    'description',
    'zones',
]);

function availabilityFormMatch(
    a: Record<string, unknown>,
    b: Record<string, unknown>,
) {
    if (!a || !b) return a === b;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every(
        (key) =>
            AVAILABILITY_SELECTION_FIELDS.has(key) || Object.is(a[key], b[key]),
    );
}

function assetDateValue(date: unknown) {
    const date_value = date instanceof Date ? date.valueOf() : Number(date);
    return Number.isFinite(date_value) ? date_value : null;
}

function assetDurationValue(duration: unknown) {
    const duration_value = Number(duration);
    return Number.isFinite(duration_value) ? duration_value : null;
}

function assetWindowKey(date: unknown, duration: unknown) {
    const date_value = assetDateValue(date);
    const duration_value = assetDurationValue(duration);
    return date_value && duration_value
        ? `${date_value}:${duration_value}`
        : '';
}

type GroupContainerForm = Partial<Booking> & {
    user?: User;
    extension_data?: Record<string, unknown>;
};

/** Edits the user made on a booking form before a form reset. */
interface UserEdits {
    /** Values of the fields that the user changed. */
    values: Partial<BookingFormValue>;
    /** Group selection. Options have no dirty flags to read. */
    options: Pick<BookingFlowOptions, 'group' | 'members'>;
}

/** Fields that only the desk form lets the user change. */
const DESK_ONLY_FIELDS: (keyof BookingFormValue)[] = [
    'secondary_resource',
    'recurrence_type',
    'recurrence_days',
    'recurrence_nth_of_month',
    'recurrence_interval',
    'recurrence_end',
    'recurrence_instances',
    'recurrence_custom',
];

/** A booking type, or `undefined` for the blank `' '` placeholder that
 * `new Booking()` sets when no type is given. */
function knownBookingType(
    type: BookingType | undefined,
): Exclude<BookingType, ' '> | undefined {
    return type && type !== ' ' ? type : undefined;
}

/** Whether a booking carries edit state from a different booking type, i.e. an
 * existing booking being opened in the wrong type's form. */
function isCrossTypeEdit(booking: Booking, type: BookingType) {
    const booking_type = knownBookingType(booking?.booking_type);
    return !!booking?.id && !!booking_type && booking_type !== type;
}

/** Resource fields of the form value that a payment line item needs */
interface BookedResource {
    id?: string;
    name?: string;
    display_name?: string;
    zone_id?: string;
    zone?: { id?: string };
}

@Injectable({
    providedIn: 'root',
})
export class BookingFormService extends AsyncHandler {
    private _router = inject(Router);
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _payments = inject(PaymentsService);
    private _assets = inject(AssetStateService);
    private _calendar = inject(CalendarService);
    private _injector = inject(Injector);
    private _options = signal<BookingFlowOptions>({
        type: 'desk',
    });
    private _booking = signal<Booking>(null);
    private _resource_use: Record<string, string> = {};
    /** Whether the last resource list load failed */
    private readonly _resources_failed = signal(false);
    private _loading = signal<string>('');
    private _favourites: Record<BookingType, WritableSignal<string[]>> = {
        ' ': settingSignal('favorites', [], true),
        room: settingSignal(SETTING_KEYS.FAVORITE_ROOMS, [], true),
        group: signal([]),
        desk: settingSignal(SETTING_KEYS.FAVORITE_DESKS, [], true),
        locker: settingSignal(SETTING_KEYS.FAVORITE_LOCKERS, [], true),
        parking: settingSignal(SETTING_KEYS.FAVORITE_PARKING_SPACES, [], true),
        staff: settingSignal('favorites', [], true),
        visitor: settingSignal('favorites', [], true),
        'group-event': settingSignal('favorites', [], true),
        'asset-request': settingSignal('favorites', [], true),
        'catering-order': settingSignal('favorites', [], true),
    };
    private _network_requested = false;
    /** Whether a form is open. `releaseNetwork` clears it */
    private _network_consumed = signal(false);
    /** Number of list and rule checks that wait for the form's resources */
    private _network_holds = signal(0);
    /** Whether the resource, rule and availability loads can run */
    private readonly _network_active = computed(
        () => this._network_consumed() || this._network_holds() > 0,
    );
    private _booked_resource_requests = new Map<string, Promise<string[]>>();
    private _booked_resource_debounce: {
        query: Parameters<typeof bookedResourceList>[0];
        resource_count?: number;
        resolve: (value: string[]) => void;
        reject: (reason?: unknown) => void;
    }[] = [];
    private _recurring_clash_requests = new Map<string, Promise<string[]>>();

    public last_success: Booking = new Booking(
        JSON.parse(
            sessionStorage.getItem(STORAGE_KEYS.last_booked_booking) || '{}',
        ),
    );
    public get last_count(): number {
        return parseInt(
            sessionStorage.getItem(STORAGE_KEYS.last_booked_count) || '1',
            10,
        );
    }
    public set last_count(value: number) {
        sessionStorage.setItem(STORAGE_KEYS.last_booked_count, String(value));
    }
    /** Signal emitting the current loading message, empty when idle */
    public readonly loading = this._loading.asReadonly();
    /** Signal for the active booking flow options */
    public readonly options = this._options.asReadonly();
    private _form_ref = generateBookingForm(new Booking(), this._injector);
    /** FieldTree for the booking form (used for template binding + validation). */
    public readonly form = this._form_ref.form;
    /** Writable signal holding the raw booking form value. */
    public readonly model = this._form_ref.model;
    private _asset_window = '';
    public readonly view = signal<BookingFlowView>('form');

    /**
     * Edits the user made before a form reset, carried across the reset so
     * that it does not discard them.
     */
    private _pending_user_edits: UserEdits | null = null;

    /** Apply a partial patch to the booking form model. */
    private _patch(value: Partial<BookingFormValue>, _opts?: unknown) {
        this.model.update((m) => ({ ...m, ...value }));
    }

    /**
     * The fields the user has actually edited, with their current values.
     *
     * Reads the signal-forms dirty flags rather than diffing against a
     * default. Programmatic writes (`_patch`, `model.set`) do not mark a field
     * dirty, so this returns user input — which is what makes it safe to
     * replay over a freshly loaded booking. One exception: the recurrence
     * field adjusts a recurrence when the date changes, and that write goes
     * through `setUserValues`.
     */
    private _userEditedValues(): Partial<BookingFormValue> {
        const form = this.form;
        if (!form) return {};
        const model = untracked(this.model) as Record<string, any>;
        const edits: Record<string, unknown> = {};
        for (const key of Object.keys(model || {})) {
            const field = form[key];
            if (typeof field !== 'function') continue;
            // A field can throw if the tree has no matching sub-field, which
            // is not worth losing the rest of the user's input over.
            try {
                if (field()?.dirty?.()) edits[key] = model[key];
            } catch {
                continue;
            }
        }
        return edits;
    }

    /**
     * Stash the user's in-progress edits for the reset that is about to run.
     *
     * Merges rather than replaces. A flow resets twice in a row — `loadForm`
     * then `newForm` — and the first `form().reset()` clears the dirty flags
     * `_userEditedValues` reads, so a plain assignment would overwrite a real
     * capture with an empty one on the second call.
     */
    private _captureUserEdits() {
        const pending = this._pending_user_edits;
        const values = { ...pending?.values, ...this._userEditedValues() };
        // The first capture gives the options. A reset that ran after it has
        // cleared them.
        const { group, members } = this._options();
        const options =
            pending?.options ??
            (group || members?.length ? { group, members } : {});
        const has_edits =
            Object.keys(values).length || Object.keys(options).length;
        this._pending_user_edits = has_edits ? { values, options } : null;
    }

    /**
     * The stashed edits that apply to a reset for the given booking type.
     *
     * A change from one booking flow to a different one does not reset the
     * form, so the stash can hold edits from the form of a different booking
     * type. A locker request, a recurrence, and a group selection apply only
     * to a desk form, because no other form shows them. All other edits
     * apply to each form.
     */
    private _userEditsFor(type?: BookingType): UserEdits | null {
        const edits = this._pending_user_edits;
        if (!edits || type === 'desk') return edits;
        const values = { ...edits.values };
        for (const key of DESK_ONLY_FIELDS) delete values[key];
        return { values, options: {} };
    }

    /**
     * Re-apply the user's edits over the booking that a reset loaded.
     *
     * A replayed start time or duration moves the end time with it. If the
     * end time stays at the value of the loaded booking, the time sync
     * calculates the duration from it and discards the user's value.
     */
    private _replayUserEdits(edits: UserEdits | null) {
        if (!edits) return;
        this._patch(edits.values);
        const { date, duration, all_day } = this.model();
        const window_changed =
            'date' in edits.values || 'duration' in edits.values;
        if (all_day || !window_changed) return;
        this._patch({ date_end: addMinutes(date, duration).valueOf() });
    }

    /**
     * Apply a change the user made in a control that has no `[formField]`
     * binding.
     *
     * Marks each changed field dirty, as `[formField]` does, so
     * `_userEditedValues` keeps the change across a form reset.
     */
    public setUserValues(value: Partial<BookingFormValue>) {
        this._patch(value);
        for (const key of Object.keys(value) as (keyof BookingFormValue)[]) {
            this.form[key]?.().markAsDirty();
        }
    }

    private _syncAssetOptions() {
        const { date, duration } = untracked(this.model);
        const next_asset_window = assetWindowKey(date, duration);
        if (!next_asset_window || this._asset_window === next_asset_window) {
            return;
        }
        const date_value = assetDateValue(date);
        const duration_value = assetDurationValue(duration);
        if (!date_value || !duration_value) return;
        this._asset_window = next_asset_window;
        this._assets.setOptions({
            date: date_value,
            duration: duration_value,
        });
    }

    private _startNetwork() {
        this._network_requested = true;
        this._network_consumed.set(true);
    }

    /**
     * Stop the resource, rule and availability loads when the user leaves
     * the booking flows. Opening or loading a form starts them again. Calls
     * that wait for the loads keep them active until they resolve.
     */
    public releaseNetwork() {
        this._network_consumed.set(false);
    }

    /** Keep the loads active while `work` runs */
    private async _holdNetwork<T>(work: () => Promise<T>): Promise<T> {
        this._network_holds.update((count) => count + 1);
        try {
            return await work();
        } finally {
            this._network_holds.update((count) => count - 1);
        }
    }
    private readonly _requests_ready = computed(() => {
        const region = this._org.active_region();
        const building = this._org.active_building();
        const overrides = this._settings.overrides();
        const required_overrides = (this._org.settings?.length || 0) + 2;
        return (
            this._org.initialised() &&
            (!this._org.regions.length || !!region?.id) &&
            !!building?.id &&
            // The override count can be satisfied by placeholder `{}` building
            // settings before `loadBuildingData` populates them, so also wait
            // for the active building's metadata to actually land. Otherwise
            // building/region-level settings (e.g. assigned_resource_booking)
            // read as their defaults during the load window.
            this._org.active_building_loaded() &&
            overrides.length >= required_overrides
        );
    });

    /** Latest raw form value, used to drive availability recalculation */
    private readonly _form_value = signal<Record<string, any>>(null);
    private readonly _form_value_debounced = debounced(this._form_value, 500, {
        injector: this._injector,
        equal: availabilityFormMatch,
    });

    /** Params driving the resource list, debounced to coalesce rapid changes */
    private readonly _resource_params = computed(
        () => {
            const building = this._org.active_building();
            if (!building?.id) return undefined;
            return { building: building.id, type: this._options().type };
        },
        // A new building object or options object with the same values
        // does not load the list again
        { equal: jsonEqual },
    );
    private readonly _resource_params_debounced = debounced(
        this._resource_params,
        300,
        { injector: this._injector, equal: Object.is },
    );
    /** Resource list for the active building and booking type */
    private readonly _resources_resource = resource({
        params: () =>
            this._network_active() && this._requests_ready()
                ? this._resource_params_debounced.value()
                : undefined,
        loader: ({ params, abortSignal }) =>
            this._loadResourcesForType(params.type, abortSignal),
    });
    /**
     * Signal for the list of resources for the current booking type.
     *
     * The list loads 300 ms after the type or building changes. Until then
     * the loaded list is for the type or building before, e.g. desks (the
     * default type) on the parking form, so it is empty.
     */
    public readonly resources = computed<BookingAsset[]>(() => {
        const loaded = this._resource_params_debounced.value();
        const current = this._resource_params();
        if (
            loaded?.type !== current?.type ||
            loaded?.building !== current?.building
        ) {
            return [];
        }
        return this._resources_resource.value() ?? [];
    });

    /** Signal for the available features across the loaded resources */
    public readonly features = computed<string[]>(() => {
        const list: string[] = [];
        for (const { features } of this.resources()) {
            features instanceof Array
                ? features.forEach((_) => list.push(_))
                : null;
        }
        return unique(list).sort((a, b) => a.localeCompare(b));
    });

    private readonly _booking_rules_params = computed(
        () => {
            const list = this._org.building_list();
            const { type } = this._options();
            return list.length
                ? { ids: list.map((bld) => bld.id), type }
                : undefined;
        },
        // The org sets a new building list on each region load and refresh,
        // and the form sets new options on each reset. Load again only when
        // the building IDs or the type change.
        { equal: jsonEqual },
    );
    private readonly _booking_rules_params_debounced = debounced(
        this._booking_rules_params,
        300,
        { injector: this._injector, equal: Object.is },
    );
    /** Booking rules for the current buildings and booking type */
    private readonly _booking_rules_resource = resource({
        params: () =>
            this._network_active() && this._requests_ready()
                ? this._booking_rules_params_debounced.value()
                : undefined,
        loader: ({ params, abortSignal }) => {
            const { ids, type } = params;
            const name = `${type}_booking_rules`;
            return Promise.all(
                ids.map((id) =>
                    metadata
                        .show({ id, name }, { signal: abortSignal })
                        .then(orThrow)
                        .then((data) => data[name]?.details),
                ),
            )
                .then((building_rules) => {
                    const mapping: Record<string, BookingRuleset[]> = {};
                    building_rules.forEach((details, index) => {
                        // The rules are app data in free form JSON
                        mapping[ids[index]] = Array.isArray(details)
                            ? ([...details] as BookingRuleset[])
                            : [];
                    });
                    return mapping;
                })
                .catch(() => ({}) as Record<string, BookingRuleset[]>);
        },
    });
    /** Signal for the booking rules grouped by building */
    public readonly booking_rules = computed<Record<string, BookingRuleset[]>>(
        () => {
            return this._booking_rules_resource.value() ?? {};
        },
    );

    /** Building IDs and user email for the assigned desk check */
    private readonly _assigned_desk_params = computed(
        () => {
            const ids = this._org.building_list().map((bld) => bld.id);
            const email = currentUser()?.email;
            return ids.length && email ? { ids, email } : undefined;
        },
        { equal: jsonEqual },
    );
    /**
     * Whether the current user has an assigned desk in any active building.
     * The scan shares requests with other callers, so it takes no abort signal.
     */
    private readonly _has_assigned_desk_resource = resource({
        params: () =>
            this._network_active() && this._requests_ready()
                ? this._assigned_desk_params()
                : undefined,
        loader: () => this._computeHasAssignedDesk(),
    });
    /** Whether the current user has a desk reserved (assigned) to them */
    public readonly has_assigned_desk = computed<boolean>(() => {
        return this._has_assigned_desk_resource.value() ?? false;
    });

    /**
     * Inputs of the availability check. New options or groups with the same
     * values, e.g. after a form reset, do not run the check again.
     */
    private readonly _available_params = computed(
        () => {
            if (!this._network_active() || !this._requests_ready()) {
                return undefined;
            }
            if (
                this._resources_resource.isLoading() ||
                this._booking_rules_resource.isLoading()
            ) {
                return undefined;
            }
            return {
                options: this._options(),
                resources: this.resources(),
                rules: this.booking_rules(),
                // Rules and resource groups can depend on the user's groups
                groups: user_group_names(),
                form: this._form_value_debounced.value(),
            };
        },
        {
            equal: (a, b) =>
                a === b ||
                (!!a &&
                    !!b &&
                    a.resources === b.resources &&
                    a.rules === b.rules &&
                    a.form === b.form &&
                    jsonEqual(a.options, b.options) &&
                    jsonEqual(a.groups, b.groups)),
        },
    );
    /** Resources available to book for the current form selection */
    private readonly _available_resource = resource({
        params: () => this._available_params(),
        loader: ({ params: { options, resources, rules, form } }) => {
            const raw = form;
            if (!(raw?.date > 0 && raw?.duration > 0)) {
                return Promise.resolve([] as BookingAsset[]);
            }
            if (!resources.length) return Promise.resolve([] as BookingAsset[]);
            this._loading.set(
                i18n('BOOKINGS.LOADING_AVAILABILITY', { type: options.type }),
            );
            return this._computeAvailableResources(
                options,
                resources,
                rules,
                raw,
            )
                .catch(() => [] as BookingAsset[])
                .then((available) => {
                    this._loading.set('');
                    return available;
                });
        },
    });
    /** Signal for the resources available to book for the current selection */
    public readonly available_resources = computed<BookingAsset[]>(() => {
        return this._available_resource.value() ?? [];
    });

    /** Signal for whether the last resource list load failed */
    public readonly load_failed = this._resources_failed.asReadonly();

    /** Load the resource list again after a failure */
    public reloadResources() {
        this._resources_resource.reload();
    }

    public get booking() {
        return this._booking();
    }

    /** Resolve with the resources for the current booking type once loaded */
    public async listResources(): Promise<BookingAsset[]> {
        this._startNetwork();
        return this._holdNetwork(async () => {
            await firstValueWhere(
                computed(() => this._resourcesReady()),
                (ready) => ready,
                this._injector,
            );
            return this.resources();
        });
    }

    /** Resolve with the available resources for the current selection */
    public async listAvailableResources(): Promise<BookingAsset[]> {
        this._startNetwork();
        return this._holdNetwork(async () => {
            await firstValueWhere(
                computed(
                    () =>
                        this._resourcesReady() &&
                        this._booking_rules_params_debounced.value() ===
                            this._booking_rules_params() &&
                        // Rules stay idle when there are no buildings to load.
                        (!this._booking_rules_params() ||
                            resourceSettled(this._booking_rules_resource)),
                ),
                (ready) => ready,
                this._injector,
            );
            // Compute from the current model rather than waiting on the
            // debounced availability resource, which ignores selection-only
            // form changes.
            return this._computeAvailableResources(
                this._options(),
                this.resources(),
                this.booking_rules(),
                this.model(),
            );
        });
    }

    /**
     * Whether the resource list matches the current building and type.
     *
     * Callers check this with the other conditions in one pass. An org reload
     * can make the requests unready after an earlier check passes, and that
     * resets the resources to an idle, empty state.
     */
    private _resourcesReady() {
        return (
            this._requests_ready() &&
            this._resource_params_debounced.value() ===
                this._resource_params() &&
            resourceSettled(this._resources_resource)
        );
    }

    /** Resolve once the given resource has finished loading */
    private _whenSettled(ref: {
        isLoading: Signal<boolean>;
    }): Promise<boolean> {
        return firstValueWhere(
            ref.isLoading,
            (loading) => !loading,
            this._injector,
        );
    }

    /**
     * Load the resource list for the given booking type. `signal` aborts the
     * parking and locker requests. Desk lists share requests between callers,
     * so they do not take it.
     */
    private _loadResourcesForType(
        type: string,
        signal?: AbortSignal,
    ): Promise<BookingAsset[]> {
        switch (type) {
            case 'desk':
                this._loading.set(i18n('BOOKINGS.DESKS_LOADING'));
                return this._finishResourceLoad(
                    this.loadResourceList('desks'),
                    signal,
                );
            case 'parking':
                this._loading.set(i18n('BOOKINGS.PARKING_LOADING'));
                return this._finishResourceLoad(
                    this.loadParkingResources({ signal }),
                    signal,
                );
            case 'locker':
                this._loading.set(i18n('BOOKINGS.LOCKERS_LOADING'));
                return this._finishResourceLoad(
                    this._loadLockerResources({ signal }),
                    signal,
                );
        }
        return Promise.resolve([]);
    }

    /**
     * Set the failed and loading state when a resource load ends. An aborted
     * load leaves the state to the load that replaced it.
     */
    private _finishResourceLoad(
        load: Promise<BookingAsset[]>,
        signal?: AbortSignal,
    ): Promise<BookingAsset[]> {
        return load
            .then((list) => {
                if (!signal?.aborted) this._resources_failed.set(false);
                return list;
            })
            .catch(() => {
                if (!signal?.aborted) this._resources_failed.set(true);
                return [] as BookingAsset[];
            })
            .then((list) => {
                if (!signal?.aborted) this._loading.set('');
                return list;
            });
    }

    private _computeHasAssignedDesk(
        user_email = currentUser()?.email,
    ): Promise<boolean> {
        return hasAssignedDesk(
            this._org,
            user_email,
            this._settings.get('app.desks.use_assets'),
        );
    }

    /**
     * Whether the given user has a resource of `type` reserved (assigned) to
     * them. Only desk/parking/locker support assignment; any other type resolves
     * to `false` so it is never blocked by the reserved-resource restriction.
     */
    private async _computeHasAssignedResource(
        type: BookingType,
        user_email = currentUser()?.email,
    ): Promise<boolean> {
        if (type === 'desk') return this._computeHasAssignedDesk(user_email);
        const email = user_email?.toLowerCase();
        if (!email) return false;
        const resources = await this._loadRawResourcesForType(type).catch(
            () => [] as BookingAsset[],
        );
        return resources.some(
            (resource) => resource.assigned_to?.toLowerCase() === email,
        );
    }

    /**
     * Load the resource list for `type` without the loading-message side effects
     * of `_loadResourcesForType`, so it can be used for background checks (e.g.
     * detecting an assigned resource during submission).
     */
    private _loadRawResourcesForType(
        type: BookingType,
    ): Promise<BookingAsset[]> {
        switch (type) {
            case 'parking':
                return this.loadParkingResources();
            case 'locker':
                return this._loadLockerResources();
        }
        return Promise.resolve([]);
    }

    private async _computeAvailableResources(
        options: BookingFlowOptions,
        resources: BookingAsset[],
        restrictions: Record<string, BookingRuleset[]>,
        raw: Record<string, any>,
    ): Promise<BookingAsset[]> {
        const { all_day, user } = raw;
        let { date, duration } = raw;
        if (all_day) {
            ({ date, duration } = this._allDayTimeRange(date));
        }
        const favourites = this._favourites[options.type]?.() || [];
        const default_zone =
            (this._settings.get('app.use_region')
                ? this._org.region?.id
                : this._org.building?.id) || this._org.organisation.id;
        const zones = options.zones?.length
            ? options.zones.join(',')
            : options.zone_id || default_zone;
        let booked_ids: string[] = [];
        if (!isMock()) {
            // Always exclude resources booked in the first-instance window.
            booked_ids = await this._bookedResourceList(
                {
                    period_start: getUnixTime(date),
                    period_end: getUnixTime(addMinutes(date, duration)),
                    type: options.type,
                    zones,
                },
                resources.length,
            );
            // For recurring desk bookings, also exclude any resource that
            // clashes with a later instance in the series. Union with (not
            // replace) the base booked list so enabling recurrence can only
            // remove availability, never add it back.
            if (
                options.type === 'desk' &&
                raw.recurrence_type &&
                raw.recurrence_type !== 'none'
            ) {
                const recurring_clashes =
                    await this._recurringBookedResourceList(
                        resources,
                        zones,
                        raw,
                    );
                booked_ids = unique([...booked_ids, ...recurring_clashes]);
            }
        }
        this._resource_use = {};
        for (const id of booked_ids) {
            this._resource_use[id] = ' ';
        }
        return resources.filter((asset) => {
            const is_restricted = rulesForResource(
                {
                    date,
                    duration,
                    resource: asset,
                    host: this._bookingRulesHost(user),
                },
                restrictions[asset.zone?.id] ||
                    restrictions[asset.zone?.parent_id] ||
                    restrictions[this._org.building?.id] ||
                    [],
            ).hidden;
            // Check zone filtering
            const zone_filter = options.zones?.length
                ? options.zones.some(
                      (zone_id) =>
                          zone_id === asset.zone?.id ||
                          zone_id === asset.zone?.parent_id,
                  )
                : options.zone_id
                  ? options.zone_id === asset.zone?.id ||
                    options.zone_id === asset.zone?.parent_id
                  : true;
            return (
                !is_restricted &&
                (!options.show_fav || favourites.includes(asset.id)) &&
                (!asset.groups?.length ||
                    asset.groups.some((grp) =>
                        currentUser().groups.includes(grp),
                    )) &&
                asset.bookable !== false &&
                (!options.features ||
                    options.features?.every((_) =>
                        asset.features.includes(_),
                    )) &&
                zone_filter &&
                !booked_ids.includes(asset.id)
            );
        });
    }

    private _bookedResourceList(
        query: {
            period_start: number;
            period_end: number;
            type: BookingType;
            zones: string;
        },
        resource_count?: number,
    ) {
        const key = JSON.stringify({ ...query, resource_count });
        const existing = this._booked_resource_requests.get(key);
        if (existing) return existing;
        // Debounce 300ms and coalesce: rapid distinct queries collapse to a
        // single network call for the latest query; every queued waiter
        // resolves with that result. Identical queries share one promise via
        // the request cache above.
        const request = new Promise<string[]>((resolve, reject) => {
            this._booked_resource_debounce.push({
                query,
                resource_count,
                resolve,
                reject,
            });
            this.timeout('booked-resource', () => {
                const queue = this._booked_resource_debounce;
                this._booked_resource_debounce = [];
                const latest = queue[queue.length - 1];
                bookedResourceList(latest.query, latest.resource_count).then(
                    (result) => queue.forEach((item) => item.resolve(result)),
                    (error) => queue.forEach((item) => item.reject(error)),
                );
            });
        }).finally(() => this._booked_resource_requests.delete(key));
        this._booked_resource_requests.set(key, request);
        return request;
    }

    public resourceUserName(id: string) {
        return this._resource_use[id];
    }

    private get timezone() {
        const use_building_timezone = this.setting('use_building_timezone');
        return use_building_timezone ? this._org.building?.timezone || '' : '';
    }

    /**
     * Reset the form to `booking`, or to an empty booking of `type`.
     * A booking without an `id` takes the configured `default_duration`, so
     * set a different length on the model after this call.
     */
    public newForm(type: BookingType, booking: Booking = new Booking({})) {
        this._resetForm(type, booking, true);
    }

    /**
     * Reset the form to `booking`. Set `start_network` to start the resource,
     * rule and availability loads. When the user is not loaded, the reset
     * waits for the user and keeps the same choice.
     */
    private _resetForm(
        type: BookingType,
        booking: Booking,
        start_network: boolean,
    ) {
        if (!currentUserIsLoaded()) {
            // The form is already rendered and interactive at this point, so
            // anything typed or toggled before the user resolves would be
            // destroyed by the reset below. Capture it on the way back in —
            // as late as possible, so we take the user's final state.
            currentUserLoaded().then(() => {
                this._captureUserEdits();
                this._resetForm(type, booking, start_network);
            });
            return;
        }
        const user_edits = this._userEditsFor(type);
        this._pending_user_edits = null;
        // Never apply an existing booking's edit state to a different type
        // (e.g. editing parking then opening the desk form).
        if (isCrossTypeEdit(booking, type)) booking = new Booking({});
        if (start_network) this._startNetwork();
        this._calendar.loadCalendars();
        if (type !== this._options().type) {
            this._clearStoredForm();
        }
        this.setOptions({ type });
        this._asset_window = untracked(() => {
            const { date, duration } = this._assets.getOptions();
            return assetWindowKey(date, duration);
        });
        const initial_date = booking.date;
        const initial_duration = booking.duration;
        if (!booking.id) {
            (booking as any).all_day = this.setting('all_day_default');
        }
        this.model.set(bookingFormValue(new Booking()));
        this.form().reset();
        this._patch(
            cleanObject(
                {
                    ...booking.extension_data,
                    attachments: bookingAttachments(booking),
                    ...booking,
                    _in_progress:
                        booking.state === 'started' ||
                        booking.state === 'in_progress',
                    // `Booking` has no `user` object, only the flat `user_*`
                    // fields, so the host has to be rebuilt from those. Without
                    // it the form keeps the signed-in user and editing a
                    // delegate booking reassigns the host on save.
                    user: bookingHostUser(booking),
                },
                [null, undefined, ''],
            ),
            { emitEvent: false },
        );
        // A new booking takes the configured default length, not the 60
        // minutes that `Booking` falls back to. Done before the replay, so a
        // length the user chose still wins.
        const default_duration = Number(this.setting('default_duration'));
        if (!booking.id && default_duration > 0) {
            this._patch({
                duration: default_duration,
                date_end: addMinutes(
                    this.model().date,
                    default_duration,
                ).valueOf(),
            });
        }
        // Re-apply the user's own edits over the incoming booking. Done here,
        // before `applyDurationSettings`, so a restored `all_day` still drives
        // the time-sync window; and before `_syncWindowIfUnchanged`, which
        // compares against `initial_date`/`initial_duration` and so leaves a
        // user-changed window alone of its own accord.
        this._replayUserEdits(user_edits);
        // Give an untyped form the flow type, so validators that depend on
        // the type (e.g. parking plate number) run for callers that do not
        // set it themselves.
        this._patch({ booking_type: this._formBookingType() });
        this.applyDurationSettings();
        this._syncAssetOptions();
        const form_change = effect(
            () => {
                this._form_value.set(this.model());
                this._syncAssetOptions();
                this.storeForm();
            },
            { injector: this._injector },
        );
        this.subscription('form_change', {
            unsubscribe: () => form_change.destroy(),
        });
        this._syncWindowIfUnchanged(
            'date',
            initial_date,
            initial_duration,
            booking.date,
            booking.duration,
        );
        this._booking.set(new Booking(booking));
        // A new form clears the options, except a group selection that the
        // user made before this reset.
        this._options.set({
            type: this._options().type,
            ...user_edits?.options,
        });
        // Persist immediately to avoid edit-flow races where the consumer
        // reloads from session before async form change events occur.
        this.storeForm();
        this.timeout('set-resource', async () => {
            const resources = this.model().resources;
            if (!resources?.length) return;
            const item_list = await this.listResources();
            const new_list = resources.map(
                (asset) => item_list.find((_) => _.id == asset.id) || asset,
            );
            this._patch({ resources: new_list });
        });
    }

    constructor() {
        super();
        this.subscription(
            'router.bookings',
            this._router.events.subscribe((booking: Event) => {
                const url =
                    booking instanceof NavigationEnd
                        ? booking.urlAfterRedirects || booking.url
                        : '';
                if (
                    booking instanceof NavigationEnd &&
                    !url.includes('book') &&
                    !BOOKING_TYPES.find((_) => url.includes(_))
                ) {
                    this.clearForm();
                }
            }),
        );
        this._org.waitUntilInitialised().then(() => this.setOptions({}));
        this._form_value.set(this.model());
        // Re-apply duration settings when the settings overrides change
        effect(() => {
            const overrides = this._settings.overrides();
            if (overrides?.length) this.applyDurationSettings();
        });
    }

    /** Push the current building's duration and bookable-hours settings into the time sync. */
    public applyDurationSettings() {
        const handle = this._form_ref.time_sync;
        const period = this.setting('all_day_period');
        handle?.updateOptions({
            min_duration: this.setting('min_duration') ?? 30,
            max_duration: this.setting('max_duration') ?? 0,
            default_duration: this.setting('default_duration') ?? 60,
            custom_duration_options:
                this.setting('custom_duration_options') ?? [],
            bookable_hours: this.setting('bookable_hours') ?? null,
            timezone: this.timezone,
            all_day_start: period?.start,
            all_day_end: period?.end,
        });
    }

    /**
     * Start and end times (ms) of the booking window for a form value.
     * All-day values use the configured all-day period.
     */
    public bookingWindow(value: {
        date?: number;
        duration?: number;
        all_day?: boolean;
    }) {
        if (value.all_day) {
            const { date, date_end } = this._allDayTimeRange(value.date);
            return { start: date, end: date_end };
        }
        return {
            start: value.date,
            end: addMinutes(value.date, value.duration).valueOf(),
        };
    }

    private _allDayTimeRange(date: number) {
        const period = this.setting('all_day_period');
        return getAllDayTimeRange(
            date,
            this.timezone,
            period?.start,
            period?.end,
        );
    }

    /**
     * Re-apply the supplied booking window after async form setup only if no
     * other consumer has already changed it.
     */
    private _syncWindowIfUnchanged(
        timeout_name: string,
        initial_date: number,
        initial_duration: number,
        date: number,
        duration: number,
    ) {
        this.timeout(timeout_name, async () => {
            const window = this.model();
            if (
                window.date !== initial_date ||
                window.duration !== initial_duration
            ) {
                return;
            }
            this._patch({ date, duration });
        });
    }

    public setView(value: BookingFlowView) {
        this.view.set(value);
    }

    public setOptions(value: Partial<BookingFlowOptions>) {
        // Field-level validators (e.g. the parking form's required
        // plate_number) are now declared in the signal-form schema, so there
        // is no stale reactive validator to clear when switching types.
        const current = this._options();
        const next = { ...current, ...value };
        if (bookingOptionsMatch(current, next)) return;
        this._options.set(next);
    }

    public setFeature(feature: string, enable: boolean) {
        if (!feature?.length) return;
        const features = this._options()?.features || [];
        if (enable && !features.includes(feature)) {
            this.setOptions({ features: [...features, feature] });
        }
        if (!enable && features.includes(feature)) {
            this.setOptions({
                features: features.filter((e) => e !== feature),
            });
        }
    }

    public resetForm() {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() => this.resetForm());
            return;
        }
        if (!sessionStorage.getItem(STORAGE_KEYS.booking_form)) {
            return this.newForm(this._options().type);
        }
        const booking = this._booking();
        this.model.set({
            ...bookingFormValue(new Booking()),
            user: currentUser(),
            booked_by: currentUser(),
        });
        this.form().reset();
        this._patch(
            cleanObject(
                {
                    ...(booking || {}),
                    ...(booking?.extension_data || {}),
                    attachments: bookingAttachments(booking),
                    user: bookingHostUser(booking),
                    _in_progress: booking?.state === 'started',
                },
                [null, undefined, ''],
            ),
        );
        this._options.set({ type: this._options().type });
    }

    /**
     * Reset the form and its stored state. This does not start the loads: a
     * flow can clear the form while the user leaves it.
     */
    public clearForm() {
        this._clearStoredForm();
        this._resetForm(this._options().type, new Booking({}), false);
    }

    private _clearStoredForm() {
        sessionStorage.removeItem(STORAGE_KEYS.booking_form);
        sessionStorage.removeItem(STORAGE_KEYS.booking_form_options);
        sessionStorage.removeItem(STORAGE_KEYS.booking_form_filters);
    }

    public storeForm() {
        // The form effect can run where there is no storage, such as after a
        // test environment closes. Nothing to store there.
        if (typeof sessionStorage === 'undefined') return;
        sessionStorage.setItem(
            STORAGE_KEYS.booking_form,
            JSON.stringify({
                ...this._booking(),
                // `cleanObject` mutates its argument in place, so clone the
                // live form value first. Passing `this.model()` directly would
                // strip every empty/`null` key (e.g. `asset_id: ''`) out of the
                // signal-forms model, orphaning the matching `[formField]`
                // bindings (`field() is not a function` / NG01902).
                ...cleanObject({ ...this.model() }, [null, undefined, '']),
            }),
        );
        sessionStorage.setItem(
            STORAGE_KEYS.booking_form_filters,
            JSON.stringify(this._options() || {}),
        );
    }

    public loadForm(expected_type?: BookingType) {
        if (!currentUserIsLoaded()) {
            currentUserLoaded().then(() => this.loadForm(expected_type));
            return;
        }
        // Same hazard as `newForm`, and the one the flows actually hit: the form
        // is rendered from first paint, but every flow calls this only after org
        // data lands, so the reset below arrives on top of whatever the user has
        // already entered. Capture before `form().reset()` clears the dirty
        // flags `_userEditedValues` reads.
        this._captureUserEdits();
        const user_edits = this._userEditsFor(expected_type);
        // Flows call `loadForm(type)` and then `newForm(type)` in the same tick
        // (desk-flow.component.ts, and the locker/parking equivalents). Leave
        // the capture in place so that second reset replays it too, and
        // release it at the end of the tick, where it can no longer reach an
        // unrelated form.
        queueMicrotask(() => (this._pending_user_edits = null));
        this._startNetwork();
        this._calendar.loadCalendars();
        const data = JSON.parse(
            sessionStorage.getItem(STORAGE_KEYS.booking_form) || '{}',
        );
        const booking = new Booking(data);
        // Discard persisted edit state that belongs to a different type
        // (e.g. a parking edit opened in the desk/locker form).
        if (expected_type && isCrossTypeEdit(booking, expected_type)) {
            return this.newForm(expected_type);
        }
        const initial_date = booking.date;
        const initial_duration = booking.duration;
        this.setOptions({
            ...JSON.parse(
                sessionStorage.getItem(STORAGE_KEYS.booking_form_filters) ||
                    '{}',
            ),
        });
        this._booking.set(booking);
        this.model.set({
            ...bookingFormValue(new Booking()),
            user: currentUser(),
            booked_by: currentUser(),
        });
        this.form().reset();
        const booking_data = cleanObject(
            {
                ...data,
                ...(booking || {}),
                ...(booking?.extension_data || {}),
                attachments: bookingAttachments(booking),
                user: bookingHostUser(booking),
                _in_progress: booking?.state === 'started',
            },
            [null, undefined, ''],
        );
        this._patch(booking_data, { emitEvent: false });
        // Re-apply the user's own edits over the loaded booking, before
        // `applyDurationSettings` so a restored `all_day` still drives the
        // time-sync window — same ordering as `newForm`.
        this._replayUserEdits(user_edits);
        // Give an untyped booking the flow type. Otherwise the flow sees a
        // type mismatch and replaces the booking with a new form.
        if (expected_type) {
            this._patch({
                booking_type:
                    knownBookingType(this.model().booking_type) ||
                    expected_type,
            });
        }
        this.applyDurationSettings();
        this._form_value.set(this.model());
        this._syncAssetOptions();
        this.storeForm();
        this._syncWindowIfUnchanged(
            'load-date',
            initial_date,
            initial_duration,
            booking.date,
            booking.duration,
        );
        this.setOptions({
            ...JSON.parse(
                sessionStorage.getItem(STORAGE_KEYS.booking_form_filters) ||
                    '{}',
            ),
        });
    }

    public clearOldState() {
        sessionStorage.removeItem(STORAGE_KEYS.last_booked_booking);
        sessionStorage.removeItem(STORAGE_KEYS.last_booked_count);
        this._loading.set('');
        this.last_success = new Booking();
    }

    public openBookingLinkModal(force = false) {
        this.form().markAsTouched();
        if (!this.form().valid() && !force) return;
        const event = new Booking({
            ...this.booking,
            ...(this.model() as any),
        });
        this._dialog.open(BookingLinkModalComponent, { data: event });
    }

    public async confirmPost() {
        await this.checkQuestions();
        const options = this._options();
        const value = this.model();

        const content = i18n(
            options.group
                ? 'BOOKINGS.CONFIRM_MSG_GROUP'
                : 'BOOKINGS.CONFIRM_MSG',
            {
                type: options.type,
                date:
                    format(value.date, 'dd MMM yyyy') +
                    (value.duration < 12 * 60
                        ? ' at ' + format(value.date, 'h:mm a')
                        : ''),
            },
        );

        const details = await openConfirmModal(
            {
                title: i18n('BOOKINGS.CONFIRM_TITLE', { type: options.type }),
                content,
                icon: { content: 'event_available' },
            },
            this._dialog,
        );
        if (details?.reason !== 'done') throw 'User cancelled';
        details.loading(i18n('BOOKINGS.CONFIRM_LOADING'));
        if (options.group) {
            await this.postFormForGroup().catch((_) => {
                notifyError(this._error_message(_));
                details.close();
                throw _;
            });
        } else
            await this.postForm().catch((_) => {
                notifyError(this._error_message(_));
                details.close();
                throw _;
            });
        details.close();
    }

    public async postForm(ignore_check = false, reset_form = true) {
        if (!this.form) throw 'No form for booking';
        this._prepareFormForPost();
        localStorage.removeItem(STORAGE_KEYS.last_group_booking_ids);
        // Copy, as the steps below change the value. A failed save must leave
        // the form as the user left it, so that they can try again.
        const value = { ...this.model() };
        const effective_timezone = this.timezone || value.timezone;
        const booking = this._booking() || new Booking();
        const all_day_period = value.all_day
            ? this._allDayTimeRange(value.date)
            : {
                  date: value.date,
                  duration: value.duration,
                  date_end: value.date_end,
              };
        const bookable_hours = this.setting('bookable_hours');
        if (
            !isWithinBookableHours(
                value.date,
                bookable_hours,
                effective_timezone,
            )
        ) {
            throw i18n('FORM.BOOKABLE_HOURS_ERROR');
        }
        const host =
            value.user?.email || value.user_email || currentUser()?.email;
        await this._checkBookingAllowed(
            { ...booking, ...value, user_email: host },
            all_day_period,
            effective_timezone,
            ignore_check,
        );
        const payment = await this._takePayment(value, booking, all_day_period);
        const selected_zones = [
            ...(value?.zones || []),
            ...(value.booking_asset?.zones || []),
        ].filter((_) => _);
        value.zones = unique(
            selected_zones.length
                ? selected_zones
                : [...(this._booking()?.zones || [])],
        );
        this._loading.set(i18n('COMMON.SAVING'));
        delete value.booking_asset;
        value.timezone = effective_timezone;
        if (value.all_day) {
            value.date = all_day_period.date;
            value.duration = all_day_period.duration;
            value.date_end = all_day_period.date_end;
        }
        // date/duration/date_end are the source of truth for the booking
        // window. The form model can carry stale booking_start/booking_end
        // (spread in from a Booking when the form was seeded), and the Booking
        // constructor prefers an explicit booking_end. Drop them so the saved
        // booking's window is recomputed from the current date/duration.
        delete (value as any).booking_start;
        delete (value as any).booking_end;
        const q = bookingSaveQuery(value, booking);
        delete value.event_id;
        const zones = unique([
            ...this._saveZones(value.resources || []),
            ...(value.zones || []),
        ]).filter((_) => _);
        this._clampRecurrenceEnd(value);
        const group_members =
            this._options().group && this._options().members?.length
                ? mapGroupMembers(value.booking_type, this._options().members)
                : [];
        const result = await saveBooking(
            new Booking({
                type: this._options().type,
                ...formBookingData(value),
                description:
                    value.booking_type === 'visitor'
                        ? value.description || value.title || value.asset_name
                        : value.asset_name || value.description,
                user_id: value.user?.id ?? value.user_id,
                user_name: value.user?.name || value.user_name,
                user_email: value.user?.email || value.user_email,
                extension_data: buildBookingExtensionData(value, group_members),
                approved:
                    this._settings.get('app.bookings.no_approval') === true &&
                    currentUserCanApprove(),
                zones,
            }).toJSON(),
            q,
        ).catch(async (e) => {
            // Release the payment, as nothing was booked
            if (payment) e = await this._payments.release(payment, e);
            return this._saveFailure(e);
        });
        if (value.assets?.length || booking.extension_data.assets?.length) {
            // A failed request removes the new booking, so release the payment
            await this._saveAssetRequests(result, value, booking, zones).catch(
                async (e) => {
                    throw payment
                        ? await this._payments.release(payment, e)
                        : e;
                },
            );
        }
        if (payment) await this._capturePayment(payment, result);
        this._loading.set('');
        const { booking_type } = value;
        if (reset_form) {
            this.clearForm();
            this._patch({ booking_type });
        }
        this.last_success = result;
        sessionStorage.setItem(
            STORAGE_KEYS.last_booked_booking,
            JSON.stringify(result),
        );
        if (reset_form) this.setView('success');
        return result;
    }

    /**
     * Bring the form up to date for posting, then throw a list of the
     * invalid fields when the form is not valid.
     */
    private _prepareFormForPost() {
        // user/booked_by may have been seeded with the placeholder EMPTY_USER
        // before the signed-in user loaded. Refresh them from the now-loaded
        // current user so bookings are never saved against the empty user.
        if (isEmptyUser(this.model().user)) {
            this._patch({ user: currentUser(), booked_by: currentUser() });
        }
        // For all-day bookings the date/duration window is derived from the
        // all-day period at post time. Apply that clamped window up-front so the
        // form's duration validator sees the real (valid) window rather than a
        // stale duration left over from before the all-day toggle. The time-sync
        // effect does this asynchronously; doing it here keeps posting correct
        // even when the reactive flush has not yet run.
        if (this.model().all_day && this.model().date) {
            const { date, duration, date_end } = this._allDayTimeRange(
                this.model().date,
            );
            this._patch({ date, duration, date_end });
        }
        // Before validation, so type-dependent validators see the real type.
        this._patch({ booking_type: this._formBookingType() });
        if (!this.form().valid()) {
            const invalid_fields = getInvalidSignalFields(
                this.form,
                this.model,
                this._invalid_field_mappings(),
            );
            throw i18n('FORM.INVALID_FIELDS', {
                field_list: invalid_fields.join(', '),
            });
        }
    }

    /**
     * Check that the booking can be saved: resource availability, booking
     * rules and recurring clashes. With `ignore_check` only the
     * assigned-resource restriction applies.
     */
    private async _checkBookingAllowed(
        request: Record<string, any>,
        period: { date: number; duration: number; date_end: number },
        timezone: string,
        ignore_check: boolean,
    ) {
        const type: BookingType = request.booking_type || this._options().type;
        if (ignore_check) {
            await this._checkAssignedResourceRestriction(
                request.user_email,
                type,
            );
            return;
        }
        // Visitor bookings hold the visitor email, not a bookable resource.
        if (type !== 'visitor') {
            await this._checkResourceAvailable(request, type);
        }
        await this._checkResourceRules(
            request.resources,
            period.date,
            period.duration,
            request.user_email,
        );
        await this._checkRecurringClashes(
            { ...request, ...period, timezone },
            type,
        );
    }

    /**
     * Ask the user to pay for a new booking when payments are enabled, and
     * store the payment ID on `value`. Throws when the user cancels, so
     * callers do not report a saved booking. Resolves `null` when the
     * booking has no price. Changes to saved
     * bookings and group bookings are not charged. A group booking saves one
     * booking for each member, and has no combined checkout yet.
     */
    private async _takePayment(
        value: Record<string, any>,
        booking: Booking,
        period: { date: number; duration: number },
    ): Promise<Payment | null> {
        if (booking.id || this._options().group) return null;
        if (!this._payments.can_checkout) return null;
        const resources: BookedResource[] = value.resources?.length
            ? value.resources
            : [{ id: value.asset_id, name: value.asset_name }];
        const result = await this._payments.checkout({
            description: value.asset_name || value.title || '',
            items: bookingLineItems({
                type: value.booking_type || this._options().type,
                date: period.date,
                duration: period.duration,
                resources: resources.map((resource) => ({
                    id: resource?.id,
                    name: resource?.name || resource?.display_name,
                    zone_id: resource?.zone_id || resource?.zone?.id,
                })),
            }),
        });
        if (result.status === 'cancelled') {
            throw i18n('PAYMENTS.PAYMENT_CANCELLED');
        }
        if (result.status === 'free') return null;
        value.extension_data = {
            ...value.extension_data,
            payment_id: result.payment.id,
        };
        return result.payment;
    }

    /** Take the authorized payment and link it to the saved booking */
    private async _capturePayment(payment: Payment, booking: Booking) {
        await this._payments
            .capture(payment, { type: 'booking', id: booking.id })
            .catch((e) =>
                notifyError(
                    i18n('PAYMENTS.CAPTURE_FAILED', {
                        error: errorMessage(e) || e,
                    }),
                ),
            );
    }

    /** Org, region, building and level zones of the first selected resource.
     * Uses the active building when the resource has no known level. */
    private _saveZones(resources: any[]) {
        const zone =
            this._org.levelWithID(resources[0]?.zone_id) || resources[0]?.zone;
        return zone && zone instanceof Object
            ? unique([
                  this._org.organisation?.id,
                  this._org.region?.id,
                  zone.parent_id,
                  zone.id,
              ])
            : [
                  this._org.organisation?.id,
                  this._org.region?.id,
                  this._org.building?.id,
              ];
    }

    /** Limit the end of a recurring booking to the type's available period. */
    private _clampRecurrenceEnd(value: Record<string, any>) {
        if (!value.recurrence_type || value.recurrence_type === 'none') return;
        const type = value.booking_type;
        // Parking uses `parking.*`, the other types use `<type>s.*`
        const available_days =
            this._settings.get(`app.${type}s.available_period`) ||
            this._settings.get(`app.${type}.available_period`) ||
            (type === 'parking' ? 7 : 90);
        const available_period = getUnixTime(
            endOfDay(addDays(Date.now(), available_days)),
        );
        if (!value.recurrence_end || value.recurrence_end > available_period) {
            value.recurrence_end = available_period;
        }
    }

    /** Convert a failed save into the error that `postForm` throws. A
     * permission failure also reverts the saved host change. */
    private async _saveFailure(e: any): Promise<never> {
        this._loading.set('');
        // A failed call throws `CallFailed`. The server can explain the
        // failure in the `error` or the `message` field of the response body.
        const error = e?.error || e;
        const failure = e?.status
            ? {
                  message: this._error_message(await responseErrorMessage(e)),
                  status: e.status,
              }
            : error;
        if (this._isPermissionError(failure)) this._clearSavedHostChange();
        throw failure;
    }

    /**
     * Save the asset requests of a saved booking. The booking record exists
     * by this point, so a new booking is removed again when this fails.
     * Otherwise the user is told the booking failed while the record stays
     * visible in concierge.
     */
    private async _saveAssetRequests(
        result: Booking,
        value: Record<string, any>,
        booking: Booking,
        zones: string[],
    ) {
        const is_new_booking = !booking.id && !value.id;
        try {
            const requests = await validateAssetRequestsForResource(
                { ...result, from_booking: true },
                {
                    date: value.date,
                    duration: value.duration,
                    all_day: value.all_day,
                    host: value.booked_by_email,
                    zones,
                },
                value.assets,
            );
            if (!requests) throw i18n('BOOKINGS.ASSETS_INVALID_ERROR');
            await requests();
        } catch (e) {
            console.error("Couldn't update asset requests", e);
            this._loading.set('');
            if (is_new_booking && result?.id) {
                await removeBooking(result.id).catch((err) =>
                    console.error('Failed to rollback booking', err),
                );
            }
            throw e?.status === 409
                ? i18n('BOOKINGS.ASSETS_CLASH_ERROR')
                : errorMessage(e?.error || e) ||
                      i18n('BOOKINGS.ASSETS_INVALID_ERROR');
        }
    }

    public setting(key: string) {
        return this.settingForType(this._options().type, key);
    }

    /**
     * Resolve a setting for a specific booking type. Prefer this over `setting()`
     * when the relevant type is known (e.g. at submission), since this service is
     * a shared singleton and `setting()` resolves against whichever flow's
     * `_options().type` happens to be active.
     */
    public settingForType(type: string, key: string) {
        return (
            this._settings.get(`app.${type}.${key}`) ??
            this._settings.get(`app.${type}s.${key}`) ??
            this._settings.get(`app.bookings.${key}`)
        );
    }

    /** Whether auto-allocation is enabled for the current booking type */
    public get auto_allocation(): boolean {
        return !!this.setting('auto_allocation');
    }

    /**
     * Auto-allocate a desk from the active building.
     * Prefers desks with tags and homebase matching the user's groups, then
     * picks the level with the most available desks and selects one at random.
     */
    public async autoAllocateDesk(): Promise<void> {
        const available = await this.listAvailableResources();
        if (!available?.length) {
            throw i18n('BOOKINGS.DESK_AVAILABLE_ERROR');
        }
        // Prefer desks whose tags or homebase match the current user's groups
        const selected = pickAutoAllocatedResource(
            preferredAllocationPool(available, currentUser()?.groups || []),
        );
        this._patch({
            resources: [selected],
            asset_id: selected.id,
            asset_name: selected.name || selected.id,
            map_id: selected.map_id || selected.id,
            booking_asset: selected,
            zones: this._assetZones(selected.zone),
        });
    }

    public async postFormForGroup() {
        const { members, group, type } = this._options();
        if (!group) throw i18n('BOOKINGS.GROUP_NOT_SET');
        const rollback_on_group_error =
            this.setting('rollback_group_bookings') === true;
        localStorage.removeItem(STORAGE_KEYS.last_group_booking_errors);
        const member_list = members || [];
        const extra_members = member_list.filter(
            (_) => _.email !== currentUser().email,
        );
        if (extra_members.length <= 0) throw i18n('BOOKINGS.GROUP_NO_MEMBERS');
        const form = this.model() as any;
        const group_members = unique(
            [currentUser(), ...extra_members],
            'email',
        );
        const resources = await this._resolveDeskGroupResources(
            group_members,
            form,
        );
        const unavailable_errors: string[] = [];
        const booking_failures: GroupBookingFailure[] = [];
        const available = await Promise.all(
            group_members.map(async (member, idx) => {
                const resource = resources[idx];
                if (!resource) {
                    const message = i18n('BOOKINGS.GROUP_MEMBER_NO_RESOURCE');
                    unavailable_errors.push(
                        `${member.name || member.email}: ${message}`,
                    );
                    booking_failures.push({
                        email: member.email,
                        name: member.name || member.email,
                        error: message,
                    });
                    return false;
                }
                try {
                    return await this._checkResourceAvailable(
                        {
                            ...form,
                            asset_id: resource.id,
                            user_email: member.email,
                        },
                        type,
                    );
                } catch (error) {
                    const message = this._error_message(error);
                    unavailable_errors.push(
                        `${member.name || member.email}: ${message}`,
                    );
                    booking_failures.push({
                        email: member.email,
                        name: member.name || member.email,
                        asset_id: resource.id,
                        asset_name: resource.name || resource.id,
                        error: message,
                    });
                    return false;
                }
            }),
        );
        const unavailable = group_members.filter((_, idx) => !available[idx]);
        const group_name = groupName();
        const group_error = i18n('BOOKINGS.GROUP_SOME_HAVE_BOOKINGS', {
            members: unavailable.map((_) => _.name || _.email)?.join(', '),
        });
        let user_booking: Booking = null;
        const booking_ids: string[] = [];
        const booking_errors: string[] = [];
        let parent_id = '';
        try {
            if (available.some((_) => _)) {
                const group_booking = await this.createGroupContainerBooking(
                    form,
                    group_name,
                    group_members,
                    type,
                );
                parent_id = group_booking.id;
                if (parent_id) booking_ids.push(parent_id);
            }
            for (let i = 0; i < group_members.length; i++) {
                if (!available[i]) continue;
                const user = group_members[i];
                const asset = resources[i];
                const assets =
                    user.email == currentUser().email ? form.assets : [];
                const zones = unique(
                    [
                        this._org.organisation?.id,
                        this._org.region?.id,
                        asset?.zone?.parent_id,
                        asset?.zone?.id,
                        ...form.zones,
                    ].filter((_) => _),
                );
                this._patch({
                    ...form,
                    assets,
                    parent_id,
                    user: user,
                    user_email: user.email,
                    user_id: user.id,
                    ...this._resourceFormData(asset),
                    group: group_name,
                    zones,
                });
                const bkn = await this.postForm(true, false).catch((error) => {
                    const message = this._error_message(error);
                    const error_message = `${user.name || user.email}: ${message}`;
                    if (rollback_on_group_error) throw error_message;
                    booking_errors.push(error_message);
                    booking_failures.push({
                        email: user.email,
                        name: user.name || user.email,
                        asset_id: asset.id,
                        asset_name: asset.name || asset.id,
                        error: message,
                    });
                    return null;
                });
                if (bkn?.id) booking_ids.push(bkn.id);
                if (
                    bkn?.user_email?.toLowerCase() ===
                    currentUser().email?.toLowerCase()
                )
                    user_booking = bkn;
            }
            if (unavailable.length) {
                const unavailable_error = unavailable_errors.length
                    ? unavailable_errors.join('\n')
                    : group_error;
                if (rollback_on_group_error) {
                    await rollbackGroupBookings(booking_ids);
                    throw unavailable_error;
                }
                notifyWarn(unavailable_error);
            }
            if (booking_errors.length) {
                notifyWarn(booking_errors.join('\n'));
            }
        } catch (error) {
            if (rollback_on_group_error && booking_ids.length) {
                await rollbackGroupBookings(booking_ids);
            }
            throw this._error_message(error);
        }
        if (user_booking) {
            this.last_success = user_booking;
            sessionStorage.setItem(
                STORAGE_KEYS.last_booked_booking,
                JSON.stringify(user_booking),
            );
        }
        if (booking_ids.length > 1) {
            localStorage.setItem(
                STORAGE_KEYS.last_group_booking_ids,
                JSON.stringify(booking_ids),
            );
        }
        if (booking_failures.length) {
            localStorage.setItem(
                STORAGE_KEYS.last_group_booking_errors,
                JSON.stringify(booking_failures),
            );
        }
        this._finishGroupFlow(type);
        return user_booking;
    }

    public async postFormForVisitorGroup() {
        const { members, group } = this._options();
        if (!group) throw i18n('BOOKINGS.GROUP_NOT_SET');
        if (!members?.length) throw i18n('BOOKINGS.GROUP_NO_MEMBERS');
        const rollback_on_group_error =
            this.setting('rollback_group_bookings') === true;
        const form = this.model() as any;
        const group_name = groupName();
        const booking_ids: string[] = [];
        const invited: User[] = [];
        let parent_id = '';
        let first_booking: Booking = null;
        try {
            const group_booking = await this.createGroupContainerBooking(
                form,
                group_name,
                members,
                'visitor',
            );
            parent_id = group_booking.id;
            if (parent_id) booking_ids.push(parent_id);
            for (const visitor of members) {
                if (!visitor.email) continue;
                this._patch(
                    visitorMemberPatch(visitor, form, {
                        id: '',
                        parent_id,
                        group_name,
                        fallback_zones: this._booking()?.zones,
                        org_zones: [
                            this._org.organisation?.id,
                            this._org.region?.id,
                        ],
                    }),
                );
                const bkn = await this.postForm(true, false).catch((error) => {
                    throw `${visitor.name || visitor.email}: ${this._error_message(error)}`;
                });
                if (bkn?.id) booking_ids.push(bkn.id);
                if (bkn?.id) invited.push(visitor);
                if (bkn?.id && !first_booking) first_booking = bkn;
            }
        } catch (error) {
            const rolled_back = rollback_on_group_error && booking_ids.length;
            if (rolled_back) await rollbackGroupBookings(booking_ids);
            // Each member patch clears the visitor list on the form. Restore
            // the visitors without an invite so that a retry invites only them
            const remaining = rolled_back
                ? members
                : members.filter((_) => !invited.includes(_));
            this._patch({ assets: remaining });
            this.setOptions({ members: remaining });
            if (!rolled_back && invited.length) {
                throw i18n('BOOKINGS.VISITOR_GROUP_PARTIAL', {
                    names: invited.map((_) => _.name || _.email).join(', '),
                    error: this._error_message(error),
                });
            }
            throw this._error_message(error);
        }
        this._finishGroupFlow('visitor');
        return first_booking;
    }

    public async loadGroupSiblings(booking: Booking): Promise<Booking[]> {
        if (!booking?.id) return [];
        const stored_booking = this._booking();
        // Form values can contain the new period. Find the group at its stored
        // period so every existing sibling is updated instead of recreated.
        const lookup_booking =
            stored_booking?.id === booking.id ? stored_booking : booking;
        const parent_id = lookup_booking.parent_id || lookup_booking.id;
        // Groups made before group containers existed have no parent link. Every
        // member still carries the same generated group reference
        // (`host@email[yyyy-MM-dd]`) in `extension_data.group`, so match on that
        // too — without it only the opened booking is found, and editing the
        // group leaves the other members behind (removed members survive,
        // retained members get duplicated). The query is already bounded to this
        // booking's exact period, so a same-host/same-day group at another time
        // cannot be pulled in.
        const group_ref = `${lookup_booking.group || ''}`.trim();
        // Older groups again: some only ever shared a generated `grp-*`
        // description.
        const legacy_group = `${lookup_booking.description || ''}`.startsWith(
            'grp-',
        )
            ? lookup_booking.description
            : '';
        const { type } = this._options();
        const list = await queryBookings({
            period_start: getUnixTime(lookup_booking.date),
            period_end: getUnixTime(
                addMinutes(lookup_booking.date, lookup_booking.duration),
            ),
            type,
            include_booked_by: true,
        });
        return list.filter(
            (b) =>
                b.status !== 'cancelled' &&
                (b.id === parent_id ||
                    b.parent_id === parent_id ||
                    (!!group_ref && `${b.group || ''}`.trim() === group_ref) ||
                    (!!legacy_group && b.description === legacy_group)),
        );
    }

    public async loadGroupMembersForBooking(booking: Booking): Promise<User[]> {
        if (!booking?.id) return [];
        const type = this._options().type || booking.booking_type || 'desk';
        const is_visitor = type === 'visitor';
        const sibling_list = await this.loadGroupSiblings(booking);
        if (sibling_list.length) {
            return mapGroupMembersFromBookings(sibling_list, is_visitor);
        }
        return mapGroupMembersFromExtension(
            booking.extension_data?.group_members || [],
            is_visitor,
        );
    }

    /**
     * Set the `group` and `members` options when the user edits a group
     * booking. Does nothing for other bookings. The members are empty when
     * they fail to load, so the save fails. It does not save the booking of
     * the organiser only. Pass `isCancelled` to skip the update when the
     * caller has gone.
     */
    public async restoreGroupMembers(
        booking: Booking,
        isCancelled: () => boolean = () => false,
    ) {
        if (!booking?.id || !isGroupBooking(booking)) return;
        const members = await this.loadGroupMembersForBooking(booking).catch(
            (): User[] => [],
        );
        if (isCancelled()) return;
        this.setOptions({ group: true, members });
    }

    public async editFormForGroup(
        existing_siblings: Booking[],
    ): Promise<Booking> {
        const { members, type } = this._options();
        if (!members?.length) throw i18n('BOOKINGS.GROUP_NO_MEMBERS');
        const form = this.model() as any;
        const base_form = { ...form, id: '' };
        let parent_id = form.parent_id || form.id;
        const group_name = groupName(form.group);
        const is_visitor = type === 'visitor';
        const needs_group_container_parent = is_visitor && !form.parent_id;
        const has_group_container_parent =
            !!form.parent_id &&
            !existing_siblings.some((s) => s.id === form.parent_id);
        const { sibling_map, to_delete } = matchGroupSiblings(
            existing_siblings,
            members,
            is_visitor,
        );
        await this._removeGroupSiblings(to_delete, is_visitor);
        const desk_resources =
            !is_visitor && type === 'desk'
                ? await this._resolveDeskGroupResources(members, form, [
                      ...existing_siblings.filter(
                          (s) => !to_delete.find((item) => item.id === s.id),
                      ),
                  ])
                : [];
        let first_result: Booking = null;
        try {
            if (needs_group_container_parent) {
                const group_booking = await this.createGroupContainerBooking(
                    form,
                    group_name,
                    members,
                    type,
                );
                parent_id = group_booking.id;
            } else if (has_group_container_parent) {
                await this.saveGroupContainerBooking(
                    form,
                    group_name,
                    members,
                    type,
                    parent_id,
                );
            }
            for (let index = 0; index < members.length; index++) {
                const member = members[index];
                if (!member.email) continue;
                const existing = sibling_map[member.email];
                const booking_id = existing?.id || '';
                if (is_visitor) {
                    this._patch(
                        visitorMemberPatch(member, base_form, {
                            id: booking_id,
                            parent_id:
                                booking_id === parent_id ? '' : parent_id,
                            group_name,
                            existing_zones: existing?.zones,
                            fallback_zones: this._booking()?.zones,
                            org_zones: [
                                this._org.organisation?.id,
                                this._org.region?.id,
                            ],
                        }),
                    );
                } else {
                    const asset = desk_resources[index];
                    this._patch({
                        ...base_form,
                        id: booking_id,
                        parent_id: booking_id === parent_id ? '' : parent_id,
                        group: group_name,
                        user: member,
                        user_email: member.email,
                        user_id: member.id,
                        ...(asset ? this._resourceFormData(asset) : {}),
                    });
                }
                const bkn = await this.postForm(true, false);
                if (!first_result) first_result = bkn;
            }
        } catch (error) {
            throw this._error_message(error);
        }
        this._finishGroupFlow(type);
        return first_result;
    }

    /**
     * Remove bookings of members dropped from a group. Removed visitors are
     * also removed from the linked event and marked `removed_from_group`.
     */
    private async _removeGroupSiblings(
        to_delete: Booking[],
        is_visitor: boolean,
    ) {
        // Event attendee updates write the whole event, so remove guests in order.
        for (const booking of to_delete) {
            const event = booking.linked_event;
            const event_id = event?.event_id || event?.id;
            if (is_visitor && event_id) {
                await removeEventGuest(
                    event_id,
                    new GuestUser({ email: booking.asset_id }),
                    {
                        system_id: event.system_id,
                        calendar: event.resource_calendar,
                    },
                );
            }
            if (is_visitor) {
                // Distinguish removed invitees from ordinary cancellations.
                await updateBooking(booking.id, {
                    extension_data: {
                        ...booking.extension_data,
                        removed_from_group: true,
                    },
                });
            }
            try {
                await removeBooking(booking.id);
            } catch (error) {
                if (is_visitor) {
                    await updateBooking(booking.id, {
                        extension_data: {
                            removed_from_group:
                                booking.extension_data?.removed_from_group ??
                                false,
                        },
                    });
                }
                throw error;
            }
        }
    }

    /** Shared success tail for every group flow: reset, retag, show success. */
    private _finishGroupFlow(booking_type: BookingType) {
        this.clearForm();
        this._patch({ booking_type });
        this.setView('success');
    }

    private _resourceFormData(asset: BookingAsset) {
        return {
            resources: asset ? [asset] : [],
            booking_asset: asset || null,
            asset_id: asset?.id,
            asset_name: asset?.name || asset?.id,
            name: asset?.display_name || asset?.name || asset?.id,
            description: asset?.name || asset?.id,
            map_id: asset?.map_id || asset?.id,
            zones: this._assetZones(asset?.zone),
        };
    }

    /** Org, region, building and level zones of a resource on `zone`. */
    private _assetZones(zone?: Zone) {
        return (
            zone
                ? unique([
                      this._org.organisation.id,
                      this._org.region?.id,
                      zone.parent_id,
                      zone.id,
                  ])
                : [this._org.organisation.id, this._org.region?.id]
        ).filter((_) => _);
    }

    private async createGroupContainerBooking(
        form: GroupContainerForm,
        group_name: string,
        members: User[],
        resource_type: BookingType,
    ) {
        return this.saveGroupContainerBooking(
            form,
            group_name,
            members,
            resource_type,
        );
    }

    private async saveGroupContainerBooking(
        form: GroupContainerForm,
        group_name: string,
        members: User[],
        resource_type: BookingType,
        id = '',
    ) {
        const group_members = mapGroupMembers(resource_type, members);
        // The form model carries a stale top-level `group_members` (spread from
        // the source booking's extension_data when the form was created). The
        // Booking constructor copies unknown top-level keys into
        // `extension_data`, so that stale value would clobber the freshly
        // computed `group_members` below. Drop it from the spread.
        const { group_members: _stale_group_members, ...form_data } =
            form as any;
        const zones = unique(
            [
                ...(form.zones || []),
                this._org.organisation.id,
                this._org.region?.id,
            ].filter((_) => _),
        );
        return saveBooking(
            new Booking({
                ...formBookingData(form_data),
                id,
                parent_id: '',
                asset_id: group_name,
                asset_name: 'Group Booking',
                // The opened visitor booking can carry the old attendee list.
                ...(resource_type === 'visitor' ? { attendees: members } : {}),
                booking_type: 'group',
                type: 'group',
                description: form.title || 'Group Booking',
                title: form.title || 'Group Booking',
                user_name: form.user?.name || form.user_name,
                user_email: form.user?.email || form.user_email,
                user_id: form.user?.id || form.user_id,
                approved:
                    this._settings.get('app.bookings.no_approval') === true &&
                    currentUserCanApprove(),
                zones,
                extension_data: {
                    ...formExtensionData(form.extension_data),
                    group: group_name,
                    group_members,
                    group_resource_type: resource_type,
                },
            }).toJSON(),
        ).catch((error) => {
            this._loading.set('');
            throw error;
        });
    }

    private _error_message(error: unknown) {
        return errorMessage(error) || i18n('BOOKINGS.ERROR_GENERIC');
    }

    private _isPermissionError(error: any) {
        const status = error?.status || error?.error?.status;
        if (status === 403) return true;
        const message = this._error_message(error).toLowerCase();
        return /forbidden|permission|authori[sz]ed|not permitted/.test(message);
    }

    private _clearSavedHostChange() {
        const user = currentUser();
        if (!user) return;
        const host_data = {
            user,
            user_id: user.id,
            user_email: user.email,
            user_name: user.name,
        };
        this._patch(host_data, { emitEvent: false });
        const saved_form = JSON.parse(
            sessionStorage.getItem(STORAGE_KEYS.booking_form) || '{}',
        );
        sessionStorage.setItem(
            STORAGE_KEYS.booking_form,
            JSON.stringify({ ...saved_form, ...host_data }),
        );
    }

    private _invalid_field_mappings(): Record<string, string> {
        const resource_label = this._resource_type_label();
        return {
            date: 'Start Time',
            duration: 'Duration',
            asset_id: resource_label,
        };
    }

    /** The form's booking type, or the flow type when the form has none. */
    private _formBookingType(): BookingType {
        return (
            knownBookingType(this.model().booking_type) || this._options().type
        );
    }

    private _resource_type_label(): string {
        switch (this._formBookingType()) {
            case 'desk':
                return 'Desk';
            case 'parking':
                return 'Parking Space';
            case 'locker':
                return 'Locker';
            case 'room':
            case 'group-event':
                return 'Room';
            case 'visitor':
                return 'Visitor';
            default:
                return 'Resource';
        }
    }

    private async checkQuestions() {
        if (this._settings.get('app.desks.ignore_questions') !== false) return;
        const ref = this._dialog.open(DeskQuestionsModalComponent);
        const result = await new Promise<any>((resolve) => {
            const subs: { unsubscribe: () => void }[] = [];
            const finish = (value: unknown) => {
                subs.forEach((s) => s.unsubscribe());
                resolve(value);
            };
            subs.push(
                ref.componentInstance.event.subscribe((event) => {
                    if (event?.reason === 'done') finish(event);
                }),
            );
            subs.push(ref.closed.subscribe((event) => finish(event)));
        });
        if (result?.reason !== 'done') throw 'User cancelled';
        const form = ref.componentInstance.model();
        for (const key in form) {
            if (form[key]) throw 'User failed questionaire';
        }
        ref.close();
    }

    public assignedResourceBooking(type: BookingType) {
        const setting = this.settingForType(type, 'assigned_resource_booking');
        return setting === 'allow' ||
            setting === 'deny' ||
            setting === 'other_only'
            ? setting
            : 'other_only';
    }

    /**
     * Enforce the assigned-resource restriction for any assignable resource type
     * (desk/parking/locker).
     *
     * `other_only` is evaluated here at submission so the form remains available
     * for booking on behalf of others. `deny` blanket-blocks the form in the UI.
     */
    private async _checkAssignedResourceRestriction(
        user_email: string,
        type: BookingType,
    ) {
        const is_self =
            !user_email ||
            user_email.toLowerCase() === currentUser()?.email?.toLowerCase();
        const setting = this.assignedResourceBooking(type);
        if (setting === 'allow') return true;
        if (
            setting === 'deny' &&
            !is_self &&
            (await this._computeHasAssignedResource(type))
        ) {
            throw `You have an assigned ${type} and cannot book another ${type}.`;
        }
        if (await this._computeHasAssignedResource(type, user_email)) {
            throw `${is_self ? 'You have' : 'This user has'} an assigned ${type} and cannot book another ${type}.`;
        }
        return true;
    }

    /** Check if the given resource is available for the selected user to book */
    private async _checkResourceAvailable(
        { id, asset_id, date, duration, all_day, user_email }: Partial<Booking>,
        type: BookingType,
    ) {
        if (!user_email) throw i18n('BOOKINGS.NO_USER');
        if (type === 'group-event') return true;
        await this._checkAssignedResourceRestriction(user_email, type);
        const period = all_day
            ? this._allDayTimeRange(date)
            : { date, date_end: date + duration * 60 * 1000 };
        const bookings = await queryBookings({
            period_start: getUnixTime(period.date),
            period_end: getUnixTime(period.date_end),
            type,
            email: user_email,
            limit: 1000,
        });
        const active_bookings = bookings.filter(
            (_) =>
                _.status !== 'declined' &&
                _.status !== 'cancelled' &&
                _.status !== 'ended' &&
                !_.rejected,
        );
        if (
            active_bookings.find((_) => _.asset_id === asset_id && id !== _.id)
        ) {
            throw i18n(
                asset_id.includes('@')
                    ? 'BOOKINGS.VISITOR_BOOKED'
                    : 'BOOKINGS.RESOURCE_BOOKED',
                { name: asset_id },
            );
        }
        // A permanent allocation is stored as a booking tagged `is_assigned`
        // (see the concierge assignment flows). It always consumes the user's
        // allowance, so booking on top of it double-books them even when the
        // daily limit is higher than one. `allow` opts out of the restriction.
        const is_self =
            user_email.toLowerCase() === currentUser()?.email?.toLowerCase();
        if (
            this.assignedResourceBooking(type) !== 'allow' &&
            active_bookings.some(
                (_) => _.id !== id && _.extension_data?.is_assigned,
            )
        ) {
            throw `${is_self ? 'You have' : 'This user has'} an assigned ${type} and cannot book another ${type}.`;
        }
        const allowed_bookings =
            this._settings.get(`app.bookings.allowed_daily_${type}_count`) ?? 1;
        if (
            allowed_bookings > 0 &&
            active_bookings.filter(
                (_) =>
                    // Staff make bay blockouts in their own name. They are not use.
                    !isParkingBlockout(_) &&
                    _.user_email.toLowerCase() ===
                        (
                            user_email ||
                            currentUser()?.email ||
                            ''
                        ).toLowerCase() &&
                    _.id !== id,
            ).length >= allowed_bookings
        ) {
            const current = user_email === currentUser()?.email;
            throw i18n(
                current
                    ? 'BOOKINGS.CLASH_CURRENT_USER'
                    : 'BOOKINGS.CLASH_OTHER_USER',
                { name: user_email },
            );
        }
        return true;
    }

    private async _checkResourceRules(
        assets: BookingAsset[],
        date: number,
        duration: number,
        host: string,
    ) {
        const user = await this._loadBookingRulesHost(host);
        if (!assets?.length) return true;
        const rules = await this._holdNetwork(async () => {
            await this._whenSettled(this._booking_rules_resource);
            return this.booking_rules();
        });
        const resource_rules = assets
            ?.filter((s) => s?.zone)
            ?.map((space) => {
                const bld = this._org.buildings.find(
                    (b) => space.zone?.parent_id === b.id,
                );
                return rulesForResource(
                    {
                        date,
                        duration,
                        host: new User(user),
                        resource: space,
                    },
                    rules[bld?.id] || [],
                );
            });
        if (!resource_rules.every((_) => !_.hidden)) {
            throw i18n(
                'BOOKINGS.RULES_HIDDEN',
                { type: this._options().type || 'resource' },
                assets.length,
            );
        }
        return true;
    }

    private _useCurrentUserForBookingRules() {
        return (
            this._settings.get(
                'app.bookings.force_current_user_for_booking_rules',
            ) === true || this._settings.get('app.basic_user_search') === false
        );
    }

    private _bookingRulesHost(user?: User) {
        const current_user = currentUser();
        // The form keeps a copy of the current user that can have old groups
        if (
            this._useCurrentUserForBookingRules() ||
            !user ||
            user.email === current_user.email
        ) {
            return current_user;
        }
        return user;
    }

    private async _loadBookingRulesHost(host: string) {
        const current_user = currentUser();
        if (
            this._useCurrentUserForBookingRules() ||
            current_user.email === host
        ) {
            return current_user;
        }
        return users
            .show({ id: host })
            .then(orThrow)
            .catch(() => ({ email: host }));
    }

    /**
     * Check for clashing bookings in a recurring booking series
     * @param booking The booking to check for clashes
     * @param type The booking type
     * @returns true if no clashes or user confirmed to continue
     * @throws Error if first instance clashes or clashes not allowed
     */
    private async _checkRecurringClashes(
        booking: Partial<Booking>,
        type: BookingType,
    ): Promise<boolean> {
        // Only check for recurring bookings
        if (!booking.recurrence_type || booking.recurrence_type === 'none') {
            return true;
        }

        const temp_booking = new Booking({
            ...booking,
            booking_type: type,
        });

        const clashes = (await findBookingClashes(temp_booking, {
            include_clash_time: true,
        })) as BookingClash[];

        if (!clashes?.length) {
            return true;
        }

        // Sort clashes by booking_start to identify first instance
        const sorted_clashes = [...clashes].sort(
            (a, b) => a.booking_start - b.booking_start,
        );

        // Check if first instance clashes (compare with booking start time)
        const booking_start_unix = Math.floor(booking.date / 1000);
        const first_clash = sorted_clashes[0];
        const is_first_instance_clash =
            first_clash.booking_start === booking_start_unix;

        if (is_first_instance_clash) {
            throw i18n('BOOKINGS.FIRST_INSTANCE_CLASH');
        }

        // Check setting for allow_recurring_instance_clashes
        const allow_clashes =
            this.setting('allow_recurring_instance_clashes') ?? true;

        if (!allow_clashes) {
            throw i18n('BOOKINGS.RECURRING_CLASHES_NOT_ALLOWED', {
                count: clashes.length,
            });
        }

        // Show modal to confirm with user
        const result = await openRecurringClashModal(
            { clashes: sorted_clashes },
            this._dialog,
        );

        if (result?.reason !== 'done') {
            throw 'User cancelled';
        }

        return true;
    }

    private async _recurringBookedResourceList(
        resources: BookingAsset[],
        zones: string,
        value: Record<string, any>,
    ): Promise<string[]> {
        const effective_timezone = this.timezone || value.timezone;
        const booking = new Booking({
            ...value,
            booking_type: 'desk',
            zones: [zones],
            asset_ids: resources.map((_) => _.id),
            timezone: effective_timezone,
        });
        const key = JSON.stringify({
            date: booking.date,
            duration: booking.duration,
            timezone: effective_timezone,
            recurrence_type: booking.recurrence_type,
            recurrence_end: booking.recurrence_end,
            zones,
            asset_ids: resources.map((_) => _.id),
        });
        const existing = this._recurring_clash_requests.get(key);
        if (existing) return existing;
        const request = findBookingClashes(booking)
            .then((ids) => ids as string[])
            .catch(() => [] as string[])
            .finally(() => this._recurring_clash_requests.delete(key));
        this._recurring_clash_requests.set(key, request);
        return request;
    }

    /** Load the locker resources for the active building or region */
    private _loadLockerResources(
        options: RequestOptions = {},
    ): Promise<BookingAsset[]> {
        const use_region = this._settings.get('app.use_region');
        const scope_id = use_region
            ? this._org.region?.id
            : this._org.building?.id;
        return loadLockerResources(this._org, scope_id, options) as Promise<
            BookingAsset[]
        >;
    }

    /** Load parking spaces for the active building or region. */
    public loadParkingResources(
        options: RequestOptions = {},
    ): Promise<BookingAsset[]> {
        return loadParkingResources(
            this._org,
            this._settings.get('app.use_region'),
            options,
        );
    }

    /** Load desk resources from the assets API for the active scope. */
    public async loadDeskResources(): Promise<BookingAsset[]> {
        const desks = await loadDeskResources(
            this._org,
            this._settings.get('app.use_region'),
        );
        this._migrateFavouriteDesks(desks);
        return desks;
    }

    /**
     * Favourites saved before desks moved to assets reference the old desk id,
     * which migrated desk assets keep as their `place_id` or map id. Point
     * them at the asset.
     */
    private _migrateFavouriteDesks(desks: BookingAsset[]) {
        const favourites =
            this._settings.get<string[]>(SETTING_KEYS.FAVORITE_DESKS) || [];
        if (!favourites.length) return;
        const updated = unique(
            favourites.map((id) => findDeskByLegacyId(desks, id)?.id || id),
        );
        if (updated.join() === favourites.join()) return;
        this._settings.saveUserSetting(SETTING_KEYS.FAVORITE_DESKS, updated);
    }

    /** Load the resources of the given metadata `type`, e.g. `desks`. */
    public async loadResourceList(type: string): Promise<BookingAsset[]> {
        if (type === 'desks' && this._settings.get('app.desks.use_assets')) {
            return this.loadDeskResources();
        }
        return loadMetadataResources(
            this._org,
            type,
            this._settings.get('app.use_region'),
        );
    }

    /** Find resources near the map element `id`. Kept on the service so tests
     * can stub map lookups. */
    private _getNearbyResources(
        map_url: string,
        id: string,
        resources: BookingAsset[],
        count: number,
        reserved_ids = new Set<string>(),
    ): Promise<BookingAsset[]> {
        return nearbyResources(map_url, id, resources, count, reserved_ids);
    }

    private async _resolveDeskGroupResources(
        group_members: User[],
        form: Partial<Booking> & { map_id?: string },
        existing_siblings: Booking[] = [],
    ): Promise<BookingAsset[]> {
        const available_resources = await this.listAvailableResources();
        const all_resources = await this.listResources();
        const preferred_id = `${form.map_id || form.asset_id || ''}`;
        const existing_map: Record<string, Booking> = {};
        for (const booking of existing_siblings) {
            if (booking.user_email) existing_map[booking.user_email] = booking;
        }
        const selected_resource = findResourceById(
            available_resources,
            preferred_id,
        );
        const preferred_resource =
            selected_resource ||
            (existing_siblings.length
                ? findResourceById(all_resources, preferred_id)
                : null);
        if (!selected_resource && !existing_siblings.length) {
            throw i18n('BOOKINGS.DESK_AVAILABLE_ERROR');
        }
        const anchor_resource =
            preferred_resource ||
            findResourceById(
                all_resources,
                existing_siblings[0]?.asset_id || '',
            );
        const level = this._org.levelWithID([anchor_resource?.zone?.id]);
        if (!level?.map_id) {
            throw i18n('BOOKINGS.GROUP_MAP_UNAVAILABLE');
        }
        const reserved_ids = new Set<string>();
        const resolved = group_members.map((member) => {
            const booking = existing_map[member.email];
            const resource_id =
                member.email === currentUser().email
                    ? preferred_id
                    : booking?.asset_id || '';
            const resource =
                findResourceById(all_resources, resource_id) ||
                findResourceById(available_resources, resource_id);
            if (!resource || resourceReserved(resource, reserved_ids)) {
                return null;
            }
            reserveResource(resource, reserved_ids);
            return resource;
        });
        const missing_count = resolved.filter((_) => !_).length;
        const nearby_resources = missing_count
            ? await this._getNearbyResources(
                  level.map_id,
                  anchor_resource?.map_id ||
                      anchor_resource?.id ||
                      preferred_id,
                  available_resources,
                  missing_count,
                  reserved_ids,
              )
            : [];
        let available = resolved.filter((_) => !!_).length;
        let nearby_index = 0;
        const final_resources = resolved.map((resource) => {
            if (resource) return resource;
            const next_resource = nearby_resources[nearby_index++];
            if (next_resource) available++;
            return next_resource || null;
        });
        if (final_resources.some((_) => !_)) {
            throw i18n(
                'BOOKINGS.GROUP_INSUFFICIENT_RESOURCES',
                {
                    available,
                    members: group_members.length,
                },
                available,
            );
        }
        return final_resources;
    }
}
