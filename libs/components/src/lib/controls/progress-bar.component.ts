import { Component, input } from '@angular/core';
import { i18n } from 'libs/common/src/lib/locale.service';

/**
 * Linear progress indicator for work of unknown length. The bar loops.
 */
@Component({
    selector: 'app-progress-bar',
    template: `<div class="progress-loop"></div>`,
    host: {
        role: 'progressbar',
        '[attr.aria-label]': 'label() || default_label',
    },
})
export class ProgressBarComponent {
    /** Accessible name. It defaults to "Loading" */
    public readonly label = input<string | null | undefined>(undefined);
    /** Read on each check, as translations can load after the first render */
    public get default_label() {
        return i18n('COMMON.LOADING');
    }
}
