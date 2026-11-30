import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
    errorMessage,
    i18n,
    notifyError,
    OrganisationService,
} from '@placeos/common';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    PaymentProduct,
    PaymentProductInput,
    PaymentResourceType,
    PaymentsService,
    PaymentUnit,
    toMajorUnits,
    toMinorUnits,
    unitKey,
} from '@placeos/payments';

/** Resource types that a product can price. Catering uses the menu prices */
export const PRODUCT_RESOURCE_TYPES: PaymentResourceType[] = [
    'room',
    'desk',
    'parking',
    'locker',
    'asset',
    'service',
];

const UNITS: PaymentUnit[] = ['booking', 'hour', 'day', 'item'];

/** Make or change a product. Closes with the saved product */
@Component({
    selector: 'product-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 flex h-14 w-[calc(100%-1rem)] min-w-[20rem] items-center rounded-sm p-2"
        >
            <h2 appDialogTitle class="flex-1 px-2 text-xl font-medium">
                {{
                    (product ? 'PAYMENTS.EDIT_PRODUCT' : 'PAYMENTS.NEW_PRODUCT')
                        | translate
                }}
            </h2>
            <button
                icon
                ripple
                appDialogClose
                [attr.aria-label]="'COMMON.CLOSE' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        @if (saving()) {
            <main
                class="flex h-48 w-lg max-w-[85vw] items-center justify-center"
            >
                <app-spinner diameter="32"></app-spinner>
            </main>
        } @else {
            <main class="w-lg max-w-[85vw] space-y-1 p-4">
                <label for="product-modal-name">{{
                    'FORM.NAME' | translate
                }}</label>
                <app-form-field class="w-full">
                    <input
                        id="product-modal-name"
                        required
                        name="name"
                        [(ngModel)]="name"
                    />
                </app-form-field>
                <label for="product-modal-description">{{
                    'COMMON.DESCRIPTION' | translate
                }}</label>
                <app-form-field class="w-full">
                    <textarea
                        id="product-modal-description"
                        rows="2"
                        [(ngModel)]="description"
                    ></textarea>
                </app-form-field>
                <div class="flex gap-2">
                    <div class="flex-1">
                        <label id="product-modal-resource-type-label">{{
                            'PAYMENTS.RESOURCE_TYPE' | translate
                        }}</label>
                        <app-form-field class="w-full">
                            <app-select
                                name="resource-type"
                                aria-labelledby="product-modal-resource-type-label"
                                [(ngModel)]="resource_type"
                            >
                                @for (type of resource_types; track type) {
                                    <app-option [value]="type">{{
                                        type_key(type) | translate
                                    }}</app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                    <div class="w-32">
                        <label for="product-modal-price">{{
                            'PAYMENTS.PRICE' | translate
                        }}</label>
                        <app-form-field class="w-full">
                            <span prefix>{{ currency }}&nbsp;</span>
                            <input
                                id="product-modal-price"
                                required
                                name="price"
                                type="number"
                                min="0"
                                [(ngModel)]="price"
                            />
                        </app-form-field>
                    </div>
                    <div class="w-36">
                        <label id="product-modal-unit-label">{{
                            'PAYMENTS.UNIT' | translate
                        }}</label>
                        <app-form-field class="w-full">
                            <app-select
                                name="unit"
                                aria-labelledby="product-modal-unit-label"
                                [(ngModel)]="unit"
                            >
                                @for (item of units; track item) {
                                    <app-option [value]="item">{{
                                        unit_key(item) | translate
                                    }}</app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                </div>
                <label id="product-modal-zones-label">{{
                    'PAYMENTS.ZONES' | translate
                }}</label>
                <app-form-field class="w-full">
                    <app-select
                        multiple
                        aria-labelledby="product-modal-zones-label"
                        [(ngModel)]="zone_ids"
                    >
                        @for (zone of zones(); track zone.id) {
                            <app-option [value]="zone.id">{{
                                zone.name
                            }}</app-option>
                        }
                    </app-select>
                    <div hint>{{ 'PAYMENTS.ZONES_HINT' | translate }}</div>
                </app-form-field>
                <label for="product-modal-resource-ids">{{
                    'PAYMENTS.RESOURCE_IDS' | translate
                }}</label>
                <app-form-field class="w-full">
                    <input
                        id="product-modal-resource-ids"
                        [(ngModel)]="resource_ids"
                    />
                    <div hint>
                        {{ 'PAYMENTS.RESOURCE_IDS_HINT' | translate }}
                    </div>
                </app-form-field>
                <label class="flex items-center gap-2">
                    <input type="checkbox" [(ngModel)]="active" />
                    {{ 'PAYMENTS.ACTIVE' | translate }}
                </label>
            </main>
            <footer
                class="bg-base-200 sticky bottom-0 m-2 flex gap-2 rounded-sm p-2"
            >
                <button
                    btn
                    ripple
                    class="inverse bg-base-100 flex-1"
                    appDialogClose
                >
                    {{ 'COMMON.CANCEL' | translate }}
                </button>
                <button
                    btn
                    ripple
                    name="save-product"
                    class="flex-1"
                    [disabled]="!valid()"
                    (click)="save()"
                >
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `,
    imports: [
        FormsModule,
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        FormFieldComponent,
        SpinnerComponent,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
    ],
})
export class ProductModalComponent {
    private _payments = inject(PaymentsService);
    private _org = inject(OrganisationService);
    private _ref = inject(DialogRef<PaymentProduct, ProductModalComponent>);

    public readonly product = inject<PaymentProduct | null>(DIALOG_DATA, {
        optional: true,
    });
    public readonly currency =
        this.product?.currency || this._payments.currency();
    public readonly resource_types = PRODUCT_RESOURCE_TYPES;
    public readonly units = UNITS;
    public readonly unit_key = unitKey;
    public readonly type_key = (type: string) =>
        `PAYMENTS.TYPE_${type.toUpperCase()}`;

    public readonly name = signal(this.product?.name || '');
    public readonly description = signal(this.product?.description || '');
    public readonly resource_type = signal<PaymentResourceType>(
        this.product?.resource_type || 'room',
    );
    public readonly unit = signal<PaymentUnit>(this.product?.unit || 'hour');
    /** Price in the major unit, e.g. dollars */
    public readonly price = signal<number | null>(
        this.product
            ? toMajorUnits(this.product.unit_amount, this.currency)
            : null,
    );
    public readonly zone_ids = signal<string[]>(this.product?.zone_ids || []);
    /** Comma separated list of resource IDs */
    public readonly resource_ids = signal(
        (this.product?.resource_ids || []).join(', '),
    );
    public readonly active = signal(this.product?.active ?? true);
    public readonly saving = signal(false);

    /** Buildings and levels that a product can apply to */
    public readonly zones = computed(() => [
        ...this._org.buildings.map((_) => ({
            id: _.id,
            name: _.display_name || _.name,
        })),
        ...this._org.levels.map((_) => ({
            id: _.id,
            name: `${this._org.buildings.find((b) => b.id === _.parent_id)?.name || ''} – ${_.display_name || _.name}`,
        })),
    ]);

    public readonly valid = computed(() => {
        const price = this.price();
        return !!this.name().trim() && price !== null && price >= 0;
    });

    public async save() {
        if (!this.valid()) return;
        const input: PaymentProductInput = {
            id: this.product?.id,
            name: this.name().trim(),
            description: this.description().trim(),
            active: this.active(),
            resource_type: this.resource_type(),
            resource_ids: this.resource_ids()
                .split(',')
                .map((_) => _.trim())
                .filter((_) => !!_),
            zone_ids: this.zone_ids(),
            unit: this.unit(),
            unit_amount: toMinorUnits(this.price() || 0, this.currency),
            currency: this.currency,
        };
        this.saving.set(true);
        this._ref.disableClose = true;
        try {
            this._ref.close(await this._payments.call('save_product', input));
        } catch (e) {
            notifyError(errorMessage(e) || i18n('PAYMENTS.ACTION_FAILED'));
            this.saving.set(false);
            this._ref.disableClose = false;
        }
    }
}
