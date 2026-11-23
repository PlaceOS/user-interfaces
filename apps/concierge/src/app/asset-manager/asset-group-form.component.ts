import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { generateAssetGroupForm, saveAssetType } from '@placeos/assets';
import {
    AssetCategory,
    AsyncHandler,
    notifyError,
    patchSignalModel,
    unique,
} from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { ImageListFieldComponent } from '@placeos/form-fields';
import { asset_types } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'asset-group-form',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (model().id
                    ? 'APP.CONCIERGE.ASSETS_ITEM_EDIT'
                    : 'APP.CONCIERGE.ASSETS_ITEM_NEW'
                ) | translate
            "
            [close]="
                model().id
                    ? [base_route, 'view', model().id]
                    : [base_route, 'list', 'items']
            "
            [loading]="loading()"
            (confirm)="save()"
        >
            <form>
                <div class="flex flex-col space-y-2">
                    <label for="asset-group-form-name"
                        >{{ 'FORM.NAME' | translate }}<span>*</span></label
                    >
                    <app-form-field>
                        <input
                            id="asset-group-form-name"
                            [placeholder]="'FORM.NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label
                        for="asset-group-form-name-2"
                        id="asset-group-form-name-2-label"
                        >{{ 'COMMON.CATEGORY' | translate
                        }}<span>*</span></label
                    >
                    <app-form-field>
                        <app-select
                            aria-labelledby="asset-group-form-name-2-label"
                            [formField]="form.category_id"
                            [placeholder]="'COMMON.CATEGORY' | translate"
                            (click)="current_category.set(model().category_id)"
                        >
                            @for (category of categories(); track category) {
                                <app-option [value]="category.id">
                                    {{ category.name }}
                                </app-option>
                            }
                            <app-option
                                (click)="newCategory()"
                                class="relative"
                            >
                                <div class="flex items-center space-x-2">
                                    <icon>add</icon>
                                    <p>
                                        {{ 'COMMON.CATEGORY_NEW' | translate }}
                                    </p>
                                </div>
                            </app-option>
                        </app-select>
                        <div error>
                            {{ 'COMMON.CATEGORY_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label for="asset-group-form-brand"
                        >{{ 'APP.CONCIERGE.ASSETS_ITEM_BRAND' | translate
                        }}<span>*</span></label
                    >
                    <app-form-field>
                        <input
                            id="asset-group-form-brand"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_ITEM_BRAND' | translate
                            "
                            [formField]="form.brand"
                        />
                        <div error>
                            {{
                                'APP.CONCIERGE.ASSETS_ITEM_BRAND_REQUIRED'
                                    | translate
                            }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label for="asset-group-form-description">{{
                        'COMMON.DESCRIPTION' | translate
                    }}</label>
                    <app-form-field>
                        <textarea
                            id="asset-group-form-description"
                            placeholder="Description of the product"
                            [formField]="form.description"
                        ></textarea>
                        <div error>
                            {{ 'COMMON.DESCRIPTION_REQUIRED' | translate }}
                        </div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label
                        for="asset-group-form-images"
                        id="asset-group-form-images-label"
                        >{{ 'COMMON.IMAGES' | translate }}</label
                    >
                    <image-list-field
                        role="group"
                        aria-labelledby="asset-group-form-images-label"
                        [formField]="form.images"
                    ></image-list-field>
                </div>
            </form>
        </fullscreen-modal-shell>
    `,
    styles: [``],
    imports: [
        FullscreenModalShellComponent,
        ImageListFieldComponent,
        FormFieldComponent,
        FormField,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
        IconComponent,
    ],
})
export class AssetGroupFormComponent extends AsyncHandler implements OnInit {
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('categories');
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);

    private readonly _form_ref = generateAssetGroupForm();
    public readonly form = this._form_ref.form;
    public readonly model = this._form_ref.model;
    public readonly categories_list = this._state.categories;
    public readonly new_category = signal<AssetCategory | null>(null);
    public readonly categories = computed(() => {
        const list = this.categories_list();
        const item = this.new_category();
        return item ? unique([...list, item], 'id') : list;
    });
    public readonly loading = signal('');
    public readonly current_category = signal('');

    public get base_route() {
        return this._state.base_route;
    }

    public ngOnInit() {
        this.subscription(
            'route.query',
            this._route.queryParamMap.subscribe(async (params) => {
                if (params.get('id')) {
                    this.loading.set('Loading Product Details...');
                    const product = await asset_types
                        .show({ id: params.get('id') })
                        .then(orThrow)
                        .catch(() => null);
                    if (!product) {
                        notifyError('Unable to load product details.');
                        this._router.navigate([this.base_route]);
                        return this.loading.set('');
                    }
                    patchSignalModel(this.model, product);
                    this.loading.set('');
                }
            }),
        );
    }

    public async newCategory() {
        patchSignalModel(this.model, { category_id: this.current_category() });
        const category = await this._state.editCategory();
        if (!category) return;
        this.new_category.set(category);
        patchSignalModel(this.model, { category_id: category.id });
    }

    public async save() {
        if (!this.form().valid()) return;
        this.loading.set('Saving Product...');
        const data = this.model();
        const item = await saveAssetType(data).catch((e) => {
            this.loading.set('');
            notifyError(`Error saving Product: ${e.message}`);
            throw e;
        });
        this.form().reset();
        this.loading.set('');
        this._state.postChange();
        this._router.navigate([this.base_route, 'view', item.id]);
    }
}
