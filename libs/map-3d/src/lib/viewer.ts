import {
    Box3,
    BufferAttribute,
    BufferGeometry,
    CanvasTexture,
    CustomBlending,
    DoubleSide,
    GLSL3,
    Group,
    LinearFilter,
    LinearMipmapLinearFilter,
    LineBasicMaterial,
    LineSegments,
    Mesh,
    MeshBasicMaterial,
    MOUSE,
    OneFactor,
    OneMinusSrcAlphaFactor,
    PerspectiveCamera,
    PlaneGeometry,
    Raycaster,
    Scene,
    ShaderMaterial,
    ShapeUtils,
    Sphere,
    SRGBColorSpace,
    TOUCH,
    Vector2,
    Vector3,
    WebGLRenderer,
    WebGLRenderTarget,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import { MAP_OVERLAY_CLASS } from 'libs/common/src/lib/map.interfaces';
import {
    HIDDEN_ATTR,
    isHidden,
    KIND_ATTR,
    Map3DKind,
    MAP_3D_KINDS,
    mapUnit,
    MAX_HEIGHT,
} from './annotations';
import {
    buildMesh,
    Footprint,
    footprintsOf,
    intersectMesh,
    MeshData,
    MeshHit,
    rangeBounds,
} from './mesh';
import { MapShape, ParsedMap, parseMap, Point2 } from './shapes';

export interface Map3DPoint {
    readonly x: number;
    readonly y: number;
}

export interface Map3DBounds extends Map3DPoint {
    readonly w: number;
    readonly h: number;
}

/** A loaded map, as the 2D map viewer's store returns it */
export interface Map3DDetails {
    raw_data: string;
    element_bounds: Map<string, Map3DBounds>;
    aspect_ratio: number;
}

/** Same shape as the 2D viewer's overlay */
export interface Map3DOverlay {
    ref: string | Map3DPoint | Map3DBounds;
    type: 'point' | 'box';
    contents: HTMLElement | string;
    scale_with_zoom?: boolean;
    hover?: boolean;
    min_zoom?: number;
    z_index?: string | number;
    /** Whether a box covers only the top face of a raised element, not all of it */
    top_face?: boolean;
    /** Degrees clockwise from the top of the map that a point overlay turns to */
    heading?: number;
}

/** Same shape as the 2D viewer's action */
export interface Map3DAction {
    ref: string;
    events: string[];
    priority?: number;
    callback: (p: Map3DPoint) => void;
}

export interface Map3DViewChange {
    zoom: number;
    center: Map3DPoint;
}

/** What is under a click or the pointer on the map */
export interface Map3DPick {
    /** Position on the map, 0 to 1 on each axis */
    point: Map3DPoint;
    /** The drawn element at that position, raised or flat */
    shape: MapShape | null;
    event: PointerEvent | MouseEvent;
}

export interface Map3DViewerOptions {
    /** Loads the map for a URL. Needed for `setMap`. */
    load?: (path: string) => Promise<Map3DDetails>;
}

interface OverlayInstance {
    overlay: Map3DOverlay;
    element: HTMLDivElement;
    last_display?: string;
    last_transform?: string;
    last_size?: string;
    last_clip?: string;
    /** Whether the pointer is over the element of an overlay shown on hover */
    hovered?: boolean;
}

const MAX_ZOOM = 20;
const MIN_ZOOM = 0.5;
/** Fraction of the view left as padding around the map at 100% zoom */
const VIEW_PADDING = 0.05;
/** Extra distance at 100% zoom, as the near edge of a tilted map is wider on screen */
const TILT_MARGIN = 1.12;
/** Lowest the camera goes above the floor, in metres */
const MIN_CAMERA_HEIGHT = 0.1;
/** Vertical field of view in degrees */
const FIELD_OF_VIEW = 30;
/** Darkest a vertical face is drawn before shading, as a linear colour value */
const MIN_SIDE_COLOUR = 0.09;
/** Degrees from straight down the camera starts at */
export const DEFAULT_TILT = 48;
/**
 * The isometric view: degrees from straight down at which the three axes
 * are drawn at equal angles, seen from a corner of the map
 */
const ISOMETRIC_TILT = 54.736;
const ISOMETRIC_BEARING = 45;
/** Field of view in degrees narrow enough to leave no visible perspective */
const ISOMETRIC_FIELD_OF_VIEW = 2;
/** Milliseconds a turn of the view takes */
const TURN_DURATION = 300;
/** Milliseconds the change between the flat drawing of a map and its 3D view takes */
const FLATTEN_DURATION = 800;
/** Least share of their height the raised elements are drawn at */
const MIN_LIFT = 0.001;
/** Furthest the camera tilts from straight down, in degrees */
const MAX_TILT = 78;
/** Highest pixel ratio the view is drawn at */
const MAX_PIXEL_RATIO = 2;
/**
 * Lowest pixel ratio of a screen that needs no multisampling: its pixels
 * are small enough to smooth the edges. Multisampling costs more than the
 * map itself on a large screen, as each pixel is drawn four times: a screen
 * at 1.5 without it draws fewer samples than one at 1 with it.
 */
const SMOOTH_PIXEL_RATIO = 1.5;
/** Milliseconds after the view last moved that it counts as still */
const SETTLE_DELAY = 150;
/** Most cells across the longer side of the map in the grid labels are found in */
const LABEL_CELLS = 512;
/** Metres apart that marks still belong to the same label, such as its lines */
const LABEL_REACH = 0.3;
/** Most metres wide the outline around a label is */
const LABEL_OUTLINE = 0.02;
/** Colours of the outline around light marks and around dark ones */
const LABEL_DARK_OUTLINE = [31, 41, 55];
const LABEL_LIGHT_OUTLINE = [255, 255, 255];
/**
 * Linear light above which a mark is light, and outlined in the dark colour:
 * where white gives it less than 3:1 contrast. Mid tones keep a light
 * outline, which a dark one would read as the edge of each letter.
 */
const LABEL_LIGHT = 0.3;
/** Width of the outline as a share of the width of a label's strokes */
const LABEL_OUTLINE_SHARE = 0.4;
/** Most pixels wide the outline around a label is */
const MAX_LABEL_OUTLINE = 6;
/** How opaque the outline around a label is */
const LABEL_OUTLINE_OPACITY = 0.75;
/** Most cells apart that marks are joined into a label, for a map at a tiny scale */
const MAX_LABEL_REACH = 64;
/** How far texture filtering reaches, in the footprints of a pixel */
const FILTER_REACH = 4;
/**
 * Blending for a texture premultiplied on upload: its colour is already
 * multiplied by its alpha, so it is not multiplied again
 */
const PREMULTIPLIED_BLENDING = {
    transparent: true,
    blending: CustomBlending,
    blendSrc: OneFactor,
    blendDst: OneMinusSrcAlphaFactor,
    blendSrcAlpha: OneFactor,
    blendDstAlpha: OneMinusSrcAlphaFactor,
};
/** Scratch point for a corner of the map */
const _corner_point = new Vector3();
/** Scratch point for `_project` */
const _view_point = new Vector3();
/** Scratch point for `screenPoint` */
const _screen_point = new Vector3();
/** Scratch vectors for the screen boxes of the labels */
const _label_point = new Vector3();
const _label_centre = new Vector3();
const _label_right = new Vector3();
const _label_up = new Vector3();
/** Metres a highlight is drawn above the top of what it marks */
const HIGHLIGHT_LIFT = 0.03;
/**
 * Most cells across the longer side of the map in the grid the space layer
 * is drawn over. It is drawn only over the cells it has anything in, not
 * over the whole floor, as it costs a pass over every pixel of the view.
 */
const LAYER_CELLS = 128;
/** Most samples a texture is filtered with at an angle */
const MAX_ANISOTROPY = 8;
/** Longest side of the map texture in pixels */
const DESKTOP_TEXTURE_SIZE = 4096;
const MOBILE_TEXTURE_SIZE = 2048;
/** Metres across assumed for a map with no 3D view */
const FALLBACK_SPAN = 45;
const GLASS_OPACITY = 0.42;
/** Share of its saturation the floor keeps, so status colours stand out from it */
const FLOOR_SATURATION = 0.5;
/** How far the floor is lightened towards white */
const FLOOR_LIGHTEN = 0.3;
/** Colour that toned raised elements are lightened towards, in linear RGB */
const TONE_COLOUR = [0.85, 0.87, 0.91];
/** Colour of the outline of the element under the pointer that can be acted on */
const POINTED_COLOUR = 0x1f2937;
const SELECT_COLOUR = 0x2563eb;
const HOVER_COLOUR = 0xf59e0b;
/** Colours of debug marks, as the 2D map viewer draws them */
const DEBUG_COLOUR = 0xff00ff;
const DEBUG_BOUNDS_COLOUR = [0, 200 / 255, 1] as const;
const DEBUG_BORDER_COLOUR = [1, 0, 1] as const;
const SVG_NS = 'http://www.w3.org/2000/svg';
/** Groups inside groups that the layer styles follow an annotation through */
const ANNOTATION_DEPTH = 4;
const HIDDEN_CSS = `svg [${HIDDEN_ATTR}] { display: none !important; }`;

/**
 * CSS that leaves only some kinds of element showing when the map is drawn.
 * An element takes the kind of the nearest annotation at or above it.
 * @param shown Whether elements of a kind show
 * @param unannotated Whether elements with no annotation show
 */
function layerCss(
    shown: (kind: Map3DKind) => boolean,
    unannotated: boolean,
): string {
    const rules = unannotated
        ? []
        : ['svg * { visibility: hidden !important; }'];
    for (let depth = 0; depth < ANNOTATION_DEPTH; depth++) {
        const above = `svg ${`[${KIND_ATTR}] `.repeat(depth)}`;
        for (const show of [true, false]) {
            const selectors = MAP_3D_KINDS.filter(
                (kind) => shown(kind) === show,
            )
                .map((kind) => `${above}[${KIND_ATTR}="${kind}"]`)
                .flatMap((selector) => [selector, `${selector} *`]);
            if (!selectors.length) continue;
            rules.push(
                `${selectors.join(', ')} { visibility: ${show ? 'visible' : 'hidden'} !important; }`,
            );
        }
    }
    return `${rules.join('\n')}\n${HIDDEN_CSS}`;
}

/** The floor, which the raised elements take their colour from */
const FLOOR_CSS = layerCss(
    (kind) => kind !== 'label' && kind !== 'space',
    true,
);
const LABEL_CSS = layerCss((kind) => kind === 'label', false);
const SPACE_CSS = layerCss((kind) => kind === 'space', false);

/** Numbers that stand for elements in a texture key, which last while they do */
const ELEMENT_IDS = new WeakMap<Element, number>();
let next_element_id = 0;

function elementId(element: Element): number {
    let id = ELEMENT_IDS.get(element);
    if (id === undefined) ELEMENT_IDS.set(element, (id = next_element_id++));
    return id;
}

/**
 * What the map textures are drawn from besides the SVG itself: which
 * elements are annotated, as labels, spaces or other kinds, and which are
 * hidden. The layers show an annotated element whatever its own styles say,
 * so any annotation counts, but not its height or which raised kind it is.
 * A change of those, such as a desk turned into a seat, leaves the key the
 * same, so the textures are not drawn again for it.
 * @param raw Whether styles refer to the annotations, which makes every
 * value of them count
 */
export function textureKey(svg: Element, raw = false): string {
    if (raw) return rawTextureKey(svg);
    const parts: string[] = [];
    for (const element of Array.from(
        svg.querySelectorAll(`[${KIND_ATTR}], [${HIDDEN_ATTR}]`),
    )) {
        const kind = element.getAttribute(KIND_ATTR);
        const hidden = element.hasAttribute(HIDDEN_ATTR);
        const category =
            kind === 'label' || kind === 'space' ? kind : kind ? 'other' : '';
        parts.push(`${elementId(element)}:${category}:${hidden ? 1 : 0}`);
    }
    return parts.join(' ');
}

/** Every annotation of the map, with its values, for styles that select them */
function rawTextureKey(svg: Element): string {
    const parts: string[] = ['raw'];
    for (const element of [svg, ...Array.from(svg.querySelectorAll('*'))]) {
        const values = Array.from(element.attributes)
            .filter((attribute) => attribute.name.startsWith('data-3d-'))
            .map((attribute) => [attribute.name, attribute.value]);
        if (values.length) {
            parts.push(`${elementId(element)}:${JSON.stringify(values)}`);
        }
    }
    return parts.join(' ');
}

/** Whether CSS in the map or set on the viewer refers to the annotations */
function stylesReferTo3D(svg: Element, styles: string): boolean {
    if (styles.includes('data-3d-')) return true;
    return Array.from(svg.querySelectorAll('style')).some((style) =>
        style.textContent?.includes('data-3d-'),
    );
}

/** A label cut out of the label layer */
interface LabelPart {
    /** Where it is, as a part of the map's width and depth: `[left, top, right, bottom]` */
    region: [number, number, number, number];
    /**
     * Where its own marks are, without the space cut around them, in the
     * same units as `region`. Labels are checked for overlap with it.
     */
    text?: [number, number, number, number];
    texture: CanvasTexture;
    /** Whether it is the whole layer, lying on the floor */
    flat?: boolean;
    /** Size of its texture in texels */
    size?: [number, number];
    /** The cells of the cut that are the label's own, row by row from the top */
    mask?: {
        columns: number;
        rows: number;
        block: number;
        /** Pixels of space around the cells, for the outline */
        offset: number;
        cells: Uint8Array;
    };
}

/** A grid over a drawn layer, read back a pixel a cell */
interface LayerScan {
    columns: number;
    rows: number;
    /** Texels along each side of a cell */
    block: number;
    /** Size of a cell as a part of the layer's width and height */
    cell_u: number;
    cell_v: number;
    /** RGBA of each cell, row by row from the top, alpha above 0 when covered */
    pixels: Uint8Array;
}

/** Cells of a grid over a drawn layer that it has anything in */
interface LayerCells {
    /** Size of a cell as a part of the layer's width and height */
    cell_u: number;
    cell_v: number;
    /** `[row, first column, last column]` of each run of cells */
    runs: [number, number, number][];
}

/** Action events that end a press, which a drag must not trigger */
const RELEASE_EVENTS = new Set(['click', 'mouseup', 'pointerup', 'touchend']);

/** The bearing in degrees of the corner of the map nearest to a bearing */
function nearestCorner(bearing: number): number {
    return (
        Math.round((bearing - ISOMETRIC_BEARING) / 90) * 90 + ISOMETRIC_BEARING
    );
}

/**
 * The bearing in degrees a turn ends on. An isometric view turns the way
 * it was asked to as far as the next corner of the map.
 */
export function turnTarget(
    bearing: number,
    degrees: number,
    isometric: boolean,
): number {
    if (!isometric) return bearing + degrees;
    const quarters = (bearing - ISOMETRIC_BEARING) / 90;
    const next =
        degrees > 0
            ? Math.floor(quarters + 1e-6) + 1
            : Math.ceil(quarters - 1e-6) - 1;
    return next * 90 + ISOMETRIC_BEARING;
}

/**
 * Where a point on the floor is once the view has turned about a centre.
 * @param degrees Change in the bearing of the view, clockwise
 */
export function turnAbout(
    point: readonly [number, number],
    centre: readonly [number, number],
    degrees: number,
): [number, number] {
    const angle = (-degrees * Math.PI) / 180;
    const x = point[0] - centre[0];
    const z = point[1] - centre[1];
    return [
        centre[0] + x * Math.cos(angle) + z * Math.sin(angle),
        centre[1] - x * Math.sin(angle) + z * Math.cos(angle),
    ];
}

/**
 * The centre of the view after a keyboard pan along the screen. A step is a
 * tenth of the view. The step turns with the view in map units, then is
 * scaled to each axis, so it goes straight across the screen of any map.
 * @param bearing Degrees the view is turned, as `Map3DViewer.bearing`
 * @param aspect Width over depth of the map
 * @param across Steps to the right of the screen
 * @param down Steps down the screen
 */
export function panCentre(
    centre: Map3DPoint,
    zoom: number,
    bearing: number,
    aspect: number,
    across: number,
    down: number,
): Map3DPoint {
    const step = 0.1 / zoom;
    const angle = (bearing * Math.PI) / 180;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    return {
        x: centre.x + step * (across * cos - down * sin),
        y: centre.y + step * aspect * (across * sin + down * cos),
    };
}

/**
 * Groups of covered cells of a grid, where cells up to `reach` cells apart
 * belong to one group, such as the lines and marks of a label. The covered
 * cells are grown by half the reach and the grown areas that touch are
 * joined, which takes the same time whatever the reach.
 * @param pixels RGBA values of the grid, a pixel a cell, row by row, with
 * alpha above 0 for a covered cell
 * @returns `boxes`, the `[first column, first row, last column, last row]`
 * of the covered cells of each group, in the order their first cells come
 * row by row, and `membership`, the group of each covered cell or -1
 */
export function cellGroups(
    pixels: ArrayLike<number>,
    columns: number,
    rows: number,
    reach: number,
): { boxes: [number, number, number, number][]; membership: Int32Array } {
    const count = columns * rows;
    const covered = new Uint8Array(count);
    for (let i = 0; i < count; i++) if (pixels[i * 4 + 3] > 0) covered[i] = 1;
    // Each cell grows `before` cells back and `after` cells on, so the grown
    // areas of two cells touch when they are up to `reach` cells apart. A
    // cell is grown when a covered cell is from `after` back to `before` on.
    const before = Math.max(0, Math.floor((reach - 1) / 2));
    const after = Math.max(0, reach - 1 - before);
    const across = new Uint8Array(count);
    for (let row = 0; row < rows; row++) {
        let in_window = 0;
        const offset = row * columns;
        for (let column = -before; column < columns + after; column++) {
            const entering = column + before;
            const leaving = column - after - 1;
            if (entering < columns && covered[offset + entering]) in_window++;
            if (leaving >= 0 && covered[offset + leaving]) in_window--;
            if (column >= 0 && column < columns && in_window > 0) {
                across[offset + column] = 1;
            }
        }
    }
    const grown = new Uint8Array(count);
    for (let column = 0; column < columns; column++) {
        let in_window = 0;
        for (let row = -before; row < rows + after; row++) {
            const entering = row + before;
            const leaving = row - after - 1;
            if (entering < rows && across[entering * columns + column]) {
                in_window++;
            }
            if (leaving >= 0 && across[leaving * columns + column]) in_window--;
            if (row >= 0 && row < rows && in_window > 0) {
                grown[row * columns + column] = 1;
            }
        }
    }
    // Areas of the grown grid, joined with their 8 neighbours
    const area = new Int32Array(count).fill(-1);
    let areas = 0;
    const queue: number[] = [];
    for (let start = 0; start < count; start++) {
        if (!grown[start] || area[start] >= 0) continue;
        area[start] = areas;
        queue.length = 0;
        queue.push(start);
        while (queue.length) {
            const cell = queue.pop()!;
            const c = cell % columns;
            const r = Math.floor(cell / columns);
            for (
                let y = Math.max(0, r - 1);
                y <= Math.min(rows - 1, r + 1);
                y++
            ) {
                for (
                    let x = Math.max(0, c - 1);
                    x <= Math.min(columns - 1, c + 1);
                    x++
                ) {
                    const next = y * columns + x;
                    if (!grown[next] || area[next] >= 0) continue;
                    area[next] = areas;
                    queue.push(next);
                }
            }
        }
        areas++;
    }
    // Groups numbered by their first covered cell, boxed by covered cells
    const group_of_area = new Int32Array(areas).fill(-1);
    const membership = new Int32Array(count).fill(-1);
    const boxes: [number, number, number, number][] = [];
    for (let cell = 0; cell < count; cell++) {
        if (!covered[cell]) continue;
        const c = cell % columns;
        const r = Math.floor(cell / columns);
        let group = group_of_area[area[cell]];
        if (group < 0) {
            group = group_of_area[area[cell]] = boxes.length;
            boxes.push([c, r, c, r]);
        }
        membership[cell] = group;
        const box = boxes[group];
        box[0] = Math.min(box[0], c);
        box[1] = Math.min(box[1], r);
        box[2] = Math.max(box[2], c);
        box[3] = Math.max(box[3], r);
    }
    return { boxes, membership };
}

/**
 * The number of texels along each side of a cell of a grid over a layer:
 * the smallest power of two that leaves at most `max_cells` cells along
 * the longer side.
 */
function cellBlock(width: number, height: number, max_cells: number): number {
    let block = 1;
    while (
        Math.max(Math.ceil(width / block), Math.ceil(height / block)) >
        max_cells
    ) {
        block *= 2;
    }
    return block;
}

/** Linear light of each 8-bit sRGB value */
const LINEAR = Array.from({ length: 256 }, (_, value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});

/** Canvases reused while outlining labels, one after another */
const SCRATCH: HTMLCanvasElement[] = [];

/** An empty canvas of a size, reused from one label to the next */
function scratchCanvas(index: number, width: number, height: number) {
    const canvas = (SCRATCH[index] ??= document.createElement('canvas'));
    if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
    } else {
        canvas.getContext('2d')?.clearRect(0, 0, width, height);
    }
    return canvas;
}

