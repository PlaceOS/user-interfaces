import { Component, computed, inject, input, signal } from '@angular/core';
import { SettingsService } from '@placeos/common';
import { addDays, endOfDay } from 'date-fns';

import { FormsModule } from '@angular/forms';
import { OrganisationService } from '@placeos/common';
import { BuildingPipe } from 'libs/components/src/lib/building.pipe';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { DateFieldComponent } from 'libs/form-fields/src/lib/date-field.component';
import { DurationFieldComponent } from 'libs/form-fields/src/lib/duration-field.component';
import { TimeFieldComponent } from 'libs/form-fields/src/lib/time-field.component';
import { BookingFormService } from '../booking-form.service';

@Component({
    selector: 'parking-space-filters',
    styles: [
        `
            :host {
                display: flex;
                flex-direction: column;
                width: 100%;
                max-width: 100vw;
            }
        `,
    ],
    template: `
        <div
            class="border-base-300 bg-base-100 sticky top-0 z-10 flex items-center border-b px-4 py-4"
        >
            <h3 class="text-xl font-medium">
                {{ 'COMMON.FILTERS' | translate }}
            </h3>
        </div>
        <form class="divide-base-200 relative z-0 w-full divide-y p-2">
            <section details>
                <h2 class="mb-1 text-lg font-medium">
                    {{ 'COMMON.DETAILS' | translate }}
                </h2>
                <div class="flex min-w-32 flex-1 flex-col">
                    <label for="location">
                        {{ 'COMMON.LOCATION' | translate }}
                    </label>
                    @if (use_region() && regions()?.length) {
                        <app-form-field class="w-full">
                            <app-select
                                name="region"
                                [ngModel]="region()"
                                (ngModelChange)="setRegion($event)"
                                [ngModelOptions]="{ standalone: true }"
                                [placeholder]="'COMMON.REGION_ANY' | translate"
                            >
                                @for (reg of regions(); track reg) {
                                    <app-option [value]="reg">
                                        {{ reg.display_name || reg.name }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    }
                    @if (!use_region() && buildings()?.length > 1) {
                        <app-form-field class="w-full">
                            <app-select
                                name="building"
                                [ngModel]="building()"
                                (ngModelChange)="setBuilding($event)"
                                [ngModelOptions]="{ standalone: true }"
                                [placeholder]="
                                    building()?.display_name || building()?.name
                                "
                            >
                                @for (bld of buildings(); track bld) {
                                    <app-option [value]="bld">
                                        {{ bld.display_name || bld.name }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    }
                    @if (!hide_levels()) {
                        <app-form-field class="w-full">
                            <app-select
                                name="location"
                                [ngModel]="options()?.zone_id"
                                (ngModelChange)="
                                    setOptions({ zone_id: $event })
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [placeholder]="'COMMON.LEVEL_ANY' | translate"
                            >
                                @for (lvl of levels(); track lvl) {
                                    <app-option [value]="lvl.id">
                                        <div class="flex flex-col-reverse">
                                            @if (use_region()) {
                                                <div class="text-xs opacity-30">
                                                    {{
                                                        (
                                                            lvl.parent_id
                                                            | building
                                                        )?.display_name
                                                    }}
                                                    <span class="opacity-0">
                                                        -
                                                    </span>
                                                </div>
                                            }
                                            <div>
                                                {{
                                                    lvl.display_name || lvl.name
                                                }}
                                            </div>
                                        </div>
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    }
                </div>

                <!-- Date -->
                <div class="min-w-[256px] flex-1">
                    <label>{{ 'FORM.DATE' | translate }}</label>
                    <a-date-field
                        name="date"
                        [ngModel]="model().date"
                        (ngModelChange)="
                            model.update((m) => ({ ...m, date: $event }))
                        "
                        [ngModelOptions]="{ standalone: true }"
                        [disabled]="form.date().disabled()"
                        [to]="end_date()"
                        [timezone]="timezone()"
                    >
                        {{ 'FORM.DATE_ERROR' | translate }}
                    </a-date-field>
                </div>
                <!-- All Day -->
                @if (allow_all_day() && !form.date().disabled()) {
                    <div class="-mt-2 mb-2 flex justify-end">
                        <label class="flex items-center gap-2">
                            <input
                                type="checkbox"
                                [ngModel]="model().all_day"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        all_day: $event,
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                            />
                            {{ 'COMMON.ALL_DAY' | translate }}
                        </label>
                    </div>
                }
                <!-- Start End -->
                @if (!model().all_day) {
                    <div class="flex items-center space-x-2">
                        <div class="w-1/3 flex-1">
                            <label>{{ 'FORM.TIME_START' | translate }}</label>
                            <a-time-field
                                name="start-time"
                                [ngModel]="model().date"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        date: $event,
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [use_24hr]="use_24hr()"
                                [timezone]="timezone()"
                                [range]="bookable_hours()"
                            ></a-time-field>
                        </div>
                        <div class="w-1/3 flex-1">
                            <label>{{ 'FORM.TIME_END' | translate }}</label>
                            <a-duration-field
                                [ngModel]="model().duration"
                                (ngModelChange)="
                                    model.update((m) => ({
                                        ...m,
                                        duration: $event,
                                    }))
                                "
                                [ngModelOptions]="{ standalone: true }"
                                [time]="model().date"
                                [max]="10 * 60"
                                [min]="60"
                                [step]="60"
                                [use_24hr]="use_24hr()"
                                [timezone]="timezone()"
                                [end_time]="bookable_hours()?.end"
                            >
                            </a-duration-field>
                        </div>
                    </div>
                }
            </section>
            @if (!hide_levels()) {
                <section favs class="space-y-2 pb-4">
                    <h2 class="text-lg font-medium">
                        {{ 'COMMON.FAVOURITES' | translate }}
                    </h2>
                    <div class="flex w-full items-center">
                        <settings-toggle
                            class="w-full"
                            [label]="'COMMON.FAVOURITES_ONLY' | translate"
                            [ngModel]="options()?.show_fav"
                            (ngModelChange)="setOptions({ show_fav: $event })"
                            [ngModelOptions]="{ standalone: true }"
                        ></settings-toggle>
                    </div>
                </section>
            }
            @if (features()?.length && !hide_levels()) {
                <section class="space-y-2" features>
                    <h2 class="text-lg font-medium">
                        {{ 'COMMON.TYPE' | translate }}
                    </h2>
                    @for (feat of features(); track feat) {
                        <div class="flex flex-wrap items-center space-x-2">
                            <div for="feat" class="w-1/2 flex-1">
                                {{ feat }}
                            </div>
                            <input
                                type="checkbox"
                                [attr.aria-label]="feat"
                                [ngModel]="
                                    (options()?.features || []).includes(feat)
                                "
                                (ngModelChange)="setFeature(feat, $event)"
                                [ngModelOptions]="{ standalone: true }"
                            />
                        </div>
                    }
                </section>
            }
        </form>
        @if (can_close()) {
            <div class="border-base-200 w-full border-t px-2 py-2">
                <button
                    btn
                    ripple
                    name="apply-parking-filters"
                    class="w-full"
                    (click)="close()"
                >
                    {{ 'COMMON.APPLY' | translate }}
                </button>
            </div>
        }
    `,
    imports: [
        TranslatePipe,
        SettingsToggleComponent,
        DurationFieldComponent,
        TimeFieldComponent,
        DateFieldComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        BuildingPipe,
    ],
})
export class ParkingFiltersComponent {
    private _state = inject(BookingFormService);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private readonly _use_region = this._settings.signal('use_region', false);

