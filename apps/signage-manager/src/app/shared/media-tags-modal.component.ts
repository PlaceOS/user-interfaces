import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { i18n } from '@placeos/common';
import {
    DialogCloseDirective,
    DialogTitleDirective,
    IconComponent,
    TranslatePipe,
} from '@placeos/components';
import { ItemListFieldComponent } from '@placeos/form-fields';

export interface MediaTagsModalData {
    /** Existing tags to suggest while the user types */
    tags?: string[];
}

@Component({
    selector: 'media-tags-modal',
    host: { class: 'block min-w-0 max-w-112 overflow-hidden' },
    template: `
        <header
            class="bg-base-200 m-2 flex w-[calc(100%-1rem)] min-w-0 items-center justify-between overflow-hidden rounded-sm p-2"
        >
            <h2
                appDialogTitle
                class="min-w-0 flex-1 truncate px-2 text-xl font-medium"
            >
                {{ heading }}
            </h2>
            <button
                icon
                type="button"
                ripple
                appDialogClose
                class="shrink-0"
                [aria-label]="'COMMON.CANCEL' | translate"
            >
                <icon>close</icon>
            </button>
        </header>
        <div class="min-w-0 px-4 py-2">
            <label>{{ 'COMMON.TAGS' | translate }}</label>
            <item-list-field
                name="media-tags"
                [(ngModel)]="tags"
                [options]="tag_options"
                [placeholder]="'COMMON.TAGS' | translate"
            />
        </div>
        <footer class="border-base-300 flex justify-end border-t p-2">
            <button
                btn
                type="button"
                ripple
                class="min-w-32"
                [disabled]="!tags().length"
                (click)="addTags()"
            >
                {{ 'COMMON.ADD' | translate }}
            </button>
        </footer>
    `,
    imports: [
        FormsModule,
        DialogCloseDirective,
        DialogTitleDirective,
        IconComponent,
        ItemListFieldComponent,
        TranslatePipe,
    ],
})
export class MediaTagsModalComponent {
    private readonly _dialog_ref =
        inject<DialogRef<unknown, MediaTagsModalComponent>>(DialogRef);
    private readonly _data = inject<MediaTagsModalData>(DIALOG_DATA, {
        optional: true,
    });

    /** Tags already in use, offered as suggestions */
    public readonly tag_options = this._data?.tags || [];
    public readonly heading = `${i18n('COMMON.ADD')} ${i18n('COMMON.TAGS')}`;
    public readonly tags = signal<string[]>([]);

    public addTags() {
        if (this.tags().length) this._dialog_ref.close(this.tags());
    }
}
