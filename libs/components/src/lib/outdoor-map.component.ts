import {
    afterNextRender,
    Component,
    effect,
    ElementRef,
    inject,
    input,
    OnDestroy,
    output,
    signal,
    untracked,
    viewChild,
    ViewEncapsulation,
} from '@angular/core';
import {
    GeoPosition,
    mapCorners,
    MapPlacement,
    MapSize,
    mapToGeo,
} from '@placeos/wayfinding';
import type {
    GeoJSONSource,
    ImageSource,
    LineLayerSpecification,
    LngLatBoundsLike,
    Map as MapLibreMap,
} from 'maplibre-gl';
import { getMapDetails } from './map-viewer.class';
import { TranslatePipe } from './translate.pipe';

/** Style of the outdoor map. OpenFreeMap needs no key. */
const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
/** Worker of the map library, copied to the assets of each app that shows the map */
const WORKER_PATH = 'assets/maplibre/maplibre-gl-worker.mjs';
/** Longest side in pixels of a floor plan drawn on the outdoor map */
const OVERLAY_PX = 2048;
/** Most floor plans on the map at once */
const MAX_OVERLAYS = 8;
const LINE_SOURCE = 'outdoor-lines';
const LINE_LAYER = 'outdoor-lines';
const DASHED_LAYER = 'outdoor-lines-dashed';
const EDIT_SOURCE = 'outdoor-edit';
const EDIT_FILL = 'outdoor-edit-fill';
const EDIT_LINE = 'outdoor-edit-line';
const EDIT_HANDLE = 'outdoor-edit-handle';
/** Place of the rotate handle on the map of the plan, above its top */
const HANDLE_AT = { x: 0.5, y: -0.15 };

/** A floor plan on the outdoor map */
export interface OutdoorMapOverlay {
    /** Unique for each plan on the map */
    id: string;
    /** URL of the SVG map of the level */
    map_url: string;
    /** Corners of the map: top left, top right, bottom right, bottom left */
    corners: readonly [GeoPosition, GeoPosition, GeoPosition, GeoPosition];
}

/** Space in pixels to keep clear at each side when the view fits, as for a panel over the map */
export interface OutdoorMapPadding {
    top: number;
    right: number;
    bottom: number;
    left: number;
}

/** A floor plan that can be moved and turned on the map */
export interface OutdoorMapEdit {
    /** ID of the overlay of the plan */
    overlay_id: string;
    placement: MapPlacement;
    size: MapSize;
}

/** A line on the outdoor map, such as a route */
export interface OutdoorMapLine {
    points: readonly GeoPosition[];
    /** Any CSS colour, CSS variables too */
    color: string;
    /** Dashed, as for a walk outside */
    dashed?: boolean;
}

/**
 * Street map of the area around buildings, with floor plans and lines drawn
 * on it, as for a route between buildings. The map library loads on first
 * use, as it is large. The view fits the floor plans and lines.
 * With `edit`, a plan has an outline to drag it and a handle to turn it.
 * The new place comes out by `placementChange` at the end of each drag.
 */
