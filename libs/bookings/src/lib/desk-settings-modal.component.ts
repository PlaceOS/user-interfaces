import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
    OrganisationService,
    SettingsService,
    notifyError,
    notifySuccess,
} from '@placeos/common';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { DeskHeightPresetsComponent } from 'libs/components/src/lib/desk-height-presets.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';

@Component({
    selector: 'desk-settings-modal',
    template: `
        @if (!edit_presets()) {
            <div
                class="bg-base-100 relative w-[20rem] rounded-sm p-4 shadow-sm"
            >
                <div class="text-lg">Desk Height</div>
                <div class="mb-4 text-xs opacity-60">
                    Set your desk height for the best experience
                </div>
                <div class="mt-2 mb-4 flex flex-col">
                    <label>Presets</label>
                    <div class="flex items-center space-x-2 pb-4">
                        <app-form-field class="no-subscript w-1/2 flex-1">
                            <app-select
                                placeholder="No selected preset"
                                [ngModel]="preset()"
                                (ngModelChange)="setPreset($event)"
                            >
                                <app-option value="">None</app-option>
                                <app-option value="standing"
                                    >Standing</app-option
                                >
                                <app-option value="sitting">Seated</app-option>
                            </app-select>
                        </app-form-field>
                        <button
                            aria-label="Edit presets"
                            icon
                            ripple
                            (click)="edit_presets.set(true)"
                            class="bg-secondary text-secondary-content h-12 w-12 rounded-sm"
                        >
                            <icon>edit</icon>
                        </button>
                    </div>
                    <label for="desk-height">Current Height</label>
                    <div class="flex items-center space-x-2">
                        <input
                            id="desk-height"
                            type="range"
                            min="60"
                            max="120"
                            step="0.5"
                            class="flex-1"
                            [ngModel]="height()"
                            (ngModelChange)="updateHeight($event)"
                        />
                        <div class="w-12 text-right text-sm">
                            {{ formatLabel(height()) }}
                        </div>
                    </div>
                </div>
                <button btn ripple (click)="setDeskHeight()" class="w-full">
                    Apply Settings
                </button>
                <button
                    aria-label="Close"
                    icon
                    ripple
                    appDialogClose
                    class="absolute top-2 right-2"
                >
                    <icon>close</icon>
                </button>
            </div>
        } @else {
            <desk-height-presets
                [show_close]="true"
                (close)="edit_presets.set(false)"
            />
        }
    `,
    styles: [],
    imports: [
        IconComponent,
        DialogCloseDirective,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,

        FormsModule,
        DeskHeightPresetsComponent,
    ],
})
export class DeskSettingsModalComponent implements OnInit {
    private _data = inject<{
        id: string;
    }>(DIALOG_DATA);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _dialog_ref =
        inject<DialogRef<unknown, DeskSettingsModalComponent>>(DialogRef);

    public readonly desk_id = this._data.id;
    public readonly edit_presets = signal(false);
    public readonly preset = signal<string | null>(null);
    public readonly height = signal(71);
    private readonly _sitting_height = this._settings.signal(
        'desk_sitting_height',
        71,
        true,
    );
    private readonly _standing_height = this._settings.signal(
        'desk_standing_height',
        102,
        true,
    );

    public ngOnInit() {
        const sitting_height = this._sitting_height();
        const standing_height = this._standing_height();
        if (!sitting_height && !standing_height) {
            this.edit_presets.set(true);
        }
        const last_height = parseInt(
            localStorage.getItem('PLACEOS.last_desk_height'),
            10,
        );
        this.height.set(last_height || sitting_height || 71);
        if (this.height() === sitting_height) {
            this.preset.set('sitting');
        } else if (this.height() === standing_height) {
            this.preset.set('standing');
        }
    }

    public updatePreset(new_height: number) {
        const sitting_height = this._sitting_height() || 71;
        const standing_height = this._standing_height() || 102;
        if (new_height === sitting_height) {
            this.preset.set('sitting');
        } else if (new_height === standing_height) {
            this.preset.set('standing');
        } else {
            this.preset.set(null);
        }
    }

    public updateHeight(new_height: number) {
        this.height.set(new_height);
        this.updatePreset(new_height);
    }

    public setPreset(value: string) {
        this.preset.set(value || null);
        switch (value) {
            case 'standing':
                this.height.set(this._standing_height() || 102);
                break;
            case 'sitting':
                this.height.set(this._sitting_height() || 71);
                break;
            default:
                this.height.set(70);
                break;
        }
    }

    public async setDeskHeight() {
        const mod = this._org.module('desks', 'DeskControl');
        localStorage.setItem('PLACEOS.last_desk_height', `${this.height()}`);
        if (!mod) return this._dialog_ref.close();
        await mod
            .execute('set_desk_height', [this.desk_id, this.height()])
            .catch((_) => {
                notifyError('Error setting desk height.' + _);
                throw _;
            });
        notifySuccess('Successfully set desk height');
        this._dialog_ref.close();
    }

    /** Text of a desk height, e.g. "72.0cm" */
    public formatLabel(value: number) {
        return `${value.toFixed(1)}cm`;
    }
}
