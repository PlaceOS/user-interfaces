/**
 * Shared interfaces for map rendering.
 * Previously sourced from the `@placeos/svg-viewer` package.
 */

/**
 * Class of the element that holds each overlay on a map, in 2D and in 3D.
 * Overlays move on each frame of a pan, so session replay does not record them.
 */
export const MAP_OVERLAY_CLASS = 'map-overlay';

export interface Point {
    readonly x: number;
    readonly y: number;
}

export interface MapElementBounds extends Point {
    readonly w: number;
    readonly h: number;
}

export interface ViewerLabel {
    /** String to populate the label with */
    readonly content: string;
    /** Element ID or Coordinates to display the text */
    readonly location: string | Point;
    /** Minimum zoom level at which to show the label */
    readonly zoom_level?: number;
    /** CSS classes to apply to the label element */
    readonly css_class?: string[];
    /** Z index to apply the the container element */
    readonly z_index?: string | number;
}

export interface ViewerFeature {
    readonly track_id?: string;
    /** Contents of the feature to render */
    readonly content?: HTMLElement | any;
    /** Whether contents should only show on hover of location */
    readonly hover?: boolean;
    /** Whether container element should be sized to match parent */
    readonly full_size?: boolean;
    /** Element ID or Coordinates to display the content */
    readonly location: string | Point | MapElementBounds;
    /** Z index to apply the the container element */
    readonly z_index?: string | number;
    /**
     * Whether a full size or hover feature covers only the top face of a
     * raised element in the 3D view, such as a desk's tooltip
     */
    readonly top_face?: boolean;
    /**
     * Direction on the map that a point feature points to, in degrees
     * clockwise from the top of the map. The viewers turn the feature so it
     * points this way on screen, also when a 3D view turns or tilts.
     */
    readonly heading?: number;
    /** Data associated with the feature */
    readonly data?: Record<string, unknown>;
}

/**
 * A line drawn on the floor of the map, such as a walking route. It looks
 * the same in the 2D and the 3D view.
 */
export interface ViewerLine {
    /** Points from start to end, as fractions of the map size */
    readonly points: readonly Point[];
    /** CSS colour of the line */
    readonly color?: string;
    /** Opacity of the line, from 0 to 1. Full when not set. */
    readonly opacity?: number;
}

export type ViewActionTypes =
    | 'click'
    | 'mousedown'
    | 'mouseup'
    | 'touchstart'
    | 'touchend'
    | 'enter'
    | 'leave'
    | '*';

export interface ViewAction {
    /** ID of the element to listen for actions */
    readonly id: string;
    /** Action to listen for on the SVG */
    readonly action: ViewActionTypes | string | (ViewActionTypes | string)[];
    /** Whether an interaction area is needed for listening to */
    readonly zone?: boolean;
    /** Priority of the action */
    readonly priority?: number;
    /** Callback for event action */
    readonly callback: (e: Event, p?: Point) => void;
}

export interface ViewerStyles {
    [selector: string]: {
        [prop: string]: string | number;
    };
}

export interface MapOptions {
    disable_zoom?: boolean;
    disable_pan?: boolean;
    controls?: boolean;
}

export interface MapMetadata {
    styles?: ViewerStyles;
    features?: ViewerFeature[];
    labels?: ViewerLabel[];
    actions?: ViewAction[];
}
