import { Component, computed, input } from '@angular/core';
import { IconComponent } from '../icon.component';

/** Kinds of note, each with its own colour */
export type InlineNoteType = 'info' | 'warning' | 'error';

/** Classes and default icon for each kind of note */
const NOTE_STYLES: Record<
    InlineNoteType,
    { box: string; panel: string; icon: string }
> = {
    info: {
        box: 'border-info bg-info/10',
        panel: 'bg-info text-info-content',
        icon: 'info',
    },
    warning: {
        box: 'border-warning bg-warning/10',
        panel: 'bg-warning text-warning-content',
        icon: 'warning',
    },
    error: {
        box: 'border-error bg-error/10',
        panel: 'bg-error text-error-content',
        icon: 'error',
    },
};

/**
 * A message in the page: an icon on a coloured panel beside the text.
 * Usage: `<app-inline-note type="warning" icon="cloud_off">Text</app-inline-note>`
 */
@Component({
    selector: 'app-inline-note',
    template: `
        <div
            class="flex overflow-hidden rounded-lg border"
            [class]="style().box"
        >
            <div
                class="flex w-14 shrink-0 items-center justify-center text-2xl"
                [class]="style().panel"
            >
                <icon>{{ icon() || style().icon }}</icon>
            </div>
            <div class="text-base-content flex-1 px-4 py-3 text-sm">
                <ng-content />
            </div>
        </div>
    `,
    host: { class: 'block' },
    imports: [IconComponent],
})
export class InlineNoteComponent {
    public readonly type = input<InlineNoteType>('info');
    /** Icon name. Empty uses the icon for the type */
    public readonly icon = input('');
    public readonly style = computed(() => NOTE_STYLES[this.type()]);
}
