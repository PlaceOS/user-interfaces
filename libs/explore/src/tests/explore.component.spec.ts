import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService, SettingsService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';
import { of } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { SpacePipe } from 'libs/events/src/lib/space.pipe';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { ExploreDesksService } from '../lib/explore-desks.service';
import { ExploreParkingService } from '../lib/explore-parking.service';
import { ExploreSpacesService } from '../lib/explore-spaces.service';
import { ExploreStateService } from '../lib/explore-state.service';
import { ExploreWayfindingService } from '../lib/explore-wayfinding.service';
import { ExploreZonesService } from '../lib/explore-zones.service';
import { ExploreComponent } from '../lib/explore.component';

/** Services of Explore, as mocks */
function providers() {
    return [
        MockProvider(ExploreStateService, {
            level: signal(''),
            positions: { zoom: 1, center: { x: 0.5, y: 0.5 } },
            setLevel: vi.fn(),
            setFeatures: vi.fn(),
            setPositions: vi.fn(),
        } as never),
        MockProvider(SettingsService, {
            get: vi.fn(),
            signal: vi.fn(() => signal(undefined)),
        }),
        MockProvider(OrganisationService, {
            active_region: signal(null),
            active_building: signal(null),
            buildings: [],
            levelsForBuilding: vi.fn(() => []),
        } as never),
        MockProvider(SpacesService, { initialised: signal(true) }),
        MockProvider(Dialog, { closeAll: vi.fn() }),
        MockProvider(ExploreWayfindingService, {
            clear: vi.fn(),
            directionsTo: vi.fn(),
            showLevel: vi.fn(),
        } as Partial<ExploreWayfindingService>),
        MockProvider(Router, { navigate: vi.fn() }),
        {
            provide: ActivatedRoute,
            useValue: { queryParamMap: of(convertToParamMap({})) },
        },
    ];
}

describe('ExploreComponent', () => {
    let spectator: Spectator<ExploreComponent>;
    const createComponent = createComponentFactory({
        component: ExploreComponent,
        detectChanges: false,
        overrideComponents: [
            [
                ExploreComponent,
                {
                    set: {
                        template: '',
                        imports: [],
                        providers: [
                            MockProvider(ExploreSpacesService),
                            MockProvider(ExploreDesksService),
                            MockProvider(ExploreZonesService),
                            MockProvider(ExploreParkingService),
                            MockProvider(SpacePipe),
                        ],
                    },
                },
            ],
        ],
        providers: providers(),
    });

    beforeEach(() => {
        vi.clearAllMocks();
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
        localStorage.removeItem('KIOSK.level');
    });

    /** Run `ngOnInit` and the effects that wait for it */
    const init = async () => {
        await spectator.component.ngOnInit();
        TestBed.tick();
        await vi.advanceTimersByTimeAsync(0);
    };

    it('should return to the start page and kiosk level after the reset delay', () => {
        spectator = createComponent();
        const state = spectator.inject(ExploreStateService);
        const wayfinding = spectator.inject(ExploreWayfindingService);
        localStorage.setItem('KIOSK.level', 'lvl-kiosk');
        spectator.component.onMouse();
        vi.advanceTimersByTime(spectator.component.reset_delay * 1000);
        expect(spectator.inject(Router).navigate).toHaveBeenCalledWith(['/']);
        // By wayfinding, which also goes back to the building of the level
        expect(wayfinding.showLevel).toHaveBeenCalledWith('lvl-kiosk');
        expect(state.setPositions).toHaveBeenCalledWith(1, { x: 0.5, y: 0.5 });
        expect(spectator.inject(Dialog).closeAll).toHaveBeenCalled();
    });

    it('should give directions to the pinned place, and clear them on reset', () => {
        spectator = createComponent();
        const wayfinding = spectator.inject(ExploreWayfindingService);
        const target = {
            level_id: 'lvl-1',
            location: 'room-1',
            name: 'Room 1',
        };
        spectator.component.located.set(target);

        spectator.component.directions();
        expect(wayfinding.directionsTo).toHaveBeenCalledWith(target);
        expect(spectator.component.located()).toBeNull();

        spectator.component.resetKiosk(false);
        expect(wayfinding.clear).toHaveBeenCalled();
    });

    it('should not reset when the inactivity timeout setting is 0', async () => {
        spectator = createComponent({
            providers: [
                MockProvider(SettingsService, {
                    get: vi.fn((key: string) =>
                        key === 'app.inactivity_timeout_secs' ? 0 : undefined,
                    ) as SettingsService['get'],
                    signal: vi.fn(() => signal(undefined)),
                }),
            ],
        });
        await init();
        spectator.component.onMouse();
        await vi.advanceTimersByTimeAsync(180 * 1000);
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
    });

    it('should show the level and building from the level query parameter', async () => {
        const building = { id: 'bld-2' };
        const org = {
            active_region: signal(null),
            active_building: signal(null),
            buildings: [{ id: 'bld-1' }, building],
            building: null,
            levelsForBuilding: vi.fn(() => []),
            levelWithID: vi.fn(() => ({ id: 'lvl-2', parent_id: 'bld-2' })),
        };
        spectator = createComponent({
            providers: [
                MockProvider(OrganisationService, org as never),
                {
                    provide: ActivatedRoute,
                    useValue: {
                        queryParamMap: of(
                            convertToParamMap({ level: 'lvl-2' }),
                        ),
                    },
                },
            ],
        });
        await init();
        expect(
            spectator.inject(ExploreStateService).setLevel,
        ).toHaveBeenCalledWith('lvl-2');
        expect(spectator.inject(OrganisationService).building).toBe(building);
    });

    /** Open the kiosk with a `locate` link. Only levels in `known` exist. */
    async function locate(params: Record<string, string>, known: string[]) {
        const level = signal<{ id: string } | null>({ id: 'lvl-1' });
        spectator = createComponent({
            providers: [
                MockProvider(ExploreStateService, {
                    level,
                    positions: { zoom: 1, center: { x: 0.5, y: 0.5 } },
                    // As the real service, which ignores unknown levels
                    setLevel: vi.fn((id: string) => {
                        if (known.includes(id)) level.set({ id });
                    }),
                    setFeatures: vi.fn(),
                    setPositions: vi.fn(),
                } as never),
                MockProvider(OrganisationService, {
                    active_region: signal(null),
                    active_building: signal(null),
                    buildings: [{ id: 'bld-1' }],
                    levelsForBuilding: vi.fn(() => []),
                    levelWithID: vi.fn(([id]: string[]) =>
                        known.includes(id) ? { id, parent_id: 'bld-1' } : null,
                    ),
                } as never),
                {
                    provide: ActivatedRoute,
                    useValue: { queryParamMap: of(convertToParamMap(params)) },
                },
            ],
        });
        await init();
        TestBed.tick();
        await vi.advanceTimersByTimeAsync(1000);
        return spectator.component.located();
    }

    it('should pin a search result on another level, so directions can go to it', async () => {
        // As the search sends a feature on another level
        const params = { locate: '0.2,0.3', zone: 'lvl-2', name: 'Lift lobby' };
        expect(await locate(params, ['lvl-1', 'lvl-2'])).toEqual({
            level_id: 'lvl-2',
            location: { x: 0.2, y: 0.3 },
            name: 'Lift lobby',
        });
    });

    it('should pin a map element when the level is not known', async () => {
        const params = { locate: 'desk-1', zone: 'lvl-x', name: 'Desk 1' };
        expect(await locate(params, ['lvl-1'])).toEqual({
            level_id: 'lvl-1',
            location: 'desk-1',
            name: 'Desk 1',
        });
    });

    it('should not pin a position when its level is not known', async () => {
        // On the level on show, directions would go to the wrong place
        const params = { locate: '0.2,0.3', zone: 'lvl-x', name: 'Desk 1' };
        expect(await locate(params, ['lvl-1'])).toBeNull();
    });

    it('should list the levels of every building in the region when set', () => {
        spectator = createComponent({
            providers: [
                MockProvider(SettingsService, {
                    get: vi.fn(
                        (key: string) => key === 'app.use_region',
                    ) as SettingsService['get'],
                    signal: vi.fn(() => signal(undefined)),
                }),
                MockProvider(OrganisationService, {
                    active_region: signal({ id: 'reg-1' }),
                    active_building: signal(null),
                    buildings: [
                        {
                            id: 'bld-1',
                            parent_id: 'reg-1',
                            display_name: 'Ord',
                        },
                        {
                            id: 'bld-2',
                            parent_id: 'reg-2',
                            display_name: 'Far',
                        },
                    ],
                    levelsForBuilding: vi.fn((bld) => [
                        { id: `${bld.id}-l1`, display_name: 'L1' },
                    ]),
                } as never),
            ],
        });
        expect(spectator.component.levels()).toEqual([
            { id: 'bld-1-l1', display_name: 'Ord - L1' },
        ]);
    });

    it('should not reset when reset_when_idle is false', () => {
        spectator = createComponent({ props: { reset_when_idle: false } });
        spectator.component.onMouse();
        vi.advanceTimersByTime(spectator.component.reset_delay * 1000);
        expect(spectator.inject(Router).navigate).not.toHaveBeenCalled();
    });
});

