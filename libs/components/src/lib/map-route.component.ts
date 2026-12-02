import { Component, computed, input } from '@angular/core';

/**
 * A walking route drawn over a map. Place it in a full size map feature, so
 * that it covers the map: points are fractions of the map width and height.
 */
@Component({
    selector: 'map-route',
    template: `
        @if (path()) {
            <svg
                class="absolute inset-0 h-full w-full overflow-visible"
                viewBox="0 0 1 1"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    class="route-casing"
                    [attr.d]="path()"
                    vector-effect="non-scaling-stroke"
                />
                <path
                    class="route-line"
                    [class.evacuation]="variant() === 'evacuation'"
                    [attr.d]="path()"
                    vector-effect="non-scaling-stroke"
                />
                <!-- Zero length lines with round caps draw round dots in a stretched view box -->
                <path
                    class="route-end"
                    [class.evacuation]="variant() === 'evacuation'"
                    [attr.d]="ends()"
                    vector-effect="non-scaling-stroke"
                />
            </svg>
        }
    `,
    styles: [
        `
            :host {
                position: absolute;
                inset: 0;
                pointer-events: none;
            }
            path {
                fill: none;
                stroke-linecap: round;
                stroke-linejoin: round;
            }
            .route-casing {
                stroke: var(--base-100, #fff);
                stroke-width: 9px;
            }
            .route-line {
                stroke: var(--secondary, #2563eb);
                stroke-width: 5px;
                stroke-dasharray: 1 10;
                animation: route-flow 0.8s linear infinite;
            }
            .route-end {
                stroke: var(--secondary, #2563eb);
                stroke-width: 14px;
            }
            .evacuation {
                stroke: var(--error, #dc2626);
            }
            @keyframes route-flow {
                to {
                    stroke-dashoffset: -11;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .route-line {
                    animation: none;
                    stroke-dasharray: none;
                }
            }
        `,
    ],
})
export class MapRouteComponent {
    /** Points of the route, from start to end, as fractions of the map size */
    public readonly points = input<readonly { x: number; y: number }[]>([]);
    /** `evacuation` draws the route in the error colour */
    public readonly variant = input<'route' | 'evacuation'>('route');

    public readonly path = computed(() => {
        const points = this.points();
        if (points.length < 2) return '';
        return points
            .map((p, i) => `${i ? 'L' : 'M'}${round(p.x)} ${round(p.y)}`)
            .join(' ');
    });

    public readonly ends = computed(() => {
        const points = this.points();
        if (points.length < 2) return '';
        const end = points[points.length - 1];
        return `M${round(end.x)} ${round(end.y)}h0`;
    });
}

function round(value: number) {
    return Math.round(value * 1e5) / 1e5;
}
