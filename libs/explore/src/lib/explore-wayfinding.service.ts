import {
    computed,
    effect,
    inject,
    Injectable,
    InjectionToken,
    signal,
    untracked,
} from '@angular/core';
import {
    currentUser,
    i18n,
    MapElementBounds,
    OrganisationService,
    Point,
    settingSignal,
    ViewAction,
    ViewerFeature,
    ViewerLine,
} from '@placeos/common';
import {
    fitsMap,
    Landmark,
    LevelNavData,
    loadBuildingNav,
    NavBuilding,
    NavGrid,
    NavPoint,
    NavPosition,
    Route,
    routeDirections,
    RouteEnd,
} from '@placeos/wayfinding';
import { MapPinComponent } from 'libs/components/src/lib/map-pin.component';
import { getMapDetails } from 'libs/components/src/lib/map-viewer.class';
import {
    directionIcon,
    directionTexts,
} from 'libs/components/src/lib/wayfinding-steps';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { MapLocation } from 'libs/users/src/lib/location.class';

import {
    ExploreRouteArrowComponent,
    ExploreYouAreHereComponent,
} from './explore-route-features';
import { ExploreStateService } from './explore-state.service';
import { routeStack, StackLevel } from './route-stack';

/** Loads the bounds of the elements of a map, by map URL */
export const WAYFINDING_MAP_BOUNDS = new InjectionToken<
    (url: string) => Promise<ReadonlyMap<string, MapElementBounds>>
>('WAYFINDING_MAP_BOUNDS', {
    providedIn: 'root',
    factory: () => (url) =>
        getMapDetails(url).then((details) => details.element_bounds),
});

/** A place to give directions to */
export interface WayfindingTarget {
    level_id: string;
    /** Map element ID, or a position as fractions of the map size */
    location: string | Point;
    name: string;
}

/**
 * Place in a `locate` query parameter: a map element ID, or `x,y` as
 * fractions of the map size
 */
export function locateTarget(value: string): string | Point {
    const parts = value.split(',');
    const [x, y] = parts.map((part) => (part.trim() ? Number(part) : NaN));
    // Other values, such as an ID with a comma, are element IDs
    return parts.length === 2 && Number.isFinite(x) && Number.isFinite(y)
        ? { x, y }
        : value;
}

export type WayfindingStatus =
    /** No directions on show */
    | 'idle'
    /** Looking for where the user is */
    | 'locating'
    /** Waiting for the user to tap where they are */
    | 'picking'
    | 'ready'
    | 'no-route'
    /** The building has no wayfinding data, or the target is not on a map */
    | 'unavailable';

/** One line of the directions, with the level it happens on */
export interface WayfindingStepView {
    icon: string;
    text: string;
    level_id: string;
}

/** Metres walked each minute, to estimate a walking time */
const WALK_M_PER_MIN = 72;
/** Space between the arrows on the line of a route, in metres */
const ARROW_SPACING_M = 5;
/** Most arrows drawn for one level, to bound the number of map overlays */
const MAX_ARROWS = 150;
/** Most fire exits an evacuation shows routes to, the nearest included */
const EVACUATION_EXITS = 3;
/** Opacity of the routes to fire exits that are not the nearest */
const FURTHER_EXIT_OPACITY = 0.45;

/**
 * Directions on the explore map: finds where the user is, works out the
 * route to a place or to the nearest fire exit, and draws it on the map.
 * Turned on by the `app.explore.wayfinding` setting.
 */
@Injectable({ providedIn: 'root' })
export class ExploreWayfindingService {
    private readonly _org = inject(OrganisationService);
    private readonly _state = inject(ExploreStateService);
    private readonly _spaces = inject(SpacesService);
    private readonly _map_bounds = inject(WAYFINDING_MAP_BOUNDS);

    /** Size in metres and floor of each level of the building of the route */
    private readonly _levels = signal<ReadonlyMap<string, StackLevel>>(
        new Map(),
    );
    /** End of the directions, when they go to a place */
    private readonly _end = signal<RouteEnd | null>(null);
    private _start: RouteEnd | null = null;
    /**
     * Decoded grids of the levels of the last building, by level ID. A grid
     * stays while its saved cells do not change, so its wall clearance is
     * worked out once.
     */
    private _grids = new Map<
        string,
        { data: LevelNavData; grid: NavGrid | null }
    >();
    /** Counts requests, so an older request that ends late changes nothing */
    private _request = 0;

