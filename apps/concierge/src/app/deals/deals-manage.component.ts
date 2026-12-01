import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
    AsyncHandler,
    getInvalidSignalFields,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
} from '@placeos/common';
import { DateFieldComponent } from '@placeos/form-fields';
import { addMonths } from 'date-fns';

import { UploadButtonComponent } from '../ui/app-settings/upload-button.component';
import { DealsService } from './deals.service';

import {
    FormFieldComponent,
    IconComponent,
    SpinnerComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';

@Component({
    selector: `deals-manage`,
    template: `
        @if (!loading()) {
            <div class="bg-base-100 absolute inset-0 overflow-auto">
                <header
                    class="bg-base-200 sticky top-0 z-10 mx-auto my-2 flex w-full max-w-[640px] items-center justify-between rounded-sm border-none px-4 py-2"
                >
                    <h2 class="text-xl font-medium">
                        {{
                            (model().id
                                ? 'APP.CONCIERGE.DEALS_EDIT'
                                : 'APP.CONCIERGE.DEALS_NEW'
                            ) | translate
                        }}
                    </h2>
                    @if (!loading()) {
                        <a
                            icon
                            ripple
                            [routerLink]="['/deals-n-offers']"
                            [attr.aria-label]="'COMMON.CLOSE' | translate"
                        >
                            <icon>close</icon>
                        </a>
                    }
                </header>
                <form
                    class="mx-auto my-2 flex w-160 max-w-full flex-col px-4 pb-16"
                >
                    <label for="deals-manage-name"
                        >{{ 'FORM.NAME' | translate }}
                        <span required>*</span></label
                    >
                    <app-form-field class="w-full">
                        <input
                            id="deals-manage-name"
                            [formField]="form.name"
                            placeholder="Name of the deal or offer"
                        />
                        <div error>Name is required</div>
                    </app-form-field>
                    <label for="deals-manage-type"
                        >{{ 'COMMON.TYPE' | translate }}
                        <span required>*</span></label
                    >
                    <app-form-field class="w-full">
                        <input
                            id="deals-manage-type"
                            [formField]="form.type"
                            placeholder="Type of the deal or offer"
                        />
                        <div error>Type is required</div>
                    </app-form-field>
                    <label for="deals-manage-details">{{
                        'COMMON.DETAILS' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="deals-manage-details"
                            [formField]="form.details"
                            placeholder="Summary of the deal or offer"
                        />
                    </app-form-field>
                    <label for="deals-manage-description">{{
                        'COMMON.DESCRIPTION' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <textarea
                            id="deals-manage-description"
                            [formField]="form.description"
                            placeholder="Description of the deal or offer"
                        ></textarea>
                    </app-form-field>
                    <label for="deals-manage-terms">{{
                        'COMMON.TERMS' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <textarea
                            id="deals-manage-terms"
                            [formField]="form.terms"
                            placeholder="Terms and conditions of the deal or offer"
                        ></textarea>
                    </app-form-field>
                    <label for="deals-manage-code">{{
                        'COMMON.CODE' | translate
                    }}</label>
                    <app-form-field class="w-full">
                        <input
                            id="deals-manage-code"
                            [formField]="form.code"
                            placeholder="Deal/Offer Code"
                        />
                    </app-form-field>
                    <label for="deals-manage-image">{{
                        'COMMON.IMAGE' | translate
                    }}</label>
                    <div class="mb-4 flex items-center space-x-2">
                        <app-form-field class="no-subscript w-full">
                            <input
                                id="deals-manage-image"
                                [formField]="form.image"
                                placeholder="Image URL"
                            />
                        </app-form-field>
                        <upload-button
                            ngModel
                            (ngModelChange)="
                                model.update((m) => ({ ...m, image: $event }))
                            "
                            [ngModelOptions]="{ standalone: true }"
                            [appTooltip]="'Upload Image'"
                        />
                    </div>

                    <label
                        for="deals-manage-expires_at"
                        id="deals-manage-expires_at-label"
                        >{{ 'FORM.EXPIRES_AT' | translate }}</label
                    >
                    <a-date-field
                        role="group"
                        aria-labelledby="deals-manage-expires_at-label"
                        [formField]="form.expires_at"
                    />
                </form>
                @if (!loading()) {
                    <footer
                        class="bg-base-200 fixed bottom-0 left-1/2 z-10 mx-auto my-2 flex w-full max-w-[640px] -translate-x-1/2 items-center justify-end rounded-sm border-none px-4 py-2"
                    >
                        <button btn ripple class="w-32" (click)="save()">
                            {{ 'COMMON.SAVE' | translate }}
                        </button>
                    </footer>
                }
            </div>
        } @else {
            <div
                class="bg-base-100 absolute inset-0 flex flex-col items-center justify-center space-y-4"
            >
                <app-spinner diameter="48"></app-spinner>
                <p>{{ 'APP.CONCIERGE.DEALS_SAVING' | translate }}</p>
            </div>
        }
    `,
    styles: [``],
    imports: [
        FormField,
        FormsModule,
        TranslatePipe,
        SpinnerComponent,
        FormFieldComponent,
        RouterModule,
        IconComponent,
        DateFieldComponent,
        UploadButtonComponent,
        TooltipDirective,
    ],
})
export class DealsManageComponent extends AsyncHandler implements OnInit {
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _org = inject(OrganisationService);
    private _service = inject(DealsService);
    private readonly _params = toSignal(this._route.paramMap, {
        initialValue: this._route.snapshot.paramMap,
    });

    private readonly _ready = signal(false);
    public readonly loading = signal('');
    public readonly model = signal({
        id: '',
        name: '',
        type: '',
        details: '',
        description: '',
        terms: '',
        code: '',
        image: '',
        expires_at: addMonths(Date.now(), 1).valueOf(),
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.type);
    });

    constructor() {
        super();
        effect(() => {
            if (!this._ready()) return;
            const id = this._params().get('id');
            if (id) this._loadDeal(id);
        });
    }

    public async ngOnInit() {
        await this._org.waitUntilInitialised();
        this._ready.set(true);
    }

    public async save() {
        this.form().markAsTouched();
        if (!this.form().valid()) {
            return notifyError(
                i18n('FORM.INVALID_FIELDS', {
                    field_list: getInvalidSignalFields(this.form, this.model),
                }),
            );
        }
        this.loading.set('APP.CONCIERGE.DEALS_SAVING');
        await this._service.saveDeal(this.model()).catch((e) => {
            this.loading.set('');
            notifyError(i18n('APP.CONCIERGE.DEALS_SAVE_ERROR', { error: e }));
            throw e;
        });
        this.loading.set('');
        notifySuccess(i18n('APP.CONCIERGE.DEALS_SAVED'));
        this._router.navigate(['/deals-n-offers']);
    }

    private async _loadDeal(id: string) {
        this.loading.set('APP.CONCIERGE.DEALS_LOAD_EXISTING');
        const deal_list = await this._service.getDeals();
        const deal = deal_list.find((deal) => deal.id === id);
        if (deal) {
            this.model.update((m) => ({
                ...m,
                id: deal.id ?? m.id,
                name: deal.name ?? m.name,
                type: deal.type ?? m.type,
                details: deal.details ?? m.details,
                description: deal.description ?? m.description,
                terms: deal.terms ?? m.terms,
                code: deal.code ?? m.code,
                image: deal.image ?? m.image,
                expires_at: deal.expires_at ?? m.expires_at,
            }));
        } else {
            notifyError(i18n('APP.CONCIERGE.DEALS_NOT_FOUND', { id }));
            this._router.navigate(['/deals-n-offers']);
        }
        this.loading.set('');
    }
}
