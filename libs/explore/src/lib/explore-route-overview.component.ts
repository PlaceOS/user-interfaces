import {
    afterNextRender,
    Component,
    computed,
    DestroyRef,
    ElementRef,
    inject,
    viewChild,
} from '@angular/core';
import type { NavPosition } from '@placeos/wayfinding';
import { setAuthCookie } from 'libs/components/src/lib/authenticated-image';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

import { ExploreStateService } from './explore-state.service';
import { ExploreWayfindingService } from './explore-wayfinding.service';
import { RouteStack } from './route-stack';

/**
 * Overview of directions over many levels: the levels the route goes
 * through, as a stack seen from an angle, joined by the lifts and stairs.
 * Levels a lift or stairs only passes are faint.
 * Shown over the map while `ExploreWayfindingService.overview` is on. The
 * map under it must be inert. Focus moves to the overview, and back when it
 * closes.
 */
@Component({
    selector: 'explore-route-overview',
    template: `
        @if (drawing(); as drawing) {
            <!-- First, so that focus order starts at the title and Close -->
            <div class="absolute start-3 top-3 z-10 flex items-center gap-2">
                <button
                    #close_button
                    icon
                    ripple
                    close
                    class="bg-base-100 shadow"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="close()"
                >
                    <icon>close</icon>
                </button>
                <h2 class="font-medium">
                    {{ 'EXPLORE.WAYFINDING_OVERVIEW' | translate }}
                </h2>
            </div>
            <div
                class="stage h-full w-full pt-14 pr-4 pb-36 pl-28 md:pr-[21rem] md:pb-6 md:pl-40"
            >
                <div
                    class="relative m-auto"
                    [style.width]="drawing.width"
                    [style.aspect-ratio]="drawing.ratio"
                >
                    <svg
                        class="absolute inset-0 h-full w-full overflow-visible"
                        [attr.viewBox]="drawing.box"
                        aria-hidden="true"
                    >
                        @for (plate of drawing.plates; track $index) {
                            <g
                                class="plate"
                                [class.current]="plate.level_id === level_id()"
                                [class.passed]="plate.leg === null"
                                (click)="showLevel(plate.level_id)"
                            >
                                <polygon
                                    class="plate-base"
                                    [attr.points]="plate.outline"
                                />
                                @if (plate.map) {
                                    <image
                                        [attr.href]="plate.map"
                                        width="1000"
                                        height="1000"
                                        preserveAspectRatio="none"
                                        [attr.transform]="plate.transform"
                                    />
                                }
                                <polygon
                                    class="plate-edge"
                                    [attr.points]="plate.outline"
                                    vector-effect="non-scaling-stroke"
                                />
                                <path
                                    class="route-casing"
                                    [attr.d]="plate.line"
                                    vector-effect="non-scaling-stroke"
                                />
                                <path
                                    class="route-line"
                                    [attr.d]="plate.line"
                                    vector-effect="non-scaling-stroke"
                                />
                            </g>
                        }
                        @for (link of drawing.links; track $index) {
                            <path
                                class="link"
                                [attr.d]="link.path"
                                vector-effect="non-scaling-stroke"
                            />
                        }
                        <path
                            class="start"
                            [attr.d]="drawing.start"
                            vector-effect="non-scaling-stroke"
                        />
                        <path
                            class="end"
                            [attr.d]="drawing.end"
                            vector-effect="non-scaling-stroke"
                        />
                    </svg>
                    @for (plate of drawing.plates; track $index) {
                        <button
                            level
                            type="button"
                            [class.opacity-60]="plate.leg === null"
                            class="bg-base-100 border-base-300 absolute max-w-24 -translate-x-[calc(100%+0.75rem)] -translate-y-1/2 rounded border px-2 py-1 text-sm leading-tight font-medium shadow md:max-w-36 md:truncate"
                            [class.ring-2]="plate.level_id === level_id()"
                            [class.ring-info]="plate.level_id === level_id()"
                            [style.left.%]="plate.label.x"
                            [style.top.%]="plate.label.y"
                            [attr.aria-label]="
                                'EXPLORE.WAYFINDING_SHOW_LEVEL'
                                    | translate: { level: plate.name }
                            "
                            (click)="showLevel(plate.level_id)"
                        >
                            {{ plate.name }}
                        </button>
                    }
                    @for (link of drawing.links; track $index) {
                        <span
                            link
                            class="bg-base-100 absolute flex translate-x-2 -translate-y-1/2 items-center gap-1 rounded-full px-2 py-0.5 text-xs shadow"
                            [style.left.%]="link.label.x"
                            [style.top.%]="link.label.y"
                        >
                            <icon class="text-base">{{ link.icon }}</icon>
                            {{ link.name }}
                        </span>
                    }
                </div>
            </div>
        }
    `,
    styles: [
        `
            :host {
                display: block;
                background-color: var(--base-200, #f3f4f6);
            }
            /* The drawing does not mirror for right to left text, so neither do its labels */
            .stage {
                display: flex;
                container-type: size;
            }
            .plate {
                cursor: pointer;
            }
            .plate-base {
                fill: var(--base-100, #fff);
            }
            /* Faded, so the route shows on dark maps too */
            image {
                opacity: 0.55;
            }
            .passed image {
                opacity: 0.25;
            }
            .passed .plate-edge {
                stroke-dasharray: 4 4;
            }
            .plate-edge {
                fill: none;
                stroke: var(--base-300, #d1d5db);
                stroke-width: 1.5px;
            }
            .plate:hover .plate-edge,
            .plate.current .plate-edge {
                stroke: var(--info, #0ea5e9);
                stroke-width: 2.5px;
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
                stroke: var(--route, var(--secondary, #2563eb));
                stroke-width: 4px;
            }
            .link {
                stroke: var(--route, var(--secondary, #2563eb));
                stroke-width: 3px;
                stroke-dasharray: 2 7;
                animation: route-flow 0.8s linear infinite;
            }
            .start {
                stroke: var(--info, #0ea5e9);
                stroke-width: 14px;
            }
            .end {
                stroke: var(--route, var(--secondary, #2563eb));
                stroke-width: 16px;
            }
            :host(.evacuation) {
                --route: var(--error, #dc2626);
            }
            @keyframes route-flow {
                to {
                    stroke-dashoffset: -9;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                .link {
                    animation: none;
                }
            }
        `,
    ],
    host: {
        '[class.evacuation]': 'wayfinding.variant() === "evacuation"',
        '(document:keydown.escape)': 'close()',
    },
    imports: [IconComponent, TranslatePipe],
})
export class ExploreRouteOverviewComponent {
    private readonly _state = inject(ExploreStateService);
    public readonly wayfinding = inject(ExploreWayfindingService);

