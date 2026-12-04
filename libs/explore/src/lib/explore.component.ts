import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    Component,
    computed,
    effect,
    HostListener,
    inject,
    input,
    OnDestroy,
    OnInit,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
    ActivatedRoute,
    ParamMap,
    Router,
    RouterModule,
} from '@angular/router';
import {
    AsyncHandler,
    flatten,
    getModule,
    HashMap,
    i18n,
    log,
    notifyError,
    OrganisationService,
    Point,
    SettingsService,
    themedLogo,
    User,
    ViewerFeature,
} from '@placeos/common';
import { AuthenticatedImageDirective } from 'libs/components/src/lib/authenticated-image.directive';
import { CustomTooltipComponent } from 'libs/components/src/lib/custom-tooltip.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { InteractiveMapComponent } from 'libs/components/src/lib/interactive-map.component';
import { MapPinComponent } from 'libs/components/src/lib/map-pin.component';
import { MapRadiusComponent } from 'libs/components/src/lib/map-radius.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';
import { VirtualKeyboardComponent } from 'libs/components/src/lib/virtual-keyboard.component';
import { SpacePipe } from 'libs/events/src/lib/space.pipe';
import { SpacesService } from 'libs/events/src/lib/spaces.service';
import { MapLocation } from 'libs/users/src/lib/location.class';
import { showStaff } from 'libs/users/src/lib/staff.fn';
import { AccessibilityControlsComponent } from './accessibility-controls.component';
import { ExploreDesksService } from './explore-desks.service';
import { ExploreDirectionsComponent } from './explore-directions.component';
import { ExploreOutdoorViewComponent } from './explore-outdoor-view.component';
import { ExploreParkingService } from './explore-parking.service';
import { ExploreRouteOverviewComponent } from './explore-route-overview.component';
import { ExploreSearchComponent } from './explore-search.component';
import { ExploreSpacesService } from './explore-spaces.service';
import { ExploreStateService } from './explore-state.service';
import {
    ExploreWayfindingService,
    locateTarget,
    WayfindingTarget,
} from './explore-wayfinding.service';
import { ExploreZonesService } from './explore-zones.service';

