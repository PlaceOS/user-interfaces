import { Component, linkedSignal, signal } from '@angular/core';
import { AsyncHandler, settingSignal } from '@placeos/common';

import { FormsModule } from '@angular/forms';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SafePipe,
    SelectComponent,
    TranslatePipe,
} from '@placeos/components';
import { StagehandPageComponent } from './ui/stagehand-page.component';

interface AnalyticsPage {
    name: string;
    url: string;
}

@Component({
    selector: 'stagehand-analytics',
    template: `
        <stagehand-page heading="AV Systems Analytics">
            @if (analytics_pages().length) {
                <div page-header>
                    <app-form-field class="no-subscript">
                        <app-select
                            id="analytics-dashboard"
                            [(ngModel)]="page"
                            aria-label="Analytics dashboard"
                        >
                            @for (page of analytics_pages(); track page.name) {
                                <app-option [value]="page">{{
                                    page.name
                                }}</app-option>
                            }
                        </app-select>
                    </app-form-field>
                </div>
            }
            @if (page()?.url; as url) {
                <!-- No allow-top-navigation: a cross-origin dashboard can't send this tab to another page -->
                <!-- Hidden until the dashboard loads, so it does not flash blank -->
                <iframe
                    #frame
                    class="h-full w-full"
                    [class.opacity-0]="loaded_url() !== url"
                    [class.stagehand-fade-in]="loaded_url() === url"
                    (load)="onFrameLoad(frame, url)"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads"
                    [title]="page()?.name || 'Analytics dashboard'"
                    [src]="url | safe: 'resource'"
                ></iframe>
            } @else {
                <div
                    class="stagehand-subtle flex h-full w-full flex-col items-center justify-center space-y-4 p-12"
                >
                    <icon class="text-8xl">{{
                        analytics_pages().length ? 'arrow_warm_up' : 'insights'
                    }}</icon>
                    <p>
                        {{
                            (analytics_pages().length
                                ? 'Select an analytics dashboard from above'
                                : 'No analytics dashboards are set up'
                            ) | translate
                        }}
                    </p>
                </div>
            }
        </stagehand-page>
    `,
    styles: [``],
    imports: [
        TranslatePipe,
        SafePipe,
        IconComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        StagehandPageComponent,
    ],
})
export class AnalyticsComponent extends AsyncHandler {
    public readonly analytics_pages = settingSignal<AnalyticsPage[]>(
        'analytics_pages',
        [],
    );
    /** Opens on the first page, so the user does not land on an empty view */
    public readonly page = linkedSignal<AnalyticsPage | null>(
        () => this.analytics_pages()[0] || null,
    );
    /** URL of the dashboard that last loaded in the iframe */
    public readonly loaded_url = signal('');

    /**
     * Shows the dashboard when the iframe loads it. Skips the empty page that
     * a new iframe loads before its first URL. A cross-origin dashboard has no
     * readable document, so it counts as loaded.
     */
    public onFrameLoad(frame: HTMLIFrameElement, url: string) {
        if (frame.contentDocument?.URL === 'about:blank') return;
        this.loaded_url.set(url);
    }
}