/**
 * Pixels across the strokes of what an image holds: the mean length of the
 * runs of solid pixels along its rows or its columns, whichever is shorter,
 * so the long bars of letters count for little. 0 when it holds nothing.
 * @param data RGBA pixels of the image
 */
export function strokeWidth(
    data: ArrayLike<number>,
    width: number,
    height: number,
): number {
    let solid = 0;
    let row_runs = 0;
    let column_runs = 0;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            if (data[i + 3] < 128) continue;
            solid++;
            if (!x || data[i - 1] < 128) row_runs++;
            if (!y || data[i - width * 4 + 3] < 128) column_runs++;
        }
    }
    if (!solid) return 0;
    return solid / Math.max(row_runs, column_runs);
}

/**
 * Put an outline around what a canvas holds, so it shows over anything of
 * its own colour: dark around light marks and light around dark ones, by
 * the linear light of each mark's own pixels, so dark text beside a white
 * badge is outlined in white. The outline is the marks' shapes drawn in its
 * colours all round them, with the marks drawn again on top, and is a share
 * of the width of their strokes so it does not swamp thin text. The canvas
 * is left as it was when the outline cannot be drawn.
 * @param max_radius Most pixels wide the outline can be
 */
export function outlineLabel(canvas: HTMLCanvasElement, max_radius: number) {
    const { width, height } = canvas;
    const context = canvas.getContext('2d');
    if (!context || !width || !height || max_radius < 1) return;
    const image = context.getImageData(0, 0, width, height);
    const { data } = image;
    const radius = Math.min(
        max_radius,
        Math.max(
            1,
            Math.round(strokeWidth(data, width, height) * LABEL_OUTLINE_SHARE),
        ),
    );
    const shapes = [
        scratchCanvas(0, width, height),
        scratchCanvas(1, width, height),
    ];
    const outline = scratchCanvas(2, width, height);
    const marks = scratchCanvas(3, width, height);
    const contexts = [...shapes, outline, marks].map((_) => _.getContext('2d'));
    if (contexts.some((_) => !_)) return;
    const [light_context, dark_context, outline_context, marks_context] =
        contexts as CanvasRenderingContext2D[];
    // The shapes of the light marks and the dark marks, each in the colour
    // of its outline
    const around_light = light_context.createImageData(width, height);
    const around_dark = dark_context.createImageData(width, height);
    for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3];
        if (!alpha) continue;
        const light =
            0.2126 * LINEAR[data[i]] +
                0.7152 * LINEAR[data[i + 1]] +
                0.0722 * LINEAR[data[i + 2]] >
            LABEL_LIGHT;
        const [target, colour] = light
            ? [around_light, LABEL_DARK_OUTLINE]
            : [around_dark, LABEL_LIGHT_OUTLINE];
        target.data[i] = colour[0];
        target.data[i + 1] = colour[1];
        target.data[i + 2] = colour[2];
        target.data[i + 3] = alpha;
    }
    light_context.putImageData(around_light, 0, 0);
    dark_context.putImageData(around_dark, 0, 0);
    // The outline: each shape drawn all round, at the radius and half of it
    const steps = 8;
    for (const shape of shapes) {
        for (let step = 0; step < steps; step++) {
            const angle = (step / steps) * Math.PI * 2;
            for (const distance of [radius, radius / 2]) {
                outline_context.drawImage(
                    shape,
                    Math.cos(angle) * distance,
                    Math.sin(angle) * distance,
                );
            }
        }
    }
    marks_context.putImageData(image, 0, 0);
    context.clearRect(0, 0, width, height);
    context.globalAlpha = LABEL_OUTLINE_OPACITY;
    context.drawImage(outline, 0, 0);
    context.globalAlpha = 1;
    context.drawImage(marks, 0, 0);
}

/**
 * Scan a drawn layer on the CPU, as the GPU pass does: slower, for when
 * that pass cannot run.
 */
function scanOnCpu(
    canvas: HTMLCanvasElement,
    max_cells: number,
): LayerScan | null {
    const { width, height } = canvas;
    const context = canvas.getContext('2d');
    if (!context || !width || !height) return null;
    const block = cellBlock(width, height, max_cells);
    const columns = Math.ceil(width / block);
    const rows = Math.ceil(height / block);
    const pixels = new Uint8Array(columns * rows * 4);
    const data = context.getImageData(0, 0, width, height).data;
    for (let y = 0; y < height; y++) {
        const row = Math.floor(y / block);
        for (let x = 0; x < width; x++) {
            if (!data[(y * width + x) * 4 + 3]) continue;
            const cell = row * columns + Math.floor(x / block);
            pixels[cell * 4] = 255;
            pixels[cell * 4 + 3] = 255;
        }
    }
    return {
        columns,
        rows,
        block,
        cell_u: block / width,
        cell_v: block / height,
        pixels,
    };
}

/**
 * Distance from a point to the nearest thing drawn: the floor below it, or
 * the box of a raised element. The near plane goes no further than this,
 * as the nearer it is the less exact the depth of everything else.
 * @param boxes Boxes of the meshes' ranges, from `rangeBounds`
 */
export function nearestDrawn(
    point: { x: number; y: number; z: number },
    boxes: readonly Float64Array[],
): number {
    let nearest = Math.max(0, point.y);
    for (const bounds of boxes) {
        for (let i = 0; i < bounds.length; i += 6) {
            if (!(bounds[i] <= bounds[i + 3])) continue;
            const dx = Math.max(
                bounds[i] - point.x,
                0,
                point.x - bounds[i + 3],
            );
            const dy = Math.max(
                bounds[i + 1] - point.y,
                0,
                point.y - bounds[i + 4],
            );
            const dz = Math.max(
                bounds[i + 2] - point.z,
                0,
                point.z - bounds[i + 5],
            );
            nearest = Math.min(nearest, Math.hypot(dx, dy, dz));
        }
    }
    return nearest;
}

/**
 * The cells of a grid over an image that hold anything not transparent,
 * with the cells next to them, as runs along each row.
 * @param pixels RGBA values of the image, row by row
 * @returns `[row, first column, last column]` of each run
 */
export function coveredRuns(
    pixels: ArrayLike<number>,
    width: number,
    height: number,
    columns: number,
    rows: number,
): [number, number, number][] {
    const covered = new Uint8Array(columns * rows);
    for (let y = 0; y < height; y++) {
        const row = Math.min(rows - 1, Math.floor((y * rows) / height));
        const offset = y * width * 4;
        for (let x = 0; x < width; x++) {
            if (!pixels[offset + x * 4 + 3]) continue;
            const column = Math.min(
                columns - 1,
                Math.floor((x * columns) / width),
            );
            covered[row * columns + column] = 1;
        }
    }
    // The cells next to one that is covered take the edge of what is in it,
    // which texture filtering spreads a little
    const grown = new Uint8Array(columns * rows);
    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            if (!covered[row * columns + column]) continue;
            for (let dy = -1; dy <= 1; dy++) {
                for (let dx = -1; dx <= 1; dx++) {
                    const r = row + dy;
                    const c = column + dx;
                    if (r < 0 || r >= rows || c < 0 || c >= columns) continue;
                    grown[r * columns + c] = 1;
                }
            }
        }
    }
    const runs: [number, number, number][] = [];
    for (let row = 0; row < rows; row++) {
        let start = -1;
        for (let column = 0; column <= columns; column++) {
            const on = column < columns && grown[row * columns + column];
            if (on && start < 0) start = column;
            if (!on && start >= 0) {
                runs.push([row, start, column - 1]);
                start = -1;
            }
        }
    }
    return runs;
}

/**
 * Pixel ratio to draw the view at.
 * @param device Pixel ratio of the screen
 */
export function renderPixelRatio(device: number): number {
    return Math.min(device || 1, MAX_PIXEL_RATIO);
}

/**
 * Whether the view is drawn with multisampling to smooth its edges.
 * @param device Pixel ratio of the screen
 */
export function multisampled(device: number): boolean {
    return (device || 1) < SMOOTH_PIXEL_RATIO;
}

/**
 * Whether the view is moving, from the frames drawn after it moved. A view
 * is moving when a frame after a move follows another within `delay`. It
 * stops `delay` after the last of them, when `onSettle` is called.
 */
/**
 * Distance from the centre of the view at which a map seen from straight
 * above is as large on screen as a flat drawing of it.
 * @param depth Depth of the map in metres
 * @param view_height Height of the view in CSS pixels
 * @param field_of_view Vertical field of view of the camera in degrees
 * @param map_height Height in CSS pixels the flat drawing gives the whole map
 */
export function flatDistance(
    depth: number,
    view_height: number,
    field_of_view: number,
    map_height: number,
): number {
    const half_fov = (field_of_view * Math.PI) / 360;
    return (depth * view_height) / (2 * Math.tan(half_fov) * map_height);
}

/**
 * Where the camera is part of the way between the 3D view of a map and the
 * flat drawing of it, which is seen from straight above with no turn.
 * @param view Tilt and bearing in degrees and distance of the 3D view
 * @param flat_distance Distance of the camera for the flat drawing
 * @param amount How flat the map is, from 0 for the 3D view to 1
 */
export function flattenedView(
    view: { tilt: number; bearing: number; distance: number },
    flat_distance: number,
    amount: number,
): { tilt: number; bearing: number; distance: number } {
    const part = 1 - Math.max(0, Math.min(1, amount));
    const bearing = view.bearing - Math.round(view.bearing / 360) * 360;
    return {
        tilt: view.tilt * part,
        bearing: bearing * part,
        distance:
            view.distance > 0 && flat_distance > 0
                ? flat_distance * Math.pow(view.distance / flat_distance, part)
                : view.distance,
    };
}

export class ViewMotion {
    public moving = false;
    private _last_frame = -Infinity;
    private _timer: ReturnType<typeof setTimeout> | null = null;

    constructor(
        private _onSettle: () => void,
        private _delay = SETTLE_DELAY,
    ) {}

    /**
     * Note a frame drawn after the view moved.
     * @param now Time of the frame in milliseconds
     */
    public frame(now: number) {
        this.moving = now - this._last_frame < this._delay;
        this._last_frame = now;
        this._clearTimer();
        if (!this.moving) return;
        this._timer = setTimeout(() => {
            this._timer = null;
            this.moving = false;
            this._onSettle();
        }, this._delay);
    }

    public dispose() {
        this._clearTimer();
        this.moving = false;
    }

    private _clearTimer() {
        if (this._timer !== null) clearTimeout(this._timer);
        this._timer = null;
    }
}

function reducedMotion(): boolean {
    return (
        typeof window !== 'undefined' &&
        !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    );
}

function isMobileDevice(): boolean {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return (
        window.matchMedia('(pointer: coarse)').matches &&
        window.matchMedia('(max-width: 1024px)').matches
    );
}

function cleanCssSelector(selector: string): string {
    const escaped = selector.replace(
        /[!"#$%&'()*+,.\/;<=>?@[\\\]^`{|}~]/g,
        '\\$&',
    );
    return escaped
        .split(' ')
        .map((part) => part.replace(/^\\/, ''))
        .join(' ');
}

function pointInRing(x: number, y: number, ring: readonly Point2[]): boolean {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
            inside = !inside;
        }
    }
    return inside;
}

function distanceToSegment(x: number, y: number, a: Point2, b: Point2): number {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = dx * dx + dy * dy;
    const t = length
        ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / length))
        : 0;
    return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t));
}

/**
 * Corners of the smallest convex shape around points, in order around it.
 * For the few corners of an overlay box, so a simple sort is enough.
 */
export function convexHull(
    points: readonly (readonly [number, number])[],
): [number, number][] {
    const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (sorted.length < 3) return sorted.map(([x, y]) => [x, y]);
    const cross = (
        o: readonly number[],
        a: readonly number[],
        b: readonly number[],
    ) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    // Monotone chain: the lower and then the upper side of the shape
    const half = (list: (readonly [number, number])[]) => {
        const out: (readonly [number, number])[] = [];
        for (const point of list) {
            while (
                out.length >= 2 &&
                cross(out[out.length - 2], out[out.length - 1], point) <= 0
            ) {
                out.pop();
            }
            out.push(point);
        }
        out.pop();
        return out;
    };
    return [...half(sorted), ...half([...sorted].reverse())].map(([x, y]) => [
        x,
        y,
    ]);
}

/**
 * ID of the smallest element whose bounds hold a point, as the 2D map
 * viewer finds it, or '' for none.
 * @param point Position on the map, 0 to 1 on each axis
 */
export function elementAt(
    element_bounds: ReadonlyMap<string, Map3DBounds> | undefined,
    point: Map3DPoint,
): string {
    let best = '';
    let best_area = Number.POSITIVE_INFINITY;
    for (const [id, bounds] of element_bounds || []) {
        if (
            point.x < bounds.x ||
            point.x > bounds.x + bounds.w ||
            point.y < bounds.y ||
            point.y > bounds.y + bounds.h
        ) {
            continue;
        }
        const area = bounds.w * bounds.h;
        if (area < best_area) {
            best = id;
            best_area = area;
        }
    }
    return best;
}

