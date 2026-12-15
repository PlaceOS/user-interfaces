import { Dialog } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    OnInit,
    signal,
    WritableSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
    AsyncHandler,
    CalendarEvent,
    randomInt,
    settingSignal,
    Space,
    unique,
} from '@placeos/common';
import {
    BindingDirective,
    FormFieldComponent,
    IconComponent,
    OptionComponent,
    SelectComponent,
    SimpleTableComponent,
    TooltipDirective,
    TranslatePipe,
    ViewportVisibilityComponent,
} from '@placeos/components';
import { firstValueFrom } from 'rxjs';
import {
    CAMERA_SNAPSHOT_TITLE_ID,
    CameraSnapshotModalComponent,
} from './camera-snapshot-modal.component';
import { Alert } from './dashboards/broker-alerts';
import { DashboardsService } from './dashboards/dashboards.service';
import { afterPageTransition } from './page-transitions';
import { RoomLinksService } from './room-links.service';
import { RoomScanDialogComponent } from './room-scan-dialog.component';
import { CameraFeed, SupportService } from './support.service';
import { ALERT_SEVERITY_DISPLAY } from './ui/alert-severity';
import { CameraImageComponent } from './ui/camera-image.component';
import { PulseOnChangeDirective } from './ui/pulse-on-change.directive';
import { widthBelow } from './ui/screen-width';
import { StagehandPageComponent } from './ui/stagehand-page.component';

type SupportRoom = Space & { camera_feeds?: CameraFeed[] };