@Component({
    selector: 'outdoor-map',
    template: `
        <div
            #container
            class="absolute inset-0"
            [attr.inert]="failed() ? '' : null"
        ></div>
        @if (failed()) {
            <p
                role="alert"
                class="bg-base-100 absolute inset-0 flex items-center justify-center p-4 text-center"
            >
                {{ 'EXPLORE.MAP_FAILED_TO_LOAD' | translate }}
            </p>
        }
    `,
    imports: [TranslatePipe],
    // The map library makes its own elements, so these rules are global,
    // kept to this element. They are the part of the library CSS in use.
    styles: [
        `
            outdoor-map {
                display: block;
                position: relative;
                overflow: hidden;
            }
            outdoor-map .maplibregl-canvas {
                position: absolute;
                left: 0;
                top: 0;
            }
            outdoor-map .maplibregl-ctrl-bottom-right {
                position: absolute;
                right: 0;
                bottom: 0;
                z-index: 2;
            }
            outdoor-map .maplibregl-ctrl-attrib {
                background: rgb(255 255 255 / 0.8);
                color: rgb(0 0 0 / 0.75);
                font-size: 0.75rem;
                padding: 0 0.25rem;
            }
            outdoor-map .maplibregl-ctrl-attrib a {
                color: inherit;
            }
        `,
    ],
    encapsulation: ViewEncapsulation.None,
})
export class OutdoorMapComponent implements OnDestroy {
    public readonly overlays = input<readonly OutdoorMapOverlay[]>([]);
    public readonly lines = input<readonly OutdoorMapLine[]>([]);
    public readonly padding = input<OutdoorMapPadding>({
        top: 48,
        right: 48,
        bottom: 48,
        left: 48,
    });
    /** When the view fits the plans and lines: on each change, or only the first time */
    public readonly fit = input<'always' | 'once'>('always');
    /** A plan to move and turn */
    public readonly edit = input<OutdoorMapEdit | null>(null);
    /** New place of the plan of `edit`, at the end of a drag */
    public readonly placementChange = output<MapPlacement>();
    /** When the street map cannot load */
    public readonly failed = signal(false);

    private readonly _container =
        viewChild.required<ElementRef<HTMLElement>>('container');
    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _map = signal<MapLibreMap | null>(null);
    /** Overlays on the map, by ID, with the key of what they show */
    private _shown = new Map<string, string>();
    /** Counts overlay changes, so a late drawing of an old plan is dropped */
    private _overlay_change = 0;
    private _destroyed = false;
    /** The map from when it is made, to remove it also before it loads */
    private _instance: MapLibreMap | null = null;
    private _fitted = false;

    constructor() {
        afterNextRender(() => void this._load());
        effect(() => {
            const map = this._map();
            const overlays = this.overlays();
            if (map) untracked(() => void this._syncOverlays(map, overlays));
        });
        effect(() => {
            const map = this._map();
            const lines = this.lines();
            if (map) untracked(() => this._syncLines(map, lines));
        });
        effect(() => {
            const map = this._map();
            const edit = this.edit();
            if (map) untracked(() => this._drawEdit(map, edit));
        });
        effect(() => {
            const map = this._map();
            const bounds = fitBounds(this.overlays(), this.lines());
            const padding = this.padding();
            const once = this.fit() === 'once';
            if (!map || !bounds || (once && this._fitted)) return;
            this._fitted = true;
            untracked(() =>
                map.fitBounds(bounds, { padding, maxZoom: 19, duration: 0 }),
            );
        });
    }

    /** Centre of the view, or `null` before the map loads */
    public centre(): GeoPosition | null {
        const centre = this._map()?.getCenter();
        return centre ? { lat: centre.lat, lng: centre.lng } : null;
    }

    public ngOnDestroy() {
        this._destroyed = true;
        this._instance?.remove();
        this._instance = null;
        this._map.set(null);
    }

    private async _load() {
        const container = this._container().nativeElement;
        try {
            const lib = await import('maplibre-gl');
            if (this._destroyed) return;
            lib.setWorkerUrl(new URL(WORKER_PATH, document.baseURI).href);
            const map = new lib.Map({
                container,
                style: STYLE_URL,
                attributionControl: { compact: false },
                center: [0, 0],
                zoom: 1,
            });
            this._instance = map;
            // Before the style loads, any error leaves no street map. After
            // that, a source that fails leaves no streets, and the map still
            // fires `load`. A missing tile or icon image, or an error after
            // the map loads, leaves the map in use.
            let style_loaded = false;
            map.once('style.load', () => (style_loaded = true));
            map.on('error', (event) => {
                console.error('Outdoor map error', event.error);
                if (this._map() || 'tile' in event) return;
                if (style_loaded && !('sourceId' in event)) return;
                this.failed.set(true);
            });
            map.on('load', () => {
                if (this._destroyed || this.failed()) return;
                this._addLineLayers(map);
                this._addEditLayers(map);
                this._map.set(map);
            });
        } catch (error) {
            console.error('Outdoor map failed to load', error);
            this.failed.set(true);
        }
    }

