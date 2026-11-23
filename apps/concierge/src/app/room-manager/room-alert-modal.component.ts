import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import {
    i18n,
    notifyError,
    notifySuccess,
    OrganisationService,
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
import { metadata as metadata_v7, type System } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { showMetadata } from '../metadata';

@Component({
    selector: 'room-alert-modal',
    template: `
        <header
            class="bg-base-200 sticky top-0 z-10 mx-auto my-2 flex h-14 w-[calc(100%-1rem)] items-center justify-between rounded-sm border-none p-2"
        >
            <h2 class="px-2 text-xl font-medium capitalize">
                {{
                    'APP.CONCIERGE.ROOMS_ALERT_HEADER'
                        | translate: { name: room.display_name || room.name }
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
            <main
                class="flex max-h-[65vh] min-w-md flex-col overflow-x-hidden overflow-y-auto p-4"
            >
                <label
                    for="room-alert-modal-status"
                    id="room-alert-modal-status-label"
                    >{{ 'COMMON.STATUS' | translate }}</label
                >
                <app-form-field>
                    <app-select
                        aria-labelledby="room-alert-modal-status-label"
                        [formField]="form.status"
                    >
                        <app-option value="">{{
                            'APP.CONCIERGE.ROOMS_ALERT_TYPE_NONE' | translate
                        }}</app-option>
                        <app-option value="info">{{
                            'APP.CONCIERGE.ROOMS_ALERT_TYPE_INFO' | translate
                        }}</app-option>
                        <app-option value="warn">{{
                            'APP.CONCIERGE.ROOMS_ALERT_TYPE_WARNING' | translate
                        }}</app-option>
                        <app-option value="closed">{{
                            'APP.CONCIERGE.ROOMS_ALERT_TYPE_CLOSED' | translate
                        }}</app-option>
                    </app-select>
                </app-form-field>
                <label for="room-alert-modal-message">{{
                    'APP.CONCIERGE.ROOMS_ALERT_MSG' | translate
                }}</label>
                <app-form-field>
                    <textarea
                        id="room-alert-modal-message"
                        [formField]="form.message"
                    ></textarea>
                </app-form-field>
            </main>
        } @else {
            <div class="flex h-64 w-64 flex-col items-center justify-center">
                <app-spinner diameter="32"></app-spinner>
                <p class="mt-4">
                    {{ 'APP.CONCIERGE.ROOMS_SAVING' | translate }}
                </p>
            </div>
        }
        @if (!loading()) {
            <footer class="border-base-200 flex justify-end border-t p-2">
                <button btn ripple class="w-32" (click)="save()">
                    {{ 'COMMON.SAVE' | translate }}
                </button>
            </footer>
        }
    `,
    styles: [``],
    imports: [
        DialogCloseDirective,
        SpinnerComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormField,
        TranslatePipe,
        IconComponent,
    ],
})
export class RoomAlertModalComponent {
    private _data = inject<{
        room: System;
    }>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, RoomAlertModalComponent>>(DialogRef);
    private _org = inject(OrganisationService);

    public readonly loading = signal(false);
    public readonly room: System = this._data.room;
    public readonly model = signal({
        status: '',
        message: '',
    });
    public readonly form = form(this.model);

    constructor() {
        const alert = (this.room as any).alert || {};
        this.model.update((m) => ({
            ...m,
            status: alert.status ?? m.status,
            message: alert.message ?? m.message,
        }));
    }

    public async save() {
        this.loading.set(true);
        const metadata = await showMetadata(
            this._org.organisation.id,
            'room_alerts',
        ).catch((e) => {
            notifyError(
                i18n('APP.CONCIERGE.ROOMS_ALERT_LOAD_ERROR', {
                    error: e.message || e,
                }),
            );
            this.loading.set(false);
            throw e;
        });
        const alert = this.model();
        if (alert.status === '') {
            delete metadata.details[this.room.id];
        } else {
            metadata.details[this.room.id] = [alert.status, alert.message];
        }
        await metadata_v7
            .update({
                id: this._org.organisation.id,
                body: {
                    name: 'room_alerts',
                    details: metadata.details,
                    editors: metadata.editors || [],
                    description: 'Details for room alerts',
                },
            })
            .then(orThrow)
            .catch((e) => {
                notifyError(
                    i18n('APP.CONCIERGE.ROOMS_ALERT_SAVE_ERROR', {
                        error: e.message || e,
                    }),
                );
                this.loading.set(false);
                throw e;
            });
        notifySuccess(i18n('APP.CONCIERGE.ROOMS_ALERT_SAVE_SUCCESS'));
        this._dialog_ref.close(true);
    }
}