@Component({
    selector: 'stagehand-remote-support',
    template: `
        <stagehand-page heading="AV Systems Remote Support">
            <!-- The table fills the height under the counts and filters.
                 Short screens keep a smallest table height, so the page scrolls. -->
            <div class="flex h-full flex-col">
                <div class="grid w-full grid-cols-1 gap-4 p-4 sm:grid-cols-2">
                    <div
                        class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border px-4 py-2 shadow-sm"
                    >
                        <icon class="text-info mb-5 text-3xl">sensors</icon>
                        <div class="flex-1">
                            <h2 class="text-xl font-medium">Total Rooms</h2>
                            <div class="stagehand-muted text-sm">
                                Total room count with devices
                            </div>
                        </div>
                        <div class="px-2 text-4xl font-bold">
                            <span
                                class="inline-block"
                                [pulseOnChange]="zone_rooms()?.length"
                                >{{ zone_rooms()?.length || '0' }}</span
                            >
                        </div>
                    </div>
                    <div
                        class="border-base-300 bg-base-100 flex items-center space-x-2 rounded-lg border p-4 shadow-sm"
                    >
                        <icon class="text-error text-3xl">warning</icon>
                        <div class="flex-1">
                            <h2 class="text-xl font-medium">Active Alerts</h2>
                        </div>
                        <div class="px-2 text-4xl font-bold">
                            <span
                                class="inline-block"
                                [pulseOnChange]="room_alerts().length"
                                >{{ room_alerts().length }}</span
                            >
                        </div>
                    </div>
                </div>
                <div
                    class="flex flex-col gap-2 px-4 sm:flex-row sm:items-start sm:gap-4"
                >
                    <div class="flex min-w-0 flex-1 items-center gap-2">
                        <app-form-field
                            class="no-subscript bg-base-100 min-w-0 flex-1"
                        >
                            <icon prefix class="relative -left-2 text-2xl"
                                >search</icon
                            >
                            <input
                                id="remote-support-search"
                                aria-label="Search rooms"
                                [(ngModel)]="search_term"
                                placeholder="Search rooms..."
                            />
                        </app-form-field>
                        <button
                            icon
                            default
                            ripple
                            class="h-12 w-12 shrink-0"
                            aria-label="Scan room code"
                            appTooltip="Scan Room Code"
                            (click)="scanRoomCode()"
                        >
                            <icon class="text-2xl">qr_code_scanner</icon>
                        </button>
                    </div>
                    <div>
                        <app-form-field class="no-subscript bg-base-100 w-full">
                            <app-select
                                id="remote-support-state"
                                aria-label="Room state"
                                placeholder="All Rooms"
                                [(ngModel)]="state"
                            >
                                <app-option>All Rooms</app-option>
                                <app-option value="in_use">In Use</app-option>
                                <app-option value="available"
                                    >Available</app-option
                                >
                                <app-option value="issues"
                                    >Has Issues</app-option
                                >
                            </app-select>
                        </app-form-field>
                    </div>
                </div>
                <!-- Not a scroller: the page margin. The table scrolls itself, so
                 its header and pinned columns stay in view. -->
                <div class="flex min-h-80 flex-1 flex-col p-4">
                    @for (space of room_list(); track space.id) {
                        <i
                            binding
                            class="hidden"
                            (modelChange)="setStatus(space, $event)"
                            [sys]="space.id"
                            mod="Bookings"
                            bind="status"
                        ></i>
                        <!-- Here, not in the schedule cell, as narrow screens hide that column -->
                        <i
                            binding
                            class="hidden"
                            (modelChange)="setCurrentBooking(space, $event)"
                            [sys]="space.id"
                            mod="Bookings"
                            bind="current_booking"
                        ></i>
                        <i
                            binding
                            class="hidden"
                            (modelChange)="setNextBooking(space, $event)"
                            [sys]="space.id"
                            mod="Bookings"
                            bind="next_booking"
                        ></i>
                    }
                    <!-- Adding the class plays the fade, so the rows fade in when they load.
                     Columns fold into the row details until the rest fit, so the
                     table does not scroll sideways. -->
                    <simple-table
                        class="bg-base-100 min-h-0 flex-1 rounded-lg text-sm"
                        [fill]="true"
                        [class.stagehand-fade-in]="!loading()"
                        [data]="filtered_rooms()"
                        [columns]="[
                            {
                                key: 'display_name',
                                name: 'Room',
                                content: room_template,
                                size: 'minmax(9rem, 1fr)',
                                sticky: 'start',
                            },
                            {
                                key: 'available',
                                name: 'Schedule',
                                value: schedule_label,
                                content: status_template,
                                size: '7.5rem',
                                show: !below_sm(),
                                priority: 1,
                            },
                            {
                                key: 'current_event',
                                value: current_start,
                                name: is_eduction()
                                    ? 'Current Class'
                                    : 'Current Event',
                                content: event_template,
                                size: 'minmax(11rem, 1.5fr)',
                                priority: 3,
                            },
                            {
                                key: 'next_event',
                                value: next_start,
                                name: is_eduction()
                                    ? 'Next Class'
                                    : 'Next Event',
                                content: event_template,
                                size: 'minmax(11rem, 1.5fr)',
                                priority: 5,
                            },
                            {
                                key: 'has_feed',
                                name: 'Feed',
                                content: feed_template,
                                size: '5rem',
                                show: !below_sm(),
                                priority: 4,
                            },
                            {
                                key: 'issues',
                                name: 'Alerts',
                                sort_fn: alert_sort,
                                content: issue_template,
                                size: 'minmax(10rem, 1fr)',
                                priority: 2,
                            },
                            {
                                key: 'actions',
                                name: ' ',
                                content: actions_template,
                                sortable: false,
                                size: '5.5rem',
                                sticky: 'end',
                            },
                        ]"
                        [sortable]="true"
                        [empty_message]="
                            loading()
                                ? 'Loading rooms...'
                                : room_list().length
                                  ? 'No rooms match the current filters'
                                  : 'No rooms able to be remotely supported'
                        "
                    ></simple-table>
                    <ng-template #room_template let-space="row">
                        <div
                            class="flex min-w-0 flex-1 items-center gap-2 px-3"
                        >
                            <!-- Narrow screens hide the schedule column, so show its status here -->
                            @if (below_sm()) {
                                <div
                                    role="img"
                                    class="size-2 shrink-0 rounded-full"
                                    [style.background-color]="
                                        statusChip(space.id)
                                    "
                                    [attr.aria-label]="statusText(space.id)"
                                ></div>
                            }
                            <span class="min-w-0 flex-1 truncate">
                                {{ space.display_name }}
                            </span>
                            <!-- Narrow screens hide the feed column, so open the feed from here -->
                            @if (below_sm() && cameraSnapshotFeed(space)) {
                                <button
                                    icon
                                    default
                                    ripple
                                    class="shrink-0 text-[0.8rem]"
                                    [attr.aria-label]="
                                        'View camera feed for ' +
                                        (space.display_name || space.name)
                                    "
                                    (click)="openCameraSnapshot(space)"
                                >
                                    <icon class="text-[1.5em]">videocam</icon>
                                </button>
                            }
                        </div>
                    </ng-template>
                    <ng-template
                        #status_template
                        let-space="row"
                        let-label="data"
                    >
                        <div class="px-2">
                            <span
                                status-chip
                                [style.--chip]="statusChip(space.id)"
                            >
                                <span dot aria-hidden="true"></span>
                                {{ label }}
                            </span>
                        </div>
                    </ng-template>
                    <!-- Event title, then its muted times -->
                    <ng-template #event_template let-key="key" let-space="row">
                        @let events =
                            key === 'current_event' ? current() : next();
                        @let event = events[space.id];
                        @if (event) {
                            <div
                                class="flex min-w-0 flex-1 items-baseline gap-2 px-3"
                            >
                                <span
                                    class="min-w-0 truncate"
                                    [title]="event.title"
                                >
                                    {{ event.title }}
                                </span>
                                <span
                                    class="shrink-0 text-xs whitespace-nowrap tabular-nums opacity-60"
                                >
                                    {{
                                        event.event_start * 1000
                                            | date: 'shortTime'
                                    }}&ndash;{{
                                        event.event_end * 1000
                                            | date: 'shortTime'
                                    }}
                                </span>
                            </div>
                        } @else {
                            <span class="px-3 opacity-50">
                                <span aria-hidden="true">&mdash;</span>
                                <span class="sr-only">
                                    {{ 'COMMON.EMPTY' | translate }}
                                </span>
                            </span>
                        }
                    </ng-template>
                    <!-- A small snapshot that fits a compact row. It opens the full feed. -->
                    <ng-template #feed_template let-space="row">
                        @let feed_url = cameraSnapshotFeed(space);
                        @if (feed_url) {
                            <button
                                snap
                                type="button"
                                ripple
                                class="border-base-300 bg-base-300 hover:border-info relative mx-3 my-0.5 flex h-7 w-12 items-center justify-center overflow-hidden rounded-sm border"
                                (click)="openCameraSnapshot(space)"
                                (mouseenter)="setHovering(true)"
                                (mouseleave)="setHovering(false)"
                                (focus)="setHovering(true)"
                                (blur)="setHovering(false)"
                                [attr.aria-label]="
                                    'View camera feed for ' +
                                    (space.display_name || space.name)
                                "
                                appTooltip="View Camera Feed"
                            >
                                <div viewport-only class="h-full w-full">
                                    <camera-image
                                        class="h-full w-full"
                                        fit="cover"
                                        icon_class="text-lg"
                                        [spinner_diameter]="14"
                                        [base_url]="feed_url"
                                        [timestamp]="snapshot_timestamp()"
                                        [alt]="
                                            'Camera feed for ' +
                                            (space.display_name || space.name)
                                        "
                                    />
                                </div>
                                <div class="absolute top-0 right-0">
                                    <icon class="text-base text-white"
                                        >expand_content</icon
                                    >
                                </div>
                            </button>
                        } @else {
                            <div
                                class="border-base-300 bg-base-300 mx-3 my-0.5 flex h-7 w-12 items-center justify-center overflow-hidden rounded-sm border"
                            >
                                <icon
                                    class="text-lg opacity-30"
                                    label="No camera feed"
                                    >hide_image</icon
                                >
                            </div>
                        }
                    </ng-template>
                    <!-- The most severe issue, then a muted count of the others -->
                    <ng-template #issue_template let-data="data">
                        @if (data?.length) {
                            @let issue = data[0];
                            @let severity = severity_types[issue.severity];
                            <div
                                class="flex min-w-0 flex-1 items-center gap-2 px-3"
                            >
                                <icon
                                    className="material-symbols-outlined"
                                    class="shrink-0 text-lg"
                                    [class]="severity?.class"
                                    [label]="severity?.text"
                                    >{{ severity?.icon }}</icon
                                >
                                <span
                                    class="min-w-0 truncate"
                                    [title]="issue.subject"
                                >
                                    {{ issue.subject }}
                                </span>
                                @if (data.length > 1) {
                                    <span
                                        class="shrink-0 text-xs whitespace-nowrap opacity-60"
                                    >
                                        +{{ data.length - 1 }} more issues
                                    </span>
                                }
                            </div>
                        } @else {
                            <span class="px-3 opacity-60">No issues</span>
                        }
                    </ng-template>
                    <ng-template #actions_template let-row="row">
                        <div row-actions>
                            <a
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [attr.aria-label]="
                                    'Manage room ' +
                                    (row.display_name || row.name)
                                "
                                [href]="links.manageUrl(row)"
                                target="_blank"
                                rel="noopener noreferrer"
                                (click)="
                                    links.openLink(
                                        $event,
                                        links.manageUrl(row),
                                        'Manage ' +
                                            (row.display_name || row.name)
                                    )
                                "
                                appTooltip="Manage Room"
                            >
                                <icon class="text-[1.5em]">build</icon>
                            </a>
                            <a
                                icon
                                default
                                ripple
                                class="text-[0.8rem]"
                                [attr.aria-label]="
                                    'Control room ' +
                                    (row.display_name || row.name)
                                "
                                [href]="links.controlUrl(row)"
                                target="_blank"
                                rel="noopener noreferrer"
                                (click)="
                                    links.openLink(
                                        $event,
                                        links.controlUrl(row),
                                        row.display_name || row.name
                                    )
                                "
                                appTooltip="Control Room"
                            >
                                <icon class="text-[1.5em]">devices</icon>
                            </a>
                        </div>
                    </ng-template>
                </div>
            </div>
        </stagehand-page>
    `,
    styles: [
        `
            [snap] {
                transition: border 200ms;
            }

            [snap] icon {
                display: none;
            }

            [snap]:hover icon {
                display: block;
            }
        `,
    ],
    imports: [
        CommonModule,
        IconComponent,
        BindingDirective,
        SimpleTableComponent,
        FormFieldComponent,
        SelectComponent,
        OptionComponent,
        StagehandPageComponent,
        PulseOnChangeDirective,
        FormsModule,
        TooltipDirective,
        ViewportVisibilityComponent,
        CameraImageComponent,
        TranslatePipe,
    ],
})
export class RemoteSupportComponent extends AsyncHandler implements OnInit {
    private readonly _dashboard = inject(DashboardsService);
    private readonly _support = inject(SupportService);
    private readonly _router = inject(Router);
    private readonly _route = inject(ActivatedRoute);
    private readonly _destroy_ref = inject(DestroyRef);
    private readonly _dialog = inject(Dialog);
    /**
     * Phones hide the schedule and camera feed columns, and the room cell
     * shows them. Other columns fold into the row details.
     */
    public readonly below_sm = widthBelow('sm');
    private _initialized = signal(false);