    public readonly enabled = settingSignal<boolean>(
        'explore.wayfinding',
        false,
    );
    public readonly status = signal<WayfindingStatus>('idle');
    public readonly variant = signal<'route' | 'evacuation'>('route');
    /** Name of the place the directions go to */
    public readonly destination = signal('');
    public readonly route = signal<Route | null>(null);
    /**
     * Routes to further fire exits in an evacuation, nearest first. The map
     * shows them faded. The steps are for `route` only.
     */
    public readonly further_exits = signal<readonly Route[]>([]);
    public readonly steps = signal<readonly WayfindingStepView[]>([]);
    public readonly active = computed(() => this.status() !== 'idle');
    /** Levels of a route over many levels, drawn as a stack */
    public readonly stack = computed(() => {
        const route = this.route();
        return route ? routeStack(route, this._levels()) : null;
    });
    /** Whether the stack of levels shows instead of the map */
    public readonly overview = signal(false);
    /**
     * Routes on the level on show, for the map to draw. Routes to further
     * fire exits come first, so the route to follow draws on top.
     */
    public readonly lines = computed<ViewerLine[]>(() => {
        const level_id = this._state.level()?.id;
        const color =
            this.variant() === 'evacuation'
                ? 'var(--error, #dc2626)'
                : 'var(--secondary, #2563eb)';
        const legs = (route: Route | null) =>
            (route?.legs || []).filter((leg) => leg.level_id === level_id);
        return [
            ...this.further_exits()
                .flatMap(legs)
                .map((leg) => ({
                    points: leg.points,
                    color,
                    opacity: FURTHER_EXIT_OPACITY,
                })),
            ...legs(this.route()).map((leg) => ({ points: leg.points, color })),
        ];
    });
    public readonly picking = computed(() => this.status() === 'picking');
    /** Named points of each level, loaded while the user picks a start */
    private readonly _points = signal<ReadonlyMap<string, readonly NavPoint[]>>(
        new Map(),
    );
    /**
     * Lifts, stairs and exits of the level on show, to pick a start from
     * without tapping the map, as with a keyboard or a screen reader
     */
    public readonly start_points = computed(
        () => this._points().get(this._state.level()?.id || '') || [],
    );
    /** Text of the length and walking time of the route */
    public readonly summary = computed(() => {
        const route = this.route();
        if (!route) return '';
        const metres = Math.max(1, Math.round(route.distance_m));
        return i18n('EXPLORE.WAYFINDING_SUMMARY', {
            distance: i18n('EXPLORE.WAYFINDING_METRES', { count: metres }),
            minutes: Math.max(1, Math.round(metres / WALK_M_PER_MIN)),
        });
    });
    /** Map actions to use while the user picks where they are */
    public readonly pick_actions: ViewAction[] = [
        {
            id: '*',
            action: 'click',
            // The map viewers pass the map position as the first argument
            callback: (event, point) =>
                this.pick(point ?? (event as unknown as Point)),
        },
    ];

    constructor() {
        effect(() => {
            const features = this._features();
            untracked(() => this._state.setFeatures('_wayfinding', features));
        });
    }

    /** Level of a kiosk, set on its setup screen */
    public get kiosk_level(): string {
        return localStorage.getItem('KIOSK.level') || '';
    }

    /** Show directions from where the user is to a place */
    public async directionsTo(target: WayfindingTarget) {
        const request = this._reset('route');
        this.destination.set(target.name);
        this.status.set('locating');
        const [end, start] = await Promise.all([
            this._resolve(target.level_id, target.location),
            this._findStart(),
        ]);
        if (request !== this._request) return;
        if (!end) return this.status.set('unavailable');
        this._end.set(end);
        if (!start) return this._startPicking(request);
        await this._routeFrom(start, request);
    }

    /** Show the route from the kiosk to the nearest fire exit */
    public async evacuate() {
        const request = this._reset('evacuation');
        this.destination.set(i18n('EXPLORE.WAYFINDING_NEAREST_FIRE_EXIT'));
        this.status.set('locating');
        const start = await this._kioskStart();
        if (request !== this._request) return;
        if (!start) return this._startPicking(request);
        await this._routeFrom(start, request);
    }