describe('ExploreComponent with its template', () => {
    let spectator: Spectator<ExploreComponent>;
    const outdoor = signal(false);
    // The real template, with its child components left as plain elements
    const createWithTemplate = createComponentFactory({
        component: ExploreComponent,
        detectChanges: false,
        overrideComponents: [
            [
                ExploreComponent,
                {
                    set: {
                        imports: [TranslatePipe],
                        schemas: [NO_ERRORS_SCHEMA],
                        providers: [
                            MockProvider(ExploreSpacesService),
                            MockProvider(ExploreDesksService),
                            MockProvider(ExploreZonesService),
                            MockProvider(ExploreParkingService),
                            MockProvider(SpacePipe),
                        ],
                    },
                },
            ],
        ],
        providers: [
            ...providers(),
            MockProvider(ExploreStateService, {
                level: signal(''),
                positions: { zoom: 1, center: { x: 0.5, y: 0.5 } },
                map_url: signal(''),
                map_styles: signal({}),
                map_positions: signal(null),
                map_features: signal([]),
                map_actions: signal([]),
                map_labels: signal([]),
                setLevel: vi.fn(),
                setFeatures: vi.fn(),
                setPositions: vi.fn(),
            } as never),
            MockProvider(ExploreWayfindingService, {
                outdoor,
                outdoor_view: signal({ overlays: [], lines: [] }),
                map_covered: signal(false),
                lines: signal([]),
                picking: signal(false),
                pick_actions: [],
                overview: signal(false),
                stack: signal(null),
                active: signal(false),
                enabled: signal(false),
                kiosk_level: '',
            } as never),
        ],
    });

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('shows the street map view while the route is outside', () => {
        outdoor.set(false);
        spectator = createWithTemplate();
        spectator.detectChanges();
        expect(spectator.query('explore-outdoor-view')).toBeNull();
        outdoor.set(true);
        spectator.detectChanges();
        expect(spectator.query('explore-outdoor-view')).not.toBeNull();
        outdoor.set(false);
        spectator.detectChanges();
        expect(spectator.query('explore-outdoor-view')).toBeNull();
    });
});