    public readonly is_eduction = settingSignal('educational_environment');
    public readonly loading = this._support.loading;

    public readonly alerts = this._dashboard.dashboard_alerts;
    public readonly severity_types = ALERT_SEVERITY_DISPLAY;
    public readonly alert_sort = (a: unknown[], b: unknown[]) =>
        (a?.length || 0) - (b?.length || 0);

    public readonly search_term = signal('');
    public readonly status = signal<Record<string, string>>({});
    public readonly current = signal<Record<string, CalendarEvent>>({});
    public readonly next = signal<Record<string, CalendarEvent>>({});
    public readonly schedule_label = (room: Pick<Space, 'id'>) =>
        this.statusText(room.id);
    public readonly current_start = (room: Pick<Space, 'id'>) =>
        this.current()[room.id]?.event_start;
    public readonly next_start = (room: Pick<Space, 'id'>) =>
        this.next()[room.id]?.event_start;
    public readonly state = signal('');
    private _query_checks = effect(() => {
        const search = this.search_term();
        const state = this.state();
        const location_params = this._dashboard.location_query_params();
        const initialized = this._initialized();

        // Skip until after we've loaded from query params
        if (!initialized) {
            return;
        }

        const query_params: Record<string, string | undefined> = {
            search: search || undefined,
            state: state || undefined,
            ...location_params,
        };

        // A navigation now would stop the transition to this page
        afterPageTransition(this._destroy_ref, () =>
            this._router.navigate([], {
                relativeTo: this._route,
                queryParams: query_params,
                replaceUrl: true,
            }),
        );
    });