    /** Set where the user is, from a tap on the map, and find the route */
    public async pick(position: Point) {
        const level = this._state.level();
        if (!this.picking() || !level || !position) return;
        const request = ++this._request;
        await this._routeFrom({ level_id: level.id, position }, request);
    }

    /** Let the user tap a new start on the map */
    public changeStart() {
        if (!this.active()) return;
        const request = ++this._request;
        this.route.set(null);
        this.further_exits.set([]);
        this.steps.set([]);
        this.overview.set(false);
        void this._startPicking(request);
    }

    /** Remove the directions from the map */
    public clear() {
        this._reset('route');
    }

    /**
     * Close the directions, and show the level of the place they went to.
     * The map shows the start level during a route, so without this the
     * place can stay on a level that is not on show.
     */
    public close() {
        const end = this.variant() === 'route' ? this._end() : null;
        this.clear();
        if (end && end.level_id !== this._state.level()?.id) {
            this._state.setLevel(end.level_id);
        }
    }

    /** Wait for the user to pick a start, and load the points to pick from */
    private async _startPicking(request: number) {
        this.status.set('picking');
        const building_id = this._state.level()?.parent_id;
        const building = building_id
            ? await this._building(building_id).catch(() => null)
            : null;
        if (request !== this._request || !building) return;
        this._points.set(
            new Map(
                building.levels.map((level) => [
                    level.id,
                    level.data.points.filter((point) => point.name),
                ]),
            ),
        );
    }

    private _reset(variant: 'route' | 'evacuation'): number {
        this._end.set(null);
        this._start = null;
        this.variant.set(variant);
        this.destination.set('');
        this.route.set(null);
        this.further_exits.set([]);
        this.steps.set([]);
        this.overview.set(false);
        this.status.set('idle');
        return ++this._request;
    }

    private async _routeFrom(start: RouteEnd, request: number) {
        this._start = start;
        const level = this._org.levelWithID([start.level_id]);
        const building = level
            ? await this._building(level.parent_id).catch(() => null)
            : null;
        if (request !== this._request) return;
        if (!building) return this.status.set('unavailable');
        const end = this._end();
        const [route, ...further] =
            this.variant() === 'evacuation'
                ? building.evacuationRoutes(start, EVACUATION_EXITS)
                : [end ? building.route(start, end) : null];
        if (!route) {
            this.route.set(null);
            this.further_exits.set([]);
            this.steps.set([]);
            return this.status.set('no-route');
        }
        this._levels.set(
            new Map(building.levels.map((item) => [item.id, item.data])),
        );
        this.route.set(route);
        this.further_exits.set(further.filter((item) => item !== null));
        // Show the route at once. The rooms to name in the steps come from
        // the maps of the levels, which can take a while to load.
        const points = this._pointLandmarks(route, building);
        this.steps.set(this._stepViews(route, points));
        this.status.set('ready');
        this._state.setLevel(route.legs[0].level_id);
        const rooms = await this._roomLandmarks(route);
        if (request !== this._request || !rooms.length) return;
        this.steps.set(this._stepViews(route, [...points, ...rooms]));
    }

    private _stepViews(
        route: Route,
        landmarks: readonly Landmark[],
    ): WayfindingStepView[] {
        const steps = routeDirections(route, this._levels(), landmarks);
        const texts = directionTexts(
            steps,
            (id) => this.levelName(id),
            route.end_point?.name || this.destination(),
        );
        return steps.map((step, i) => ({
            icon: directionIcon(step),
            text: texts[i],
            level_id: step.level_id,
        }));
    }

    /**
     * URL of the map of a level. For the level on show, the map on show,
     * which stays until the level opens again, also when the level changes.
     */
    public levelMap(id: string): string {
        const shown = this._state.level();
        if (shown?.id === id) return shown.map_id || '';
        return this._org.levelWithID([id])?.map_id || '';
    }

    public levelName(id: string): string {
        const level = this._org.levelWithID([id]);
        return level?.display_name || level?.name || '';
    }

