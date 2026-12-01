import {
    Component,
    EventEmitter,
    Output,
    computed,
    inject,
    signal,
} from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { CateringItem, DialogEvent, randomInt } from '@placeos/common';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { CateringOption } from './catering.interfaces';

export interface CateringItemOptionModalData {
    parent: CateringItem;
    option: CateringOption;
    types: string[];
}

@Component({
    selector: 'catering-option-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (option().id
                        ? 'CATERING.ITEM_OPTION_EDIT'
                        : 'CATERING.ITEM_OPTION_NEW'
                    ) | translate
                }}
            </h2>
            @if (!loading()) {
                <button
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    icon
                    ripple
                    appDialogClose
                >
                    <icon>close</icon>
                </button>
            }
        </header>
        @if (!loading()) {
            <form class="max-h-[65vh] w-md overflow-auto px-4">
                @if (form.name) {
                    <div class="flex flex-col">
                        <label
                            for="title"
                            [class.error]="
                                form.name().invalid() && form.name().touched()
                            "
                        >
                            {{ 'FORM.NAME' | translate }}<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="'FORM.NAME' | translate"
                                [formField]="form.name"
                            />
                            <div error>
                                {{ 'FORM.NAME_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                }
                @if (form.group) {
                    <div class="flex flex-col">
                        <label
                            for="group"
                            [class.error]="
                                form.group().invalid() && form.group().touched()
                            "
                        >
                            {{ 'COMMON.TYPE' | translate }}<span>*</span>:
                        </label>
                        <app-form-field>
                            <input
                                [placeholder]="
                                    'CATERING.ITEM_OPTION_TYPE_PLACEHOLDER'
                                        | translate
                                "
                                [formField]="form.group"
                                [appAutocomplete]="auto"
                            />
                            <div error>
                                {{
                                    'CATERING.ITEM_OPTION_TYPE_REQUIRED'
                                        | translate
                                }}
                            </div>
                        </app-form-field>
                    </div>
                }
                @if (form.multiple) {
                    <div class="mb-4 flex flex-col">
                        <settings-toggle
                            [label]="
                                'CATERING.ITEM_OPTION_SELECT_MULTIPLE'
                                    | translate
                            "
                            [formField]="form.multiple"
                        >
                        </settings-toggle>
                    </div>
                }
                @if (form.unit_price) {
                    <div class="flex flex-col">
                        <label for="title">{{
                            'CATERING.ITEM_PRICE' | translate
                        }}</label>
                        <app-form-field>
                            <input
                                type="number"
                                [placeholder]="
                                    'CATERING.ITEM_PRICE' | translate
                                "
                                [formField]="form.unit_price"
                            />
                        </app-form-field>
                    </div>
                }
            </form>
        } @else {
            <div loading class="flex w-64 flex-col items-center space-y-2 p-8">
                <app-spinner diameter="32"></app-spinner>
                <p>{{ 'CATREING.ITEM_OPTION_SAVING' | translate }}</p>
            </div>
        }
        @if (!loading()) {
            <footer
                class="border-base-200 flex items-center justify-end border-t border-solid px-4 py-2"
            >
                <button
                    btn
                    ripple
                    class="w-32"
                    [disabled]="!form().dirty()"
                    (click)="saveChanges()"
                >
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
        <app-autocomplete #auto="appAutocomplete">
            @for (option of types(); track option) {
                <app-option [value]="option">
                    {{ option }}
                </app-option>
            }
        </app-autocomplete>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        SpinnerComponent,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        FormFieldComponent,
        SettingsToggleComponent,
        DialogCloseDirective,
        IconComponent,
        FormField,
    ],
})
export class CateringItemOptionModalComponent {
    private _data = inject<CateringItemOptionModalData>(DIALOG_DATA);

    /** Emitter for events on the modal */
    @Output() public event = new EventEmitter<DialogEvent>();
    /** Current item details */
    public readonly option = computed(() => this._data.option);
    /** List of available categories */
    public readonly types = computed(() => this._data.types || []);
    /** Form fields for item */
    public readonly model = signal({
        name: this.option().name || '',
        group: this.option().group || '',
        unit_price: this.option().unit_price,
        multiple: !!this.option().multiple,
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.group);
    });
    /** Whether changes are being saved */
    public readonly loading = signal(false);

    public saveChanges() {
        this.loading.set(true);
        const new_option = {
            ...this.option(),
            id: this.option().id || `option-${randomInt(9999_9999)}`,
            ...this.model(),
        } as CateringOption;
        this.event.emit({
            reason: 'done',
            metadata: {
                item: new CateringItem({
                    ...this._data.parent,
                    options: this._data.parent.options
                        .filter((i) => i.id !== new_option.id)
                        .concat([new_option]),
                }),
            },
        });
    }
}