    public readonly room_list = signal<SupportRoom[]>([]);
    public readonly zone_rooms = computed(() => {
        const r_id = this._dashboard.region_id();
        const bld_id = this._dashboard.building_id();
        return this.room_list().filter(
            (rm) =>
                (!bld_id && !r_id) ||
                rm.zones.includes(bld_id) ||
                (!bld_id && rm.zones.includes(r_id)),
        );
    });
    public readonly room_data = computed(() => {
        // alerts by room, so each room doesn't scan every alert
        const issues = new Map<string, Alert[]>();
        for (const alert of this.alerts()) {
            if (!issues.has(alert.location)) issues.set(alert.location, []);
            issues.get(alert.location).push(alert);
        }
        for (const room_issues of issues.values()) {
            room_issues.sort(
                (a, b) =>
                    (this.severity_types[b.severity]?.rank ?? 0) -
                    (this.severity_types[a.severity]?.rank ?? 0),
            );
        }
        return this.zone_rooms().map((rm) => ({
            ...rm,
            display_name: rm.display_name || rm.name,
            has_feed: !!this.cameraSnapshotFeed(rm),
            issues: issues.get(rm.id) || [],
        }));
    });
    public readonly room_alerts = computed(() => {
        const rooms = this.room_data();
        const alerts = unique(
            rooms.flatMap((room) => room.issues || []).filter((alert) => alert),
            'id',
        );
        return alerts;
    });
    public readonly links = inject(RoomLinksService);