    /**
     * Wayfinding data of a building, loaded for each route so that changes
     * saved in Concierge, such as a moved fire exit, apply at once. A level
     * is left out when its grid was made from another map than the zone has
     * now, or than the map on show, which an open kiosk can still have.
     */
    private async _building(building_id: string): Promise<NavBuilding> {
        const levels = (await loadBuildingNav(building_id)).filter(
            (item) =>
                fitsMap(item) &&
                (!item.data.map_id ||
                    item.data.map_id === this.levelMap(item.id)),
        );
        // Keep only this building's grids, to bound the memory
        const grids = new Map<
            string,
            { data: LevelNavData; grid: NavGrid | null }
        >();
        for (const { id, data } of levels) {
            const known = this._grids.get(id);
            const same =
                known &&
                known.data.cells === data.cells &&
                known.data.cols === data.cols &&
                known.data.rows === data.rows &&
                known.data.width_m === data.width_m &&
                known.data.height_m === data.height_m;
            grids.set(id, {
                data,
                grid: same ? known.grid : NavGrid.fromData(data),
            });
        }
        this._grids = grids;
        return new NavBuilding(
            levels.map((item) => ({
                ...item,
                grid: grids.get(item.id)?.grid ?? undefined,
            })),
        );
    }

    /** Position of a map element or point on a level */
    private async _resolve(
        level_id: string,
        location: string | Point,
    ): Promise<RouteEnd | null> {
        if (!level_id || !location) return null;
        if (typeof location !== 'string') {
            return { level_id, position: location };
        }
        const map = this.levelMap(level_id);
        if (!map) return null;
        const all = await this._map_bounds(map).catch(() => null);
        const bounds = all?.get(location);
        if (!bounds) return null;
        return {
            level_id,
            position: {
                x: bounds.x + bounds.w / 2,
                y: bounds.y + bounds.h / 2,
            },
        };
    }

    /** Where the user is: the kiosk, or what the location service knows */
    private async _findStart(): Promise<RouteEnd | null> {
        if (this.kiosk_level) return this._kioskStart();
        return this._locateUser().catch(() => null);
    }

    /** Position of the kiosk, from the location picked on its setup screen */
    private _kioskStart(): Promise<RouteEnd | null> {
        const location = localStorage.getItem('KIOSK.location') || '';
        return this._resolve(this.kiosk_level, location);
    }

    /**
     * Position of the current user from the location service: a desk, a room
     * or a WiFi position, in the order of the service's priority.
     */
    private async _locateUser(): Promise<RouteEnd | null> {
        const mod = this._org.module('location_services', 'LocationServices');
        const user = currentUser();
        if (!mod || !user?.email) return null;
        const binding = this._org.binding('location_services') as
            | { priority?: string[] }
            | string
            | undefined;
        const priority =
            (typeof binding === 'object' && binding?.priority) || [];
        const rank = (type: string) =>
            priority.includes(type) ? priority.indexOf(type) : priority.length;
        const results: unknown[] = await mod.execute('locate_user', [
            user.email,
            user.username || user.id,
        ]);
        const locations = (results || [])
            .map((item) => new MapLocation(item as Partial<MapLocation>))
            .sort((a, b) => rank(a.type) - rank(b.type));
        for (const item of locations) {
            const level = this._org.levelWithID([item.level]);
            if (!level) continue;
            const start = await this._resolve(
                level.id,
                typeof item.position === 'string'
                    ? item.position
                    : wirelessPosition(item),
            );
            if (start) return start;
        }
        return null;
    }

    /** Exits, lifts and stairs along a route to mention in the directions */
    private _pointLandmarks(route: Route, building: NavBuilding): Landmark[] {
        const level_ids = new Set(route.legs.map((leg) => leg.level_id));
        return [...level_ids].flatMap((level_id) =>
            (building.level(level_id)?.data.points || []).map((point) => ({
                level_id,
                name: point.name,
                x: point.x,
                y: point.y,
            })),
        );
    }

