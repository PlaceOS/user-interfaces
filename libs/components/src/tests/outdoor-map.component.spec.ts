import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MapPlacement } from '@placeos/wayfinding';

import {
    draggedPlacement,
    OutdoorMapComponent,
} from '../lib/outdoor-map.component';

/**
 * A stand-in for the MapLibre map: one pixel is 0.001 degrees, with 0, 0 at
 * pixel (500, 500), and `hits` are the layers under the pointer
 */
const fake = vi.hoisted(() => {
    class FakeMap {
        public readonly handlers = new Map<string, () => void>();
        public readonly container = document.createElement('div');
        public readonly dragPan = { disable: vi.fn(), enable: vi.fn() };
        public hits = ['outdoor-edit-fill'];
        private readonly _source = {
            setData: vi.fn(),
            setCoordinates: vi.fn(),
        };

        constructor() {
            fake.maps.push(this);
            this.container.setPointerCapture = () => undefined;
        }
        public on(type: string, layer: unknown, handler?: () => void) {
            if (typeof layer === 'function')
                this.handlers.set(type, layer as () => void);
            else if (handler) this.handlers.set(`${type}:${layer}`, handler);
        }
        public once(type: string, handler: () => void) {
            this.handlers.set(type, handler);
        }
        public addSource() {}
        public addLayer() {}
        public getLayer() {}
        public getSource() {
            return this._source;
        }
        public getCanvas() {
            return document.createElement('canvas');
        }
        public getCanvasContainer() {
            return this.container;
        }
        public queryRenderedFeatures() {
            return this.hits.map((id) => ({ layer: { id } }));
        }
        public unproject([x, y]: [number, number]) {
            return { lng: (x - 500) / 1000, lat: (500 - y) / 1000 };
        }
        public fitBounds() {}
        public remove() {}
    }
    return { FakeMap, maps: [] as FakeMap[] };
});

vi.mock('maplibre-gl', () => ({
    Map: fake.FakeMap,
    setWorkerUrl: () => undefined,
}));

describe('OutdoorMapComponent', () => {
    let spectator: Spectator<OutdoorMapComponent>;
    const createComponent = createComponentFactory(OutdoorMapComponent);
    const placement: MapPlacement = { lat: 0, lng: 0, bearing: 0 };

    // jsdom cannot draw, so colours fall back to their CSS value
    beforeEach(() => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
            null,
        );
    });
    afterEach(() => vi.restoreAllMocks());

    /** The fake map after it loads, with a plan to drag */
    async function loaded() {
        fake.maps.length = 0;
        spectator = createComponent();
        spectator.setInput('edit', {
            overlay_id: 'plan',
            placement,
            size: { width_m: 100, height_m: 100 },
        });
        await vi.waitFor(() => expect(fake.maps.length).toBe(1));
        const map = fake.maps[0];
        map.handlers.get('load')!();
        spectator.detectChanges();
        return map;
    }

    /** A pointer event at a pixel, as jsdom has no PointerEvent */
    function pointer(target: HTMLElement, type: string, x: number, y: number) {
        const event = new MouseEvent(type, {
            clientX: x,
            clientY: y,
            button: 0,
        });
        Object.defineProperties(event, {
            pointerId: { value: 1 },
            isPrimary: { value: true },
        });
        target.dispatchEvent(event);
    }

    it('moves the plan by a drag of its outline, and gives the place at the end', async () => {
        const map = await loaded();
        const placed: MapPlacement[] = [];
        spectator.output('placementChange').subscribe((p) => placed.push(p));
        pointer(map.container, 'pointerdown', 500, 500);
        pointer(map.container, 'pointermove', 550, 480);
        expect(map.dragPan.disable).toHaveBeenCalled();
        expect(placed).toEqual([]);
        pointer(map.container, 'pointerup', 550, 480);
        expect(placed).toEqual([{ lat: 0.02, lng: 0.05, bearing: 0 }]);
        expect(map.dragPan.enable).toHaveBeenCalled();
    });

    it('turns the plan by a drag of its handle', async () => {
        const map = await loaded();
        map.hits = ['outdoor-edit-handle'];
        const placed: MapPlacement[] = [];
        spectator.output('placementChange').subscribe((p) => placed.push(p));
        pointer(map.container, 'pointerdown', 500, 400);
        // To the east of the centre
        pointer(map.container, 'pointermove', 600, 500);
        pointer(map.container, 'pointerup', 600, 500);
        expect(placed).toEqual([{ ...placement, bearing: 90 }]);
    });

    it('gives no place for a drag that is cancelled', async () => {
        const map = await loaded();
        const placed: MapPlacement[] = [];
        spectator.output('placementChange').subscribe((p) => placed.push(p));
        pointer(map.container, 'pointerdown', 500, 500);
        pointer(map.container, 'pointermove', 550, 500);
        pointer(map.container, 'pointercancel', 550, 500);
        pointer(map.container, 'pointerup', 550, 500);
        expect(placed).toEqual([]);
        expect(map.dragPan.enable).toHaveBeenCalled();
    });
});

describe('draggedPlacement', () => {
    const from = { lat: -33.8, lng: 151, bearing: 30 };

    it('moves the plan by the drag, and keeps its bearing', () => {
        const start = { lat: -33.801, lng: 151.001 };
        const point = { lat: -33.802, lng: 151.003 };
        const moved = draggedPlacement(from, start, point, false);
        expect(moved.lat).toBeCloseTo(-33.801, 9);
        expect(moved.lng).toBeCloseTo(151.002, 9);
        expect(moved.bearing).toBe(30);
    });

    it('turns the top of the plan to the pointer, and keeps its centre', () => {
        const start = { lat: -33.79, lng: 151 };
        const east = { lat: -33.8, lng: 151.01 };
        const turned = draggedPlacement(from, start, east, true);
        expect(turned.bearing).toBeCloseTo(90, 6);
        expect([turned.lat, turned.lng]).toEqual([from.lat, from.lng]);
        const west = { lat: -33.8, lng: 150.99 };
        expect(draggedPlacement(from, start, west, true).bearing).toBeCloseTo(
            270,
            6,
        );
    });
});
