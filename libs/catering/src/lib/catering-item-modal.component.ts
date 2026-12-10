import { CurrencyPipe } from '@angular/common';
import {
    Component,
    EventEmitter,
    Output,
    computed,
    inject,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';

import { CateringItem, DialogEvent } from '@placeos/common';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { OrganisationService } from '@placeos/common';
import {
    AutocompleteComponent,
    AutocompleteTriggerDirective,
} from 'libs/components/src/lib/controls/autocomplete.component';
import { ChipListComponent } from 'libs/components/src/lib/controls/chip-list.component';
import { DialogCloseDirective } from 'libs/components/src/lib/controls/dialog';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SpinnerComponent } from 'libs/components/src/lib/controls/spinner.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { SettingsToggleComponent } from 'libs/components/src/lib/settings-toggle.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { CounterComponent } from 'libs/form-fields/src/lib/counter.component';
import { ImageListFieldComponent } from 'libs/form-fields/src/lib/image-list-field.component';

export interface CateringItemModalData {
    item: CateringItem;
    categories?: string[];
    caterers?: string[];
}

@Component({
    selector: 'catering-item-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (item().id ? 'CATERING.ITEM_EDIT' : 'CATERING.ITEM_NEW')
                        | translate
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
            <form class="max-h-[65vh] max-w-xl overflow-auto px-4">
                <div class="flex w-full items-center space-x-2">
                    @if (form.name) {
                        <div class="flex flex-1 flex-col">
                            <label
                                for="title"
                                [class.error]="
                                    form.name().invalid() &&
                                    form.name().touched()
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
                </div>
                <div class="flex w-full items-center space-x-2">
                    @if (form.category) {
                        <div class="flex flex-1 flex-col">
                            <label
                                for="category"
                                [class.error]="
                                    form.category().invalid() &&
                                    form.category().touched()
                                "
                            >
                                {{ 'COMMON.CATEGORY' | translate
                                }}<span>*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'COMMON.CATEGORY' | translate
                                    "
                                    [formField]="form.category"
                                    [appAutocomplete]="auto"
                                />
                                <div error>
                                    {{ 'COMMON.CATEGORY_REQUIRED' | translate }}
                                </div>
                            </app-form-field>
                        </div>
                    }
                    @if (form.caterer) {
                        <div class="flex flex-1 flex-col">
                            <label for="caterer">
                                {{ 'CATERING.CATERER' | translate
                                }}<span>*</span>:
                            </label>
                            <app-form-field>
                                <input
                                    [placeholder]="
                                        'CATERING.CATERER' | translate
                                    "
                                    [formField]="form.caterer"
                                    [appAutocomplete]="caterer_auto"
                                />
                            </app-form-field>
                        </div>
                    }
                </div>
                <div class="flex space-x-4">
                    @if (form.unit_price) {
                        <div class="flex flex-1 flex-col">
                            <label
                                for="title"
                                [class.error]="
                                    form.unit_price().invalid() &&
                                    form.unit_price().touched()
                                "
                            >
                                {{ 'CATERING.ITEM_PRICE' | translate
                                }}<span>*</span>
                            </label>
                            <a-counter
                                [formField]="form.unit_price"
                                [min]="0"
                                [max]="100000"
                                [step]="10"
                                [render_fn]="renderPrice"
                            ></a-counter>
                        </div>
                    }
                    <div class="flex flex-1 items-center py-4">
                        <settings-toggle
                            class="w-full"
                            [label]="'CATERING.ITEM_POINTS' | translate"
                            [formField]="form.accept_points"
                        >
                        </settings-toggle>
                    </div>
                </div>
                <div class="mb-4 space-y-2">
                    <label class="w-24 min-w-0 flex-1">{{
                        'CATERING.ITEM_DISCOUNT' | translate
                    }}</label>
                    <div class="max-w-[calc(50%-0.5rem)]">
                        <a-counter
                            [formField]="form.discount_cap"
                            [min]="0"
                            [max]="100"
                            [step]="5"
                            [render_fn]="renderPercent"
                        ></a-counter>
                    </div>
                </div>
                @if (form.description) {
                    <div class="flex flex-col">
                        <label for="description">{{
                            'COMMON.DESCRIPTION' | translate
                        }}</label>
                        <app-form-field>
                            <textarea
                                [placeholder]="'COMMON.DESCRIPTION' | translate"
                                [formField]="form.description"
                            ></textarea>
                        </app-form-field>
                    </div>
                }
                @if (form.tags) {
                    <div class="flex flex-col">
                        <label
                            for="tags"
                            [class.error]="
                                form.tags().invalid() && form.tags().touched()
                            "
                        >
                            {{ 'COMMON.TAGS' | translate }}
                        </label>
                        <app-form-field>
                            <app-chip-list
                                inputId="tags"
                                aria-label="Item Tags"
                                placeholder="Item tags e.g. Gluten Free, Vegan etc."
                                [separators]="separators"
                                [formField]="form.tags"
                            />
                        </app-form-field>
                    </div>
                }
                <label>{{ 'CATERING.TAGS' | translate }}</label>
                <div class="-mx-2 flex flex-wrap items-center pb-2" list>
                    <settings-toggle
                        class="min-w-[40%] flex-1 p-2"
                        [label]="'CATERING.TAG_GLUTEN_FREE' | translate"
                        [ngModel]="hasTag('Gluten Free')"
                        (ngModelChange)="
                            $event
                                ? addTag('Gluten Free')
                                : removeTag('Gluten Free')
                        "
                        [ngModelOptions]="{ standalone: true }"
                    >
                    </settings-toggle>
                    <settings-toggle
                        class="min-w-[40%] flex-1 p-2"
                        [label]="'CATERING.TAG_VEGAN' | translate"
                        [ngModel]="hasTag('Vegan')"
                        (ngModelChange)="
                            $event ? addTag('Vegan') : removeTag('Vegan')
                        "
                        [ngModelOptions]="{ standalone: true }"
                    >
                    </settings-toggle>
                    <settings-toggle
                        class="min-w-[40%] flex-1 p-2"
                        [label]="'CATERING.TAG_VEGETARIAN' | translate"
                        [ngModel]="hasTag('Vegetarian')"
                        (ngModelChange)="
                            $event
                                ? addTag('Vegetarian')
                                : removeTag('Vegetarian')
                        "
                        [ngModelOptions]="{ standalone: true }"
                    >
                    </settings-toggle>
                    <settings-toggle
                        class="min-w-[40%] flex-1 p-2"
                        [label]="'CATERING.TAG_DAIRY' | translate"
                        [ngModel]="hasTag('Contains Dairy')"
                        (ngModelChange)="
                            $event
                                ? addTag($any({ value: 'Contains Dairy' }))
                                : removeTag('Contains Dairy')
                        "
                        [ngModelOptions]="{ standalone: true }"
                    >
                    </settings-toggle>
                    <settings-toggle
                        class="w-1/2 min-w-[40%] p-2"
                        [label]="'CATERING.TAG_NUTS' | translate"
                        [ngModel]="hasTag('Contains Nuts')"
                        (ngModelChange)="
                            $event
                                ? addTag($any({ value: 'Contains Nuts' }))
                                : removeTag('Contains Nuts')
                        "
                        [ngModelOptions]="{ standalone: true }"
                    >
                    </settings-toggle>
                </div>
                @if (form.images) {
                    <div class="flex flex-col">
                        <label for="images">{{
                            'COMMON.IMAGES' | translate
                        }}</label>
                        <image-list-field
                            [formField]="form.images"
                        ></image-list-field>
                    </div>
                }
            </form>
        } @else {
            <div class="flex w-64 flex-col items-center space-y-2 p-8">
                <app-spinner diameter="32"></app-spinner>
                <p>{{ 'CATERING.ITEM_SAVING' | translate }}</p>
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
                    [disabled]="!form().dirty() || form().invalid()"
                    (click)="saveChanges()"
                >
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
        <app-autocomplete #auto="appAutocomplete">
            @for (option of categories(); track option) {
                <app-option [value]="option">
                    {{ option }}
                </app-option>
            }
        </app-autocomplete>
        <app-autocomplete #caterer_auto="appAutocomplete">
            @for (option of caterers(); track option) {
                <app-option [value]="option">
                    {{ option }}
                    @if (!option) {
                        <i>{{ 'CATERING.CATERER_EMPTY' | translate }}</i>
                    }
                </app-option>
            }
        </app-autocomplete>
    `,
    imports: [
        IconComponent,
        TranslatePipe,
        AutocompleteComponent,
        AutocompleteTriggerDirective,
        OptionComponent,
        DialogCloseDirective,
        SpinnerComponent,
        FormFieldComponent,
        CounterComponent,
        ImageListFieldComponent,
        SettingsToggleComponent,
        ChipListComponent,
        FormField,
        FormsModule,
    ],
})
export class CateringItemModalComponent {
    private _data = inject<CateringItemModalData>(DIALOG_DATA);
    private _org = inject(OrganisationService);

    /** Emitter for events on the modal */
    @Output() public event = new EventEmitter<DialogEvent>();
    /** Current item details */
    public readonly item = computed(
        () => this._data.item || new CateringItem(),
    );
    /** List of available categories */
    public readonly categories = computed(() => this._data.categories || []);
    /** List of available caterers */
    public readonly caterers = computed(() => this._data.caterers || []);
    /** Form fields for item */
    public readonly model = signal({
        name: this.item().name || '',
        description: this.item().description || '',
        category: this.item().category || '',
        caterer: this.item().caterer || '',
        unit_price: this.item().unit_price,
        tags: this.item().tags || [],
        accept_points: this.item().accept_points || false,
        discount_cap: this.item().discount_cap || 0,
        images: this.item().images || [],
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.category);
        required(p.unit_price);
    });
    /** Whether changes are being saved */
    public readonly loading = signal(false);
    /** Keys that add the typed text as a tag */
    public readonly separators = ['Enter', ',', ' '];

    public readonly tag_list = computed(() => this.model().tags || []);

    public renderPercent(value = 0) {
        return `${value}%`;
    }

    private _currency_pipe = new CurrencyPipe('en');

    public renderPrice = (v) => this._renderPrice(v);

    public _renderPrice(value = 0): string {
        this._org.active_building();
        return (
            this._currency_pipe?.transform(
                value / 100,
                this._org.currency_code,
            ) || String(value)
        );
    }

    public hasTag(tag: string) {
        return this.tag_list().includes(tag);
    }

    /**
     * Add a tag to the list of tags for the item
     * @param tag Text of the tag
     */
    public addTag(tag: string): void {
        const value = tag.trim();
        if (!value) return;
        this.model.update((m) => ({
            ...m,
            tags: [...(m.tags || []), value],
        }));
    }

    /**
     * Remove tag from the list
     * @param existing_tag Tag to remove
     */
    public removeTag(existing_tag: string): void {
        this.model.update((m) => ({
            ...m,
            tags: (m.tags || []).filter((tag) => tag !== existing_tag),
        }));
    }

    public saveChanges() {
        this.loading.set(true);
        this.event.emit({
            reason: 'done',
            metadata: {
                item: new CateringItem({
                    ...this.item(),
                    ...this.model(),
                }),
            },
        });
    }
}
