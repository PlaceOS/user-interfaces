import { i18n, notifyError } from '@placeos/common';

import { errorText } from '../error-text';

/** Most windows that one wall shows. Bounds the work for bad driver data. */
export const VIDEO_WALL_MAX_WINDOWS = 64;
/** Most layout presets that one wall shows */
export const VIDEO_WALL_MAX_PRESETS = 32;

/**
 * A video wall, as the `videowalls` status of the `System` module sends it.
 * `width` and `height` give the size of the wall canvas. The windows use the
 * same unit, for example pixels.
 */
export interface VideoWall {
    name?: string;
    width: number;
    height: number;
    /** Windows of the wall, keyed by the ID of the output that shows each one */
    windows?: Record<string, VideoWallWindow>;
    /** Layouts that the wall can change to, preset ID to name */
    presets?: Record<string, string>;
    /** ID of the active layout preset */
    preset?: string;
}

/** Position of a window on the wall canvas */
export interface VideoWallWindow {
    top: number;
    left: number;
    width: number;
    height: number;
    /** Windows with a larger value show above the others */
    z_index?: number;
}

/** A window with its position in percent of the wall size */
export interface PlacedWallWindow {
    /** ID of the output that shows the window */
    id: string;
    top: number;
    left: number;
    width: number;
    height: number;
    z_index: number;
}

/**
 * Windows of a wall, with positions in percent of the wall size.
 * Gives an empty list for a wall without a usable size.
 */
export function placeWallWindows(
    wall: VideoWall | null | undefined,
): PlacedWallWindow[] {
    if (!wall?.windows || !(wall.width > 0) || !(wall.height > 0)) return [];
    return Object.entries(wall.windows)
        .slice(0, VIDEO_WALL_MAX_WINDOWS)
        .map(([id, frame]) => ({
            id,
            top: (frame.top / wall.height) * 100,
            left: (frame.left / wall.width) * 100,
            width: (frame.width / wall.width) * 100,
            height: (frame.height / wall.height) * 100,
            z_index: frame.z_index ?? 0,
        }));
}

/** Layout presets of a wall, in the order that the driver sends them */
export function wallPresets(wall: VideoWall | null | undefined) {
    return Object.entries(wall?.presets || {})
        .slice(0, VIDEO_WALL_MAX_PRESETS)
        .map(([id, name]) => ({ id, name: name || id }));
}

/** Show the route error notice when a route change fails */
export function notifyRouteFailure(route: Promise<unknown> | undefined) {
    return route?.catch((error) =>
        notifyError(
            i18n('APP.CONTROL.ROUTE_ERROR', { error: errorText(error) }),
        ),
    );
}
