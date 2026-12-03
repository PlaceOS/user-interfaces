import { Dialog } from '@angular/cdk/dialog';
import {
    afterNextRender,
    Component,
    computed,
    inject,
    signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import {
    OrganisationService,
    serverUrl,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import {
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    TooltipDirective,
    TranslatePipe,
} from '@placeos/components';
import { firstValueFrom } from 'rxjs';
import { DashboardsService } from '../dashboards/dashboards.service';
import {
    NOTIFICATION_SETTINGS_TITLE_ID,
    PushNotificationSettingsComponent,
} from '../push-notification-settings.component';
import { AlertNotificationService } from '../push-notification.service';
import { SupportGroupsService } from '../support-groups.service';
import { BREAKPOINTS } from './screen-width';

/**
 * Signal of the backoffice URL from the `backoffice_link` setting. Call it
 * after the settings load, for example in a component field.
 */
export function backofficeLink() {
    const link = settingSignal('backoffice_link', '/backoffice/');
    return computed(() => serverUrl(link() || '/backoffice/'));
}

/**
 * Collapse on screens narrower than a tablet in landscape, so the sidebar
 * does not take the space of the page. Folding a phone or turning it crosses
 * this width, so the sidebar follows each change.
 */
const COMPACT_QUERY =
    typeof matchMedia === 'function'
        ? matchMedia(`(max-width: ${BREAKPOINTS.lg - 1}px)`)
        : null;
const COMPACT_SIGNAL = signal(!!COMPACT_QUERY?.matches);
COMPACT_QUERY?.addEventListener('change', (event) =>
    COMPACT_SIGNAL.set(event.matches),
);

@Component({
    selector: 'sidebar',
    template: `
        <nav
            sidebar
            aria-label="Primary"
            class="bg-secondary text-secondary-content flex h-full flex-col"
            [style.width]="is_compact() ? '5rem' : '16rem'"
        >
            <div class="flex items-center px-1">
                <div
                    header
                    class="overflow-hidden"
                    [style.width]="is_compact() ? '0rem' : '13rem'"
                >
                    <div class="px-2 py-4">
                        <div class="truncate text-2xl font-medium">
                            Stagehand
                        </div>
                        <div class="stagehand-muted truncate text-xs">
                            by PlaceOS
                        </div>
                    </div>
                </div>
                <button
                    icon
                    type="button"
                    ripple
                    class="rounded-sm"
                    [class.w-full]="is_compact()"
                    (click)="toggleCompact()"
                    [attr.aria-label]="
                        is_compact() ? 'Expand sidebar' : 'Collapse sidebar'
                    "
                    [appTooltip]="
                        is_compact() ? 'Expand Sidebar' : 'Collapse Sidebar'
                    "
                    appTooltipPosition="right"
                >
                    <icon class="text-3xl">{{
                        is_compact() ? 'menu' : 'close'
                    }}</icon>
                </button>
            </div>
            @if (show_group_selector()) {
                <div class="px-2 pt-1">
                    <button
                        ripple
                        type="button"
                        group-selector
                        class="hover:bg-base-100/10 border-base-100/20 flex w-full items-center gap-2 rounded-sm border p-2 text-left"
                        [class.flex-col]="is_compact()"
                        [class.gap-1]="is_compact()"
                        [class.px-1]="is_compact()"
                        [attr.aria-label]="'Support group: ' + group_label()"
                        [appTooltip]="is_compact() ? group_label() : ''"
                        appTooltipPosition="right"
                        (click)="selectGroup()"
                    >
                        <icon class="text-2xl">{{
                            selected_group() ? 'group' : 'public'
                        }}</icon>
                        @if (!is_compact()) {
                            <div
                                class="min-w-0 flex-1"
                                [animate.enter]="label_enter()"
                                animate.leave="stagehand-fade-out"
                            >
                                <div
                                    class="stagehand-muted text-xs font-medium tracking-wide uppercase"
                                >
                                    Support group
                                </div>
                                <div class="truncate text-sm">
                                    {{ group_label() }}
                                </div>
                            </div>
                            <icon
                                class="text-xl"
                                [animate.enter]="label_enter()"
                                animate.leave="stagehand-fade-out"
                                >unfold_more</icon
                            >
                        } @else {
                            <span rail-label [animate.enter]="label_enter()">{{
                                group_label()
                            }}</span>
                        }
                    </button>
                </div>
            }
            @if (!is_compact()) {
                @let r_list = region_list();
                @let bld_list = building_list();
                @if (r_list.length || bld_list.length) {
                    <!-- Fades in only, so the links move up at once on collapse -->
                    <div class="space-y-2 p-2" [animate.enter]="label_enter()">
                        @if (r_list.length > 0) {
                            <label
                                class="block px-1 text-xs font-medium tracking-wide uppercase"
                                for="sidebar-region"
                            >
                                Region
                            </label>
                            <app-form-field
                                class="no-subscript white-faded w-full"
                            >
                                <!-- selectionChange also fires for keyboard selection -->
                                <app-select
                                    id="sidebar-region"
                                    [(ngModel)]="region"
                                    (selectionChange)="
                                        setRegion(regionById($event.value))
                                    "
                                    aria-label="Region"
                                >
                                    <app-option value="">{{
                                        'COMMON.REGION_ALL' | translate
                                    }}</app-option>
                                    @for (region of r_list; track region.id) {
                                        <app-option [value]="region.id">{{
                                            region.display_name || region.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        }
                        @if (bld_list.length > 0 && region()) {
                            <label
                                class="block px-1 text-xs font-medium tracking-wide uppercase"
                                for="sidebar-building"
                            >
                                Building
                            </label>
                            <app-form-field
                                class="no-subscript white-faded w-full"
                            >
                                <app-select
                                    id="sidebar-building"
                                    [(ngModel)]="building"
                                    (selectionChange)="
                                        setBuilding(buildingById($event.value))
                                    "
                                    aria-label="Building"
                                >
                                    <app-option value="">{{
                                        'COMMON.BUILDING_ALL' | translate
                                    }}</app-option>
                                    @for (bld of bld_list; track bld.id) {
                                        <app-option [value]="bld.id">{{
                                            bld.display_name || bld.name
                                        }}</app-option>
                                    }
                                </app-select>
                            </app-form-field>
                        }
                    </div>
                }
            }
            <div class="mt-2 flex-1 space-y-1 overflow-auto">
                @for (link of nav_links(); track link.route) {
                    <a
                        ripple
                        class="hover:bg-base-100/10 relative flex w-full items-center p-2"
                        [class.space-x-4]="!is_compact()"
                        [class.flex-col]="is_compact()"
                        [class.gap-1]="is_compact()"
                        [class.px-1]="is_compact()"
                        routerLinkActive="bg-secondary-focus!"
                        ariaCurrentWhenActive="page"
                        [attr.aria-label]="link.aria_label"
                        [routerLink]="[link.route]"
                        [appTooltip]="is_compact() ? link.name : ''"
                        appTooltipPosition="right"
                    >
                        <icon
                            class="ml-0!"
                            [class.text-3xl]="!is_compact()"
                            [class.text-2xl]="is_compact()"
                            >{{ link.icon }}</icon
                        >
                        @if (!is_compact()) {
                            <span
                                class="truncate"
                                [animate.enter]="label_enter()"
                                animate.leave="stagehand-fade-out"
                                >{{ link.name }}</span
                            >
                        } @else {
                            <span rail-label [animate.enter]="label_enter()">{{
                                link.short_name
                            }}</span>
                        }
                    </a>
                }
            </div>
            <div
                class="flex flex-col gap-2 py-4"
                [class.px-4]="!is_compact()"
                [class.px-1]="is_compact()"
            >
                @if (can_change_dark_mode()) {
                    <button
                        ripple
                        type="button"
                        class="hover:bg-base-100/10 relative flex w-full items-center justify-center gap-2 rounded-sm p-2"
                        [class.flex-col]="is_compact()"
                        [class.gap-1]="is_compact()"
                        (click)="toggleDarkMode()"
                        aria-label="Dark mode"
                        [attr.aria-pressed]="dark_mode()"
                        [appTooltip]="
                            is_compact()
                                ? dark_mode()
                                    ? 'Switch to Light Mode'
                                    : 'Switch to Dark Mode'
                                : ''
                        "
                        appTooltipPosition="right"
                    >
                        <icon class="text-2xl">{{
                            dark_mode() ? 'dark_mode' : 'light_mode'
                        }}</icon>
                        @if (!is_compact()) {
                            <span
                                class="flex-1 truncate text-left text-sm"
                                [animate.enter]="label_enter()"
                                animate.leave="stagehand-fade-out"
                                >Dark Mode</span
                            >
                            <!-- aria-pressed gives the state -->
                            <span
                                aria-hidden="true"
                                [animate.enter]="label_enter()"
                                animate.leave="stagehand-fade-out"
                                class="ml-auto rounded-full px-2 py-0.5 text-xs"
                                [class.bg-success]="dark_mode()"
                                [class.text-success-content]="dark_mode()"
                                [class.bg-base-100]="!dark_mode()"
                                [class.text-base-content]="!dark_mode()"
                            >
                                {{ dark_mode() ? 'ON' : 'OFF' }}
                            </span>
                        } @else {
                            <span rail-label [animate.enter]="label_enter()">{{
                                dark_mode() ? 'Dark' : 'Light'
                            }}</span>
                        }
                    </button>
                }
                <button
                    ripple
                    type="button"
                    class="hover:bg-base-100/10 relative flex w-full items-center justify-center gap-2 rounded-sm p-2"
                    [class.flex-col]="is_compact()"
                    [class.gap-1]="is_compact()"
                    (click)="openNotificationSettings()"
                    aria-label="Notification settings"
                    [appTooltip]="is_compact() ? 'Notification Settings' : ''"
                    appTooltipPosition="right"
                >
                    <icon class="text-2xl">{{
                        notifications_active()
                            ? 'notifications_active'
                            : 'notifications_off'
                    }}</icon>
                    @if (!is_compact()) {
                        <span
                            class="flex-1 truncate text-left text-sm"
                            [animate.enter]="label_enter()"
                            animate.leave="stagehand-fade-out"
                            >Notifications</span
                        >
                    } @else {
                        <span rail-label [animate.enter]="label_enter()"
                            >Settings</span
                        >
                    }
                    @if (notifications_active() && !is_compact()) {
                        <span
                            class="bg-success text-success-content ml-auto rounded-full px-2 py-0.5 text-xs"
                            [animate.enter]="label_enter()"
                            animate.leave="stagehand-fade-out"
                            >ON</span
                        >
                    }
                </button>
                <a
                    btn
                    ripple
                    class="inverse"
                    [class.min-w-0]="is_compact()"
                    [class.base]="!is_compact()"
                    [class.clear]="is_compact()"
                    [style.padding-inline]="is_compact() ? '0.25rem' : null"
                    [appTooltip]="
                        is_compact() ? 'Launch PlaceOS Backoffice' : ''
                    "
                    appTooltipPosition="right"
                    aria-label="Launch PlaceOS Backoffice in a new tab"
                    [href]="backoffice_link()"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    @if (!is_compact()) {
                        <span
                            class="truncate text-sm"
                            [animate.enter]="label_enter()"
                            animate.leave="stagehand-fade-out"
                        >
                            Launch PlaceOS Backoffice
                        </span>
                    }
                    @if (is_compact()) {
                        <!-- The clear button colours its text like the sidebar,
                             so use the sidebar text colour -->
                        <span
                            class="text-secondary-content flex min-w-0 flex-col items-center gap-1"
                        >
                            <icon class="text-2xl">open_in_new</icon>
                            <span rail-label [animate.enter]="label_enter()"
                                >Backoffice</span
                            >
                        </span>
                    }
                </a>
                @if (!is_compact()) {
                    <!--
                        The text keeps the open sidebar's width (16rem less the
                        padding), so it does not wrap onto more lines while the
                        sidebar changes width
                    -->
                    <div
                        class="overflow-hidden"
                        [animate.enter]="label_enter()"
                        animate.leave="stagehand-fade-out"
                    >
                        <p class="stagehand-muted w-56 text-center text-xs">
                            Access system configuration and management
                        </p>
                    </div>
                }
            </div>
        </nav>
    `,
    styles: [
        `
            [sidebar],
            [header] {
                transition: width 200ms;
            }

            /* Name under each icon of the collapsed sidebar. Touch screens
               cannot hover, so the tooltips do not show there. */
            [rail-label] {
                display: block;
                max-width: 100%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                font-size: 0.6875rem;
                line-height: 1rem;
                text-align: center;
            }

            @media (prefers-reduced-motion: reduce) {
                [sidebar],
                [header] {
                    transition: none;
                }
            }
        `,
    ],
    imports: [
        TooltipDirective,
        IconComponent,
        RouterModule,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        FormsModule,
        TranslatePipe,
    ],
})
export class SidebarComponent {
    private _dash = inject(DashboardsService);
    private _org = inject(OrganisationService);
    private _dialog = inject(Dialog);
    private _settings = inject(SettingsService);
    private _groups = inject(SupportGroupsService);

    public readonly push = inject(AlertNotificationService);
    public readonly is_compact = COMPACT_SIGNAL;
    /**
     * Enter animation of the labels. It is empty for the first render, so the
     * labels fade in when the sidebar expands, but not when a page opens
     */
    public readonly label_enter = signal('');
    private readonly _allow_dark_mode = this._settings.signal(
        'allow_dark_mode',
        false,
    );
    private readonly _theme = this._settings.theme_signal;
    /** True if permission granted AND at least one severity is enabled */
    public readonly notifications_active = computed(() => {
        if (!this.push.enabled()) return false;
        const config = this.push.config();
        return config.critical || config.high || config.medium || config.low;
    });
    public readonly dark_mode = computed(() => this._theme() === 'dark');
    public readonly can_change_dark_mode = computed(
        () => !!this._allow_dark_mode(),
    );
    public readonly backoffice_link = backofficeLink();
    public readonly show_recorder_view = settingSignal(
        'show_recorder_view',
        false,
    );
    public readonly analytics_pages = settingSignal('analytics_pages', []);
    /**
     * Page links, without the optional pages that are turned off.
     * The collapsed sidebar shows the short name under the icon.
     */
    public readonly nav_links = computed(() => [
        {
            route: '/alerts',
            name: 'Alerts',
            short_name: 'Alerts',
            aria_label: 'Alerts',
            icon: 'notifications',
        },
        {
            route: '/remote-support',
            name: 'Remote Support',
            short_name: 'Support',
            aria_label: 'Remote support',
            icon: 'wifi',
        },
        ...(this.analytics_pages()?.length > 0
            ? [
                  {
                      route: '/analytics',
                      name: 'Analytics',
                      short_name: 'Analytics',
                      aria_label: 'Analytics',
                      icon: 'show_chart',
                  },
              ]
            : []),
        {
            route: '/dashboards',
            name: 'Manage Dashboards',
            short_name: 'Dashboards',
            aria_label: 'Manage dashboards',
            icon: 'dashboard',
        },
        ...(this.show_recorder_view()
            ? [
                  {
                      route: '/recorder-grid',
                      name: 'Recorder Streams',
                      short_name: 'Recorders',
                      aria_label: 'Recorder streams',
                      icon: 'stream',
                  },
              ]
            : []),
    ]);
    public readonly region = this._dash.region_id;
    public readonly building = this._dash.building_id;

    public readonly selected_group = this._groups.selected_group;
    public readonly group_label = computed(
        () => this.selected_group()?.group.name || 'All groups',
    );
    /** Shown to anyone in a group, or who can see them all */
    public readonly show_group_selector = computed(
        () => this._groups.can_view_all() || this._groups.groups().length > 0,
    );
    /** Regions, limited to those the selected group can see */
    public readonly region_list = computed(() => {
        const scope = this._groups.scope();
        const regions = this._org.region_list();
        return scope ? regions.filter((r) => scope.zones.has(r.id)) : regions;
    });
    /** Buildings of the region, limited to those the selected group can see */
    public readonly building_list = computed(() => {
        const scope = this._groups.scope();
        const buildings = this._org.active_buildings();
        return scope
            ? buildings.filter((b) => scope.zones.has(b.id))
            : buildings;
    });

    constructor() {
        afterNextRender(() => this.label_enter.set('stagehand-label-in'));
    }

    public regionById(id: string) {
        return this.region_list().find((r) => r.id === id) || null;
    }

    public buildingById(id: string) {
        return this.building_list().find((b) => b.id === id) || null;
    }

    public readonly setRegion = (r) => {
        this._org.region = r;
        this.building.set('');
        this._dash.listenForDashboardAlerts(true);
    };
    public readonly setBuilding = (b) => {
        this._org.building = b;
        this._dash.listenForDashboardAlerts(true);
    };

    /** Let the user pick the support group to work in */
    public async selectGroup() {
        const { GroupSelectModalComponent, GROUP_SELECT_TITLE_ID } =
            await import('./group-select-modal.component');
        const ref = this._dialog.open(GroupSelectModalComponent, {
            ariaLabelledBy: GROUP_SELECT_TITLE_ID,
            data: {
                groups: this._groups.groups(),
                selected_group_id: this._groups.group_id(),
                show_all_groups: this._groups.can_view_all(),
            },
        });
        const group_id: string | undefined = await firstValueFrom(ref.closed, {
            defaultValue: undefined,
        });
        if (group_id !== undefined) this._groups.setSelectedGroup(group_id);
    }

    public toggleCompact() {
        this.is_compact.update((s) => !s);
    }

    public toggleDarkMode() {
        this._settings.setTheme(this.dark_mode() ? 'light' : 'dark');
    }

    public openNotificationSettings() {
        this._dialog.open(PushNotificationSettingsComponent, {
            ariaLabelledBy: NOTIFICATION_SETTINGS_TITLE_ID,
        });
    }
}
