import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
    Component,
    inject,
    OnInit,
    SecurityContext,
    signal,
} from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { DomSanitizer } from '@angular/platform-browser';
import {
    currentUser,
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { FullscreenModalShellComponent } from 'libs/components/src/lib/fullscreen-modal-shell.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { escapeHtml } from './escape-html';
import { ImageListFieldComponent } from './image-list-field.component';
import { RichTextInputComponent } from './rich-text-input.component';

export interface SupportRequestType {
    name: string;
    email: string;
}

@Component({
    selector: 'support-ticket-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="'COMMON.CONTROLS_SUPPORT' | translate"
            [loading]="loading() ? 'true' : ''"
            [confirm_text]="'COMMON.SUBMIT' | translate"
            (confirm)="submit()"
        >
            <form>
                <div class="flex flex-wrap items-center sm:space-x-2">
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.NAME' | translate }}<span>*</span></label
                        >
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
                    <div class="flex flex-1 flex-col">
                        <label
                            >{{ 'FORM.EMAIL' | translate }}<span>*</span></label
                        >
                        <app-form-field>
                            <input
                                type="email"
                                [placeholder]="'FORM.EMAIL' | translate"
                                [formField]="form.email"
                            />
                            <div error>
                                {{ 'FORM.EMAIL_REQUIRED' | translate }}
                            </div>
                        </app-form-field>
                    </div>
                </div>
                <div class="flex flex-col">
                    <label>{{ 'COMMON.LOCATION' | translate }}</label>
                    <app-form-field class="w-full">
                        <app-select
                            [placeholder]="'COMMON.LOCATION' | translate"
                            [formField]="form.location"
                        >
                            @for (bld of buildings(); track bld) {
                                <app-option
                                    [value]="bld.display_name || bld.name"
                                >
                                    {{ bld.display_name || bld.name }}
                                </app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
                @if (support_request_types().length) {
                    <div class="flex flex-col">
                        <label>{{ 'COMMON.SUPPORT_TYPE' | translate }}</label>
                        <app-form-field class="w-full">
                            <app-select
                                [placeholder]="
                                    'COMMON.SUPPORT_TYPE' | translate
                                "
                                [formField]="form.issue_type"
                            >
                                @for (
                                    type of support_request_types();
                                    track type
                                ) {
                                    <app-option [value]="type?.name || type">
                                        {{ type.name || type }}
                                    </app-option>
                                }
                            </app-select>
                        </app-form-field>
                    </div>
                }
                <div class="">
                    <label class="mb-4">
                        {{ 'COMMON.SUPPORT_DESCRIPTION' | translate }}
                        <span>*</span>
                    </label>
                    <rich-text-input
                        [placeholder]="'COMMON.SUPPORT_DESCRIPTION' | translate"
                        [formField]="form.description"
                    ></rich-text-input>
                    @if (desc_error()) {
                        <div error class="my-2 text-xs">
                            {{ 'COMMON.DESCRIPTION_REQUIRED' | translate }}
                        </div>
                    }
                </div>
                @if (allow_images()) {
                    <div class="pt-4">
                        <label class="mb-4">{{
                            'COMMON.IMAGES' | translate
                        }}</label>
                        <image-list-field
                            [formField]="form.images"
                        ></image-list-field>
                    </div>
                }
            </form>
            <div class="mb-2 text-center text-xs italic">
                {{ 'COMMON.SUPPORT_MSG' | translate }}
            </div>
        </fullscreen-modal-shell>
    `,
    styles: [
        `
            app-form-field {
                width: 100%;
            }
        `,
    ],
    imports: [
        CommonModule,
        FormFieldComponent,
        FormField,
        RichTextInputComponent,
        ImageListFieldComponent,
        SelectComponent,
        OptionComponent,
        TranslatePipe,
        FullscreenModalShellComponent,
    ],
})
export class SupportTicketModalComponent implements OnInit {
    private _dialog_ref =
        inject<DialogRef<unknown, SupportTicketModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);
    private _settings = inject(SettingsService);
    private _sanitizer = inject(DomSanitizer);
    private readonly _support_email = this._settings.signal(
        'support_email',
        'support@place.tech',
    );
    private readonly _support_issue_types = this._settings.signal(
        'support_issue_types',
        [],
    );
    private readonly _allow_images = this._settings.signal(
        'allow_support_ticket_images',
        false,
    );

    public readonly loading = signal(false);
    public readonly model = signal({
        name: '',
        email: '',
        location: '',
        description: '',
        issue_type: '',
        images: [] as string[],
    });
    public readonly form = form(this.model, (p) => {
        required(p.name);
        required(p.email);
        email(p.email);
        required(p.description);
    });

    public readonly desc_error = signal(false);

    public readonly support_email = this._support_email;
    public readonly support_request_types = this._support_issue_types;
    public readonly allow_images = this._allow_images;

    public readonly buildings = this._org.building_list;

    public ngOnInit() {
        const user = currentUser();
        if (user) {
            this.model.update((m) => ({
                ...m,
                name: user.name,
                email: user.email,
            }));
        }
        if (this._org.building) {
            this.model.update((m) => ({
                ...m,
                location:
                    this._org.building.display_name || this._org.building.name,
            }));
        }
    }

    public async submit() {
        this.form().markAsTouched();
        this._updateDescError();
        if (!this.form().valid()) return;
        const mod = this._org.module('smtp', 'Mailer');
        if (!mod) return notifyError(i18n('COMMON.SUPPORT_NO_MAILER'));
        this.loading.set(true);
        try {
            const { name, email, location, description, images, issue_type } =
                this.model();
            // Image values are often relative API paths. Email needs full URLs
            const image_urls = images.map(
                (url) => new URL(url, globalThis.location.origin).href,
            );
            // The description comes from the rich text editor. Sanitise it again,
            // as the model can be set without the editor
            const safe_description =
                this._sanitizer.sanitize(SecurityContext.HTML, description) ||
                '';
            const support_email =
                this.support_request_types().find(
                    (type) => type.name === issue_type,
                )?.email || this.support_email();
            const header = i18n('COMMON.SUPPORT_MAIL_HEADER', {
                issue_type: issue_type ? ' - ' + issue_type : '',
            });
            await mod.execute('send_mail', [
                support_email,
                header,
                `${name}\n${email}\n\n${location}\n\n${description.replace(
                    /<[^>]+>/g,
                    '',
                )}\n\n${image_urls.join('\n')}`,
                `<p>${escapeHtml(name)}</p><p>${escapeHtml(email)}</p><p>${escapeHtml(
                    location,
                )}</p><p>${safe_description}</p>${image_urls
                    .map(escapeHtml)
                    .join('<br>')}`,
                [],
                [],
                [],
                [],
                null,
                `${email}`,
            ]);
            this._dialog_ref.close();
            notifySuccess(i18n('COMMON.SUPPORT_SUCCESS'));
        } catch (error) {
            notifyError(
                i18n('COMMON.SUPPORT_FAILED', {
                    error: error?.message || i18n('FORM.ERROR_UNKNOWN'),
                }),
            );
        } finally {
            this.loading.set(false);
        }
    }

    private _updateDescError() {
        this.desc_error.set(
            this.form.description().invalid() &&
                this.form.description().touched(),
        );
    }
}