    private readonly _close_button =
        viewChild<ElementRef<HTMLElement>>('close_button');

    public readonly level_id = computed(() => this._state.level()?.id || '');
    /** The stack, with places as percentages of the drawing for its labels */
    public readonly drawing = computed(() => {
        const stack = this.wayfinding.stack();
        return stack ? this._drawing(stack) : null;
    });

    constructor() {
        // The SVG images of the levels load without the auth header that
        // the map sends. Set the auth cookie for the folders of the maps on
        // this site only. Not for the root, which would send it with every
        // request, and not for a path that could change the cookie.
        const folders = new Set<string>();
        for (const plate of this.wayfinding.stack()?.plates || []) {
            const map = this.wayfinding.levelMap(plate.level_id);
            const url = map ? new URL(map, location.href) : null;
            if (url?.origin !== location.origin) continue;
            const folder = url.pathname.slice(
                0,
                url.pathname.lastIndexOf('/') + 1,
            );
            if (folder !== '/' && !/[;,\s]/.test(folder)) folders.add(folder);
        }
        folders.forEach((folder) => setAuthCookie(folder));
        const return_focus = document.activeElement;
        afterNextRender(() => this._close_button()?.nativeElement.focus());
        inject(DestroyRef).onDestroy(() => {
            if (
                return_focus instanceof HTMLElement &&
                return_focus.isConnected
            ) {
                return_focus.focus();
            }
        });
    }

    /** Show a level on the map, in place of the overview */
    public showLevel(level_id: string) {
        this._state.setLevel(level_id);
        this.close();
    }

    public close() {
        this.wayfinding.overview.set(false);
    }

    private _drawing(stack: RouteStack) {
        const { x, y, w, h } = stack.view;
        const percent = (p: NavPosition): NavPosition => ({
            x: ((p.x - x) / w) * 100,
            y: ((p.y - y) / h) * 100,
        });
        // Zero length lines with round caps draw round dots
        const dot = (p: NavPosition) => `M${p.x} ${p.y}h0`;
        return {
            box: `${x} ${y} ${w} ${h}`,
            ratio: `${w} / ${h}`,
            // As large as fits the stage, which is a size container
            width: `min(100cqw, calc(100cqh * ${w / h}))`,
            plates: stack.plates.map((plate) => ({
                ...plate,
                name: this.wayfinding.levelName(plate.level_id),
                map: this.wayfinding.levelMap(plate.level_id),
                // The map is drawn 1000 units wide and scaled down, as Chrome
                // draws an SVG image at the size it is given before it scales
                transform: `matrix(${plate.matrix.join(' ')}) scale(0.001)`,
                label: percent(plate.corner),
            })),
            links: stack.links.map((link) => ({
                path: `M${link.from.x} ${link.from.y}L${link.to.x} ${link.to.y}`,
                icon: link.transfer.kind === 'lift' ? 'elevator' : 'stairs',
                name: link.transfer.name,
                label: percent({
                    x: (link.from.x + link.to.x) / 2,
                    y: (link.from.y + link.to.y) / 2,
                }),
            })),
            start: dot(stack.start),
            end: dot(stack.end),
        };
    }
}
