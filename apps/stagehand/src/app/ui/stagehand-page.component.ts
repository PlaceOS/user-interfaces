import { Component, input } from '@angular/core';
import { SidebarComponent } from './sidebar.component';

/**
 * Page shell of the Stagehand pages: the sidebar, a header with the page
 * heading, and the main area that the skip link goes to.
 * The view transition names let page changes animate only the main area
 * (see styles.css).
 * Header content with the `page-header-start` attribute shows before the
 * heading, and content with the `page-header` attribute after it. Other content
 * goes in the main area. Header content wraps to more lines on narrow screens.
 */
@Component({
    selector: 'stagehand-page',
    template: `
        <div class="bg-base-200 absolute inset-0 flex">
            <sidebar class="[view-transition-name:stagehand-sidebar]" />
            <div class="flex w-px flex-1 flex-col">
                <!-- Header content goes to a new line when it does not fit,
                     for example on a folded phone -->
                <header
                    class="border-base-400 bg-base-100 flex min-h-18 w-full flex-wrap items-center justify-between gap-2 px-4 py-3 [view-transition-name:stagehand-header]"
                >
                    <ng-content select="[page-header-start]" />
                    <h1 class="text-xl font-bold sm:text-2xl">
                        {{ heading() }}
                    </h1>
                    <ng-content select="[page-header]" />
                </header>
                <main
                    id="stagehand-page-content"
                    class="w-full flex-1 overflow-auto [view-transition-name:stagehand-content]"
                >
                    <ng-content />
                </main>
            </div>
        </div>
    `,
    imports: [SidebarComponent],
})
export class StagehandPageComponent {
    /** Page heading */
    public readonly heading = input.required<string>();
}