/** Whether a point in SVG user units is on a drawn element. */
export function shapeContains(
    shape: MapShape,
    x: number,
    y: number,
    tolerance: number,
): boolean {
    const [min_x, min_y, max_x, max_y] = shape.bbox;
    const reach = tolerance + shape.stroke_width / 2;
    if (
        x < min_x - reach ||
        x > max_x + reach ||
        y < min_y - reach ||
        y > max_y + reach
    ) {
        return false;
    }
    if (shape.has_fill) {
        for (const polygon of shape.polygons) {
            if (
                pointInRing(x, y, polygon.outer) &&
                !polygon.holes.some((hole) => pointInRing(x, y, hole))
            ) {
                return true;
            }
        }
    }
    if (!shape.has_stroke && shape.has_fill) return false;
    for (const sub of shape.subpaths) {
        const count = sub.points.length;
        const segments = sub.closed ? count : count - 1;
        for (let i = 0; i < segments; i++) {
            const distance = distanceToSegment(
                x,
                y,
                sub.points[i],
                sub.points[(i + 1) % count],
            );
            if (distance <= reach) return true;
        }
    }
    return false;
}

/**
 * Draws a map in 3D: the SVG as the floor, with the elements it marks as
 * raised standing on it. Takes the same calls as the 2D `MapViewer`, so a
 * host can use either.
 */
export class Map3DViewer {
    public readonly container: HTMLElement;
    public readonly canvas: HTMLCanvasElement;
    public readonly overlays: HTMLElement;
    public map: Map3DDetails | null = null;
    /** The parsed map. Annotations changed on it show after `refresh()`. */
    public parsed: ParsedMap | null = null;
    public footprints: Footprint[] = [];
    /** Size in pixels of the floor texture. Its canvas is released once on the GPU. */
    public map_image: { width: number; height: number } | null = null;
    public styles_string = '';
    /** Target of the view on the map, 0 to 1 on each axis */
    public center: Map3DPoint = { x: 0.5, y: 0.5 };
    /** 1 fits the whole map in the view */
    public zoom = 1;
    public disable_zoom = false;
    public disable_pan = false;
    /** Whether the view is locked to the isometric one */
    public isometric = false;
    public onViewChange: ((event: Map3DViewChange) => void) | null = null;
    /** Called after the overlays move to a new view, to draw what follows them */
    public onOverlaysMoved: (() => void) | null = null;
    /** Called for a click that was not a drag */
    public onPick: ((pick: Map3DPick) => void) | null = null;
    /** Called when the element under the pointer changes. Set to track hover. */
    public onHover: ((shape: MapShape | null) => void) | null = null;
    /** Whether to draw debugging info: element bounds, view centre and draw stats */
    public debug = false;
    /** Live debugging details, filled while debug mode is on */
    public debug_info = {
        /** Pointer position on the map, 0 to 1 on each axis */
        pointer: null as Map3DPoint | null,
        /** ID of the smallest map element under the pointer */
        hover_id: '',
        /** ID of the map element highlighted from the debug panel */
        highlight_id: '',
        /** What the pointer is over: a raised kind with its heights, or the floor */
        surface: '',
        /** Duration of the last frame in milliseconds */
        last_draw_ms: 0,
        /** Number of frames over the last second */
        draws_last_second: 0,
        /** WebGL draw calls and triangles of the last frame */
        draw_calls: 0,
        triangles: 0,
    };
    public readonly texture_mode = '3d';