    private _addLineLayers(map: MapLibreMap) {
        map.addSource(LINE_SOURCE, {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
        });
        const paint: LineLayerSpecification['paint'] = {
            'line-color': ['get', 'color'],
            'line-width': 5,
        };
        const layout = { 'line-cap': 'round', 'line-join': 'round' } as const;
        map.addLayer({
            id: LINE_LAYER,
            type: 'line',
            source: LINE_SOURCE,
            filter: ['!', ['get', 'dashed']],
            paint,
            layout,
        });
        map.addLayer({
            id: DASHED_LAYER,
            type: 'line',
            source: LINE_SOURCE,
            filter: ['get', 'dashed'],
            paint: { ...paint, 'line-dasharray': [0.1, 2] },
            layout,
        });
    }

    private _syncLines(map: MapLibreMap, lines: readonly OutdoorMapLine[]) {
        map.getSource<GeoJSONSource>(LINE_SOURCE)?.setData({
            type: 'FeatureCollection',
            features: lines
                .filter((line) => line.points.length > 1)
                .map((line) => ({
                    type: 'Feature',
                    properties: {
                        color: cssColor(this._host.nativeElement, line.color),
                        dashed: !!line.dashed,
                    },
                    geometry: {
                        type: 'LineString',
                        coordinates: line.points.map((p) => [p.lng, p.lat]),
                    },
                })),
        });
    }

    /** Add new floor plans and remove old ones. Plans draw below the lines. */
    private async _syncOverlays(
        map: MapLibreMap,
        overlays: readonly OutdoorMapOverlay[],
    ) {
        const change = ++this._overlay_change;
        const wanted = new Map(
            overlays
                .slice(0, MAX_OVERLAYS)
                .map((item) => [item.id, item] as const),
        );
        for (const [id, url] of this._shown) {
            const item = wanted.get(id);
            if (item && item.map_url === url) {
                // A moved plan keeps its image
                map.getSource<ImageSource>(id)?.setCoordinates(
                    lngLats(item.corners),
                );
                continue;
            }
            if (map.getLayer(id)) map.removeLayer(id);
            if (map.getSource(id)) map.removeSource(id);
            this._shown.delete(id);
        }
        for (const item of wanted.values()) {
            if (this._shown.has(item.id)) continue;
            const image = await drawPlan(item.map_url).catch(() => '');
            if (change !== this._overlay_change || this._destroyed) return;
            if (!image) continue;
            map.addSource(item.id, {
                type: 'image',
                url: image,
                coordinates: lngLats(item.corners),
            });
            map.addLayer(
                {
                    id: item.id,
                    type: 'raster',
                    source: item.id,
                    paint: { 'raster-opacity': 0.9 },
                },
                LINE_LAYER,
            );
            this._shown.set(item.id, item.map_url);
        }
    }

    private _addEditLayers(map: MapLibreMap) {
        const color = cssColor(
            this._host.nativeElement,
            'var(--secondary, #2563eb)',
        );
        map.addSource(EDIT_SOURCE, {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
        });
        map.addLayer({
            id: EDIT_FILL,
            type: 'fill',
            source: EDIT_SOURCE,
            filter: ['==', ['get', 'kind'], 'plan'],
            paint: { 'fill-color': color, 'fill-opacity': 0.08 },
        });
        map.addLayer({
            id: EDIT_LINE,
            type: 'line',
            source: EDIT_SOURCE,
            filter: ['!=', ['get', 'kind'], 'handle'],
            paint: { 'line-color': color, 'line-width': 2 },
        });
        map.addLayer({
            id: EDIT_HANDLE,
            type: 'circle',
            source: EDIT_SOURCE,
            filter: ['==', ['get', 'kind'], 'handle'],
            paint: {
                'circle-radius': 9,
                'circle-color': '#fff',
                'circle-stroke-color': color,
                'circle-stroke-width': 3,
            },
        });
        const canvas = map.getCanvas();
        for (const [layer, cursor] of [
            [EDIT_FILL, 'move'],
            [EDIT_HANDLE, 'grab'],
        ] as const) {
            map.on('mouseenter', layer, () => (canvas.style.cursor = cursor));
            map.on('mouseleave', layer, () => (canvas.style.cursor = ''));
        }
        map.getCanvasContainer().addEventListener('pointerdown', (event) =>
            this._startDrag(map, event),
        );
    }

