import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    Component,
    computed,
    EventEmitter,
    inject,
    Output,
    signal,
} from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { AsyncHandler, DialogEvent } from '@placeos/common';
import {
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { ParkingFleetVehicle } from './parking-state.service';

@Component({
    selector: 'parking-fleet-modal',
    template: `
        <div class="w-md">
            <header
                class="bg-base-200 sticky top-0 z-10 m-2 min-h-12 w-[calc(100%-1rem)] rounded-sm border-none p-2"
            >
                <h2 class="px-2 text-xl font-medium">
                    {{
                        (id()
                            ? 'APP.CONCIERGE.PARKING_FLEET_EDIT'
                            : 'APP.CONCIERGE.PARKING_FLEET_ADD'
                        ) | translate
                    }}
                </h2>
                @if (!loading()) {
                    <button
                        icon
                        ripple
                        appDialogClose
                        [aria-label]="'COMMON.CLOSE' | translate"
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            @if (!loading()) {
                <main class="flex max-h-[65vh] flex-col overflow-auto p-4">
                    <label for="parking-fleet-modal-name">{{
                        'APP.CONCIERGE.PARKING_FLEET' | translate
                    }}</label>
                    <app-form-field>
                        <input
                            id="parking-fleet-modal-name"
                            [formField]="form.name"
                            [placeholder]="
                                'APP.CONCIERGE.PARKING_FLEET' | translate
                            "
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                    <div class="flex items-center space-x-2">
                        <div class="w-1/3 flex-1">
                            <label for="parking-fleet-modal-plate-number">{{
                                'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="parking-fleet-modal-plate-number"
                                    [formField]="form.plate_number"
                                    [placeholder]="
                                        'BOOKINGS.PARKING_PLATE_NUMBER'
                                            | translate
                                    "
                                />
                                <div error>
                                    {{
                                        'APP.CONCIERGE.PARKING_PLATE_REQUIRED'
                                            | translate
                                    }}
                                </div>
                            </app-form-field>
                        </div>
                        <div class="w-1/3 flex-1">
                            <label for="parking-fleet-modal-car-model">{{
                                'APP.CONCIERGE.PARKING_FLEET_MODEL' | translate
                            }}</label>
                            <app-form-field class="w-full">
                                <input
                                    id="parking-fleet-modal-car-model"
                                    [formField]="form.car_model"
                                    [placeholder]="
                                        'APP.CONCIERGE.PARKING_FLEET_MODEL'
                                            | translate
                                    "
                                />
                            </app-form-field>
                        </div>
                    </div>
                    <label for="parking-fleet-modal-car-colour">{{
                        'APP.CONCIERGE.PARKING_CAR_COLOUR' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="parking-fleet-modal-car-colour"
                            [formField]="form.car_colour"
                            [placeholder]="
                                'APP.CONCIERGE.PARKING_CAR_COLOUR' | translate
                            "
                        />
                    </app-form-field>
                    <label for="parking-fleet-modal-notes">{{
                        'FORM.NOTES' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="parking-fleet-modal-notes"
                            [formField]="form.notes"
                            [placeholder]="'FORM.NOTES' | translate"
                        ></textarea>
                    </app-form-field>
                </main>
            } @else {
                <main
                    class="user-y-2 flex flex-col items-center justify-center p-8"
                >
                    <app-spinner diameter="32"></app-spinner>
                    <p>{{ 'APP.CONCIERGE.PARKING_FLEET_SAVE' | translate }}</p>
                </main>
            }
            @if (!loading()) {
                <footer
                    class="border-base-300 flex items-center justify-end space-x-2 border-t px-4 py-2"
                >
                    <button btn ripple class="w-32" (click)="postForm()">
                        {{ 'COMMON.SAVE' | translate }}
                    </button>
                </footer>
            }
        </div>
    `,
    styles: [``],
    imports: [
        IconComponent,
        TranslatePipe,
        SpinnerComponent,
        FormFieldComponent,
        FormField,
        DialogCloseDirective,
    ],
})
export class ParkingFleetModalComponent extends AsyncHandler {
    private _data = inject<ParkingFleetVehicle>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, ParkingFleetModalComponent>>(DialogRef);

    @Output() public readonly event = new EventEmitter<DialogEvent>();
    public readonly loading = signal(false);

    public readonly id = computed(() => this._data?.id || '');

    public readonly model = signal({
        id: '',
        name: '',
        plate_number: '',
        car_model: '',
        car_colour: '',
        notes: '',
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.plate_number);
    });

    constructor() {
        super();
        const data = this._data;
        if (data) {
            this.model.update((m) => ({
                ...m,
                id: data.id ?? m.id,
                name: data.name ?? m.name,
                plate_number: data.plate_number ?? m.plate_number,
                car_model: data.car_model ?? m.car_model,
                car_colour: data.car_colour ?? m.car_colour,
                notes: data.notes ?? m.notes,
            }));
        }
    }

    public postForm() {
        this.form().markAsTouched();
        if (!this.form().valid()) return;
        this.loading.set(true);
        this._dialog_ref.disableClose = true;
        this.event.emit({ reason: 'done', metadata: this.model() });
    }
}
