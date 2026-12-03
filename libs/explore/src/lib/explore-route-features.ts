import { Component, inject } from '@angular/core';
import { MAP_FEATURE_DATA } from '@placeos/common';

type RouteVariant = 'route' | 'evacuation';

/**
 * Arrow on a route that shows the direction of travel. It points up; the
 * map viewer turns it to the feature's heading.
 */
@Component({
    selector: 'explore-route-arrow',
    template: `
        <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="7" />
            <path d="M8 2.75 11.25 12 8 9.5 4.75 12Z" />
        </svg>
    `,
    styles: [
        `
            :host {
                display: block;
                width: 1.25rem;
                height: 1.25rem;
                pointer-events: none;
            }
            svg {
                display: block;
                width: 100%;
                height: 100%;
                overflow: visible;
            }
            circle {
                fill: var(--secondary, #2563eb);
                stroke: var(--base-100, #fff);
                stroke-width: 1.5;
            }
            :host(.evacuation) circle {
                fill: var(--error, #dc2626);
            }
            path {
                fill: var(--base-100, #fff);
                stroke: var(--base-100, #fff);
                stroke-width: 0.5;
                stroke-linejoin: round;
            }
        `,
    ],
    host: { '[class.evacuation]': 'data.variant === "evacuation"' },
})
export class ExploreRouteArrowComponent {
    public readonly data = inject<{ variant: RouteVariant }>(MAP_FEATURE_DATA);
}

/** Start of the directions, where the user is */
@Component({
    selector: 'explore-you-are-here',
    template: `
        <span
            class="bg-info/30 absolute inset-0 animate-ping rounded-full motion-reduce:hidden"
        ></span>
        <span
            class="bg-info absolute inset-1 rounded-full ring-2 ring-white"
        ></span>
    `,
    styles: [
        `
            :host {
                position: relative;
                display: block;
                width: 1.5rem;
                height: 1.5rem;
                pointer-events: none;
            }
        `,
    ],
})
export class ExploreYouAreHereComponent {}
