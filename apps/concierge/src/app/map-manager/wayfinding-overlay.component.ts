import {
    Component,
    effect,
    ElementRef,
    inject,
    Signal,
    viewChild,
} from '@angular/core';
import { MAP_FEATURE_DATA } from '@placeos/common';
import { IconComponent, MapRouteComponent } from '@placeos/components';
import {
    NavGrid,
    NavPoint,
    NavPointKind,
    NavPosition,
} from '@placeos/wayfinding';

export type WayfindingTool =
    | 'pan'
    | 'walkable'
    | 'blocked'
    | 'block-area'
    | 'point'
    | 'route'
    | 'evacuate';

/** Icon of each kind of point */
export const POINT_ICONS: Readonly<Record<NavPointKind, string>> = {
    exit: 'door_open',
    'fire-exit': 'local_fire_department',
    lift: 'elevator',
    stairs: 'stairs',
};

/** What the overlay shows and where it sends pointer input. The page provides it. */
export interface WayfindingOverlayHost {
    grid: Signal<NavGrid | null>;
    /** Changes whenever the cells of the grid do */
    revision: Signal<number>;
    points: Signal<readonly NavPoint[]>;
    selected_point: Signal<string>;
    /** IDs of the points not joined to the main walkable area */
    isolated: Signal<ReadonlySet<string>>;
    /** Lines of the route preview on this level */
    routes: Signal<readonly NavPosition[][]>;
    route_variant: Signal<'route' | 'evacuation'>;
    /** Start of the route preview, before its end is picked */
    marker: Signal<NavPosition | null>;
    tool: Signal<WayfindingTool>;
    pointerDown(position: NavPosition): void;
    pointerMove(position: NavPosition): void;
    pointerUp(): void;
    selectPoint(id: string): void;
    movePoint(id: string, position: NavPosition): void;
}

/** Tint of walkable cells, as RGBA */
const WALKABLE_TINT = [34, 197, 94, 70];

/**
 * Covers the map in the wayfinding editor: the walkable cells, the points,
 * the route preview, and the pointer input of the editing tools. Shown as a
 * full size map feature with `{ host }` as its data.
 */
@Component({
    selector: 'wayfinding-overlay',
    template: `
        <canvas
            #canvas
            class="absolute inset-0 h-full w-full"
            style="image-rendering: pixelated"
        ></canvas>
        @for (line of host.routes(); track $index) {
            <map-route [points]="line" [variant]="host.route_variant()" />
        }
        <div
            input-layer
            class="absolute inset-0"
            [style.pointer-events]="host.tool() === 'pan' ? 'none' : 'auto'"
            [style.cursor]="host.tool() === 'pan' ? '' : 'crosshair'"
            (pointerdown)="onDown($event)"
            (pointermove)="onMove($event)"
            (pointerup)="onUp($event)"
            (pointercancel)="onUp($event)"
        ></div>
        @if (host.marker(); as marker) {
            <div
                class="bg-secondary absolute size-3 -translate-1/2 rounded-full ring-2 ring-white"
                [style.left.%]="marker.x * 100"
                [style.top.%]="marker.y * 100"
            ></div>
        }
        @for (point of host.points(); track point.id) {
            <button
                nav-point
                type="button"
                class="bg-base-100 absolute flex size-7 -translate-1/2 items-center justify-center rounded-full shadow"
                [class.text-error]="point.kind === 'fire-exit'"
                [class.text-base-content]="point.kind !== 'fire-exit'"
                [class.ring-2]="
                    host.selected_point() === point.id ||
                    host.isolated().has(point.id)
                "
                [class.ring-info]="host.selected_point() === point.id"
                [class.ring-warning]="
                    host.selected_point() !== point.id &&
                    host.isolated().has(point.id)
                "
                [style.left.%]="point.x * 100"
                [style.top.%]="point.y * 100"
                [attr.aria-label]="point.name"
                [title]="point.name"
                (pointerdown)="onPointDown($event, point.id)"
                (pointermove)="onPointMove($event, point.id)"
                (pointerup)="onPointUp($event)"
            >
                <icon class="text-lg">{{ icons[point.kind] }}</icon>
            </button>
        }
    `,
    styles: [
        `
            :host {
                position: absolute;
                inset: 0;
            }
            [nav-point] {
                pointer-events: auto;
                touch-action: none;
            }
            [input-layer] {
                touch-action: none;
            }
        `,
    ],
    imports: [MapRouteComponent, IconComponent],
})
export class WayfindingOverlayComponent {
    public readonly host = inject<{ host: WayfindingOverlayHost }>(
        MAP_FEATURE_DATA,
    ).host;
    public readonly icons = POINT_ICONS;

    private readonly _canvas =
        viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
    private readonly _element = inject(ElementRef<HTMLElement>);
    private _dragging_point = '';
    private _frame = 0;

    constructor() {
        effect((onCleanup) => {
            this.host.revision();
            const grid = this.host.grid();
            const canvas = this._canvas().nativeElement;
            // Painting can change many cells per frame, so draw once per frame
            cancelAnimationFrame(this._frame);
            this._frame = requestAnimationFrame(() => drawGrid(canvas, grid));
            onCleanup(() => cancelAnimationFrame(this._frame));
        });
    }

    /** Map position of a pointer event, from the bounds of the overlay */
    private _position(event: PointerEvent): NavPosition {
        const rect = (
            this._element.nativeElement as HTMLElement
        ).getBoundingClientRect();
        return {
            x: Math.min(
                1,
                Math.max(0, (event.clientX - rect.left) / rect.width),
            ),
            y: Math.min(
                1,
                Math.max(0, (event.clientY - rect.top) / rect.height),
            ),
        };
    }

    public onDown(event: PointerEvent) {
        // Keep the press from panning the map
        event.stopPropagation();
        (event.target as Element).setPointerCapture?.(event.pointerId);
        this.host.pointerDown(this._position(event));
    }

    public onMove(event: PointerEvent) {
        if (!(event.buttons & 1)) return;
        this.host.pointerMove(this._position(event));
    }

    public onUp(event: PointerEvent) {
        (event.target as Element).releasePointerCapture?.(event.pointerId);
        this.host.pointerUp();
    }

    public onPointDown(event: PointerEvent, id: string) {
        event.stopPropagation();
        (event.target as Element).setPointerCapture?.(event.pointerId);
        this._dragging_point = id;
        this.host.selectPoint(id);
    }

    public onPointMove(event: PointerEvent, id: string) {
        if (this._dragging_point !== id || !(event.buttons & 1)) return;
        this.host.movePoint(id, this._position(event));
    }

    public onPointUp(event: PointerEvent) {
        (event.target as Element).releasePointerCapture?.(event.pointerId);
        this._dragging_point = '';
        this.host.pointerUp();
    }
}

/** Draw the walkable cells of a grid, one canvas pixel per cell */
function drawGrid(canvas: HTMLCanvasElement, grid: NavGrid | null) {
    const context = canvas.getContext('2d');
    if (!context) return;
    if (!grid) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }
    if (canvas.width !== grid.cols) canvas.width = grid.cols;
    if (canvas.height !== grid.rows) canvas.height = grid.rows;
    const image = context.createImageData(grid.cols, grid.rows);
    const { data } = image;
    const [r, g, b, a] = WALKABLE_TINT;
    for (let i = 0; i < grid.walkable.length; i++) {
        if (!grid.walkable[i]) continue;
        const offset = i * 4;
        data[offset] = r;
        data[offset + 1] = g;
        data[offset + 2] = b;
        data[offset + 3] = a;
    }
    context.putImageData(image, 0, 0);
}
