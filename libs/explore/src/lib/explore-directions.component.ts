import {
    afterNextRender,
    Component,
    computed,
    ElementRef,
    inject,
    Injector,
} from '@angular/core';
import { i18n } from '@placeos/common';
import { NavPoint } from '@placeos/wayfinding';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { TranslatePipe } from 'libs/components/src/lib/translate.pipe';

import { ExploreStateService } from './explore-state.service';
import {
    ExploreWayfindingService,
    WayfindingStepView,
} from './explore-wayfinding.service';

interface StepGroup {
    level_id: string;
    /** The walk outside between buildings, shown on the outdoor map */
    outdoor: boolean;
    level_name: string;
    steps: WayfindingStepView[];
}

/**
 * Panel of the directions on the explore map: the steps, grouped by level,
 * and what to do while the start is not known. Shown while directions are
 * active.
 */
@Component({
    selector: 'explore-directions',
    template: `
        <section
            tabindex="-1"
            class="border-base-300 bg-base-100 flex max-h-full w-full flex-col overflow-hidden rounded-lg border shadow-xl outline-none md:w-80"
            [attr.aria-label]="'EXPLORE.WAYFINDING_DIRECTIONS' | translate"
        >
            <header
                class="flex items-start gap-2 p-3"
                [class.bg-error]="wayfinding.variant() === 'evacuation'"
                [class.text-error-content]="
                    wayfinding.variant() === 'evacuation'
                "
            >
                <icon class="mt-0.5 flex-none text-2xl">{{
                    wayfinding.variant() === 'evacuation'
                        ? 'emergency'
                        : 'directions'
                }}</icon>
                <div class="min-w-0 flex-1">
                    <h2 class="truncate font-medium">
                        {{ wayfinding.destination() }}
                    </h2>
                    @if (wayfinding.summary()) {
                        <!-- Full strength on the evacuation colour, for contrast -->
                        <p
                            summary
                            class="text-sm"
                            [class.opacity-80]="
                                wayfinding.variant() !== 'evacuation'
                            "
                        >
                            {{ wayfinding.summary() }}
                        </p>
                    }
                </div>
                <button
                    icon
                    ripple
                    close
                    class="flex-none"
                    [attr.aria-label]="'COMMON.CLOSE' | translate"
                    (click)="wayfinding.close()"
                >
                    <icon>close</icon>
                </button>
            </header>
            <div
                class="border-base-300 min-h-0 flex-1 overflow-y-auto border-t text-sm"
                aria-live="polite"
            >
                @switch (wayfinding.status()) {
                    @case ('locating') {
                        <p class="p-3 opacity-70">
                            {{ 'EXPLORE.WAYFINDING_LOCATING' | translate }}
                        </p>
                    }
                    @case ('picking') {
                        <p picking class="flex items-start gap-2 p-3">
                            <icon class="text-info text-xl">touch_app</icon>
                            <span class="pt-0.5">{{
                                'EXPLORE.WAYFINDING_PICK_START' | translate
                            }}</span>
                        </p>
                        <!-- Without a pointer, start from a point of the level -->
                        @if (wayfinding.start_points().length) {
                            <div class="px-3 pb-3">
                                <label
                                    id="wayfinding-start-from"
                                    class="mb-1 block"
                                    >{{
                                        'EXPLORE.WAYFINDING_START_FROM'
                                            | translate
                                    }}</label
                                >
                                <app-form-field class="no-subscript">
                                    <app-select
                                        start-from
                                        aria-labelledby="wayfinding-start-from"
                                        (selectionChange)="
                                            startFrom($event.value)
                                        "
                                    >
                                        @for (
                                            point of wayfinding.start_points();
                                            track point.id
                                        ) {
                                            <app-option [value]="point">{{
                                                point.name
                                            }}</app-option>
                                        }
                                    </app-select>
                                </app-form-field>
                            </div>
                        }
                    }
                    @case ('no-route') {
                        <p class="p-3">
                            {{ 'EXPLORE.WAYFINDING_NO_ROUTE' | translate }}
                        </p>
                    }
                    @case ('unavailable') {
                        <p class="p-3">
                            {{ 'EXPLORE.WAYFINDING_UNAVAILABLE' | translate }}
                        </p>
                    }
                    @case ('ready') {
                        @if (wayfinding.stack()) {
                            <button
                                overview
                                type="button"
                                class="border-base-300 hover:bg-base-200 flex w-full items-center gap-2 border-b px-3 py-2 text-left font-medium"
                                [attr.aria-pressed]="wayfinding.overview()"
                                (click)="toggleOverview()"
                            >
                                <icon class="text-lg">stacks</icon>
                                <span class="flex-1">{{
                                    'EXPLORE.WAYFINDING_OVERVIEW' | translate
                                }}</span>
                                @if (wayfinding.overview()) {
                                    <icon class="text-info text-base"
                                        >visibility</icon
                                    >
                                }
                            </button>
                        }
                        <!-- A small screen has no room for the steps beside the overview -->
                        <div
                            [class]="
                                wayfinding.overview() ? 'max-md:hidden' : ''
                            "
                        >
                            @for (group of groups(); track $index) {
                                @if (group.outdoor) {
                                    <button
                                        outdoor
                                        type="button"
                                        class="bg-base-200 hover:bg-base-300 flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium"
                                        [attr.aria-pressed]="
                                            wayfinding.outdoor()
                                        "
                                        (click)="wayfinding.showOutdoor(true)"
                                    >
                                        <icon class="text-base">map</icon>
                                        <span class="flex-1 truncate">{{
                                            group.level_name
                                        }}</span>
                                        @if (wayfinding.outdoor()) {
                                            <icon class="text-info text-base"
                                                >visibility</icon
                                            >
                                        }
                                    </button>
                                } @else {
                                    <button
                                        level
                                        type="button"
                                        class="bg-base-200 hover:bg-base-300 flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs font-medium"
                                        [attr.aria-pressed]="
                                            group.level_id === level_id() &&
                                            !wayfinding.outdoor()
                                        "
                                        (click)="showLevel(group.level_id)"
                                    >
                                        <icon class="text-base">layers</icon>
                                        <span class="flex-1 truncate">{{
                                            group.level_name
                                        }}</span>
                                        @if (
                                            group.level_id === level_id() &&
                                            !wayfinding.overview() &&
                                            !wayfinding.outdoor()
                                        ) {
                                            <icon class="text-info text-base"
                                                >visibility</icon
                                            >
                                        }
                                    </button>
                                }
                                <ol class="flex flex-col">
                                    @for (step of group.steps; track $index) {
                                        <li
                                            class="flex items-start gap-2 px-3 py-2"
                                        >
                                            <icon class="text-lg opacity-70">{{
                                                step.icon
                                            }}</icon>
                                            <span class="pt-0.5">{{
                                                step.text
                                            }}</span>
                                        </li>
                                    }
                                </ol>
                            }
                        </div>
                    }
                }
            </div>
            @if (can_change_start()) {
                <footer class="border-base-300 border-t p-2">
                    <button
                        btn
                        ripple
                        change-start
                        class="clear w-full"
                        (click)="changeStart()"
                    >
                        <div class="flex items-center justify-center gap-2">
                            <icon>my_location</icon>
                            {{ 'EXPLORE.WAYFINDING_CHANGE_START' | translate }}
                        </div>
                    </button>
                </footer>
            }
        </section>
    `,
    styles: [
        `
            :host {
                display: flex;
                min-height: 0;
            }
        `,
    ],
    imports: [
        FormFieldComponent,
        IconComponent,
        OptionComponent,
        SelectComponent,
        TranslatePipe,
    ],
})
export class ExploreDirectionsComponent {
    private readonly _state = inject(ExploreStateService);
    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _injector = inject(Injector);
    public readonly wayfinding = inject(ExploreWayfindingService);

