import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subscription } from 'rxjs';

import { HotkeysService } from 'libs/common/src/lib/hotkeys.service';
import { DynamicMapComponent } from '../lib/dynamic-map.component';
import { MapViewer } from '../lib/map-viewer.class';

const state = {
    viewer_3d: null as Record<string, unknown> | null,
    fail_3d: false,
};

class Fake3DViewer {
    public zoom = 1;
    public center = { x: 0.5, y: 0.5 };
    public tilt = 48;
    public bearing = 0;
    public panBy = vi.fn();
    public map = { element_bounds: new Map() };
    public destroy = vi.fn();
    public setMap = vi.fn(async () => undefined);
    public isometric = false;
    public setAngles = vi.fn();
    public turnBy = vi.fn();
    public setIsometric = vi.fn((isometric: boolean) => {
        this.isometric = isometric;
    });
    public resetView = vi.fn();
    public setZoom = vi.fn();
    public setCenter = vi.fn();
    public setStyles = vi.fn();
    public setOverlays = vi.fn();
    public setActions = vi.fn();
    public setOptions = vi.fn();
    public setFixedResolution = vi.fn();
    public setDebug = vi.fn();
    public map_image: unknown = null;
    public container: HTMLElement;
    public overlays = document.createElement('div');
    public flatten = vi.fn();
    public raise = vi.fn(async () => undefined);
    public lower = vi.fn(async () => undefined);
    public ready = vi.fn(async () => undefined);
    public snapshot = vi.fn(() => document.createElement('canvas'));
    constructor(container: HTMLElement) {
        if (state.fail_3d) throw new Error('No WebGL');
        this.container = container;
        container.appendChild(this.overlays);
        state.viewer_3d = this as unknown as Record<string, unknown>;
    }
}

