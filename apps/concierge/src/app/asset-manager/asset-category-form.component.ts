import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { generateAssetCategoryForm, saveAssetCategory } from '@placeos/assets';
import {
    AssetCategory,
    i18n,
    notifyError,
    patchSignalModel,
} from '@placeos/common';
import {
    DialogCloseDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { AssetManagerStateService } from './asset-manager-state.service';

@Component({
    selector: 'asset-category-form',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 m-2 w-[calc(100%-1rem)] rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium">
                {{
                    (model().id
                        ? 'APP.CONCIERGE.ASSETS_CATEGORY_EDIT'
                        : 'APP.CONCIERGE.ASSETS_CATEGORY_NEW'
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
            <main class="h-1/2 w-[24rem] max-w-[80vw] flex-1 overflow-auto p-2">
                <div class="flex flex-col space-y-2">
                    <label for="asset-category-form-name"
                        >{{ 'FORM.NAME' | translate }}<span>*</span></label
                    >
                    <app-form-field>
                        <input
                            id="asset-category-form-name"
                            [placeholder]="'FORM.NAME' | translate"
                            [formField]="form.name"
                        />
                        <div error>{{ 'FORM.NAME_REQUIRED' | translate }}</div>
                    </app-form-field>
                </div>
                <div class="flex flex-col space-y-2">
                    <label
                        for="asset-category-form-name-2"
                        id="asset-category-form-name-2-label"
                        >{{
                            'APP.CONCIERGE.ASSETS_CATEGORY_PARENT' | translate
                        }}</label
                    >
                    <app-form-field>
                        <app-select
                            aria-labelledby="asset-category-form-name-2-label"
                            [formField]="form.parent_category_id"
                            [placeholder]="
                                'APP.CONCIERGE.ASSETS_CATEGORY_PARENT_EMPTY'
                                    | translate
                            "
                        >
                            @for (category of categories(); track category) {
                                <app-option [value]="category.id">
                                    {{ category.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
            </main>
        } @else {
            <div class="flex flex-col items-center justify-center p-8">
                <app-spinner [diameter]="32"></app-spinner>
                <p class="mt-4">
                    {{ 'APP.CONCIERGE.ASSETS_CATEGORY_SAVING' | translate }}
                </p>
            </div>
        }
        @if (!loading()) {
            <footer
                class="border-base-200 flex justify-end space-x-2 border-t p-2"
            >
                <button btn ripple class="w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `,
    styles: [``],
    imports: [
        IconComponent,
        TranslatePipe,
        DialogCloseDirective,
        FormFieldComponent,
        SpinnerComponent,
        SelectComponent,
        OptionComponent,
        FormField,
    ],
})
export class AssetCategoryFormComponent {
    private _state = inject(AssetManagerStateService);
    private readonly _uses_lists = this._state.use('categories');
    private _dialog_ref = inject<
        DialogRef<unknown, AssetCategoryFormComponent>
    >(DialogRef, { optional: true });
    private _router = inject(Router);

    public readonly loading = signal(false);
    private readonly _form_ref = generateAssetCategoryForm();
    public readonly form = this._form_ref.form;
    public readonly model = this._form_ref.model;
    public readonly categories_list = this._state.categories;
    public readonly categories = computed(() =>
        this.categories_list().filter(
            (_) => _.parent_category_id !== this.model().id,
        ),
    );

    constructor() {
        const _data = inject<{
            category?: AssetCategory;
        }>(DIALOG_DATA, { optional: true });

        if (_data?.category) patchSignalModel(this.model, _data.category);
    }

    public async save() {
        if (!this.form().valid()) return;
        this.loading.set(true);
        if (this._dialog_ref) this._dialog_ref.disableClose = true;
        const data = this.model();
        const item = await saveAssetCategory(data).catch((e) => {
            this.loading.set(false);
            if (this._dialog_ref) this._dialog_ref.disableClose = false;
            notifyError(
                i18n('APP.CONCIERGE.ASSETS_CATEGORY_SAVE_ERROR', {
                    error: e.message,
                }),
            );
            throw e;
        });
        this.form().reset();
        this.loading.set(false);
        if (this._dialog_ref) {
            this._dialog_ref.close(item);
        } else {
            await this._router.navigate(['/book/assets/list/items']);
        }
    }
}