    constructor() {
        // The button that opened the panel is gone, so focus the panel
        afterNextRender(() => this._focus());
    }

    private _focus() {
        this._host.nativeElement.querySelector('section')?.focus();
    }

    public readonly level_id = computed(() => this._state.level()?.id || '');
    /**
     * Steps in runs on the same level, so each run has a level heading. The
     * walk outside between buildings is a run of its own. On a route between
     * buildings, the headings name the building too.
     */
    public readonly groups = computed<StepGroup[]>(() => {
        const groups: StepGroup[] = [];
        const steps = this.wayfinding.steps();
        const campus = steps.some((step) => step.outdoor);
        for (const step of steps) {
            let group = groups[groups.length - 1];
            if (
                group?.level_id !== step.level_id ||
                group.outdoor !== step.outdoor
            ) {
                const level = this.wayfinding.levelName(step.level_id);
                const building = campus
                    ? this.wayfinding.buildingName(step.level_id)
                    : '';
                group = {
                    level_id: step.level_id,
                    outdoor: step.outdoor,
                    level_name: step.outdoor
                        ? i18n('EXPLORE.WAYFINDING_OUTSIDE')
                        : building
                          ? `${building} · ${level}`
                          : level,
                    steps: [],
                };
                groups.push(group);
            }
            group.steps.push(step);
        }
        return groups;
    });
    /** A route or a failed route can start again from another place */
    public readonly can_change_start = computed(() =>
        ['ready', 'no-route'].includes(this.wayfinding.status()),
    );

    /**
     * Ask for a new start. The button goes, so focus moves to the panel,
     * after the overview, which can close too, gives focus back.
     */
    public changeStart() {
        this.wayfinding.changeStart();
        afterNextRender(() => this._focus(), { injector: this._injector });
    }

    /**
     * Start the route from a point picked in the list. The list goes when
     * the route shows, so focus moves to the panel.
     */
    public async startFrom(point: NavPoint) {
        await this.wayfinding.pick({ x: point.x, y: point.y });
        afterNextRender(() => this._focus(), { injector: this._injector });
    }

    /** Show a level on the map, in place of the overview or outdoor map */
    public showLevel(level_id: string) {
        this.wayfinding.showLevel(level_id);
    }

    public toggleOverview() {
        this.wayfinding.overview.set(!this.wayfinding.overview());
        this.wayfinding.outdoor.set(false);
    }
}
