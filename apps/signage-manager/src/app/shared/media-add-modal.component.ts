import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { i18n, notifyError } from '@placeos/common';
import {
    FormFieldComponent,
    FullscreenModalShellComponent,
    OptionComponent,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { type SignagePlugin } from '@placeos/ts-client';
import { SignageMediaService } from '../media/signage-media.service';
import { SignagePluginService } from '../signage-plugin.service';
import { normaliseWebPageUrl } from '../signage-url.util';

export interface MediaAddModalData {
    mode: 'plugin' | 'link';
}

@Component({
    selector: 'media-add-modal',
    template: `
        <fullscreen-modal-shell
            [heading]="
                (mode === 'plugin'
                    ? 'SIGNAGE_MANAGER.ADD_PLUGIN'
                    : 'SIGNAGE_MANAGER.ADD_FROM_LINK'
                ) | translate
            "
            [confirm_text]="'COMMON.ADD' | translate"
            [confirm_disabled]="!can_add()"
            (confirm)="add()"
        >
            @if (mode === 'link') {
                <label for="media-url">{{ 'COMMON.URL' | translate }}</label>
                <app-form-field class="w-full">
                    <input
                        id="media-url"
                        [placeholder]="'COMMON.URL' | translate"
                        [(ngModel)]="link"
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.MEDIA_URL_ARIA' | translate
                        "
                    />
                </app-form-field>
            } @else if (available_plugins().length) {
                <label for="plugin">{{
                    'SIGNAGE_MANAGER.SELECT_PLUGIN' | translate
                }}</label>
                <app-form-field class="w-full">
                    <app-select
                        id="plugin"
                        [(ngModel)]="selected_plugin"
                        [placeholder]="
                            'SIGNAGE_MANAGER.SELECT_PLUGIN' | translate
                        "
                        [aria-label]="
                            'SIGNAGE_MANAGER.SELECT_PLUGIN_ARIA' | translate
                        "
                    >
                        @for (plugin of available_plugins(); track plugin.id) {
                            <app-option [value]="plugin">
                                {{ plugin.name }}
                            </app-option>
                        }
                    </app-select>
                </app-form-field>
            } @else {
                <p class="text-base-content/60 m-0 text-sm">
                    {{ 'SIGNAGE_MANAGER.NO_PLUGINS' | translate }}
                </p>
            }
        </fullscreen-modal-shell>
    `,
    imports: [
        FormsModule,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FullscreenModalShellComponent,
        TranslatePipe,
    ],
})
export class MediaAddModalComponent {
    private readonly _media_service = inject(SignageMediaService);
    private readonly _plugin_service = inject(SignagePluginService);
    private readonly _data = inject<MediaAddModalData>(DIALOG_DATA);
    private readonly _dialog_ref =
        inject<DialogRef<unknown, MediaAddModalComponent>>(DialogRef);

    public readonly mode = this._data.mode;
    public readonly link = signal('');
    public readonly selected_plugin = signal<SignagePlugin | null>(null);
    public readonly available_plugins = this._plugin_service.plugins;
    public readonly can_add = computed(() =>
        this.mode === 'link'
            ? !!this.link().trim()
            : !!this.selectedMediaPlugin(),
    );

    private selectedMediaPlugin() {
        const selected_plugin = this.selected_plugin();
        return this.available_plugins().find(
            ({ id }) => id === selected_plugin?.id,
        );
    }

    public async add() {
        if (this.mode === 'link') {
            const link = normaliseWebPageUrl(this.link().trim());
            if (!link) {
                notifyError(i18n('SIGNAGE_MANAGER.URL_INVALID'));
                return;
            }
            this._dialog_ref.close();
            await this._media_service.addMediaFromLink(link);
        } else {
            const plugin = this.selectedMediaPlugin();
            if (!plugin) return;
            this._dialog_ref.close();
            await this._media_service.addMediaFromPlugin(plugin);
        }
    }
}
