import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    firstTruthyValueFrom,
    i18n,
    notifySuccess,
    SettingsService,
} from '@placeos/common';
import { FormFieldComponent } from './controls/form-field.component';
import { CustomTooltipData } from './custom-tooltip.component';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'user-parking-tooltip',
    template: `
        <div
            class="border-base-300 bg-base-100 min-w-[20rem] space-y-2 rounded-md border p-2"
        >
            <h3 class="border-base-300 border-b text-lg font-medium">
                {{ 'COMMON.CONTROLS_PARKING' | translate }}
            </h3>
            <div class="flex flex-col">
                <label for="user-parking-plate-number">{{
                    'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                }}</label>
                <app-form-field class="no-subscript">
                    <input
                        id="user-parking-plate-number"
                        [(ngModel)]="plate_number"
                        [placeholder]="
                            'BOOKINGS.PARKING_PLATE_NUMBER' | translate
                        "
                    />
                </app-form-field>
            </div>
            <button btn ripple class="w-full" (click)="save()">
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </div>
    `,
    styles: [``],
    imports: [FormFieldComponent, TranslatePipe, FormsModule],
})
export class UserParkingTooltipComponent implements OnInit {
    private _settings = inject(SettingsService);
    private _tooltip = inject(CustomTooltipData, { optional: true });

    public readonly plate_number = signal('');

    public async ngOnInit() {
        await firstTruthyValueFrom(this._settings.initialised);
        this.plate_number.set(this._settings.get('plate_number') || '');
    }

    public save() {
        // An empty value clears the saved plate number
        this._settings.saveUserSetting('plate_number', this.plate_number());
        notifySuccess(i18n('COMMON.PARKING_SETTINGS_SAVE'));
        this._tooltip?.close();
    }
}