    /** Rooms along a route to mention in the directions */
    private async _roomLandmarks(route: Route): Promise<Landmark[]> {
        const level_ids = [...new Set(route.legs.map((leg) => leg.level_id))];
        const landmarks: Landmark[] = [];
        for (const level_id of level_ids) {
            const map = this.levelMap(level_id);
            const all = map
                ? await this._map_bounds(map).catch(() => null)
                : null;
            if (!all) continue;
            for (const space of this._spaces.space_list) {
                if (!space.map_id || !space.zones?.includes(level_id)) continue;
                const bounds = all.get(space.map_id);
                if (!bounds) continue;
                landmarks.push({
                    level_id,
                    name: space.display_name || space.name,
                    x: bounds.x + bounds.w / 2,
                    y: bounds.y + bounds.h / 2,
                });
            }
        }
        return landmarks;
    }

    /** Map features of the directions on the level on show */
    private readonly _features = computed<ViewerFeature[]>(() => {
        const level_id = this._state.level()?.id;
        const route = this.route();
        const variant = this.variant();
        const features: ViewerFeature[] = [];
        if (!level_id) return features;
        const start = this.status() === 'ready' ? this._start : null;
        if (start?.level_id === level_id) {
            features.push({
                track_id: 'wayfinding-start',
                location: start.position,
                content: ExploreYouAreHereComponent,
                z_index: 98,
                data: {},
            });
        }
        // The place stays pinned while the user picks a start
        const last = route?.legs[route.legs.length - 1];
        const end = last
            ? {
                  level_id: last.level_id,
                  position: last.points[last.points.length - 1],
              }
            : this._end();
        if (end?.level_id === level_id) {
            features.push({
                track_id: 'wayfinding-end',
                location: end.position,
                content: MapPinComponent,
                z_index: 99,
                data: { message: route?.end_point?.name || this.destination() },
            });
        }
        const lines = (route?.legs || [])
            .filter((leg) => leg.level_id === level_id)
            .map((leg) => leg.points);
        if (!lines.length) return features;
        const size = this._levels().get(level_id) || {
            width_m: 1,
            height_m: 1,
        };
        // Arrows on the line show the way. The map draws the line.
        routeArrows(lines, size, ARROW_SPACING_M).forEach((arrow, index) =>
            features.push({
                track_id: `wayfinding-arrow-${index}`,
                location: { x: arrow.x, y: arrow.y },
                heading: arrow.heading,
                content: ExploreRouteArrowComponent,
                z_index: 97,
                data: { variant },
            }),
        );
        return features;
    });
}

/** WiFi positions can count from the right or bottom of the map */
function wirelessPosition(location: MapLocation): Point {
    const position = location.position as Point;
    const from = location.coordinates_from || '';
    return {
        x: from.includes('right') ? 1 - position.x : position.x,
        y: from.includes('bottom') ? 1 - position.y : position.y,
    };
}

/** A place on a route, and the direction of travel there */
export interface RouteArrow extends NavPosition {
    /** Degrees clockwise from the top of the map */
    heading: number;
}

/**
 * Evenly spaced arrows along lines, at most `MAX_ARROWS`. Each line starts
 * half a space in, so no arrow covers the start.
 * @param spacing_m Space between arrows. Grows on long routes to keep the bound.
 */
export function routeArrows(
    lines: readonly (readonly NavPosition[])[],
    size: { width_m: number; height_m: number },
    spacing_m: number,
): RouteArrow[] {
    const arrows: RouteArrow[] = [];
    const metres = (a: NavPosition, b: NavPosition) =>
        Math.hypot((b.x - a.x) * size.width_m, (b.y - a.y) * size.height_m);
    let total = 0;
    for (const line of lines) {
        for (let i = 1; i < line.length; i++)
            total += metres(line[i - 1], line[i]);
    }
    const spacing = Math.max(spacing_m, total / MAX_ARROWS);
    for (const line of lines) {
        let carry = spacing / 2;
        for (let i = 1; i < line.length && arrows.length < MAX_ARROWS; i++) {
            const a = line[i - 1];
            const b = line[i];
            const length = metres(a, b);
            const heading =
                (Math.atan2(
                    (b.x - a.x) * size.width_m,
                    (a.y - b.y) * size.height_m,
                ) *
                    180) /
                Math.PI;
            let at = carry;
            for (; at < length && arrows.length < MAX_ARROWS; at += spacing) {
                const t = at / length;
                arrows.push({
                    x: a.x + (b.x - a.x) * t,
                    y: a.y + (b.y - a.y) * t,
                    heading,
                });
            }
            carry = at - length;
        }
    }
    return arrows;
}