    public readonly hide_levels = input<boolean>(undefined);

    public readonly can_close = signal(false);
    public readonly options = this._state.options;
    public readonly features = this._state.features;
    public readonly buildings = this._org.active_buildings;
    public readonly building = this._org.active_building;
    public readonly form = this._state.form;
    public readonly model = this._state.model;
    public readonly regions = this._org.region_list;
    public readonly region = this._org.active_region;

    public readonly levels = computed(() => {
        const region = this._org.active_region();
        const bld = this._org.active_building();
        const level_list = this._use_region()
            ? this._org.levelsForRegion(region)
            : this._org.levelsForBuilding(bld);
        const viewable_levels = level_list.filter((lvl) =>
            lvl.tags.includes('parking'),
        );
        return viewable_levels.sort(
            (a, b) =>
                a.parent_id.localeCompare(b.parent_id) ||
                (a.display_name || '').localeCompare(b.display_name || ''),
        );
    });

    public readonly setOptions = (o) => this._state.setOptions(o);
    public readonly setFeature = (f, e) => this._state.setFeature(f, e);
    public readonly setLevel = (_l) => {};

    public readonly setBuilding = (bld) => (this._org.building = bld);
    public readonly setRegion = (r) => (this._org.region = r);
    private readonly _parking_bookable_hours = this._settings.signal(
        'parking.bookable_hours',
        null,
    );
    private readonly _booking_bookable_hours = this._settings.signal(
        'bookings.bookable_hours',
        null,
    );
    private readonly _bookable_hours = computed(
        () => this._parking_bookable_hours() || this._booking_bookable_hours(),
    );
    private readonly _parking_allow_all_day = this._settings.signal(
        'parking.allow_all_day',
    );
    private readonly _booking_allow_all_day = this._settings.signal(
        'bookings.allow_all_day',
    );
    // Parking, then bookings, then off. A cached setting signal keeps the
    // default of the first caller when the key is unset, so read the signals
    // only to track changes and use raw values.
    private readonly _allow_all_day = computed(() => {
        this._parking_allow_all_day();
        this._booking_allow_all_day();
        return !!(
            this._settings.get<boolean>('app.parking.allow_all_day') ??
            this._settings.get<boolean>('app.bookings.allow_all_day')
        );
    });
    private readonly _available_period = this._settings.signal(
        'parking.available_period',
        7,
    );
    private readonly _use_24hr = this._settings.signal(
        'use_24_hour_time',
        false,
    );
    // Match the parking forms: the parking key, when set, overrides the
    // bookings key. `get()` reads the settings override signals, so this
    // updates when the building changes. Cached setting signals keep their
    // old value when a key becomes unset, so they are not used here.
    private readonly _use_building_timezone = computed(
        () =>
            !!(
                this._settings.get<boolean>(
                    'app.parking.use_building_timezone',
                ) ??
                this._settings.get<boolean>(
                    'app.bookings.use_building_timezone',
                )
            ),
    );

    public readonly bookable_hours = this._bookable_hours;
    public readonly allow_all_day = this._allow_all_day;

    public readonly end_date = computed(() =>
        endOfDay(addDays(Date.now(), this._available_period())).valueOf(),
    );

    public close() {
        // No-op for inline filters
    }

    public readonly use_24hr = this._use_24hr;
    public readonly use_region = this._use_region;
    public readonly timezone = computed(() =>
        this._use_building_timezone() ? this._org.building.timezone : '',
    );
}