    /** Outline and rotate handle of the plan of `edit`, at a place */
    private _drawEdit(
        map: MapLibreMap,
        edit: OutdoorMapEdit | null,
        placement = edit?.placement,
    ) {
        const source = map.getSource<GeoJSONSource>(EDIT_SOURCE);
        if (!source) return;
        if (!edit || !placement) {
            source.setData({ type: 'FeatureCollection', features: [] });
            return;
        }
        const corners = mapCorners(edit.size, placement);
        const point = (p: GeoPosition) => [p.lng, p.lat];
        const top = mapToGeo({ x: 0.5, y: 0 }, edit.size, placement);
        const handle = mapToGeo(HANDLE_AT, edit.size, placement);
        source.setData({
            type: 'FeatureCollection',
            features: [
                {
                    type: 'Feature',
                    properties: { kind: 'plan' },
                    geometry: {
                        type: 'Polygon',
                        coordinates: [[...corners, corners[0]].map(point)],
                    },
                },
                {
                    type: 'Feature',
                    properties: { kind: 'stem' },
                    geometry: {
                        type: 'LineString',
                        coordinates: [point(top), point(handle)],
                    },
                },
                {
                    type: 'Feature',
                    properties: { kind: 'handle' },
                    geometry: { type: 'Point', coordinates: point(handle) },
                },
            ],
        });
    }

    /**
     * Drag the plan of `edit` by its outline, or turn it by its handle. The
     * map does not pan during the drag. The plan moves at once, and the new
     * place goes out when the drag ends.
     */
    private _startDrag(map: MapLibreMap, event: PointerEvent) {
        const edit = this.edit();
        if (!edit || !event.isPrimary || event.button !== 0) return;
        const container = map.getCanvasContainer();
        const pixel = (e: PointerEvent): [number, number] => {
            const rect = container.getBoundingClientRect();
            return [e.clientX - rect.left, e.clientY - rect.top];
        };
        const hit = map.queryRenderedFeatures(pixel(event), {
            layers: [EDIT_HANDLE, EDIT_FILL],
        });
        if (!hit.length) return;
        const turn = hit.some((feature) => feature.layer.id === EDIT_HANDLE);
        const from = edit.placement;
        map.dragPan.disable();
        container.setPointerCapture(event.pointerId);
        const image = map.getSource<ImageSource>(edit.overlay_id);
        const start = map.unproject(pixel(event));
        let draft: MapPlacement | null = null;
        const show = (placement: MapPlacement) => {
            image?.setCoordinates(lngLats(mapCorners(edit.size, placement)));
            this._drawEdit(map, edit, placement);
        };
        const move = (e: PointerEvent) => {
            draft = draggedPlacement(
                from,
                start,
                map.unproject(pixel(e)),
                turn,
            );
            show(draft);
        };
        const stop = () => {
            container.removeEventListener('pointermove', move);
            container.removeEventListener('pointerup', end);
            container.removeEventListener('pointercancel', cancel);
            map.dragPan.enable();
        };
        const end = () => {
            stop();
            if (draft) this.placementChange.emit(roundPlacement(draft));
        };
        // An interrupted drag puts the plan back
        const cancel = () => {
            stop();
            show(from);
        };
        container.addEventListener('pointermove', move);
        container.addEventListener('pointerup', end);
        container.addEventListener('pointercancel', cancel);
    }
}