describe('DynamicMapComponent in 3D', () => {
    const src = signal('/maps/level.svg');
    const mode = signal<'2d' | '3d'>('2d');
    const isometric = signal(false);

    /** Let the mode effect run and the viewer it asks for arrive. */
    async function settle() {
        TestBed.flushEffects();
        for (let i = 0; i < 5; i++) await Promise.resolve();
        TestBed.flushEffects();
    }

    function createMap() {
        const component = TestBed.runInInjectionContext(() =>
            Object.assign(new DynamicMapComponent(), { src, mode, isometric }),
        );
        component['_map_container'] = (() => ({
            nativeElement: document.createElement('div'),
        })) as never;
        component['_load3DViewer'] = (async () => Fake3DViewer) as never;
        return component;
    }

    beforeEach(() => {
        state.viewer_3d = null;
        state.fail_3d = false;
        mode.set('2d');
        isometric.set(false);
        vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
            null,
        );
        vi.stubGlobal(
            'ResizeObserver',
            class {
                public observe() {}
                public disconnect() {}
            },
        );
        vi.stubGlobal(
            'fetch',
            vi.fn(async () => ({ ok: false })),
        );
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: HotkeysService,
                    useValue: { listen: vi.fn(() => new Subscription()) },
                },
            ],
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('should replace the 2D viewer with the 3D one and load the map into it', async () => {
        const component = createMap();
        await settle();
        const flat = component['_map_viewer'] as MapViewer;
        expect(flat).toBeInstanceOf(MapViewer);
        const destroy = vi.spyOn(flat, 'destroy');

        mode.set('3d');
        await settle();
        expect(destroy).toHaveBeenCalled();
        expect(component['_map_viewer']).toBe(state.viewer_3d);
        expect(state.viewer_3d?.['setMap']).toHaveBeenCalledWith(
            '/maps/level.svg',
        );

        mode.set('2d');
        await settle();
        expect(state.viewer_3d?.['destroy']).toHaveBeenCalled();
        expect(component['_map_viewer']).toBeInstanceOf(MapViewer);
        component.ngOnDestroy();
    });

    it('should stay in 2D and say so when the 3D viewer cannot start', async () => {
        state.fail_3d = true;
        const component = createMap();
        const failed = vi.fn();
        component.mode3dFailed.subscribe(failed);

        mode.set('3d');
        await settle();

        expect(failed).toHaveBeenCalledTimes(1);
        expect(failed).toHaveBeenCalledWith('unsupported');
        expect(component['_map_viewer']).toBeInstanceOf(MapViewer);
        component.ngOnDestroy();
    });

    it('should show the download and report one that fails apart from a device that cannot draw 3D', async () => {
        const component = createMap();
        let fail!: (error: Error) => void;
        component['_load3DViewer'] = (() =>
            new Promise((_, reject) => (fail = reject))) as never;
        const failed = vi.fn();
        component.mode3dFailed.subscribe(failed);
        const loading: boolean[] = [];
        component.loading3d.subscribe((value) => loading.push(value));
        await settle();

        mode.set('3d');
        await settle();
        expect(loading).toEqual([true]);
        fail(new Error('Chunk failed'));
        await settle();

        expect(loading).toEqual([true, false]);
        expect(failed).toHaveBeenCalledWith('load');
        expect(component['_map_viewer']).toBeInstanceOf(MapViewer);
        component.ngOnDestroy();
    });

    describe('with the map drawn', () => {
        /** Let the frames that wait for the new view to draw go by. */
        const frames = () => new Promise((done) => setTimeout(done, 150));

        function drawn(component: DynamicMapComponent) {
            component.loading.set(false);
            component.error.set(false);
            const viewer = component['_map_viewer'] as { map_image: unknown };
            const image = document.createElement('canvas');
            image.width = image.height = 10;
            viewer.map_image = image;
        }

        beforeEach(() => {
            vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue({
                drawImage: vi.fn(),
            } as never);
        });

        it('should start the 3D view flat under a picture of the 2D one, then raise it', async () => {
            const component = createMap();
            await settle();
            const flat = component['_map_viewer'] as MapViewer;
            flat.canvas.width = flat.canvas.height = 10;
            drawn(component);

            mode.set('3d');
            await settle();
            const viewer = state.viewer_3d as unknown as Fake3DViewer;
            expect(viewer.flatten).toHaveBeenCalledTimes(1);
            const cover = viewer.container.querySelector('canvas');
            expect(cover).toBeTruthy();
            expect(cover?.nextSibling).toBe(viewer.overlays);
            await frames();
            // Not raised until the 3D view has drawn the map
            expect(viewer.raise).not.toHaveBeenCalled();

            drawn(component);
            await frames();
            expect(viewer.raise).toHaveBeenCalledTimes(1);
            expect(viewer.container.querySelector('canvas')).toBeNull();
            component.ngOnDestroy();
        });

        it('should flatten the 3D view before the 2D one takes over', async () => {
            const component = createMap();
            mode.set('3d');
            await settle();
            const viewer = state.viewer_3d as unknown as Fake3DViewer;
            let flattened!: () => void;
            viewer.lower.mockReturnValue(
                new Promise<undefined>(
                    (done) => (flattened = () => done(undefined)),
                ),
            );
            drawn(component);

            mode.set('2d');
            await settle();
            expect(viewer.lower).toHaveBeenCalledTimes(1);
            expect(viewer.destroy).not.toHaveBeenCalled();

            flattened();
            await settle();
            expect(viewer.snapshot).toHaveBeenCalledTimes(1);
            expect(viewer.destroy).toHaveBeenCalled();
            expect(component['_map_viewer']).toBeInstanceOf(MapViewer);
            component.ngOnDestroy();
        });

        it('should raise the 3D view again when 3D is chosen while it flattens', async () => {
            const component = createMap();
            mode.set('3d');
            await settle();
            const viewer = state.viewer_3d as unknown as Fake3DViewer;
            let flattened!: () => void;
            viewer.lower.mockReturnValue(
                new Promise<undefined>(
                    (done) => (flattened = () => done(undefined)),
                ),
            );
            drawn(component);

            mode.set('2d');
            await settle();
            mode.set('3d');
            await settle();
            flattened();
            await settle();
            expect(viewer.raise).toHaveBeenCalled();
            expect(viewer.destroy).not.toHaveBeenCalled();
            expect(component['_map_viewer']).toBe(viewer);
            component.ngOnDestroy();
        });
    });

    it('should turn only the 3D view', async () => {
        const component = createMap();
        await settle();
        component.rotateBy(45);
        mode.set('3d');
        await settle();
        component.rotateBy(45);
        expect(state.viewer_3d?.['turnBy']).toHaveBeenCalledTimes(1);
        expect(state.viewer_3d?.['turnBy']).toHaveBeenCalledWith(45);
        component.ngOnDestroy();
    });

    it('should pan the 3D view along its screen with the arrow keys', async () => {
        const component = createMap();
        mode.set('3d');
        await settle();
        const key = (key: string) =>
            component.onKeydown(
                new KeyboardEvent('keydown', { key, cancelable: true }),
            );
        key('ArrowRight');
        key('ArrowUp');
        expect(state.viewer_3d?.['panBy']).toHaveBeenNthCalledWith(1, 1, 0);
        expect(state.viewer_3d?.['panBy']).toHaveBeenNthCalledWith(2, 0, -1);
        component.ngOnDestroy();
    });

    it('should lock the 3D view to isometric', async () => {
        const component = createMap();
        mode.set('3d');
        await settle();
        expect(state.viewer_3d?.['setIsometric']).toHaveBeenLastCalledWith(
            false,
        );
        isometric.set(true);
        await settle();
        expect(state.viewer_3d?.['setIsometric']).toHaveBeenLastCalledWith(
            true,
        );
        component.ngOnDestroy();
    });
});