@Component({
    selector: '[app-explore]',
    template: `
        <div
            topbar
            class="border-base-300 bg-base-100 text-base-content relative flex items-center justify-between border-b px-4 py-2"
        >
            <a ripple routerLink="/" class="rounded-sm p-2 text-2xl">
                <img auth class="h-12" alt="Logo" [source]="logo()" />
            </a>
            <div
                class="absolute top-1/2 right-2 flex -translate-y-1/2 items-center"
            >
                @if (can_search()) {
                    <explore-search></explore-search>
                }
                <button
                    aria-label="Accessibility"
                    icon
                    ripple
                    customTooltip
                    [content]="accessibility_controls"
                    class="bg-base-200 flex sm:hidden"
                >
                    <icon>accessible</icon>
                </button>
                <ng-template #accessibility_controls>
                    <div class="bg-base-100 w-[18rem] rounded-sm p-2">
                        <accessibility-controls></accessibility-controls>
                    </div>
                </ng-template>
            </div>
        </div>
        @if (levels().length || legend.length) {
            <div
                options
                class="bg-base-content text-base-100 flex items-center space-x-2 p-2 sm:hidden"
            >
                @if (levels().length) {
                    <button
                        btn
                        ripple
                        class="clear text-base-100"
                        [cdkMenuTriggerFor]="levelMenu"
                    >
                        <div class="flex-1 text-left font-medium">Level</div>
                        <icon class="text-2xl">keyboard_arrow_down</icon>
                    </button>
                    <ng-template #levelMenu
                        ><div cdkMenu>
                            @for (lvl of levels(); track lvl) {
                                <button cdkMenuItem (click)="setLevel(lvl)">
                                    {{ lvl.display_name || lvl.name }}
                                </button>
                            }
                        </div></ng-template
                    >
                }
                @if (legend.length) {
                    <button
                        btn
                        ripple
                        class="clear text-base-100"
                        [cdkMenuTriggerFor]="legendMenu"
                    >
                        <div class="flex-1 text-left font-medium">Legend</div>
                        <icon class="text-2xl">keyboard_arrow_down</icon>
                    </button>
                    <ng-template #legendMenu
                        ><div
                            cdkMenu
                            cdkTrapFocus
                            [cdkTrapFocusAutoCapture]="true"
                        >
                            <!-- Takes the focus, so Escape closes the menu -->
                            <div
                                tabindex="-1"
                                cdkFocusInitial
                                class="outline-none"
                            >
                                @for (value of legend; track value) {
                                    <div
                                        class="hover:bg-base-200 flex w-full items-center space-x-4 rounded-sm px-4 py-2"
                                    >
                                        <div
                                            class="h-3 w-3 rounded-full"
                                            [style.background-color]="
                                                value.color
                                            "
                                        ></div>
                                        <div class="text-left opacity-60">
                                            {{ value.name }}
                                        </div>
                                    </div>
                                }
                            </div>
                        </div></ng-template
                    >
                }
            </div>
        }
        <div class="flex h-1/2 flex-1">
            <div
                sidebar
                class="border-base-300 bg-base-100 text-base-content hidden w-[20rem] overflow-auto border-r px-2 py-4 sm:block"
            >
                @if (levels().length) {
                    <button
                        btn
                        ripple
                        class="items clear hover:bg-base-200 flex w-full space-x-4"
                        (click)="show_levels.set(!show_levels())"
                    >
                        <icon class="text-2xl">corporate_fare</icon>
                        <div class="flex-1 text-left font-medium">Level</div>
                        <icon class="text-2xl">{{
                            show_levels()
                                ? 'keyboard_arrow_up'
                                : 'keyboard_arrow_down'
                        }}</icon>
                    </button>
                    <div
                        class="contract-expand px-8"
                        [class.contract-collapsed]="!show_levels()"
                    >
                        <div class="space-y-2 py-4">
                            @for (lvl of levels(); track lvl) {
                                <button
                                    btn
                                    ripple
                                    class="clear hover:bg-base-200 w-full hover:opacity-100"
                                    [class.opacity-30]="lvl.id !== level()?.id"
                                    (click)="setLevel(lvl)"
                                >
                                    <div class="w-full text-left">
                                        {{ lvl.display_name || lvl.name }}
                                    </div>
                                </button>
                            }
                        </div>
                    </div>
                    <hr class="mx-auto w-[calc(100%-4rem)]" />
                }
                @if (legend.length && legend_visible()) {
                    <button
                        btn
                        ripple
                        class="items clear hover:bg-base-200 flex w-full space-x-4"
                        (click)="show_legend.set(!show_legend())"
                    >
                        <icon class="text-2xl">place</icon>
                        <div class="flex-1 text-left font-medium">Legend</div>
                        <icon class="text-2xl">{{
                            show_legend()
                                ? 'keyboard_arrow_up'
                                : 'keyboard_arrow_down'
                        }}</icon>
                    </button>
                    <div
                        class="contract-expand px-8"
                        [class.contract-collapsed]="!show_legend()"
                    >
                        <div class="space-y-2 py-4">
                            @for (value of legend; track value) {
                                <div
                                    class="hover:bg-base-200 flex w-full items-center space-x-4 rounded-sm px-4 py-2"
                                >
                                    <div
                                        class="h-3 w-3 rounded-full"
                                        [style.background-color]="value.color"
                                    ></div>
                                    <div class="text-left opacity-60">
                                        {{ value.name }}
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                    <hr class="mx-auto w-[calc(100%-4rem)]" />
                }
                <button
                    btn
                    ripple
                    class="items clear hover:bg-base-200 flex w-full space-x-4"
                    (click)="show_accessibility.set(!show_accessibility())"
                >
                    <icon class="text-2xl">accessible</icon>
                    <div class="flex-1 text-left font-medium">
                        Accessibility
                    </div>
                    <icon class="text-2xl">{{
                        show_accessibility()
                            ? 'keyboard_arrow_up'
                            : 'keyboard_arrow_down'
                    }}</icon>
                </button>
                <div
                    class="contract-expand px-8"
                    [class.contract-collapsed]="!show_accessibility()"
                >
                    <div class="space-y-2 py-4">
                        <accessibility-controls></accessibility-controls>
                    </div>
                </div>
                <hr class="mx-auto w-[calc(100%-4rem)]" />
            </div>
            <div class="relative h-full flex-1">
                <div
                    class="absolute inset-0"
                    [attr.inert]="wayfinding.map_covered() ? '' : null"
                >
                    <interactive-map
                        [src]="url()"
                        [zoom]="positions()?.zoom"
                        [center]="positions()?.center"
                        (zoomChange)="updateZoom($event)"
                        (centerChange)="updateCenter($event)"
                        [styles]="styles()"
                        [features]="features()"
                        [lines]="wayfinding.lines()"
                        [actions]="
                            wayfinding.picking()
                                ? wayfinding.pick_actions
                                : actions()
                        "
                        [labels]="labels()"
                        [options]="{ controls: true }"
                        [focus]="locate()"
                        [rememberView]="false"
                    />
                </div>
                @if (wayfinding.overview() && wayfinding.stack()) {
                    <explore-route-overview class="absolute inset-0" />
                }
                @if (wayfinding.outdoor() && wayfinding.outdoor_view()) {
                    <explore-outdoor-view class="absolute inset-0" />
                }
                @if (wayfinding.active()) {
                    <!-- Left of the map controls, so a long route does not cover them. At the bottom on phones, clear of the level selector -->
                    <explore-directions
                        class="absolute right-14 bottom-2 left-2 max-h-[50%] md:top-2 md:bottom-auto md:left-auto md:max-h-[calc(100%-1rem)]"
                    />
                } @else if (wayfinding.enabled()) {
                    <div class="absolute top-2 right-2 flex flex-col gap-2">
                        @if (located()) {
                            <button
                                btn
                                ripple
                                directions
                                class="h-12 shadow-sm"
                                (click)="directions()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>directions</icon>
                                    {{
                                        'EXPLORE.WAYFINDING_DIRECTIONS'
                                            | translate
                                    }}
                                </div>
                            </button>
                        }
                        @if (wayfinding.kiosk_level) {
                            <button
                                btn
                                ripple
                                evacuate
                                class="error h-12 shadow-sm"
                                (click)="wayfinding.evacuate()"
                            >
                                <div class="flex items-center gap-2">
                                    <icon>emergency</icon>
                                    {{
                                        'EXPLORE.WAYFINDING_EVACUATE'
                                            | translate
                                    }}
                                </div>
                            </button>
                        }
                    </div>
                }
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                position: absolute;
                display: flex;
                flex-direction: column;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-color: var(--base-200);
            }

            hr {
                margin-top: 0.5rem !important;
                margin-bottom: 0.5rem !important;
            }
        `,
    ],
    providers: [
        ExploreSpacesService,
        ExploreDesksService,
        ExploreZonesService,
        ExploreParkingService,
        SpacePipe,
    ],
    imports: [
        CdkTrapFocus,
        AccessibilityControlsComponent,
        IconComponent,
        AuthenticatedImageDirective,
        CustomTooltipComponent,
        RouterModule,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        ExploreSearchComponent,
        InteractiveMapComponent,
        ExploreDirectionsComponent,
        ExploreRouteOverviewComponent,
        ExploreOutdoorViewComponent,
        TranslatePipe,
    ],
})
export class ExploreComponent
    extends AsyncHandler
    implements OnInit, OnDestroy
{
    private _state = inject(ExploreStateService);
    private _s = inject(ExploreSpacesService);
    private _desks = inject(ExploreDesksService);
    private _zones = inject(ExploreZonesService);
    private _parking = inject(ExploreParkingService);
    private _settings = inject(SettingsService);
    private _org = inject(OrganisationService);
    private _spaces = inject(SpacesService);
    private _dialog = inject(Dialog);
    private _route = inject(ActivatedRoute);
    private _router = inject(Router);
    private _space_pipe = inject(SpacePipe);
    public readonly wayfinding = inject(ExploreWayfindingService);

    /** Place pinned on the map, which directions can go to */
    public readonly located = signal<WayfindingTarget | null>(null);

    /**
     * Whether this view resets the kiosk after `reset_delay` seconds with no
     * user action. Set to `false` when the app has its own idle reset.
     */
    public readonly reset_when_idle = input(true);
    /** Number of seconds after a user action to reset the kiosk state. `0` turns the reset off. */
    public reset_delay = 180;
    public readonly show_levels = signal(true);
    public readonly show_legend = signal(false);
    public readonly show_accessibility = signal(false);
    public readonly legend = [
        { id: 'free', name: 'Space Available', color: '#43a047' },
        { id: 'busy', name: 'Space In Use', color: '#e53935' },
        { id: 'pending', name: 'Space Pending', color: '#ffb300' },
        { id: 'not-bookable', name: 'Space Not-bookable', color: '#ccc' },
    ];
    private readonly _region = this._org.active_region;
    private readonly _building = this._org.active_building;
    public readonly levels = computed(() => {
        const region = this._region();
        const building = this._building();
        return (
            (this._settings.get('app.use_region')
                ? flatten(
                      this._org.buildings
                          .filter((bld) => region?.id === bld.parent_id)
                          .map((bld) =>
                              this._org.levelsForBuilding(bld).map((_) => ({
                                  ..._,
                                  display_name: `${bld.display_name} - ${_.display_name}`,
                              })),
                          ),
                  )
                : this._org.levelsForBuilding(building)) || []
        );
    });
    public readonly level = this._state.level;

    public readonly logo = themedLogo();
    public readonly legend_visible = computed(
        () => this._settings.signal('explore.show_legend')() !== false,
    );
    /** Signal for the active map */
    public readonly url = this._state.map_url;
    /** Signal for the active map */
    public readonly styles = this._state.map_styles;
    /** Signal for the active map */
    public readonly positions = this._state.map_positions;
    /** Signal for the active map */
    public readonly features = this._state.map_features;
    /** Signal for the active map */
    public readonly actions = this._state.map_actions;
    /** Signal for the labels map */
    public readonly labels = this._state.map_labels;

    public readonly locate = signal('');

    private readonly _map = viewChild(InteractiveMapComponent);

    /** Signal of the current route query parameters */
    private readonly _query_params = toSignal(this._route.queryParamMap);
    /** Whether the view is ready to react to route query parameters */
    private readonly _ready = signal(false);

    /** Level of the place last pinned, which a change to that level keeps */
    private _pin_level = '';

    private readonly _clear_located_on_level_change = effect(() => {
        const level_id = this._state.level()?.id || '';
        // A search result on another level changes the level, then pins
        if (level_id && level_id === this._pin_level) return;
        this.timeout('update_location', () => {
            this._pin_level = '';
            this._state.setFeatures('_located', []);
            this.located.set(null);
        });
    });

    private readonly _handle_query_params = effect(() => {
        if (!this._ready()) return;
        const params = this._query_params();
        if (!params) return;
        untracked(() => this.handleQueryParams(params));
    });

    @HostListener('window:mousedown') public onMouse = () =>
        this._restartReset();
    @HostListener('window:touchstart') public onTouch = () =>
        this._restartReset();

    public readonly setLevel = (lvl) => this._state.setLevel(lvl.id);

    public updateZoom(zoom: number) {
        this._state.setPositions(zoom, this._state.positions.center);
    }

    public updateCenter(center: Point) {
        this._state.setPositions(this._state.positions.zoom, center);
    }

    public readonly can_search = computed(
        () => !!this._settings.signal('explore.search_enabled')(),
    );

    public override ngOnDestroy() {
        this.wayfinding.clear();
        super.ngOnDestroy();
    }

    /** Show directions to the place pinned on the map */
    public directions() {
        const target = this.located();
        if (!target) return;
        this.located.set(null);
        this._state.setFeatures('_located', []);
        this.wayfinding.directionsTo(target);
    }

    /** Pin a place on the map, so directions can go to it */
    private _pin(feature: ViewerFeature, name = '') {
        const level_id = this._state.level()?.id || '';
        this._pin_level = level_id;
        this.timeout('update_location', () => {
            this._state.setFeatures('_located', [feature]);
            this.located.set({ level_id, location: feature.location, name });
        });
    }

    public async ngOnInit() {
        if (
            location.hash.includes('public=true') ||
            location.search.includes('public=true')
        ) {
            this._state.setOptions({ is_public: true });
        }
        // Wait up to 10 seconds for the spaces, then continue without them
        for (let i = 0; i < 100 && !this._spaces.initialised(); i++) {
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        this._desks.setOptions({ custom: true });
        this.reset_delay =
            this._settings.get('app.inactivity_timeout_secs') ?? 180;
        this.resetKiosk(false);
        VirtualKeyboardComponent.enabled =
            localStorage.getItem('OSK.enabled') === 'true';
        this._ready.set(true);
    }

    /** React to changes in the route query parameters */
    private async handleQueryParams(params: ParamMap) {
        // Search results give the level of a feature as `zone`
        const level_id = params.get('level') || params.get('zone');
        let unknown_level = false;
        if (level_id) {
            log('Explore', 'Level changed to:', level_id);
            this._state.setLevel(level_id);
            const level = this._org.levelWithID([level_id]);
            unknown_level = !level;
            const bld = this._org.buildings.find(
                (_) => level?.parent_id === _.id,
            );
            if (bld) this._org.building = bld;
        }
        this._state.setFeatures('_located', []);
        this.located.set(null);
        // A new place replaces the directions to the last one
        if (['space', 'user', 'feature', 'locate'].some((_) => params.has(_))) {
            this.wayfinding.clear();
        }
        if (params.has('space')) {
            log('Explore', 'Focusing on space:', params.get('space'));
            this.locateSpace(params.get('space'));
        } else if (params.has('user')) {
            log('Explore', 'Focusing on user:', params.get('user'));
            let user = this._settings.value('last_search');
            if (!user || params.get('user') !== user.email) {
                user = null;
                user = await showStaff(params.get('user'));
            }
            if (!user)
                return notifyError(
                    `Unable to user details for ${params.get('user')}`,
                );
            this.locateUser(user instanceof Array ? user[0] : user).catch(
                (_) => {
                    notifyError(`Unable to locate ${params.get('user')}`);
                    this._router.navigate([], {
                        relativeTo: this._route,
                        queryParams: {},
                    });
                },
            );
        } else if (params.has('feature')) {
            log('Explore', 'Focusing on feature:', params.get('feature'));
            this._pin({
                location: params.get('feature'),
                content: MapPinComponent,
                data: {},
            });
        } else if (params.has('locate')) {
            log('Explore', 'Focusing on location:', params.get('locate'));
            const target = locateTarget(params.get('locate'));
            // A position only fits the map of its own level
            if (typeof target !== 'string' && unknown_level) {
                // And no pin from an earlier link
                this.clearTimeout('update_location');
                return notifyError(
                    i18n('EXPLORE.LOCATE_FAILED', {
                        name: params.get('name') || params.get('locate'),
                    }),
                );
            }
            this.locate.set(params.get('locate'));
            this._pin(
                {
                    location: target,
                    content: MapPinComponent,
                    data: { message: params.get('name') || '' },
                },
                params.get('name') || '',
            );
        } else {
            this.timeout('update_location', () => {
                this._state.setFeatures('_located', []);
            });
        }
    }

    private async locateSpace(id: string) {
        const space = await this._space_pipe.transform(id);
        if (!space) return;
        this._state.setLevel(this._org.levelWithID(space.zones)?.id);
        const feature = {
            location: space.map_id,
            content: MapPinComponent,
            data: {
                message: `${space.display_name || space.name} is here`,
            },
        };
        this._pin(feature, space.display_name || space.name);
    }

    private async locateUser(user: User) {
        let locate_details: any = this._org.binding('location_services');
        if (!locate_details) return;
        if (typeof locate_details === 'string') {
            locate_details = {
                system_id: locate_details,
                module: 'LocationServices',
            };
        }
        const mod = getModule(locate_details.system_id, locate_details.module);
        const locations: MapLocation[] = (
            await mod.execute<HashMap[]>('locate_user', [
                user.email,
                user.username || user.id,
            ])
        ).map((i) => new MapLocation(i));
        locations.sort(
            (a, b) =>
                locate_details.priority.indexOf(a.type) -
                locate_details.priority.indexOf(b.type),
        );
        if (!locations?.length) {
            throw 'No locations for the given user';
        }
        this._state.setLevel(this._org.levelWithID([locations[0]?.level])?.id);
        const pos: any = locations[0].position;
        const { coordinates_from } = locations[0];
        const feature: any = {
            location:
                locations[0].type === 'wireless'
                    ? {
                          x: coordinates_from?.includes('right')
                              ? 1 - pos.x
                              : pos.x,
                          y: coordinates_from?.includes('bottom')
                              ? 1 - pos.y
                              : pos.y,
                      }
                    : pos,
            content:
                locations[0].type === 'wireless'
                    ? MapRadiusComponent
                    : MapPinComponent,
            z_index: 99,
            data: {
                message: `${user.name} is here`,
                radius: locations[0].variance,
                last_seen: locations[0].last_seen,
            },
        };
        this._pin(feature, user.name);
    }

    /**
     * Restart the reset timer. A `reset_delay` of `0` or less, or a
     * `reset_when_idle` of `false`, turns the reset off.
     */
    private _restartReset() {
        if (!this.reset_when_idle() || !(this.reset_delay > 0))
            return this.clearTimeout('reset');
        this.timeout('reset', () => this.resetKiosk(), this.reset_delay * 1000);
    }

    public resetKiosk(navigate = true) {
        if ((document.activeElement as any)?.blur)
            (document.activeElement as any)?.blur();
        const level = localStorage.getItem('KIOSK.level');
        this._state.setPositions(1, { x: 0.5, y: 0.5 });
        this._map()?.resetView();
        // Also goes back to the kiosk building, which a route can change
        if (level) this.wayfinding.showLevel(level);
        this.wayfinding.clear();
        this._dialog.closeAll();
        if (navigate) this._router.navigate(['/']);
    }
}