/** Corners as the map library wants them */
function lngLats(
    corners: readonly [GeoPosition, GeoPosition, GeoPosition, GeoPosition],
): [[number, number], [number, number], [number, number], [number, number]] {
    const [a, b, c, d] = corners.map((p) => [p.lng, p.lat] as [number, number]);
    return [a, b, c, d];
}

/**
 * Place of a plan dragged from `start` to `point`: moved by the same
 * distance, or turned so that its top points at `point`
 */
export function draggedPlacement(
    from: MapPlacement,
    start: GeoPosition,
    point: GeoPosition,
    turn: boolean,
): MapPlacement {
    if (turn) return { ...from, bearing: bearingTo(from, point) };
    return {
        ...from,
        lat: from.lat + point.lat - start.lat,
        lng: from.lng + point.lng - start.lng,
    };
}

/** Degrees clockwise from north of a point, seen from the centre of a placement */
function bearingTo(from: GeoPosition, to: GeoPosition): number {
    const east = (to.lng - from.lng) * Math.cos((from.lat * Math.PI) / 180);
    const north = to.lat - from.lat;
    const degrees = (Math.atan2(east, north) * 180) / Math.PI;
    return ((degrees % 360) + 360) % 360;
}

/** A placement to about 0.1 m and a tenth of a degree, the steps of the fields that show it */
function roundPlacement(placement: MapPlacement): MapPlacement {
    const round = (value: number, places: number) =>
        Math.round(value * 10 ** places) / 10 ** places;
    return {
        lat: round(placement.lat, 6),
        lng: round(placement.lng, 6),
        bearing: round(placement.bearing, 1),
    };
}

/** Bounds around all plans and lines, or `null` when there are none */
function fitBounds(
    overlays: readonly OutdoorMapOverlay[],
    lines: readonly OutdoorMapLine[],
): LngLatBoundsLike | null {
    const all = [
        ...overlays.flatMap((item) => item.corners),
        ...lines.flatMap((line) => line.points),
    ];
    if (!all.length) return null;
    const lngs = all.map((p) => p.lng);
    const lats = all.map((p) => p.lat);
    return [
        [Math.min(...lngs), Math.min(...lats)],
        [Math.max(...lngs), Math.max(...lats)],
    ];
}

/**
 * A CSS colour as `rgba()`, which the map can read. Draws it once, as the
 * browser can give colours such as `oklch()` that the map cannot read.
 */
function cssColor(host: HTMLElement, color: string): string {
    const probe = document.createElement('span');
    probe.style.color = color;
    host.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return computed || '#2563eb';
    context.fillStyle = computed || '#2563eb';
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return `rgba(${r}, ${g}, ${b}, ${a / 255})`;
}

/** A floor plan as a PNG data URL, at most `OVERLAY_PX` on its longest side */
async function drawPlan(map_url: string): Promise<string> {
    const { raw_data, aspect_ratio } = await getMapDetails(map_url);
    if (!raw_data) return '';
    const aspect = aspect_ratio > 0 ? aspect_ratio : 1;
    const width = Math.round(aspect >= 1 ? OVERLAY_PX : OVERLAY_PX * aspect);
    const height = Math.round(aspect >= 1 ? OVERLAY_PX / aspect : OVERLAY_PX);
    const doc = new DOMParser().parseFromString(raw_data, 'image/svg+xml');
    const root = doc.documentElement;
    root.setAttribute('width', `${width}`);
    root.setAttribute('height', `${height}`);
    // Fill the corners exactly, as the corners come from the map size
    root.setAttribute('preserveAspectRatio', 'none');
    const blob = new Blob([new XMLSerializer().serializeToString(doc)], {
        type: 'image/svg+xml',
    });
    const url = URL.createObjectURL(blob);
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d')?.drawImage(image, 0, 0, width, height);
        return canvas.toDataURL('image/png');
    } finally {
        URL.revokeObjectURL(url);
    }
}