    public readonly filtered_rooms = computed(() => {
        const term = this.search_term().toLowerCase();
        const current_state = this.state();
        // read only when filtering on it, so each room's status coming in
        // doesn't filter the list again
        const status_map =
            current_state === 'in_use' || current_state === 'available'
                ? this.status()
                : {};

        // Use room_data as base which includes location filtering and issues
        const rooms = this.room_data();

        return rooms.filter((room) => {
            // Filter by state
            switch (current_state) {
                case 'in_use':
                    if (status_map[room.id] !== 'busy') return false;
                    break;
                case 'available':
                    if (status_map[room.id] !== 'free') return false;
                    break;
                case 'issues':
                    if (!room.issues?.length) return false;
                    break;
            }

            // Filter by search term
            if (term) {
                if (
                    !(room.name || '').toLowerCase().includes(term) &&
                    !(room.display_name || '').toLowerCase().includes(term)
                ) {
                    return false;
                }
            }

            return true;
        });
    });

    public readonly snapshot_timestamp = signal(Date.now());
    private readonly _snapshot_interval = settingSignal(
        'snapshot_interval',
        10 * 1000,
    );
    private readonly _is_hovering = signal(false);

    private _on_snapshot_interval = effect(() => {
        const delay = this._snapshot_interval();
        this._refreshSnapshots(delay);
    });