    private _renderer: WebGLRenderer;
    private _scene = new Scene();
    private _camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 5000);
    private _controls: OrbitControls;
    private _raycaster = new Raycaster();
    private _texture: CanvasTexture | null = null;
    private _space_texture: CanvasTexture | null = null;
    private _floor: Mesh<BufferGeometry, MeshBasicMaterial>;
    /**
     * Labels, each a billboard that faces the camera and stands upright,
     * drawn over everything else
     */
    private _labels = new Group();
    /**
     * Each label cut out of the label layer: where it is on the map, as a
     * part of its width and depth (`[left, top, right, bottom]`), and its
     * own texture
     */
    private _label_parts: LabelPart[] = [];
    /** Size of a cell of the grid the labels were found in, as a part of the layer */
    private _label_cell: [number, number] | null = null;
    /** Cells apart that marks were joined into a label */
    private _label_reach = 0;
    /** Width in pixels of the label layer the labels were cut from */
    private _label_layer_width = 0;
    /** Width in pixels of the outline around the labels */
    private _label_outline = 0;
    /** Box around each label, which turns to face the camera */
    private _label_bounds = new Float64Array(0);
    private _solid: Mesh<BufferGeometry, MeshBasicMaterial>;
    private _glass: Mesh<BufferGeometry, MeshBasicMaterial>;
    /**
     * The glass again, writing depth and no colour once it has been drawn,
     * so the areas of spaces are hidden behind glass as they are behind walls
     */
    private _glass_depth: Mesh<BufferGeometry, MeshBasicMaterial>;
    /**
     * Areas of bookable spaces, drawn on the floor apart from the rest of it
     * so what stands in a space keeps its own colour
     */
    private _spaces: Mesh<BufferGeometry, MeshBasicMaterial>;
    private _selection: LineSegments<BufferGeometry, LineBasicMaterial>;
    private _selection_fill: Mesh<BufferGeometry, MeshBasicMaterial>;
    private _hover: LineSegments<BufferGeometry, LineBasicMaterial>;
    private _hover_fill: Mesh<BufferGeometry, MeshBasicMaterial>;
    private _meshes: ReturnType<typeof buildMesh> | null = null;
    /**
     * Outlines in metres of the raised elements whose outlines were
     * simplified for their mesh, by shape index, to highlight what is drawn
     */
    private _simplified_by_shape = new Map<
        number,
        readonly { outer: Point2[]; holes: Point2[][] }[]
    >();
    /** Boxes around the ranges of each mesh, to find what a ray hits quickly */
    private _bounds: { solid: Float64Array; glass: Float64Array } | null = null;
    /** Box around each highlight, which can reach past the meshes' boxes */
    private _outline_bounds = new Map<object, Float64Array>();
    /** Map size in metres */
    private _width = 1;
    private _depth = 1;
    /** SVG user units per metre */
    private _unit = 1;
    private _load?: (path: string) => Promise<Map3DDetails>;
    private _map_path = '';
    private _image_generation = 0;
    /** Cells of the layer grid the space layer is drawn over */
    private _layer_cells: {
        spaces: LayerCells | null;
    } = { spaces: null };
    /** Counts the drawings of the layers, so cells found for an older one are dropped */
    private _layer_generation = 0;
    /** The pass that finds the cells of a layer */
    private _layer_pass: {
        scene: Scene;
        material: ShaderMaterial;
        quad: Mesh;
    } | null = null;
    /** Quads over the cells of each layer, which the layer is drawn with when near enough */
    private _layer_geometry: {
        spaces: BufferGeometry | null;
    } = { spaces: null };
    /** Texture key of the textures on show, and of those being drawn */
    private _texture_key: string | null = null;
    private _pending_texture_key: string | null = null;
    private _image_frame_id: number | null = null;
    private _draw_frame_id: number | null = null;
    private _notify_frame_id: number | null = null;
    /** Whether the view is moving, while which what is under the pointer is not checked */
    private _motion = new ViewMotion(() => this._queueHoverCheck());
    /** Media query that changes when the screen's pixel ratio does */
    private _pixel_ratio_query: MediaQueryList | null = null;
    private _onPixelRatioChange = () => {
        this._watchPixelRatio();
        // The ratio drawn at is capped, so a change can leave it the same
        const ratio = renderPixelRatio(window.devicePixelRatio);
        if (ratio !== this._renderer.getPixelRatio()) this._invalidate();
    };
    /** Whether the view moved since the last frame was drawn */
    private _moved_since_frame = false;
    private _resize_observer: ResizeObserver | null = null;
    /** Whether the view has been sized to its container */
    private _sized = false;
    /** Size of the container in CSS pixels, as of the last resize */
    private _view_size = { width: 1, height: 1 };
    private _overlay_instances: OverlayInstance[] = [];
    private _actions: Map3DAction[] = [];
    /** Outline and tint of the element under the pointer that an action is set on */
    private _pointed: LineSegments<BufferGeometry, LineBasicMaterial>;
    private _pointed_fill: Mesh<BufferGeometry, MeshBasicMaterial>;
    private _pointed_ref = '';
    /** The shapes drawn by the element with each ID and by the elements inside it */
    private _shapes_by_id: Map<string, MapShape[]> | null = null;
    /** CSS that shows, in the space layer, the elements the host has set a fill on */
    private _styled_css = '';
    /** Whether any overlay is only shown while its element is hovered */
    private _has_hover_overlays = false;
    private _action_handlers = new Map<string, (e: Event) => void>();
    private _action_last_triggered = new Map<string, number>();
    private _pointer_down: Map3DPoint | null = null;
    /** Set once the press moves more than 5px or adds a finger, so its release is not an action */
    private _dragged = false;
    /** Pointers pressed on the map now */
    private _pointers = new Set<number>();
    private _hover_shape: MapShape | null = null;
    /** Elements outlined as selected and as hovered */
    private _highlighted: readonly MapShape[] = [];
    private _hovered: MapShape | null = null;
    /** Where the pointer last was, for the hover check on the next frame */
    private _hover_pointer: { clientX: number; clientY: number } | null = null;
    private _hover_frame_id: number | null = null;
    /** Height in metres of the top of each raised element, by element ID */
    private _top_by_id = new Map<string, number>();
    private _top_by_shape = new Map<number, number>();
    /** The turn being animated: angles in degrees and when it started */
    private _turn: {
        tilt: number;
        from: number;
        to: number;
        start: number;
    } | null = null;
    private _turn_frame_id: number | null = null;
    /**
     * Set while the map is flattened or changing between the flat drawing
     * and the 3D view: how flat it is, from 0 to 1, the angles in degrees of
     * the 3D view, and the height in CSS pixels the flat drawing gives the
     * whole map at zoom 1
     */
    private _flat: {
        amount: number;
        tilt: number;
        bearing: number;
        height: number;
    } | null = null;
    /** The change of `_flat.amount` being animated */
    private _flat_move: {
        from: number;
        to: number;
        start: number;
        duration: number;
        done: () => void;
    } | null = null;
    private _flat_frame_id: number | null = null;
    /** Share of their height the raised elements are drawn at */
    private _lift = 1;
    /** How far the floor is paled and the raised elements toned, from 0 to 1 */
    private _mute = { value: 1 };
    /** Settles once the labels of the textures on show are cut out */
    private _labelled: Promise<void> = Promise.resolve();
    /** Bearing in degrees the view had when its centre was last set */
    private _pivot_bearing = 0;
    private _destroyed = false;
    private _listeners: [EventTarget, string, EventListener][] = [];
    /** Debug mode: map border and element bounds, at the tops of the elements */
    private _debug_bounds: LineSegments<BufferGeometry, LineBasicMaterial>;
    private _debug_highlight: LineSegments<BufferGeometry, LineBasicMaterial>;
    private _debug_highlight_fill: Mesh<BufferGeometry, MeshBasicMaterial>;
    /** ID outlined by `_debug_highlight` */
    private _debug_outlined = '';
    /** Mark at the centre of the view, which the camera looks at */
    private _debug_cross: HTMLElement | null = null;
    private _debug_draw_count = 0;
    private _debug_count_start = 0;

    constructor(el: Element, options: Map3DViewerOptions = {}) {
        this.container = el as HTMLElement;
        this._load = options.load;
        this.container.replaceChildren();
        this.container.style.overflow = 'hidden';
        this.container.style.touchAction = 'none';

        // Multisampling is chosen for the screen the view opens on and kept,
        // as a WebGL context cannot change it. A window moved to another
        // screen keeps it until the view is made again.
        this._renderer = new WebGLRenderer({
            antialias: multisampled(window.devicePixelRatio),
            alpha: true,
        });
        this._renderer.setPixelRatio(renderPixelRatio(window.devicePixelRatio));
        this._watchPixelRatio();
        this._renderer.outputColorSpace = SRGBColorSpace;
        this.canvas = this._renderer.domElement;
        this.canvas.style.cssText =
            'position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;';
        this.container.appendChild(this.canvas);
        this.overlays = document.createElement('div');
        this.overlays.style.cssText =
            'position: absolute; inset: 0; z-index: 0; pointer-events: none;';
        this.container.appendChild(this.overlays);

        const floor = new MeshBasicMaterial({ transparent: true });
        floor.onBeforeCompile = (shader) => {
            shader.uniforms['mute'] = this._mute;
            shader.fragmentShader = `uniform float mute;\n${shader.fragmentShader.replace(
                '#include <map_fragment>',
                `#include <map_fragment>
                float floor_grey = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
                diffuseColor.rgb = mix(vec3(floor_grey), diffuseColor.rgb, mix(1.0, ${FLOOR_SATURATION.toFixed(3)}, mute));
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), ${FLOOR_LIGHTEN.toFixed(3)} * mute);`,
            )}`;
        };
        this._floor = new Mesh(new BufferGeometry(), floor);
        // Only the side of a face towards the camera is drawn: tops face up
        // and sides face out, and the faces below them are never seen
        const solid = new MeshBasicMaterial({
            vertexColors: true,
        });
        // The red channel of a vertex colour is its shade, below 1 on a
        // vertical face, and the green channel is its tone. Vertical faces
        // darker than MIN_SIDE_COLOUR are drawn at it, so the faces of
        // black walls show.
        solid.onBeforeCompile = (shader) => {
            shader.uniforms['mute'] = this._mute;
            shader.fragmentShader = `uniform float mute;\n${shader.fragmentShader.replace(
                '#include <color_fragment>',
                `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${TONE_COLOUR.map((_) => _.toFixed(3)).join(', ')}), vColor.g * mute);
                if (vColor.r < 0.99) diffuseColor.rgb = max(diffuseColor.rgb, vec3(${MIN_SIDE_COLOUR.toFixed(3)}));
                diffuseColor.rgb *= vColor.r;`,
            )}`;
        };
        this._solid = new Mesh(new BufferGeometry(), solid);
        this._glass = new Mesh(
            new BufferGeometry(),
            new MeshBasicMaterial({
                vertexColors: true,
                side: DoubleSide,
                transparent: true,
                opacity: GLASS_OPACITY,
                depthWrite: false,
            }),
        );
        this._spaces = new Mesh(
            new BufferGeometry(),
            new MeshBasicMaterial({
                ...PREMULTIPLIED_BLENDING,
                depthWrite: false,
                // Lies in the plane of the floor and is drawn over it
                polygonOffset: true,
                polygonOffsetFactor: -2,
                polygonOffsetUnits: -2,
            }),
        );
        this._glass_depth = new Mesh(
            new BufferGeometry(),
            new MeshBasicMaterial({
                transparent: true,
                colorWrite: false,
                side: DoubleSide,
            }),
        );
        this._floor.renderOrder = -4;
        this._glass.renderOrder = -3;
        this._glass_depth.renderOrder = -2;
        this._spaces.renderOrder = -1;
        this._spaces.visible = false;
        this._selection = this._outline(SELECT_COLOUR);
        this._selection_fill = this._tint(SELECT_COLOUR, 0.4);
        this._hover = this._outline(HOVER_COLOUR);
        this._hover_fill = this._tint(HOVER_COLOUR, 0.25);
        this._pointed = this._outline(POINTED_COLOUR);
        this._pointed_fill = this._tint(0xffffff, 0.3);
        this._debug_bounds = new LineSegments(
            new BufferGeometry(),
            new LineBasicMaterial({
                vertexColors: true,
                depthTest: false,
                transparent: true,
                opacity: 0.6,
            }),
        );
        this._debug_bounds.renderOrder = 8;
        this._debug_bounds.frustumCulled = false;
        this._debug_bounds.visible = false;
        this._debug_highlight = this._outline(DEBUG_COLOUR);
        this._debug_highlight_fill = this._tint(DEBUG_COLOUR, 0.25);
        this._floor.visible = false;
        this._scene.add(
            this._floor,
            this._solid,
            this._glass,
            this._glass_depth,
            this._spaces,
            this._labels,
            this._pointed_fill,
            this._hover_fill,
            this._selection_fill,
            this._pointed,
            this._hover,
            this._selection,
            this._debug_bounds,
            this._debug_highlight_fill,
            this._debug_highlight,
        );

        this._controls = new OrbitControls(this._camera);
        // A script can make a press with a pointer that is not active, such
        // as the default pointerId 0. The controls capture the pointer of each
        // press, which throws for that pointer, so the press stops here. This
        // listens before the controls connect, so it hears the press first.
        this._listen(this.container, 'pointerdown', (e) => {
            const event = e as PointerEvent;
            if (event.isTrusted) return;
            try {
                this.container.setPointerCapture(event.pointerId);
            } catch {
                event.stopImmediatePropagation();
            }
        });
        this._controls.connect(this.container);
        this._controls.screenSpacePanning = false;
        this._controls.zoomToCursor = true;
        this._controls.minPolarAngle = 0;
        this._controls.maxPolarAngle = (MAX_TILT * Math.PI) / 180;
        this._controls.mouseButtons = {
            LEFT: MOUSE.PAN,
            MIDDLE: MOUSE.DOLLY,
            RIGHT: MOUSE.ROTATE,
        };
        this._controls.touches = { ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_ROTATE };
        this._controls.addEventListener('change', () => this._onControls());

        this._resize_observer = new ResizeObserver(() => this._onResize());
        // The canvas fills the padding box of the container, which the view
        // is sized from, whatever its border or padding do
        this._resize_observer.observe(this.canvas);

        this._listen(this.container, 'pointerdown', (e) => {
            const event = e as PointerEvent;
            this._cancelTurn();
            // A primary pointer starts a new gesture, which also drops a release
            // that never arrived. A second finger makes it a pinch.
            if (event.isPrimary) this._pointers.clear();
            this._dragged = this._pointers.size > 0;
            this._pointers.add(event.pointerId);
            this._pointer_down = { x: event.clientX, y: event.clientY };
            this._cancelHoverFrame();
            // The controls have captured the pointer, which sends the click
            // to the container and not to content placed over the map
            if (
                this.overlays.contains(event.target as Node) &&
                this.container.hasPointerCapture(event.pointerId)
            ) {
                this.container.releasePointerCapture(event.pointerId);
            }
        });
        // A press can end away from the map, or over content that released
        // the pointer, so its release is heard on the whole page
        const page = this.container.ownerDocument || document;
        for (const name of ['pointerup', 'pointercancel']) {
            this._listen(page, name, (e) => {
                this._pointers.delete((e as PointerEvent).pointerId);
                // A drag moved the map under the pointer
                if (this._dragged) this._queueHoverCheck();
            });
        }
        this._listen(this.container, 'click', (e) => this._onClick(e));
        this._listen(this.container, 'pointermove', (e) =>
            this._onPointerMove(e as PointerEvent),
        );
        this._listen(this.container, 'pointerleave', () => {
            this._cancelHoverFrame();
            this._hover_pointer = null;
            this._setHover(null);
            this._showHoverOverlays(null);
            this._setPointed(null);
            if (this.debug) this._setDebugPointer(null, null);
        });
        // The texture canvases are released after upload, so draw them again
        this._listen(this.canvas, 'webglcontextrestored', () => {
            // The textures' canvases are empty, so nothing draws from them,
            // and scans under way are of the textures that were lost
            this._texture_key = null;
            this._pending_texture_key = null;
            this._setTextures(null, null, null);
            this._renderMapImage();
            this._invalidate();
        });
        this._onResize();
        this._placeCamera(DEFAULT_TILT, 0);
    }

    /**
     * Degrees the camera is tilted from straight down. For a flattened map,
     * the tilt of its 3D view.
     */
    public get tilt(): number {
        if (this._flat) return this._flat.tilt;
        const offset = this._camera.position.clone().sub(this._controls.target);
        return (
            (Math.atan2(Math.hypot(offset.x, offset.z), offset.y) * 180) /
            Math.PI
        );
    }

    /** Degrees the view is rotated clockwise from the map's own orientation */
    public get bearing(): number {
        if (this._flat) return this._flat.bearing;
        const offset = this._camera.position.clone().sub(this._controls.target);
        return (-Math.atan2(offset.x, offset.z) * 180) / Math.PI;
    }

    public get overlay_count(): number {
        return this._overlay_instances.length;
    }

    /** Width over depth of the map on show */
    public get aspect(): number {
        return this._width / this._depth || 1;
    }

    /** SVG user units per metre of the map on show */
    public get unit(): number {
        return this._unit;
    }

    /** Size in metres of the map on show */
    public get size(): { width: number; depth: number } {
        return { width: this._width, depth: this._depth };
    }

    public async setMap(path: string) {
        if (!this._load) throw new Error('No map loader');
        this._map_path = path;
        const map = await this._load(path);
        if (this._map_path !== path || this._destroyed) return;
        this.setMapData(map);
        if (!(await this.draw())) throw new Error('Failed to draw the map');
    }

    /**
     * Show a map that is already loaded.
     * @param parsed The map already parsed, to share it with an editing session
     */
    public setMapData(map: Map3DDetails, parsed?: ParsedMap) {
        // Parse first, so a map that fails to parse leaves the old one whole
        const next = parsed || parseMap(map.raw_data);
        this.map = map;
        this.parsed = next;
        // The previous map's textures do not fit this one
        this._image_generation++;
        this._texture_key = null;
        this._pending_texture_key = null;
        this._setTextures(null, null, null);
        // The outlined elements belong to the previous map
        this._highlighted = [];
        this._hovered = null;
        this._hover_shape = null;
        this._setOutline(this._selection, this._selection_fill, []);
        this._setOutline(this._hover, this._hover_fill, []);
        this._shapes_by_id = null;
        this._pointed_ref = '';
        this._setOutline(this._pointed, this._pointed_fill, []);
        this.container.style.cursor = '';
        this.debug_info.hover_id = '';
        this.debug_info.surface = '';
        this._debug_outlined = '';
        this.refresh();
        // What is under the pointer is on the new map
        this._queueHoverCheck();
    }

    /**
     * Draw the map's textures now, not on the next frame. Resolves `false`
     * when the browser cannot draw the map, and `true` when drawn or when a
     * later change replaced this drawing.
     */
    public draw(): Promise<boolean> {
        if (this._image_frame_id !== null) {
            cancelAnimationFrame(this._image_frame_id);
            this._image_frame_id = null;
        }
        return this._doRenderMapImage();
    }

    /**
     * Rebuild the raised elements from the annotations on the parsed map.
     * Call after changing them.
     */
    public refresh() {
        if (!this.parsed) return;
        const { view_box, svg } = this.parsed;
        const span = Math.max(view_box.width, view_box.height);
        const { tilt, bearing } = this;
        this._unit = mapUnit(svg) || span / FALLBACK_SPAN;
        this._width = view_box.width / this._unit;
        this._depth = view_box.height / this._unit;
        this.footprints = footprintsOf(this.parsed, mapUnit(svg));

        const texture_size = this._textureSize();
        this._meshes = buildMesh(this.footprints, {
            width: this._width,
            depth: this._depth,
            texel: this._width / texture_size.width,
        });
        this._bounds = {
            solid: rangeBounds(this._meshes.solid),
            glass: rangeBounds(this._meshes.glass),
        };
        this._setGeometry(this._solid, this._meshes.solid, this._bounds.solid);
        this._setGeometry(this._glass, this._meshes.glass, this._bounds.glass);
        this._glass_depth.geometry = this._glass.geometry;
        this._glass_depth.visible = this._glass.visible;

        const floor = new BufferGeometry();
        floor.setAttribute(
            'position',
            new BufferAttribute(
                new Float32Array([
                    0,
                    0,
                    0,
                    this._width,
                    0,
                    0,
                    this._width,
                    0,
                    this._depth,
                    0,
                    0,
                    this._depth,
                ]),
                3,
            ),
        );
        floor.setAttribute(
            'uv',
            new BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2),
        );
        floor.setIndex([0, 2, 1, 0, 3, 2]);
        const previous_floor = this._floor.geometry;
        this._floor.geometry = floor;
        this._setLayerGeometry();
        this._setLabels();
        previous_floor.dispose();

        this._top_by_id.clear();
        this._top_by_shape.clear();
        this._simplified_by_shape.clear();
        for (const [index, polygons] of this._meshes.simplified) {
            this._simplified_by_shape.set(
                this.footprints[index].shape,
                polygons,
            );
        }
        for (const footprint of this.footprints) {
            this._top_by_shape.set(footprint.shape, footprint.top);
            let current: Element | null = footprint.element;
            while (current) {
                const id = current.getAttribute('id');
                if (id) {
                    this._top_by_id.set(
                        id,
                        Math.max(this._top_by_id.get(id) || 0, footprint.top),
                    );
                }
                current = current.parentElement;
            }
        }
        this._placeCamera(tilt, bearing);
        // Outlines follow the new tops of what they mark
        if (this._highlighted.length) {
            this._setOutline(
                this._selection,
                this._selection_fill,
                this._highlighted,
            );
        }
        if (this._hovered) {
            this._setOutline(this._hover, this._hover_fill, [this._hovered]);
        }
        if (this.debug) {
            this._drawDebugBounds();
            this._outlineDebug(true);
        }
        // Most changes, such as heights, do not change what the textures show.
        // A new scale can change which marks are near enough to be a label.
        const key = this._textureKey();
        const cell = this._label_cell;
        const regroup =
            !!cell &&
            (this._labelReach(...cell) !== this._label_reach ||
                this._outlineRadius(this._label_layer_width) !==
                    this._label_outline);
        if (regroup) this._texture_key = null;
        if (key !== this._texture_key && key !== this._pending_texture_key) {
            this._renderMapImage();
        }
        this._invalidate();
    }

    public setCenter(point: Map3DPoint) {
        const center = {
            x: Math.max(0, Math.min(1, point.x)),
            y: Math.max(0, Math.min(1, point.y)),
        };
        if (
            Math.abs(center.x - this.center.x) < 1e-6 &&
            Math.abs(center.y - this.center.y) < 1e-6
        ) {
            return;
        }
        this.center = center;
        const target = this._controls.target;
        const dx = center.x * this._width - target.x;
        const dz = center.y * this._depth - target.z;
        target.x += dx;
        target.z += dz;
        this._camera.position.x += dx;
        this._camera.position.z += dz;
        this._moved();
    }

    public setZoom(new_zoom: number) {
        new_zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, new_zoom));
        if (Math.abs(new_zoom - this.zoom) < 1e-6) return;
        this.zoom = new_zoom;
        this._applyZoom();
        this._moved();
    }

    /**
     * Set the camera angles in degrees, keeping the zoom. An isometric view
     * keeps its tilt and turns about the middle of the map.
     */
    public setAngles(tilt: number, bearing: number) {
        this._cancelTurn();
        if (this.isometric) tilt = ISOMETRIC_TILT;
        // Angles the view already has draw nothing new
        let turned = bearing - this.bearing;
        turned -= Math.round(turned / 360) * 360;
        const tilted = Math.max(0.01, Math.min(MAX_TILT, tilt)) - this.tilt;
        if (Math.abs(turned) < 1e-4 && Math.abs(tilted) < 1e-4) return;
        this._placeCamera(tilt, bearing);
        this._moved();
        // An isometric turn can move the centre, which hosts keep in step with
        this._notifyViewChange();
    }

    /**
     * Turn the map on screen as a short animation, by an angle in degrees
     * clockwise. An isometric view turns the same way to the next corner of
     * the map, about the middle of the map.
     */
    public turnBy(degrees: number) {
        // The bearing is the camera's, which goes round the other way to the map
        degrees = -degrees;
        const tilt = this.isometric ? ISOMETRIC_TILT : this.tilt;
        const from = this.bearing;
        // A turn asked for during another carries on from where that one was going
        let target = this._turn ? this._turn.to : from;
        // The bearing is read back between -180 and 180
        target += Math.round((from - target) / 360) * 360;
        const to = turnTarget(target, degrees, this.isometric);
        this._cancelTurn();
        if (reducedMotion()) return this.setAngles(tilt, to);
        this._turn = { tilt, from, to, start: performance.now() };
        this._stepTurn();
    }

    /** Whole map in view from the default angle */
    public resetView() {
        this._cancelTurn();
        this.zoom = 1;
        this.center = { x: 0.5, y: 0.5 };
        if (this.isometric)
            this._placeCamera(ISOMETRIC_TILT, ISOMETRIC_BEARING);
        else this._placeCamera(DEFAULT_TILT, 0);
        this._moved();
    }

    /**
     * Lock the view to an isometric one, or free it again. Locked, the tilt
     * is fixed and there is no perspective. The map can be moved, zoomed
     * and turned, and it turns about its middle.
     */
    public setIsometric(isometric: boolean) {
        if (isometric === this.isometric) return;
        this._cancelTurn();
        const bearing = isometric ? nearestCorner(this.bearing) : this.bearing;
        this.isometric = isometric;
        this._camera.fov = isometric ? ISOMETRIC_FIELD_OF_VIEW : FIELD_OF_VIEW;
        this._camera.updateProjectionMatrix();
        const tilt = (ISOMETRIC_TILT * Math.PI) / 180;
        this._controls.minPolarAngle = isometric ? tilt : 0;
        this._controls.maxPolarAngle = isometric
            ? tilt
            : (MAX_TILT * Math.PI) / 180;
        // The view goes to its corner where it is, not about the middle of the map
        this._pivot_bearing = bearing;
        this._placeCamera(isometric ? ISOMETRIC_TILT : DEFAULT_TILT, bearing);
        this._moved();
        this._notifyViewChange();
    }

    /**
     * Show the map as a flat drawing of it: seen from straight above with
     * no turn, nothing raised, and in the colours of the drawing. It stays
     * so until `raise` is called, and takes no input meanwhile.
     * @param height Height in CSS pixels at which the flat drawing shows the
     * whole map at zoom 1
     */
    public flatten(height: number) {
        this._cancelFlatMove();
        const { tilt, bearing } = this;
        this._flat = { amount: 1, tilt, bearing, height };
        this._applyFlat(tilt, bearing);
    }

    /**
     * Raise a flattened map into its 3D view, as an animation. Resolves once
     * the map is in its 3D view, or when another change takes over.
     */
    public raise(): Promise<void> {
        if (!this._flat) return Promise.resolve();
        return this._moveFlat(0);
    }

    /**
     * Flatten the 3D view into the flat drawing of the map, as an animation.
     * The map then stays flat. Resolves once it is flat, or when another
     * change takes over.
     * @param height Height in CSS pixels at which the flat drawing shows the
     * whole map at zoom 1
     */
    public lower(height: number): Promise<void> {
        this._cancelTurn();
        const { tilt, bearing } = this;
        this._flat = { amount: this._flat?.amount ?? 0, tilt, bearing, height };
        return this._moveFlat(1);
    }

    /** Whether the map is flattened, or changing to or from its flat drawing */
    public get flattened(): boolean {
        return !!this._flat;
    }

    /**
     * Resolves once the labels of the map as it was last drawn are on show,
     * which is some time after its textures are.
     */
    public ready(): Promise<void> {
        return this._labelled;
    }

    /**
     * A copy of the view as it is drawn now, without the content placed over
     * the map, or `null` when it cannot be copied.
     */
    public snapshot(): HTMLCanvasElement | null {
        if (this._destroyed || !this.canvas.width || !this.canvas.height) {
            return null;
        }
        const copy = document.createElement('canvas');
        copy.width = this.canvas.width;
        copy.height = this.canvas.height;
        const context = copy.getContext('2d');
        if (!context) return null;
        // The canvas keeps its drawing only until the browser next shows it
        this._drawFrame(performance.now());
        context.drawImage(this.canvas, 0, 0);
        return copy;
    }

    public setFixedResolution(_megapixels: number) {}

    public setOptions(options: {
        disable_zoom?: boolean;
        disable_pan?: boolean;
    }) {
        this.disable_zoom = !!options?.disable_zoom;
        this.disable_pan = !!options?.disable_pan;
        this._controls.enableZoom = !this.disable_zoom;
        this._controls.enablePan = !this.disable_pan;
        this._controls.enableRotate = this._canRotate();
    }

    /**
     * Draw debugging info over the map: the map border, the bounds of each
     * element at the height of its top, a mark at the centre of the view and
     * an outline of the element under the pointer. Clicks are logged.
     */
    public setDebug(enabled: boolean) {
        if (enabled === this.debug) return;
        this.debug = enabled;
        this._debug_draw_count = 0;
        this._debug_count_start = performance.now();
        if (enabled) {
            const cross = document.createElement('div');
            cross.style.cssText =
                'position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 1;';
            cross.innerHTML = `<svg width="17" height="17" viewBox="0 0 17 17"><path d="M0 8.5h17M8.5 0v17" stroke="#f00" /></svg>`;
            this.container.appendChild(cross);
            this._debug_cross = cross;
            this._drawDebugBounds();
            this._queueHoverCheck();
        } else {
            this._debug_cross?.remove();
            this._debug_cross = null;
            this._debug_bounds.visible = false;
            this.debug_info.pointer = null;
            this.debug_info.hover_id = '';
            this.debug_info.highlight_id = '';
            this.debug_info.surface = '';
        }
        this._outlineDebug();
        this._invalidate();
    }

    /** Outline a map element while debug mode is on, or none for '' */
    public setDebugHighlight(ref: string) {
        if (this.debug_info.highlight_id === ref) return;
        this.debug_info.highlight_id = ref;
        this._outlineDebug();
    }

    /** Pan along the screen, in steps of a tenth of the view. */
    public panBy(across: number, down: number) {
        this.setCenter(
            panCentre(
                this.center,
                this.zoom,
                this.bearing,
                this.aspect,
                across,
                down,
            ),
        );
        this._notifyViewChange();
    }

    public focusOn(ref: string) {
        const bounds = this.map?.element_bounds.get(ref);
        if (!bounds) return;
        this.setCenter({
            x: bounds.x + bounds.w / 2,
            y: bounds.y + bounds.h / 2,
        });
        this._notifyViewChange();
    }

    /**
     * Outline drawn elements as selected, and clear the hovered one. The
     * same selection again draws nothing new.
     */
    public setHighlight(selected: readonly MapShape[]) {
        const same =
            selected.length === this._highlighted.length &&
            selected.every((shape, i) => shape === this._highlighted[i]);
        if (!same) {
            this._highlighted = [...selected];
            this._setOutline(this._selection, this._selection_fill, selected);
        }
        this.setHover(null);
    }

    /** Outline one drawn element as hovered, or none. The same one again draws nothing new. */
    public setHover(hover: MapShape | null) {
        if (hover === this._hovered) return;
        this._hovered = hover;
        this._setOutline(this._hover, this._hover_fill, hover ? [hover] : []);
    }

    public setOverlays(overlays: Map3DOverlay[]) {
        const old_wrappers = new Map<Node, HTMLDivElement>();
        for (const { overlay, element } of this._overlay_instances) {
            if (typeof overlay.contents === 'string') element.remove();
            else old_wrappers.set(overlay.contents, element);
        }
        this._overlay_instances = [];

        const wrappers: HTMLDivElement[] = [];
        for (const overlay of overlays) {
            const reused =
                typeof overlay.contents === 'string'
                    ? undefined
                    : old_wrappers.get(overlay.contents);
            if (reused) old_wrappers.delete(overlay.contents as Node);
            const element = reused || document.createElement('div');
            element.style.cssText =
                'position: absolute; top: 0; left: 0; display: flex; align-items: center; justify-content: center; transform-origin: center center; pointer-events: none;';
            if (overlay.z_index != null) {
                element.style.zIndex = `${overlay.z_index}`;
            }
            element.classList.add(MAP_OVERLAY_CLASS);
            element.classList.toggle('map-overlay-hover', !!overlay.hover);
            element.classList.remove('map-overlay-hovered');
            if (typeof overlay.contents === 'string') {
                element.innerHTML = overlay.contents;
            } else if (overlay.contents.parentNode !== element) {
                element.appendChild(overlay.contents);
            }
            wrappers.push(element);
            this._overlay_instances.push({ overlay, element });
        }
        this._has_hover_overlays = overlays.some((_) => _.hover);
        for (const element of old_wrappers.values()) element.remove();

        let expected = this.overlays.firstChild;
        for (const element of wrappers) {
            if (element === expected) {
                expected = element.nextSibling;
            } else {
                this.overlays.insertBefore(element, expected);
            }
        }
        this._updateOverlayPositions();
        this._queueHoverCheck();
    }

    public setActions(actions: Map3DAction[]) {
        for (const [event_name, handler] of this._action_handlers) {
            this.container.removeEventListener(event_name, handler);
        }
        this._action_handlers.clear();
        this._action_last_triggered.clear();
        this._actions = actions;
        const event_names = new Set(actions.flatMap((_) => _.events));
        for (const event_name of event_names) {
            const handler = (e: Event) =>
                this._handleActionEvent(
                    event_name,
                    e as PointerEvent | TouchEvent,
                );
            this._action_handlers.set(event_name, handler);
            this.container.addEventListener(event_name, handler);
        }
    }

    /** Apply CSS to the map's SVG elements. Mapping of CSS selector to declarations. */
    public setStyles(styles: Record<string, string>) {
        let style_content = '';
        let styled = '';
        for (const [selector, css_text] of Object.entries(styles)) {
            if (!css_text) continue;
            const clean = cleanCssSelector(selector);
            style_content += `svg ${clean} { ${css_text} }\n`;
            if (/(^|[;\s])fill\s*:/.test(css_text) && !clean.includes(',')) {
                styled += `svg ${clean}, svg ${clean} * { visibility: visible !important; }\n`;
            }
        }
        if (style_content !== this.styles_string) {
            this.styles_string = style_content;
            this._styled_css = styled;
            this._renderMapImage();
        }
    }

    public destroy() {
        this._destroyed = true;
        this._map_path = '';
        this._image_generation++;
        this._resize_observer?.disconnect();
        this._resize_observer = null;
        this._motion.dispose();
        this._pixel_ratio_query?.removeEventListener(
            'change',
            this._onPixelRatioChange,
        );
        this._pixel_ratio_query = null;
        for (const [target, name, handler] of this._listeners) {
            target.removeEventListener(name, handler);
        }
        this._listeners = [];
        for (const [event_name, handler] of this._action_handlers) {
            this.container.removeEventListener(event_name, handler);
        }
        this._action_handlers.clear();
        this._actions = [];
        for (const id of [
            this._image_frame_id,
            this._draw_frame_id,
            this._notify_frame_id,
            this._turn_frame_id,
            this._hover_frame_id,
        ]) {
            if (id !== null) cancelAnimationFrame(id);
        }
        this._cancelFlatMove();
        for (const instance of this._overlay_instances) {
            instance.element.remove();
        }
        this._overlay_instances = [];
        this._controls.dispose();
        // Some meshes share a geometry, which is disposed of once
        const geometries = new Set<BufferGeometry>(
            [this._layer_geometry.spaces].filter(
                (geometry): geometry is BufferGeometry => !!geometry,
            ),
        );
        this._clearLabels();
        for (const object of [
            this._floor,
            this._solid,
            this._glass,
            this._glass_depth,
            this._spaces,
            this._selection,
            this._selection_fill,
            this._hover,
            this._hover_fill,
            this._pointed,
            this._pointed_fill,
            this._debug_bounds,
            this._debug_highlight,
            this._debug_highlight_fill,
        ]) {
            geometries.add(object.geometry);
            object.material.dispose();
        }
        for (const geometry of geometries) geometry.dispose();
        this._layer_pass?.material.dispose();
        this._layer_pass?.quad.geometry.dispose();
        this._layer_pass = null;
        this._texture?.dispose();
        this._space_texture?.dispose();
        this._renderer.dispose();
        this._renderer.forceContextLoss();
        this.map_image = null;
        this.container.replaceChildren();
    }

    /** Animate how flat the map is to an amount, from where it is now. */
    private _moveFlat(to: number): Promise<void> {
        this._cancelFlatMove();
        const flat = this._flat;
        if (!flat) return Promise.resolve();
        const from = flat.amount;
        if (reducedMotion() || from === to) {
            this._endFlatMove(to);
            return Promise.resolve();
        }
        return new Promise<void>((done) => {
            this._flat_move = {
                from,
                to,
                start: performance.now(),
                duration: FLATTEN_DURATION * Math.abs(to - from),
                done,
            };
            this._stepFlat();
        });
    }

    private _stepFlat() {
        const move = this._flat_move;
        const flat = this._flat;
        if (!move || !flat || this._destroyed) return;
        const progress = Math.min(
            1,
            (performance.now() - move.start) / move.duration,
        );
        if (progress >= 1) {
            this._flat_move = null;
            this._endFlatMove(move.to);
            return move.done();
        }
        const eased =
            progress < 0.5
                ? 4 * progress ** 3
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        flat.amount = move.from + (move.to - move.from) * eased;
        this._applyFlat(flat.tilt, flat.bearing);
        this._flat_frame_id = requestAnimationFrame(() => {
            this._flat_frame_id = null;
            this._stepFlat();
        });
    }

    /** Leave the map as flat as an amount. At 0 it is the 3D view again. */
    private _endFlatMove(amount: number) {
        const flat = this._flat;
        if (!flat) return;
        const { tilt, bearing } = flat;
        flat.amount = amount;
        if (amount <= 0) this._flat = null;
        this._applyFlat(tilt, bearing);
        if (!this._flat) {
            this._notifyViewChange();
            this._queueHoverCheck();
        }
    }

    private _cancelFlatMove() {
        if (this._flat_frame_id !== null) {
            cancelAnimationFrame(this._flat_frame_id);
        }
        this._flat_frame_id = null;
        const move = this._flat_move;
        this._flat_move = null;
        move?.done();
    }

    /**
     * Draw the map as flat as it now is: the height of what is raised, the
     * colours, and the camera, for a 3D view at the angles given in degrees.
     */
    private _applyFlat(tilt: number, bearing: number) {
        const amount = this._flat?.amount ?? 0;
        this._lift = Math.max(MIN_LIFT, 1 - amount);
        for (const object of [
            this._solid,
            this._glass,
            this._glass_depth,
            this._selection,
            this._selection_fill,
            this._hover,
            this._hover_fill,
            this._pointed,
            this._pointed_fill,
            this._debug_bounds,
            this._debug_highlight,
            this._debug_highlight_fill,
        ]) {
            object.scale.y = this._lift;
        }
        this._mute.value = 1 - amount;
        this._controls.enabled = !this._flat;
        this._placeCamera(tilt, bearing);
        this._moved();
    }

    private _stepTurn() {
        const turn = this._turn;
        if (!turn || this._destroyed) return;
        const progress = Math.min(
            1,
            (performance.now() - turn.start) / TURN_DURATION,
        );
        const eased = 1 - Math.pow(1 - progress, 3);
        this._placeCamera(turn.tilt, turn.from + (turn.to - turn.from) * eased);
        this._moved();
        this._notifyViewChange();
        if (progress >= 1) {
            this._turn = null;
            return;
        }
        this._turn_frame_id = requestAnimationFrame(() => {
            this._turn_frame_id = null;
            this._stepTurn();
        });
    }

    private _cancelTurn() {
        if (this._turn_frame_id !== null) {
            cancelAnimationFrame(this._turn_frame_id);
        }
        this._turn_frame_id = null;
        this._turn = null;
    }

    private _canRotate(): boolean {
        return !(this.disable_zoom && this.disable_pan);
    }

    private _listen(target: EventTarget, name: string, handler: EventListener) {
        target.addEventListener(name, handler);
        this._listeners.push([target, name, handler]);
    }

    private _outline(colour: number) {
        const lines = new LineSegments(
            new BufferGeometry(),
            new LineBasicMaterial({
                color: colour,
                depthTest: false,
                transparent: true,
            }),
        );
        lines.renderOrder = 10;
        lines.frustumCulled = false;
        return lines;
    }

    /** A see-through colour drawn over elements to mark them */
    private _tint(colour: number, opacity: number) {
        const mesh = new Mesh(
            new BufferGeometry(),
            new MeshBasicMaterial({
                color: colour,
                opacity,
                transparent: true,
                depthTest: false,
                depthWrite: false,
                side: DoubleSide,
            }),
        );
        mesh.renderOrder = 9;
        mesh.frustumCulled = false;
        mesh.visible = false;
        return mesh;
    }

    private _setGeometry(
        mesh: Mesh<BufferGeometry>,
        data: MeshData,
        bounds: Float64Array,
    ) {
        const geometry = new BufferGeometry();
        geometry.setAttribute(
            'position',
            new BufferAttribute(data.positions, 3),
        );
        geometry.setAttribute('uv', new BufferAttribute(data.uvs, 2));
        geometry.setAttribute('color', new BufferAttribute(data.colors, 3));
        geometry.setIndex(new BufferAttribute(data.indices, 1));
        // The boxes of the ranges hold every vertex, so no pass over them
        const box = new Box3();
        for (let i = 0; i < bounds.length; i += 6) {
            if (!(bounds[i] <= bounds[i + 3])) continue;
            box.expandByPoint(
                new Vector3(bounds[i], bounds[i + 1], bounds[i + 2]),
            );
            box.expandByPoint(
                new Vector3(bounds[i + 3], bounds[i + 4], bounds[i + 5]),
            );
        }
        geometry.boundingSphere = box.isEmpty()
            ? new Sphere()
            : box.getBoundingSphere(new Sphere());
        mesh.geometry.dispose();
        mesh.geometry = geometry;
        mesh.visible = data.indices.length > 0;
    }

    /** Outline drawn elements at the height of their tops, and tint the areas they fill. */
    private _setOutline(
        lines: LineSegments<BufferGeometry>,
        fill: Mesh<BufferGeometry>,
        shapes: readonly MapShape[],
    ) {
        const positions: number[] = [];
        const fill_positions: number[] = [];
        const fill_indices: number[] = [];
        const view_box = this.parsed?.view_box;
        if (view_box) {
            const metres = (point: Point2): Point2 => [
                (point[0] - view_box.x) / this._unit,
                (point[1] - view_box.y) / this._unit,
            ];
            for (const shape of shapes) {
                // A hidden element is not drawn, so it is not outlined
                if (isHidden(shape.element)) continue;
                const y =
                    (this._top_by_shape.get(shape.index) || 0) + HIGHLIGHT_LIFT;
                // A simplified element is outlined as its mesh is drawn
                const simplified = this._simplified_by_shape.get(shape.index);
                const outlines = simplified
                    ? simplified.flatMap((polygon) =>
                          [polygon.outer, ...polygon.holes].map((points) => ({
                              points,
                              closed: true,
                          })),
                      )
                    : shape.subpaths.map((sub) => ({
                          points: sub.points.map(metres),
                          closed: sub.closed,
                      }));
                for (const { points, closed } of outlines) {
                    const count = points.length;
                    const segments = closed ? count : count - 1;
                    for (let i = 0; i < segments; i++) {
                        const [ax, az] = points[i];
                        const [bx, bz] = points[(i + 1) % count];
                        positions.push(ax, y, az, bx, y, bz);
                    }
                }
                if (!shape.has_fill) continue;
                const polygons =
                    simplified ||
                    shape.polygons.map((polygon) => ({
                        outer: polygon.outer.map(metres),
                        holes: polygon.holes.map((hole) => hole.map(metres)),
                    }));
                for (const polygon of polygons) {
                    const first = fill_positions.length / 3;
                    for (const ring of [polygon.outer, ...polygon.holes]) {
                        for (const [px, pz] of ring) {
                            fill_positions.push(px, y, pz);
                        }
                    }
                    try {
                        const faces = ShapeUtils.triangulateShape(
                            polygon.outer.map((p) => new Vector2(p[0], p[1])),
                            polygon.holes.map((hole) =>
                                hole.map((p) => new Vector2(p[0], p[1])),
                            ),
                        );
                        for (const [a, b, c] of faces) {
                            fill_indices.push(first + a, first + b, first + c);
                        }
                    } catch {
                        // The outline still marks an area that cannot be triangulated
                    }
                }
            }
        }
        const geometry = new BufferGeometry();
        geometry.setAttribute(
            'position',
            new BufferAttribute(new Float32Array(positions), 3),
        );
        lines.geometry.dispose();
        lines.geometry = geometry;
        lines.visible = positions.length > 0;

        const fill_geometry = new BufferGeometry();
        fill_geometry.setAttribute(
            'position',
            new BufferAttribute(new Float32Array(fill_positions), 3),
        );
        fill_geometry.setIndex(fill_indices);
        fill.geometry.dispose();
        fill.geometry = fill_geometry;
        fill.visible = fill_indices.length > 0;

        const box = [
            Infinity,
            Infinity,
            Infinity,
            -Infinity,
            -Infinity,
            -Infinity,
        ];
        for (const list of [positions, fill_positions]) {
            for (let i = 0; i < list.length; i++) {
                const axis = i % 3;
                box[axis] = Math.min(box[axis], list[i]);
                box[axis + 3] = Math.max(box[axis + 3], list[i]);
            }
        }
        this._outline_bounds.set(lines, new Float64Array(box));
        this._invalidate();
    }

    /** Distance from the target at which the whole map fits the view */
    private _fitDistance(): number {
        const half_fov = (this._camera.fov * Math.PI) / 360;
        const aspect = this._camera.aspect || 1;
        let across = this._width;
        let up = this._depth;
        let margin = TILT_MARGIN;
        if (this.isometric) {
            // Seen from a corner, the diagonals of the map lie across and up the view
            across = (this._width + this._depth) / Math.SQRT2;
            up = across * Math.cos((ISOMETRIC_TILT * Math.PI) / 180);
            margin = 1;
        }
        const by_height = up / 2 / Math.tan(half_fov);
        const by_width = across / 2 / (Math.tan(half_fov) * aspect);
        return (
            (Math.max(by_height, by_width) * margin) / (1 - VIEW_PADDING * 2)
        );
    }

    /** Keep the near and far planes close around the map, for depth precision at any distance */
    private _fitClipPlanes() {
        const camera = this._camera;
        const distance = camera.position.distanceTo(this._controls.target);
        // Tops are as high as the highest base and height together
        const reach = Math.hypot(this._width, this._depth) + MAX_HEIGHT * 2;
        const far = distance + reach;
        // Nothing drawn is nearer than the floor or the nearest raised
        // element, less the lift of a highlight. A point that far away is
        // nearest to the camera's plane at a corner of the view.
        const nearest = this._bounds
            ? nearestDrawn(camera.position, [
                  this._bounds.solid,
                  this._bounds.glass,
                  ...this._outline_bounds.values(),
                  this._label_bounds,
              ])
            : camera.position.y;
        const tan_up = Math.tan((camera.fov * Math.PI) / 360);
        const tan_across = tan_up * (camera.aspect || 1);
        const corner = 1 / Math.sqrt(1 + tan_up ** 2 + tan_across ** 2);
        const near = Math.min(
            far / 2,
            Math.max(
                far / 20000,
                distance - reach,
                (nearest - HIGHLIGHT_LIFT * 2) * corner * 0.95,
            ),
        );
        if (near === this._camera.near && far === this._camera.far) return;
        this._camera.near = near;
        this._camera.far = far;
        this._camera.updateProjectionMatrix();
    }

    private _applyLimits() {
        const fit = this._fitDistance();
        this._controls.minDistance = fit / MAX_ZOOM;
        this._controls.maxDistance = fit / MIN_ZOOM;
    }

    /** Put the camera at the distance the zoom gives, at the angles it has. */
    private _applyZoom() {
        // A flattened map has its own distance, between its two views
        if (this._flat) return this._placeCamera(this.tilt, this.bearing);
        const offset = this._camera.position.clone().sub(this._controls.target);
        if (!(offset.lengthSq() > 0)) return;
        offset.setLength(this._fitDistance() / this.zoom);
        this._camera.position.copy(this._controls.target).add(offset);
    }

    /**
     * Place the camera for a tilt and bearing of the 3D view, in degrees. A
     * flattened map keeps them as the angles of its 3D view, and its camera
     * goes part of the way to straight above.
     */
    private _placeCamera(tilt: number, bearing: number) {
        tilt = Math.max(0.01, Math.min(MAX_TILT, tilt));
        let view = { tilt, bearing, distance: this._fitDistance() / this.zoom };
        this._pivot(bearing);
        const flat = this._flat;
        if (flat) {
            flat.tilt = tilt;
            flat.bearing = bearing;
            view = flattenedView(
                view,
                flatDistance(
                    this._depth,
                    this._view_size.height,
                    this._camera.fov,
                    flat.height * this.zoom,
                ),
                flat.amount,
            );
        }
        const polar = (Math.max(0.01, view.tilt) * Math.PI) / 180;
        const azimuth = (-view.bearing * Math.PI) / 180;
        const distance = view.distance;
        const target = this._controls.target.set(
            this.center.x * this._width,
            0,
            this.center.y * this._depth,
        );
        this._camera.position.set(
            target.x + distance * Math.sin(polar) * Math.sin(azimuth),
            distance * Math.cos(polar),
            target.z + distance * Math.sin(polar) * Math.cos(azimuth),
        );
        this._camera.lookAt(target);
        this._applyLimits();
    }

    /**
     * Move the centre of an isometric view for a turn to a bearing, so the
     * map turns about its middle and not about the centre of the view.
     */
    private _pivot(bearing: number) {
        let turned = bearing - this._pivot_bearing;
        turned -= Math.round(turned / 360) * 360;
        this._pivot_bearing = bearing;
        if (!this.isometric || Math.abs(turned) < 1e-6) return;
        const [x, z] = turnAbout(
            [this.center.x * this._width, this.center.y * this._depth],
            [this._width / 2, this._depth / 2],
            turned,
        );
        this.center = {
            x: Math.max(0, Math.min(1, x / this._width)),
            y: Math.max(0, Math.min(1, z / this._depth)),
        };
    }

    private _onControls() {
        const target = this._controls.target;
        if (this.isometric) {
            // The controls turned the camera about the centre of the view
            const offset = this._camera.position.clone().sub(target);
            this.center = {
                x: target.x / this._width,
                y: target.z / this._depth,
            };
            this._pivot(this.bearing);
            target.set(
                this.center.x * this._width,
                0,
                this.center.y * this._depth,
            );
            this._camera.position.copy(target).add(offset);
        } else this._pivot_bearing = this.bearing;
        // Keep the point the camera turns about on the floor and on the map
        const x = Math.max(0, Math.min(this._width, target.x));
        const z = Math.max(0, Math.min(this._depth, target.z));
        if (x !== target.x || z !== target.z || target.y !== 0) {
            this._camera.position.x += x - target.x;
            this._camera.position.z += z - target.z;
            this._camera.position.y = Math.max(
                MIN_CAMERA_HEIGHT,
                this._camera.position.y - target.y,
            );
            target.set(x, 0, z);
        }
        this.center = { x: x / this._width, y: z / this._depth };
        this.zoom =
            this._fitDistance() /
            (this._camera.position.distanceTo(target) || 1);
        this._moved();
        this._notifyViewChange();
    }

    private _onResize() {
        const width = this.container.clientWidth || 1;
        const height = this.container.clientHeight || 1;
        // A resize to the size the view already has draws nothing new
        const size = this._view_size;
        if (this._sized && size.width === width && size.height === height) {
            return;
        }
        this._sized = true;
        this._view_size = { width, height };
        this._renderer.setSize(width, height, false);
        this._camera.aspect = width / height;
        this._camera.updateProjectionMatrix();
        // Keep the zoom level, which is relative to the size of the view
        this._applyZoom();
        this._applyLimits();
        this._invalidate();
    }

    private _textureSize(): { width: number; height: number } {
        const aspect = this.map?.aspect_ratio || this._width / this._depth || 1;
        const limit = Math.min(
            isMobileDevice() ? MOBILE_TEXTURE_SIZE : DESKTOP_TEXTURE_SIZE,
            this._renderer.capabilities.maxTextureSize || MOBILE_TEXTURE_SIZE,
        );
        return aspect >= 1
            ? { width: limit, height: Math.max(1, Math.round(limit / aspect)) }
            : { width: Math.max(1, Math.round(limit * aspect)), height: limit };
    }

    private _renderMapImage() {
        if (this._image_frame_id !== null) {
            cancelAnimationFrame(this._image_frame_id);
        }
        this._image_frame_id = requestAnimationFrame(() => {
            this._image_frame_id = null;
            this._doRenderMapImage();
        });
    }

    /** Draw the textures. Resolves `false` only when the floor cannot be drawn. */
    private async _doRenderMapImage(): Promise<boolean> {
        if (!this.map?.raw_data || !this.parsed) return true;
        const generation = ++this._image_generation;
        const key = this._textureKey();
        this._pending_texture_key = key;
        const { width, height } = this._textureSize();
        const has_labels = !!this.parsed.svg.querySelector(
            `[${KIND_ATTR}="label"]`,
        );
        // Fills set by the host, such as a booking status, are drawn in the
        // space layer too, where the floor's muted colours do not reach them
        const styled = this._styled_css;
        const has_spaces =
            !!styled ||
            !!this.parsed.svg.querySelector(`[${KIND_ATTR}="space"]`);
        const svg_text = new XMLSerializer().serializeToString(this.parsed.svg);
        const [floor, labels, spaces] = await Promise.all([
            this._rasterise(svg_text, width, height, FLOOR_CSS),
            has_labels
                ? this._rasterise(svg_text, width, height, LABEL_CSS)
                : null,
            // Spaces are flat fills, so half the size loses only edge sharpness
            has_spaces
                ? this._rasterise(
                      svg_text,
                      Math.max(1, Math.round(width / 2)),
                      Math.max(1, Math.round(height / 2)),
                      `${SPACE_CSS}\n${styled}`,
                  )
                : null,
        ]);
        if (generation !== this._image_generation || this._destroyed) {
            return true;
        }
        this._pending_texture_key = null;
        if (!floor) {
            console.error('Failed to load map image');
            return false;
        }
        // The map changed back while this was drawn, such as by an undo
        const current = this._textureKey();
        if (key !== current) {
            if (current !== this._texture_key) this._renderMapImage();
            return true;
        }
        this._setTextures(floor, spaces, labels);
        this._texture_key = key;
        return true;
    }

    private _textureKey(): string {
        const svg = this.parsed?.svg;
        if (!svg) return '';
        return textureKey(svg, stylesReferTo3D(svg, this.styles_string));
    }

    /** Replace the textures. A layer with no canvas is not drawn. */
    private _setTextures(
        floor: HTMLCanvasElement | null,
        spaces: HTMLCanvasElement | null,
        labels: HTMLCanvasElement | null,
    ) {
        // Sizes of the layers, before the textures take the canvases
        const label_size = labels && [labels.width, labels.height];
        const space_size = spaces && [spaces.width, spaces.height];
        this.map_image = floor
            ? { width: floor.width, height: floor.height }
            : null;
        this._texture?.dispose();
        this._texture = floor ? this._textureOf(floor) : null;
        for (const mesh of [this._floor, this._solid, this._glass]) {
            mesh.material.map = this._texture;
            mesh.material.needsUpdate = true;
        }
        this._floor.visible = !!floor;

        this._space_texture?.dispose();
        this._space_texture = null;
        if (spaces) {
            this._space_texture = this._textureOf(spaces);
            this._space_texture.premultiplyAlpha = true;
        }
        this._spaces.material.map = this._space_texture;
        this._spaces.material.needsUpdate = true;
        this._spaces.visible = !!spaces;

        // The labels show once they are found in their layer
        this._clearLabels();

        // The space layer covers the floor until its cells are known
        this._layer_cells = { spaces: null };
        this._setLayerGeometry();
        this._invalidate();
        const generation = ++this._layer_generation;
        const current = () =>
            generation === this._layer_generation && !this._destroyed;
        const space_texture = this._space_texture;
        if (space_texture && space_size) {
            this._cellsOf(space_texture, space_size[0], space_size[1])
                .then((spaces) => {
                    if (!current()) return;
                    this._layer_cells = { spaces };
                    this._setLayerGeometry();
                    this._invalidate();
                })
                // The space layer keeps covering the floor
                .catch(() => undefined);
        }
        if (labels) {
            // Nothing reads the layer once its labels are cut out, unless it
            // is the labels' texture, which empties it once uploaded
            const release = () => {
                labels.width = 0;
                labels.height = 0;
            };
            this._labelled = this._findLabels(labels, current).then((kept) => {
                if (!kept) release();
            }, release);
        } else this._labelled = Promise.resolve();
    }

    /** The cells of a grid over a drawn layer that it has anything in, as runs */
    private async _cellsOf(
        texture: CanvasTexture,
        width: number,
        height: number,
    ): Promise<LayerCells | null> {
        const scan = await this._scanCells(texture, width, height, LAYER_CELLS);
        if (!scan) return null;
        const { columns, rows, pixels } = scan;
        return {
            cell_u: scan.cell_u,
            cell_v: scan.cell_v,
            runs: coveredRuns(pixels, columns, rows, columns, rows),
        };
    }

    /**
     * Which cells of a grid over a drawn layer it has anything in. Each cell
     * is a square of texels, the smallest power of two that leaves at most
     * `max_cells` cells along the longer side. The GPU reads every texel of
     * each cell and marks the cell when any is not transparent, so nothing
     * faint is missed. Only the small grid is read back, without waiting on
     * the GPU. Resolves `null` when the pass could not be drawn.
     * @param width Size of the layer in texels
     * @returns A pixel a cell, row by row from the top, alpha above 0 for
     * a cell with anything in it
     */
    private async _scanCells(
        texture: CanvasTexture,
        width: number,
        height: number,
        max_cells: number,
    ): Promise<LayerScan | null> {
        if (!width || !height) return null;
        let block = 1;
        while (
            Math.max(Math.ceil(width / block), Math.ceil(height / block)) >
            max_cells
        ) {
            block *= 2;
        }
        const columns = Math.ceil(width / block);
        const rows = Math.ceil(height / block);
        const renderer = this._renderer;
        // The texture goes to the GPU now, which empties its canvas
        renderer.initTexture(texture);
        const pass = this._layerPass();
        pass.material.uniforms['layer'].value = texture;
        pass.material.uniforms['size'].value.set(width, height);
        pass.material.uniforms['block'].value = block;
        const target = new WebGLRenderTarget(columns, rows, {
            depthBuffer: false,
        });
        const pixels = new Uint8Array(columns * rows * 4);
        const previous = renderer.getRenderTarget();
        try {
            renderer.setRenderTarget(target);
            renderer.render(pass.scene, this._camera);
        } finally {
            renderer.setRenderTarget(previous);
            pass.material.uniforms['layer'].value = null;
        }
        try {
            await renderer.readRenderTargetPixelsAsync(
                target,
                0,
                0,
                columns,
                rows,
                pixels,
            );
        } finally {
            target.dispose();
        }
        // A pass that did not run, such as when the shader could not be
        // made, finds nothing
        if (!pixels[0]) return null;
        return {
            columns,
            rows,
            block,
            cell_u: block / width,
            cell_v: block / height,
            pixels,
        };
    }

    /**
     * Find the labels in the label layer and cut each out into a texture of
     * its own: the marks near enough to each other to be one label, with a
     * cell around them. A label's cut clears the cells of any other label
     * inside it, and each texture is filtered on its own.
     * @param current Whether the layer is still the one on show
     * @returns Whether the layer is kept as the labels' texture
     */
    private async _findLabels(
        canvas: HTMLCanvasElement,
        current: () => boolean,
    ): Promise<boolean> {
        const { width, height } = canvas;
        // A texture to scan with, which leaves the canvas to cut from. The
        // scan reads only its full size, so it has no smaller levels.
        const scan_texture = new CanvasTexture(canvas);
        scan_texture.generateMipmaps = false;
        scan_texture.minFilter = LinearFilter;
        let scan: LayerScan | null = null;
        try {
            scan = await this._scanCells(
                scan_texture,
                width,
                height,
                LABEL_CELLS,
            );
        } catch {
            scan = null;
        } finally {
            scan_texture.dispose();
        }
        if (!current()) return false;
        scan ??= scanOnCpu(canvas, LABEL_CELLS);
        if (!scan) return false;
        const { columns, rows, block } = scan;
        const reach = this._labelReach(scan.cell_u, scan.cell_v);
        const { boxes, membership } = cellGroups(
            scan.pixels,
            columns,
            rows,
            reach,
        );
        // Each label with a cell around it, in cells of the grid
        const cuts = boxes.map((box) => ({
            first_column: Math.max(0, box[0] - 1),
            first_row: Math.max(0, box[1] - 1),
            last_column: Math.min(columns - 1, box[2] + 1),
            last_row: Math.min(rows - 1, box[3] + 1),
        }));
        const area = cuts.reduce(
            (sum, cut) =>
                sum +
                (cut.last_column - cut.first_column + 1) *
                    (cut.last_row - cut.first_row + 1) *
                    block *
                    block,
            0,
        );
        let parts: LabelPart[];
        if (area > width * height) {
            // Labels whose boxes hold each other would need more than the
            // layer itself, so the layer lies on the floor as one
            const texture = this._textureOf(canvas);
            texture.premultiplyAlpha = true;
            parts = [{ region: [0, 0, 1, 1], texture, flat: true }];
        } else {
            parts = cuts.map((cut, id) => {
                const [first_column, first_row, last_column, last_row] =
                    boxes[id];
                return {
                    ...this._cutLabel(canvas, scan, membership, cut, id),
                    text: [
                        (first_column * block) / width,
                        (first_row * block) / height,
                        Math.min(width, (last_column + 1) * block) / width,
                        Math.min(height, (last_row + 1) * block) / height,
                    ],
                };
            });
        }
        this._clearLabels();
        this._label_parts = parts;
        this._label_cell = [scan.cell_u, scan.cell_v];
        this._label_reach = reach;
        this._label_layer_width = width;
        this._label_outline = this._outlineRadius(width);
        this._setLabels();
        this._invalidate();
        // The flat label texture is the layer itself
        return !!parts[0]?.flat;
    }

    /**
     * Cells of the label grid apart that marks still belong to one label,
     * for cells of the given size, as a part of the layer
     */
    private _labelReach(cell_u: number, cell_v: number): number {
        const cell_metres =
            Math.min(cell_u * this._width, cell_v * this._depth) || 1;
        return Math.min(
            MAX_LABEL_REACH,
            Math.max(1, Math.ceil(LABEL_REACH / cell_metres)),
        );
    }

    /**
     * Cut a label out of the label layer into a texture of its own. The
     * cells of other labels inside the cut are cleared, and the cells that
     * are the label's own are kept, for picking.
     */
    private _cutLabel(
        canvas: HTMLCanvasElement,
        scan: LayerScan,
        membership: Int32Array,
        cells: {
            first_column: number;
            first_row: number;
            last_column: number;
            last_row: number;
        },
        id: number,
    ): LabelPart {
        const { width, height } = canvas;
        const { columns, block } = scan;
        const { first_column, first_row, last_column, last_row } = cells;
        const x = first_column * block;
        const y = first_row * block;
        const inner_width = Math.max(
            1,
            Math.min(width, (last_column + 1) * block) - x,
        );
        const inner_height = Math.max(
            1,
            Math.min(height, (last_row + 1) * block) - y,
        );
        // Space all round for the outline, also at the edge of the map
        const pad = this._outlineRadius(width);
        const cut = document.createElement('canvas');
        cut.width = inner_width + pad * 2;
        cut.height = inner_height + pad * 2;
        const context = cut.getContext('2d');
        context?.drawImage(
            canvas,
            x,
            y,
            inner_width,
            inner_height,
            pad,
            pad,
            inner_width,
            inner_height,
        );
        const mask_columns = last_column - first_column + 1;
        const mask_rows = last_row - first_row + 1;
        const mask = new Uint8Array(mask_columns * mask_rows);
        for (let row = first_row; row <= last_row; row++) {
            for (let column = first_column; column <= last_column; column++) {
                const owner = membership[row * columns + column];
                if (owner === id) {
                    mask[
                        (row - first_row) * mask_columns + column - first_column
                    ] = 1;
                } else if (owner >= 0) {
                    // Another label's marks inside the cut are not this label's
                    context?.clearRect(
                        column * block - x + pad,
                        row * block - y + pad,
                        block,
                        block,
                    );
                }
            }
        }
        // An outline keeps the label readable over anything its own colour
        outlineLabel(cut, pad);
        const texture = this._textureOf(cut);
        texture.premultiplyAlpha = true;
        return {
            region: [
                (x - pad) / width,
                (y - pad) / height,
                (x + inner_width + pad) / width,
                (y + inner_height + pad) / height,
            ],
            texture,
            mask: {
                columns: mask_columns,
                rows: mask_rows,
                block,
                offset: pad,
                cells: mask,
            },
            size: [cut.width, cut.height],
        };
    }

    /**
     * Most pixels wide the outline around a label is, in a label layer of
     * the given width: `LABEL_OUTLINE` on the map, at least a pixel
     */
    private _outlineRadius(layer_width: number): number {
        const texels_per_metre = layer_width / (this._width || 1);
        return Math.min(
            MAX_LABEL_OUTLINE,
            Math.max(1, Math.round(LABEL_OUTLINE * texels_per_metre)),
        );
    }

    /**
     * Make a billboard for each label: a plane that shows its texture, the
     * size it is on the map, centred on its place, which is turned to face
     * the camera before each frame.
     */
    private _setLabels() {
        for (const mesh of [...this._labels.children] as Mesh<
            BufferGeometry,
            MeshBasicMaterial
        >[]) {
            mesh.geometry.dispose();
            mesh.material.dispose();
            this._labels.remove(mesh);
        }
        const bounds = new Float64Array(this._label_parts.length * 6);
        this._label_parts.forEach((part, i) => {
            const { region, texture } = part;
            const [left, top, right, bottom] = region;
            const mesh = new Mesh(
                new PlaneGeometry(1, 1),
                new MeshBasicMaterial({
                    ...PREMULTIPLIED_BLENDING,
                    map: texture,
                    depthTest: false,
                    depthWrite: false,
                }),
            );
            const width = (right - left) * this._width;
            const depth = (bottom - top) * this._depth;
            const x = ((left + right) / 2) * this._width;
            const z = ((top + bottom) / 2) * this._depth;
            mesh.scale.set(width, depth, 1);
            mesh.position.set(x, 0, z);
            mesh.renderOrder = 5;
            mesh.userData['part'] = part;
            // The whole layer lies on the floor, as labels did before
            if (part.flat) mesh.rotation.x = -Math.PI / 2;
            this._labels.add(mesh);
            // Turned to face the camera, it stays within this box
            const radius = Math.hypot(width, depth) / 2;
            bounds.set(
                [
                    x - radius,
                    -radius,
                    z - radius,
                    x + radius,
                    radius,
                    z + radius,
                ],
                i * 6,
            );
        });
        this._label_bounds = bounds;
        this._faceLabels();
    }

    /** Turn the labels to face the camera, upright on the screen */
    private _faceLabels() {
        for (const label of this._labels.children) {
            if ((label.userData['part'] as LabelPart).flat) continue;
            label.quaternion.copy(this._camera.quaternion);
        }
        this._labels.updateMatrixWorld(true);
    }

    /**
     * Hide each label whose text would be drawn over the text of a larger
     * one. The larger labels are placed first, and a label shows again once
     * the view has room for it.
     */
    private _cullLabels() {
        const labels = this._labels.children;
        if (labels.length < 2) return;
        const { width, height } = this._view_size;
        const camera = this._camera;
        _label_right.setFromMatrixColumn(camera.matrixWorld, 0);
        _label_up.setFromMatrixColumn(camera.matrixWorld, 1);
        const boxes: { label: (typeof labels)[number]; box: number[] }[] = [];
        for (const label of labels) {
            const part = label.userData['part'] as LabelPart;
            if (part.flat) continue;
            // The text, which can be off the middle of the cut at the map's edge
            const [left, top, right, bottom] = part.text ?? part.region;
            const [cut_left, cut_top, cut_right, cut_bottom] = part.region;
            _label_centre
                .copy(label.position)
                .addScaledVector(
                    _label_right,
                    ((left + right - cut_left - cut_right) / 2) * this._width,
                )
                .addScaledVector(
                    _label_up,
                    ((cut_top + cut_bottom - top - bottom) / 2) * this._depth,
                );
            const centre = _label_point.copy(_label_centre).project(camera);
            const x = ((centre.x + 1) / 2) * width;
            const y = ((1 - centre.y) / 2) * height;
            const side = _label_point
                .copy(_label_centre)
                .addScaledVector(
                    _label_right,
                    ((right - left) / 2) * this._width,
                )
                .project(camera);
            const half_width = Math.abs(((side.x + 1) / 2) * width - x);
            const edge = _label_point
                .copy(_label_centre)
                .addScaledVector(_label_up, ((bottom - top) / 2) * this._depth)
                .project(camera);
            const half_height = Math.abs(((1 - edge.y) / 2) * height - y);
            boxes.push({
                label,
                box: [
                    x - half_width,
                    y - half_height,
                    x + half_width,
                    y + half_height,
                ],
            });
        }
        const area = (box: number[]) => (box[2] - box[0]) * (box[3] - box[1]);
        boxes.sort((a, b) => area(b.box) - area(a.box));
        const placed: number[][] = [];
        for (const { label, box } of boxes) {
            const covered = placed.some(
                (other) =>
                    box[0] < other[2] &&
                    box[2] > other[0] &&
                    box[1] < other[3] &&
                    box[3] > other[1],
            );
            label.visible = !covered;
            if (!covered) placed.push(box);
        }
    }

    /** Remove the labels and their textures */
    private _clearLabels() {
        for (const { texture } of this._label_parts) texture.dispose();
        this._label_parts = [];
        this._label_cell = null;
        this._setLabels();
    }

    /** The pass that finds the cells of a layer, made once and kept */
    private _layerPass() {
        if (this._layer_pass) return this._layer_pass;
        const material = new ShaderMaterial({
            glslVersion: GLSL3,
            uniforms: {
                layer: { value: null },
                size: { value: new Vector2() },
                block: { value: 1 },
            },
            vertexShader: `void main() {
                gl_Position = vec4(position.xy, 0.0, 1.0);
            }`,
            // Rows of the texture run up from the bottom of the canvas
            fragmentShader: `uniform sampler2D layer;
            uniform vec2 size;
            uniform float block;
            out highp vec4 cell_colour;
            void main() {
                ivec2 cell = ivec2(gl_FragCoord.xy);
                int b = int(block);
                int w = int(size.x);
                int h = int(size.y);
                float found = 0.0;
                for (int dy = 0; dy < 1024; dy++) {
                    int y = cell.y * b + dy;
                    if (dy >= b || y >= h || found > 0.0) break;
                    for (int dx = 0; dx < 1024; dx++) {
                        int x = cell.x * b + dx;
                        if (dx >= b || x >= w) break;
                        if (texelFetch(layer, ivec2(x, h - 1 - y), 0).a > 0.0) {
                            found = 1.0;
                            break;
                        }
                    }
                }
                // Red marks that the cell was read, alpha that it holds anything
                cell_colour = vec4(1.0, 0.0, 0.0, found);
            }`,
            depthTest: false,
            depthWrite: false,
        });
        const quad = new Mesh(new PlaneGeometry(2, 2), material);
        quad.frustumCulled = false;
        const scene = new Scene();
        scene.add(quad);
        this._layer_pass = { scene, material, quad };
        return this._layer_pass;
    }

    /**
     * Build quads for the space layer over only the cells it has anything
     * in, in metres on the map as it is now.
     */
    private _setLayerGeometry() {
        for (const name of ['spaces'] as const) {
            this._layer_geometry[name]?.dispose();
            this._layer_geometry[name] = null;
            const cells = this._layer_cells[name];
            if (!cells) continue;
            const { cell_u, cell_v, runs } = cells;
            const positions = new Float32Array(runs.length * 12);
            const uvs = new Float32Array(runs.length * 8);
            const indices: number[] = [];
            runs.forEach(([row, first, last], i) => {
                const u0 = first * cell_u;
                const u1 = Math.min(1, (last + 1) * cell_u);
                const v0 = row * cell_v;
                const v1 = Math.min(1, (row + 1) * cell_v);
                const corners = [
                    [u0, v0],
                    [u1, v0],
                    [u1, v1],
                    [u0, v1],
                ];
                corners.forEach(([u, v], k) => {
                    positions.set(
                        [u * this._width, 0, v * this._depth],
                        (i * 4 + k) * 3,
                    );
                    uvs.set([u, 1 - v], (i * 4 + k) * 2);
                });
                const first_vertex = i * 4;
                indices.push(
                    first_vertex,
                    first_vertex + 2,
                    first_vertex + 1,
                    first_vertex,
                    first_vertex + 3,
                    first_vertex + 2,
                );
            });
            const geometry = new BufferGeometry();
            geometry.setAttribute(
                'position',
                new BufferAttribute(positions, 3),
            );
            geometry.setAttribute('uv', new BufferAttribute(uvs, 2));
            geometry.setIndex(indices);
            geometry.computeBoundingSphere();
            this._layer_geometry[name] = geometry;
        }
        this._chooseLayerGeometry();
    }

    /**
     * Draw each layer over its cells, or over the whole floor when the view
     * is so far out that filtering a pixel of the layer reaches further than
     * the cell around what it has in it. That is measured at the furthest
     * corner of the map, along the floor where it is seen at an angle.
     */
    private _chooseLayerGeometry() {
        const camera = this._camera;
        const height = this._renderer.getContext().drawingBufferHeight || 1;
        let footprint = 0;
        for (const [x, z] of [
            [0, 0],
            [this._width, 0],
            [this._width, this._depth],
            [0, this._depth],
        ]) {
            const distance = camera.position.distanceTo(
                _corner_point.set(x, 0, z),
            );
            // Metres a pixel covers there, across and along the floor
            const across =
                (2 * distance * Math.tan((camera.fov * Math.PI) / 360)) /
                height;
            // A camera at the floor sees it edge on, so the floor is used
            const along =
                camera.position.y > 0.01
                    ? (across * distance) / camera.position.y
                    : Infinity;
            footprint = Math.max(footprint, along);
        }
        // Filtering between the levels of a mipmap reaches out about four
        // times the footprint of a pixel, which the cell around it must hold
        const reach = footprint * FILTER_REACH;
        for (const name of ['spaces'] as const) {
            const mesh = this._spaces;
            const cells = this._layer_cells[name];
            const geometry = this._layer_geometry[name];
            const cell = cells
                ? Math.min(
                      cells.cell_u * this._width,
                      cells.cell_v * this._depth,
                  )
                : 0;
            const target =
                geometry && reach <= cell ? geometry : this._floor.geometry;
            if (mesh.geometry !== target) mesh.geometry = target;
        }
    }

    /**
     * A texture of a canvas. The canvas is emptied once the GPU has it, as
     * nothing reads it again; a lost WebGL context draws the map again.
     */
    private _textureOf(canvas: HTMLCanvasElement): CanvasTexture {
        const texture = new CanvasTexture(canvas);
        texture.onUpdate = () => {
            canvas.width = 0;
            canvas.height = 0;
        };
        texture.colorSpace = SRGBColorSpace;
        // Sharp enough at a steep tilt, at less cost than the most the GPU has
        texture.anisotropy = Math.min(
            MAX_ANISOTROPY,
            this._renderer.capabilities.getMaxAnisotropy(),
        );
        texture.minFilter = LinearMipmapLinearFilter;
        texture.magFilter = LinearFilter;
        return texture;
    }

    /**
     * Draw SVG text to a canvas of the given size with the applied styles and
     * extra CSS. Resolves `null` when the browser cannot draw it.
     */
    private _rasterise(
        svg_text: string,
        width: number,
        height: number,
        css: string,
    ): Promise<HTMLCanvasElement | null> {
        const doc = new DOMParser().parseFromString(svg_text, 'image/svg+xml');
        const svg_element = doc.querySelector('svg');
        if (!svg_element) return Promise.resolve(null);
        if (!svg_element.getAttribute('viewBox')) {
            const attr_width = parseFloat(
                svg_element.getAttribute('width') || '',
            );
            const attr_height = parseFloat(
                svg_element.getAttribute('height') || '',
            );
            if (attr_width > 0 && attr_height > 0) {
                svg_element.setAttribute(
                    'viewBox',
                    `0 0 ${attr_width} ${attr_height}`,
                );
            }
        }
        if (svg_element.getAttribute('viewBox')) {
            svg_element.setAttribute('width', `${width}`);
            svg_element.setAttribute('height', `${height}`);
            svg_element.setAttribute('preserveAspectRatio', 'none');
        }
        const style = doc.createElementNS(SVG_NS, 'style');
        style.textContent = `${this.styles_string}\n${css}`;
        svg_element.appendChild(style);
        const url = URL.createObjectURL(
            new Blob([new XMLSerializer().serializeToString(svg_element)], {
                type: 'image/svg+xml',
            }),
        );
        return new Promise((resolve) => {
            const image = new Image();
            image.onload = () => {
                URL.revokeObjectURL(url);
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (!ctx) return resolve(null);
                ctx.drawImage(image, 0, 0, width, height);
                resolve(canvas);
            };
            image.onerror = () => {
                URL.revokeObjectURL(url);
                resolve(null);
            };
            image.src = url;
        });
    }

    /**
     * Draw the view, which has moved. A view that keeps moving counts as
     * moving until it has not moved for `SETTLE_DELAY`. A single move, such
     * as a jump to an element, does not, also when it changes the centre and
     * the zoom together.
     */
    private _moved() {
        this._moved_since_frame = true;
        this._invalidate();
    }

    /** Draw again when the screen's pixel ratio changes, even if nothing moves */
    private _watchPixelRatio() {
        this._pixel_ratio_query?.removeEventListener(
            'change',
            this._onPixelRatioChange,
        );
        this._pixel_ratio_query =
            typeof window.matchMedia === 'function'
                ? window.matchMedia(
                      `(resolution: ${window.devicePixelRatio || 1}dppx)`,
                  )
                : null;
        this._pixel_ratio_query?.addEventListener(
            'change',
            this._onPixelRatioChange,
        );
    }

    /**
     * Note a frame drawn after the view moved. What is under the pointer is
     * checked again after a single move, or once a moving view settles.
     */
    private _noteMove(now: number) {
        if (!this._moved_since_frame) return;
        this._moved_since_frame = false;
        this._motion.frame(now);
        if (!this._motion.moving) this._queueHoverCheck();
    }

    /**
     * Follow a change of the screen's pixel ratio, such as when the window
     * moves to another screen. Called just before a frame is drawn, as
     * resizing the buffer empties it.
     */
    private _applyPixelRatio() {
        const ratio = renderPixelRatio(window.devicePixelRatio);
        // Keeps the size in CSS pixels the last resize set
        if (ratio !== this._renderer.getPixelRatio()) {
            this._renderer.setPixelRatio(ratio);
        }
    }

    private _invalidate() {
        if (this._draw_frame_id !== null || this._destroyed) return;
        this._draw_frame_id = requestAnimationFrame((now) => {
            this._draw_frame_id = null;
            this._drawFrame(now);
        });
    }

    private _drawFrame(now: number) {
        this._noteMove(now);
        this._applyPixelRatio();
        this._fitClipPlanes();
        this._chooseLayerGeometry();
        // The labels are placed for this frame's view, which `render` would
        // only apply to the camera after they are checked
        this._camera.updateMatrixWorld();
        this._faceLabels();
        this._cullLabels();
        this._renderer.render(this._scene, this._camera);
        this._updateOverlayPositions();
        if (this.debug) this._countDebugFrame(now);
    }

    /** Note the time and size of a frame that started at `start`, for debug mode */
    private _countDebugFrame(start: number) {
        const info = this.debug_info;
        const end = performance.now();
        info.last_draw_ms = end - start;
        info.draw_calls = this._renderer.info.render.calls;
        info.triangles = this._renderer.info.render.triangles;
        this._debug_draw_count++;
        if (end - this._debug_count_start >= 1000) {
            info.draws_last_second = this._debug_draw_count;
            this._debug_draw_count = 0;
            this._debug_count_start = end;
        }
    }

    /**
     * Screen position in CSS pixels of a point on the map at a height in metres.
     * @param view Size of the container in CSS pixels
     */
    private _project(
        x: number,
        y: number,
        height: number,
        view: { width: number; height: number },
        out: Vector3,
    ) {
        out.set(x * this._width, height, y * this._depth);
        // In front of the camera, whatever the near and far planes are, as
        // those are fitted to the map and not to the overlays
        const visible =
            _view_point.copy(out).applyMatrix4(this._camera.matrixWorldInverse)
                .z < 0;
        out.project(this._camera);
        const { width, height: view_height } = view;
        out.set(
            ((out.x + 1) / 2) * width,
            ((1 - out.y) / 2) * view_height,
            visible ? 1 : 0,
        );
        return out;
    }

    /**
     * CSS rotation that points an overlay along a heading on the map, as the
     * view shows it: projects a point a short step ahead and turns towards it.
     * @param screen Screen position of the overlay, from `_project`
     * @param out Scratch vector
     */
    private _screenTurn(
        x: number,
        y: number,
        height: number,
        heading: number,
        screen: Vector3,
        view: { width: number; height: number },
        out: Vector3,
    ): string {
        const angle = (heading * Math.PI) / 180;
        // 1% of the map, in its own units, keeps the step on the map
        const step = Math.max(this._width, this._depth) / 100;
        this._project(
            x + (Math.sin(angle) * step) / this._width,
            y - (Math.cos(angle) * step) / this._depth,
            height,
            view,
            out,
        );
        if (!out.z) return '';
        // Screen angle clockwise from up, as CSS rotates
        const turn =
            (Math.atan2(out.x - screen.x, screen.y - out.y) * 180) / Math.PI;
        return ` rotate(${turn.toFixed(1)}deg)`;
    }

    private _updateOverlayPositions() {
        if (!this.map?.element_bounds) return;
        this._camera.updateMatrixWorld();
        const point = new Vector3();
        const ahead = new Vector3();
        // Kept from the last resize, so drawing a frame reads no layout
        const view = this._view_size;
        const setDisplay = (instance: OverlayInstance, value: string) => {
            if (instance.last_display === value) return;
            instance.last_display = value;
            instance.element.style.display = value;
        };
        const setTransform = (instance: OverlayInstance, value: string) => {
            if (instance.last_transform === value) return;
            instance.last_transform = value;
            instance.element.style.transform = value;
        };
        const setSize = (instance: OverlayInstance, w: string, h: string) => {
            const size = `${w} ${h}`;
            if (instance.last_size === size) return;
            instance.last_size = size;
            instance.element.style.width = w;
            instance.element.style.height = h;
        };

        for (const instance of this._overlay_instances) {
            const { overlay } = instance;
            if (overlay.min_zoom && this.zoom < overlay.min_zoom) {
                setDisplay(instance, 'none');
                continue;
            }
            let bounds: Map3DBounds | undefined;
            let top = 0;
            if (typeof overlay.ref === 'string') {
                bounds = this.map.element_bounds.get(overlay.ref);
                top = (this._top_by_id.get(overlay.ref) || 0) * this._lift;
            } else {
                bounds = { w: 0, h: 0, ...overlay.ref };
            }
            if (!bounds) {
                setDisplay(instance, 'none');
                continue;
            }

            if (overlay.type === 'box' && bounds.w > 0 && bounds.h > 0) {
                // The box covers the element on screen from floor to top, or
                // only its top face, so a desk's tooltip sits on the desk
                let min_x = Infinity;
                let min_y = Infinity;
                let max_x = -Infinity;
                let max_y = -Infinity;
                let visible = true;
                const corners: [number, number][] = [];
                const heights = !top
                    ? [0]
                    : overlay.top_face
                      ? [top]
                      : [0, top];
                for (const height of heights) {
                    for (const [dx, dy] of [
                        [0, 0],
                        [1, 0],
                        [1, 1],
                        [0, 1],
                    ]) {
                        this._project(
                            bounds.x + bounds.w * dx,
                            bounds.y + bounds.h * dy,
                            height,
                            view,
                            point,
                        );
                        if (!point.z) visible = false;
                        corners.push([point.x, point.y]);
                        min_x = Math.min(min_x, point.x);
                        min_y = Math.min(min_y, point.y);
                        max_x = Math.max(max_x, point.x);
                        max_y = Math.max(max_y, point.y);
                    }
                }
                if (!visible) {
                    setDisplay(instance, 'none');
                    continue;
                }
                setDisplay(instance, '');
                setTransform(instance, `translate(${min_x}px, ${min_y}px)`);
                setSize(instance, `${max_x - min_x}px`, `${max_y - min_y}px`);
                // A turned or tilted element is not a rectangle on screen.
                // Clip the box to its shape, so it takes the pointer only
                // over the element and not over the elements around it.
                const clip = `polygon(${convexHull(corners)
                    .map(
                        ([x, y]) =>
                            `${(x - min_x).toFixed(1)}px ${(y - min_y).toFixed(1)}px`,
                    )
                    .join(', ')})`;
                if (instance.last_clip !== clip) {
                    instance.last_clip = clip;
                    instance.element.style.clipPath = clip;
                }
            } else {
                this._project(
                    bounds.x + bounds.w / 2,
                    bounds.y + bounds.h / 2,
                    top,
                    view,
                    point,
                );
                if (!point.z) {
                    setDisplay(instance, 'none');
                    continue;
                }
                setDisplay(instance, '');
                setSize(instance, '', '');
                const scale = overlay.scale_with_zoom
                    ? ` scale(${this.zoom})`
                    : '';
                const turn =
                    overlay.heading === undefined
                        ? ''
                        : this._screenTurn(
                              bounds.x + bounds.w / 2,
                              bounds.y + bounds.h / 2,
                              top,
                              overlay.heading,
                              point,
                              view,
                              ahead,
                          );
                setTransform(
                    instance,
                    `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)${scale}${turn}`,
                );
            }
        }
        this.onOverlaysMoved?.();
    }

    /**
     * Position in the container, in CSS pixels, of a point on the floor of
     * the map (0 to 1), as last drawn. Nothing when it is behind the camera.
     */
    public screenPoint(point: Map3DPoint): Map3DPoint | null {
        const out = this._project(
            point.x,
            point.y,
            0,
            this._view_size,
            _screen_point,
        );
        return out.z ? { x: out.x, y: out.y } : null;
    }

    /**
     * What the pointer is over: where on the map, and which raised element.
     * @param labels Whether a label in the way counts, as the place on the
     * map it stands on. Actions look through labels, as they did when the
     * labels lay on the floor.
     */
    private _hit(
        e: { clientX: number; clientY: number },
        labels = false,
    ): {
        point: Map3DPoint;
        footprint: Footprint | null;
    } | null {
        const rect = this.container.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        const pointer = new Vector2(
            ((e.clientX - rect.left) / rect.width) * 2 - 1,
            -((e.clientY - rect.top) / rect.height) * 2 + 1,
        );
        this._camera.updateMatrixWorld();
        this._raycaster.setFromCamera(pointer, this._camera);
        if (labels && this._labels.children.length) {
            // Labels are drawn over everything, so one in the way is hit
            // where it shows anything, as the place on the map it shows
            this._faceLabels();
            for (const hit of this._raycaster.intersectObjects(
                this._labels.children,
                false,
            )) {
                if (!hit.object.visible) continue;
                const part = hit.object.userData['part'] as LabelPart;
                const { mask, size } = part;
                if (!mask || !size || !hit.uv) continue;
                // The texture's rows run up from the bottom of the cut
                const column = Math.floor(
                    (hit.uv.x * size[0] - mask.offset) / mask.block,
                );
                const row = Math.floor(
                    ((1 - hit.uv.y) * size[1] - mask.offset) / mask.block,
                );
                if (column < 0 || column >= mask.columns) continue;
                if (row < 0 || row >= mask.rows) continue;
                if (!mask.cells[row * mask.columns + column]) continue;
                const [left, top, right, bottom] = part.region;
                return {
                    point: {
                        x: left + hit.uv.x * (right - left),
                        y: top + (1 - hit.uv.y) * (bottom - top),
                    },
                    footprint: null,
                };
            }
        }
        const { ray } = this._raycaster;
        let best: MeshHit | null = null;
        // The floor is two triangles, which three tests quickly
        const [floor] = this._raycaster.intersectObject(this._floor, false);
        if (floor) {
            best = {
                footprint: -1,
                distance: floor.distance,
                point: floor.point,
            };
        }
        if (this._meshes && this._bounds) {
            for (const kind of ['solid', 'glass'] as const) {
                // Solids are hit only from the side that is drawn
                const hit = intersectMesh(
                    ray,
                    this._meshes[kind],
                    this._bounds[kind],
                    kind === 'glass',
                );
                if (hit && (!best || hit.distance < best.distance)) best = hit;
            }
        }
        if (!best) return null;
        return {
            point: {
                x: best.point.x / this._width,
                y: best.point.z / this._depth,
            },
            footprint: this.footprints[best.footprint] || null,
        };
    }

    /** The drawn element at a position: the raised one hit, or the top one painted there. */
    private _shapeAt(hit: {
        point: Map3DPoint;
        footprint: Footprint | null;
    }): MapShape | null {
        if (!this.parsed) return null;
        const { shapes, view_box } = this.parsed;
        if (hit.footprint) return shapes[hit.footprint.shape] || null;
        const x = view_box.x + hit.point.x * view_box.width;
        const y = view_box.y + hit.point.y * view_box.height;
        const tolerance = (this._unit * 0.15) / Math.max(1, this.zoom);
        for (let i = shapes.length - 1; i >= 0; i--) {
            if (
                shapeContains(shapes[i], x, y, tolerance) &&
                !isHidden(shapes[i].element)
            ) {
                return shapes[i];
            }
        }
        return null;
    }

    private _onClick(e: Event) {
        if (this._flat) return;
        const event = e as MouseEvent;
        if (this.debug && !this._dragged) {
            const hit = this._hit(event, true);
            if (hit) {
                const { x, y } = hit.point;
                const id = elementAt(this.map?.element_bounds, hit.point);
                const kind = hit.footprint ? ` (${hit.footprint.kind})` : '';
                console.log(
                    `[MAP][DEBUG] Click at { x: ${x.toFixed(4)}, y: ${y.toFixed(4)} } on "${id || 'no element'}"${kind}`,
                );
            }
        }
        if (!this.onPick || this._dragged) return;
        const hit = this._hit(event, true);
        if (!hit) return;
        this.onPick({ point: hit.point, shape: this._shapeAt(hit), event });
    }

    private _onPointerMove(e: PointerEvent) {
        const down = this._pointer_down;
        if (
            e.buttons &&
            down &&
            Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5
        ) {
            this._dragged = true;
            // A press on content over the map let the content have the
            // pointer, for its clicks. A drag moves the map, so the map takes
            // the pointer back: content it passes over, such as a desk's
            // tooltip, does not react while the map moves under it.
            if (!this.container.hasPointerCapture(e.pointerId)) {
                try {
                    this.container.setPointerCapture(e.pointerId);
                } catch {
                    // The pointer is no longer active
                }
            }
        }
        this._hover_pointer = { clientX: e.clientX, clientY: e.clientY };
        if (!e.buttons) this._queueHoverCheck();
    }

    /**
     * Check what is under the pointer on the next frame. Pointer events can
     * come faster than frames, so it is checked once a frame at most. It is
     * not checked while a press is held or the view moves; the release or
     * the end of the move checks it again.
     */
    private _queueHoverCheck() {
        const wanted =
            this.onHover ||
            this._has_hover_overlays ||
            this._actions.length ||
            this.debug;
        if (!wanted || this._hover_frame_id !== null || this._destroyed) return;
        // A flattened map takes no input
        if (this._flat) return;
        this._hover_frame_id = requestAnimationFrame(() => {
            this._hover_frame_id = null;
            const pointer = this._hover_pointer;
            if (!pointer || this._motion.moving || this._pointers.size) return;
            const hit = this._hit(pointer, true);
            if (this.onHover) this._setHover(hit ? this._shapeAt(hit) : null);
            this._showHoverOverlays(hit?.point || null);
            this._setPointed(hit?.point || null);
            if (this.debug) {
                this._setDebugPointer(hit?.point || null, hit?.footprint);
            }
        });
    }

    /** Note in debug mode what the pointer is over, and outline its element. */
    private _setDebugPointer(
        point: Map3DPoint | null,
        footprint: Footprint | null | undefined,
    ) {
        const info = this.debug_info;
        info.pointer = point;
        info.hover_id = point ? elementAt(this.map?.element_bounds, point) : '';
        info.surface = !point
            ? ''
            : footprint
              ? `${footprint.kind} ${footprint.base.toFixed(2)}–${footprint.top.toFixed(2)} m <${footprint.element.tagName}>`
              : 'floor';
        this._outlineDebug();
    }

    /**
     * Outline the element highlighted from the debug panel, or else the one
     * under the pointer.
     * @param force Draw the outline again for the same element, as after a refresh
     */
    private _outlineDebug(force = false) {
        const id = this.debug
            ? this.debug_info.highlight_id || this.debug_info.hover_id
            : '';
        if (id === this._debug_outlined && !force) return;
        this._debug_outlined = id;
        this._setOutline(
            this._debug_highlight,
            this._debug_highlight_fill,
            id ? this._shapesOf(id) : [],
        );
    }

    /** Line the map border and the bounds of every element, each at the height of its top. */
    private _drawDebugBounds() {
        const positions: number[] = [];
        const colours: number[] = [];
        const box = (
            x: number,
            y: number,
            w: number,
            h: number,
            height: number,
            colour: readonly number[],
        ) => {
            const left = x * this._width;
            const right = (x + w) * this._width;
            const near = y * this._depth;
            const far = (y + h) * this._depth;
            const lift = height + HIGHLIGHT_LIFT;
            // Four sides, each a segment of two points
            positions.push(
                ...[left, lift, near, right, lift, near],
                ...[right, lift, near, right, lift, far],
                ...[right, lift, far, left, lift, far],
                ...[left, lift, far, left, lift, near],
            );
            for (let i = 0; i < 8; i++) colours.push(...colour);
        };
        box(0, 0, 1, 1, 0, DEBUG_BORDER_COLOUR);
        for (const [id, bounds] of this.map?.element_bounds || []) {
            const top = this._top_by_id.get(id) || 0;
            box(
                bounds.x,
                bounds.y,
                bounds.w,
                bounds.h,
                top,
                DEBUG_BOUNDS_COLOUR,
            );
        }
        const geometry = new BufferGeometry();
        geometry.setAttribute(
            'position',
            new BufferAttribute(new Float32Array(positions), 3),
        );
        geometry.setAttribute(
            'color',
            new BufferAttribute(new Float32Array(colours), 3),
        );
        this._debug_bounds.geometry.dispose();
        this._debug_bounds.geometry = geometry;
        this._debug_bounds.visible = true;
        this._invalidate();
    }

    /**
     * Mark the element under the pointer that a press would act on, and show
     * the pointer cursor over it.
     * @param point Position of the pointer on the map, 0 to 1 on each axis
     */
    private _setPointed(point: Map3DPoint | null) {
        const action = point
            ? this._actionAt(point, (_) =>
                  _.events.some((event) => RELEASE_EVENTS.has(event)),
              )
            : null;
        const ref = action && action.ref !== '*' ? action.ref : '';
        if (ref === this._pointed_ref) return;
        this._pointed_ref = ref;
        this.container.style.cursor = ref ? 'pointer' : '';
        this._setOutline(
            this._pointed,
            this._pointed_fill,
            ref ? this._shapesOf(ref) : [],
        );
        this._invalidate();
    }

    /** The shapes drawn by the element with an ID and by the elements inside it */
    private _shapesOf(id: string): MapShape[] {
        if (!this._shapes_by_id) {
            const by_id = new Map<string, MapShape[]>();
            const svg = this.parsed?.svg;
            for (const shape of this.parsed?.shapes || []) {
                let element: Element | null = shape.element;
                while (element && element !== svg) {
                    const element_id = element.getAttribute('id');
                    if (element_id) {
                        const list = by_id.get(element_id);
                        if (list) list.push(shape);
                        else by_id.set(element_id, [shape]);
                    }
                    element = element.parentElement;
                }
            }
            this._shapes_by_id = by_id;
        }
        return this._shapes_by_id.get(id) || [];
    }

    /**
     * The action to run for a position on the map: of the actions that
     * match, the one with the highest priority, then on the smallest element.
     */
    private _actionAt(
        norm: Map3DPoint,
        matches: (action: Map3DAction) => boolean,
    ): Map3DAction | null {
        if (!this.map?.element_bounds) return null;
        let best: Map3DAction | null = null;
        let best_area = Number.POSITIVE_INFINITY;
        for (const action of this._actions) {
            if (!matches(action)) continue;
            if (action.ref === '*') {
                if (!best) best = action;
                continue;
            }
            const bounds = this.map.element_bounds.get(action.ref);
            if (!bounds) continue;
            if (
                norm.x < bounds.x ||
                norm.x > bounds.x + bounds.w ||
                norm.y < bounds.y ||
                norm.y > bounds.y + bounds.h
            ) {
                continue;
            }
            const area = bounds.w * bounds.h;
            if (
                !best ||
                best.ref === '*' ||
                (action.priority || 0) > (best.priority || 0) ||
                ((action.priority || 0) === (best.priority || 0) &&
                    area < best_area)
            ) {
                best = action;
                best_area = area;
            }
        }
        return best;
    }

    /**
     * Show the overlays that are only shown on hover and whose element is
     * under the pointer.
     * @param point Position of the pointer on the map, 0 to 1 on each axis
     */
    private _showHoverOverlays(point: Map3DPoint | null) {
        if (!this._has_hover_overlays) return;
        for (const instance of this._overlay_instances) {
            const { overlay } = instance;
            if (!overlay.hover) continue;
            let hovered = false;
            if (point && typeof overlay.ref === 'string') {
                const bounds = this.map?.element_bounds.get(overlay.ref);
                hovered =
                    !!bounds &&
                    point.x >= bounds.x &&
                    point.x <= bounds.x + bounds.w &&
                    point.y >= bounds.y &&
                    point.y <= bounds.y + bounds.h;
            }
            if (hovered === !!instance.hovered) continue;
            instance.hovered = hovered;
            instance.element.classList.toggle('map-overlay-hovered', hovered);
        }
    }

    private _cancelHoverFrame() {
        if (this._hover_frame_id !== null) {
            cancelAnimationFrame(this._hover_frame_id);
        }
        this._hover_frame_id = null;
    }

    private _setHover(shape: MapShape | null) {
        if (shape === this._hover_shape) return;
        this._hover_shape = shape;
        this.onHover?.(shape);
    }

    private _handleActionEvent(
        event_name: string,
        e: PointerEvent | TouchEvent,
    ) {
        if (!this.map?.element_bounds || this._flat) return;
        // A press that moved the map is a drag, so its release is not an action
        if (RELEASE_EVENTS.has(event_name) && this._dragged) return;
        // A touch event has its position on the touch that changed
        const position = 'changedTouches' in e ? e.changedTouches[0] : e;
        if (!position) return;
        const hit = this._hit(position);
        if (!hit) return;
        const norm = hit.point;

        const best = this._actionAt(norm, (_) => _.events.includes(event_name));
        if (!best) return;

        const now = Date.now();
        const debounce_key = `${best.ref}:${event_name}`;
        if (now - (this._action_last_triggered.get(debounce_key) || 0) < 300) {
            return;
        }
        this._action_last_triggered.set(debounce_key, now);
        best.callback(norm);
    }

    private _notifyViewChange() {
        if (!this.onViewChange || this._notify_frame_id !== null) return;
        this._notify_frame_id = requestAnimationFrame(() => {
            this._notify_frame_id = null;
            this.onViewChange?.({
                zoom: this.zoom,
                center: { ...this.center },
            });
        });
    }
}
