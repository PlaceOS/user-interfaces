import type { Point, ViewerLine } from '@placeos/common';

const SVG_NS = 'http://www.w3.org/2000/svg';
const DEFAULT_COLOR = 'var(--secondary, #2563eb)';
/** Dots of the line: length and gap in CSS pixels. Round caps make the dots. */
const DASH = [1, 10] as const;

/** Screen position of a point on the map, or nothing when it is out of view */
export type ProjectPoint = (point: Point) => Point | null;

interface LinePaths {
    casing: SVGPathElement;
    line: SVGPathElement;
    end: SVGPathElement;
}

/**
 * Lines drawn over a map in screen pixels, such as walking routes. The 2D
 * and the 3D viewer each give their projection, so a line looks the same in
 * both, and it follows the tilt and turn of a 3D view.
 */
export class MapLineLayer {
    public readonly element: SVGSVGElement;
    private _lines: readonly ViewerLine[] = [];
    private _paths: LinePaths[] = [];

    /** @param animate Whether the dots of a line move along it */
    constructor(private readonly _animate: boolean) {
        this.element = document.createElementNS(SVG_NS, 'svg');
        this.element.setAttribute('aria-hidden', 'true');
        this.element.style.cssText =
            'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible';
    }

    public setLines(lines: readonly ViewerLine[]) {
        this._lines = lines;
        this.element.replaceChildren();
        this._paths = lines.map((item) => {
            const color = item.color || DEFAULT_COLOR;
            const casing = this._path('var(--base-100, #fff)', 9);
            const line = this._path(color, 5);
            const end = this._path(color, 14);
            line.setAttribute('stroke-dasharray', DASH.join(' '));
            // One opacity for the group, so the casing does not show through the line
            const group = document.createElementNS(SVG_NS, 'g');
            if (item.opacity !== undefined) {
                group.setAttribute('opacity', `${item.opacity}`);
            }
            if (this._animate) {
                const flow = document.createElementNS(SVG_NS, 'animate');
                flow.setAttribute('attributeName', 'stroke-dashoffset');
                flow.setAttribute('from', '0');
                flow.setAttribute('to', `${-(DASH[0] + DASH[1])}`);
                flow.setAttribute('dur', '0.8s');
                flow.setAttribute('repeatCount', 'indefinite');
                line.appendChild(flow);
            }
            group.append(casing, line, end);
            this.element.append(group);
            return { casing, line, end };
        });
    }

    /** Draw the lines for the view the projection describes */
    public draw(project: ProjectPoint) {
        for (let i = 0; i < this._lines.length; i++) {
            const { points } = this._lines[i];
            const paths = this._paths[i];
            // A point out of view lifts the pen, so the line has a gap there
            let d = '';
            let pen_down = false;
            for (const point of points) {
                const at = project(point);
                if (!at) {
                    pen_down = false;
                    continue;
                }
                d += `${pen_down ? 'L' : 'M'}${round(at.x)} ${round(at.y)}`;
                pen_down = true;
            }
            const last = points.length
                ? project(points[points.length - 1])
                : null;
            setPath(paths.casing, d);
            setPath(paths.line, d);
            setPath(
                paths.end,
                last ? `M${round(last.x)} ${round(last.y)}h0` : '',
            );
        }
    }

    public destroy() {
        this.element.remove();
    }

    private _path(color: string, width: number): SVGPathElement {
        const path = document.createElementNS(SVG_NS, 'path');
        path.style.cssText = `fill:none;stroke:${color};stroke-width:${width}px;stroke-linecap:round;stroke-linejoin:round`;
        return path;
    }
}

/** Set a path's shape, skipping the write when it has not changed */
function setPath(path: SVGPathElement, d: string) {
    if (path.getAttribute('d') !== d) path.setAttribute('d', d);
}

function round(value: number) {
    return Math.round(value * 10) / 10;
}