    public cameraSnapshotFeed(space: { camera_feeds?: CameraFeed[] }): string {
        return space.camera_feeds?.[0]?.url || '';
    }

    public setHovering(hovering: boolean) {
        this._is_hovering.set(hovering);
    }

    private _refreshSnapshots(delay: number) {
        const multiplier = this._is_hovering() ? 1 : 3;
        this.timeout(
            'refresh_snapshots',
            () => {
                this.snapshot_timestamp.set(Date.now());
                this._refreshSnapshots(delay);
            },
            delay * multiplier + randomInt(1000),
        );
    }

    public ngOnInit() {
        // Load filters from query parameters
        const query_params = this._route.snapshot.queryParams;
        if (query_params['search']) {
            this.search_term.set(query_params['search']);
        }
        if (query_params['state']) {
            this.state.set(query_params['state']);
        }
        this._dashboard.applyLocationParams(query_params);

        // Enable effect after loading from query params
        this._initialized.set(true);

        this._dashboard.setDashboard('');
        this._dashboard.listenForDashboardAlerts(true);
    }

    private readonly _room_list_sync = effect(() => {
        this.room_list.set(this._support.space_list());
    });

    public setCurrentBooking(space: Space, event: CalendarEvent) {
        this._setBooking(this.current, space, event);
    }

    public setNextBooking(space: Space, event: CalendarEvent) {
        this._setBooking(this.next, space, event);
    }

    /** Sets the room's booking in `bookings`, or removes it when there is none */
    private _setBooking(
        bookings: WritableSignal<Record<string, CalendarEvent>>,
        space: Space,
        event: CalendarEvent,
    ) {
        const current = bookings();
        if (!event && current[space.id]) {
            // a new object, so the signal sees the booking end
            const { [space.id]: _, ...rest } = current;
            bookings.set(rest);
            return;
        }
        // Only update if the event actually changed
        if (JSON.stringify(current[space.id]) !== JSON.stringify(event)) {
            bookings.update((old) => ({ ...old, [space.id]: event }));
        }
    }

    /**
     * Finds a room from its QR code, or from a code the user types, then
     * shows its controls.
     */
    public async scanRoomCode() {
        const ref = this._dialog.open<Space>(RoomScanDialogComponent);
        const room = await firstValueFrom(ref.closed);
        if (!room) return;
        await this.links.show(
            this.links.controlUrl(room),
            room.display_name || room.name,
        );
    }

    /** Text of the booking status of a room */
    public statusText(space_id: string) {
        const status = this.status()[space_id];
        if (status === 'free') return 'Available';
        if (status === 'busy') return 'In Use';
        if (status === 'pending') return 'Pending';
        return 'No status';
    }

    /** Status chip and dot colour of the booking status of a room */
    public statusChip(space_id: string) {
        const status = this.status()[space_id];
        if (status === 'free') return 'var(--success)';
        if (status === 'busy') return 'var(--error)';
        if (status === 'pending') return 'var(--warn)';
        return 'var(--base-content)';
    }

    public setStatus(space: Space, status: string) {
        const current = this.status();
        // Only update if the status actually changed
        if (current[space.id] !== status) {
            this.status.update((old) => ({ ...old, [space.id]: status }));
        }
    }

    public openCameraSnapshot(space: SupportRoom) {
        this._dialog.open(CameraSnapshotModalComponent, {
            ariaLabelledBy: CAMERA_SNAPSHOT_TITLE_ID,
            data: {
                camera_feeds: space.camera_feeds || [],
                camera_url: space.camera_url,
                room_name: space.display_name || space.name,
            },
        });
    }
}
