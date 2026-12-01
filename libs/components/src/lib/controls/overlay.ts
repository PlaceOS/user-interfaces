import { ConnectedPosition } from '@angular/cdk/overlay';

/** Least space between a floating panel or tooltip and the viewport edge */
export const VIEWPORT_MARGIN = 4;

/** Space between a floating panel and the element that opened it */
const PANEL_GAP = 2;

/** Positions below the trigger, then above it */
function positions(align: ConnectedPosition['originX']): ConnectedPosition[] {
    return [
        {
            originX: align,
            originY: 'bottom',
            overlayX: align,
            overlayY: 'top',
            offsetY: PANEL_GAP,
        },
        {
            originX: align,
            originY: 'top',
            overlayX: align,
            overlayY: 'bottom',
            offsetY: -PANEL_GAP,
        },
    ];
}

/** Positions of a panel that a form field opens, e.g. a select or autocomplete */
export const PANEL_POSITIONS = positions('start');

/**
 * CDK menu positions for a button trigger: below, then above, aligned to
 * the start of the trigger and then its end. Use with `[cdkMenuPosition]`.
 * It replaces the default `mat-menu` position.
 */
export const MENU_POSITIONS: ConnectedPosition[] = [
    ...positions('start'),
    ...positions('end'),
];

/** Menu positions aligned to the end of the trigger first (`xPosition="before"`) */
export const MENU_POSITIONS_END: ConnectedPosition[] = [
    ...positions('end'),
    ...positions('start'),
];

/** Menu positions above the trigger first (`yPosition="above"`) */
export const MENU_POSITIONS_ABOVE: ConnectedPosition[] = [
    MENU_POSITIONS[1],
    MENU_POSITIONS[0],
    MENU_POSITIONS[3],
    MENU_POSITIONS[2],
];
