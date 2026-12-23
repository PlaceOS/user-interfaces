import { NgTemplateOutlet } from '@angular/common';
import {
    Component,
    computed,
    inject,
    input,
    linkedSignal,
    LOCALE_ID,
    resource,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { i18n } from '@placeos/common';
import {
    IconComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import { type PlaylistItem } from '@placeos/ts-client';
import { format } from 'date-fns';
import {
    displayLastSeen,
    displayStatusKey,
} from '../displays/display-status.util';
import { MediaPreviewService } from '../media/media-preview.service';
import { CONFLICT_WINDOW_DAYS } from '../schedules/schedule-conflicts.util';
import {
    type PlaylistBadgeStatus,
    PlaylistStatusBadgeComponent,
} from '../shared/playlist-status-badge.component';
import { SignageInventoryService } from '../signage-inventory.service';
import { playlistEndsAt, playlistExpiredAt } from '../signage-playlist.util';

/** Most rows shown in a section before the user asks for all of them */
const MAX_ROWS = 50;

/** One row of a report section */
interface ReportRow {
    key: string;
    label: string;
    detail: string;
    route?: string[];
    media?: PlaylistItem;
    /** Status badge shown next to the label */
    status?: PlaylistBadgeStatus;
}

/** A report section: a heading, a hint and the rows that need attention */
interface ReportSection {
    id: string;
    title: string;
    hint: string;
    rows: ReportRow[];
    /** Warning that the section is not complete */
    note?: string;
}

/** Whether a section has rows, has none, or could not check everything */
type SectionState = 'attention' | 'clear' | 'unchecked';

const STATE_ICONS: Record<SectionState, string> = {
    attention: 'error',
    clear: 'check_circle',
    unchecked: 'help',
};

function sectionState({ rows, note }: ReportSection): SectionState {
    if (rows.length) return 'attention';
    return note ? 'unchecked' : 'clear';
}

/**
 * Report of content that needs attention: displays with nothing to play,
 * offline displays, playlists that play nowhere, expired content that is
 * still in use, playlists that expire soon, playlists that never played,
 * playlists awaiting review or approval, and takeover conflicts.
 */
@Component({
    selector: 'content-report',
    template: `
        <div class="absolute inset-0 flex flex-col">
            <header
                class="border-base-300 flex shrink-0 items-center gap-4 border-b px-6 pt-6 pb-4"
            >
                <div class="min-w-0 flex-1">
                    <h1 class="text-2xl">
                        {{ 'SIGNAGE_MANAGER.REPORT_HEADER' | translate }}
                    </h1>
                    <p class="text-base-content/70 mt-1 text-sm">
                        {{ 'SIGNAGE_MANAGER.REPORT_HINT' | translate }}
                    </p>
                </div>
                <button
                    icon
                    default
                    type="button"
                    ripple
                    [disabled]="report.isLoading()"
                    [attr.aria-label]="'COMMON.REFRESH' | translate"
                    (click)="report.reload()"
                >
                    <icon>refresh</icon>
                </button>
            </header>
            @if (report.isLoading()) {
                <div
                    class="text-base-content/70 flex flex-1 flex-col items-center justify-center gap-3"
                    role="status"
                >
                    <app-spinner diameter="32" aria-hidden="true" />
                    <p>
                        {{ 'SIGNAGE_MANAGER.REPORT_LOADING' | translate }}
                    </p>
                </div>
            } @else if (report.error()) {
                <p
                    class="border-error text-error m-6 rounded-lg border p-4 text-sm"
                    role="alert"
                >
                    {{ 'SIGNAGE_MANAGER.REPORT_ERROR' | translate }}
                </p>
            } @else if (active_section(); as active) {
                <!-- On small screens, the list and the open check each take
                     the full width. The list shows until a check is picked. -->
                <div class="flex min-h-0 flex-1">
                    <nav
                        class="border-base-300 w-full shrink-0 overflow-y-auto p-2 md:w-80 md:border-r"
                        [class.max-md:hidden]="chosen_section()"
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.REPORT_HEADER' | translate
                        "
                    >
                        <ul class="flex flex-col gap-1">
                            @for (section of sections(); track section.id) {
                                <li>
                                    <a
                                        ripple
                                        class="hover:bg-base-200 md:aria-[current=true]:bg-base-200 flex min-h-11 items-center gap-3 rounded-lg px-4 py-2 text-sm transition-colors md:aria-[current=true]:font-medium"
                                        [routerLink]="[]"
                                        [queryParams]="{ check: section.id }"
                                        queryParamsHandling="merge"
                                        [attr.aria-current]="
                                            section.id === active.id
                                                ? 'true'
                                                : null
                                        "
                                    >
                                        <icon
                                            class="shrink-0 text-lg"
                                            [class.text-warning]="
                                                section.state === 'attention'
                                            "
                                            [class.text-success]="
                                                section.state === 'clear'
                                            "
                                            [class.text-base-content/60]="
                                                section.state === 'unchecked'
                                            "
                                            [attr.data-check-state]="
                                                section.state
                                            "
                                            >{{ state_icons[section.state] }}
                                        </icon>
                                        <span class="min-w-0 flex-1">{{
                                            section.title | translate
                                        }}</span>
                                        @if (section.rows.length) {
                                            <span class="tabular-nums">{{
                                                section.rows.length
                                            }}</span>
                                        } @else {
                                            <span class="sr-only">{{
                                                section.note ||
                                                    ('SIGNAGE_MANAGER.REPORT_ALL_CLEAR'
                                                        | translate)
                                            }}</span>
                                        }
                                    </a>
                                </li>
                            }
                        </ul>
                    </nav>
                    <section
                        class="min-w-0 flex-1 overflow-y-auto p-6"
                        aria-labelledby="report-check-title"
                        [class.max-md:hidden]="!chosen_section()"
                    >
                        <a
                            ripple
                            class="hover:bg-base-200 mb-4 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm md:hidden"
                            [routerLink]="[]"
                            [queryParams]="{ check: null }"
                            queryParamsHandling="merge"
                        >
                            <icon class="text-lg">arrow_back</icon>
                            {{ 'COMMON.BACK' | translate }}
                        </a>
                        <h2 id="report-check-title" class="text-xl font-medium">
                            {{ active.title | translate }}
                        </h2>
                        <p class="text-base-content/70 mt-1 max-w-2xl text-sm">
                            {{ active.hint | translate: { days: window_days } }}
                        </p>
                        @if (active.note) {
                            <p
                                class="mt-4 flex max-w-2xl items-center gap-2 text-sm"
                            >
                                <icon class="text-warning shrink-0 text-lg"
                                    >warning</icon
                                >
                                {{ active.note }}
                            </p>
                        }
                        @if (active.rows.length) {
                            <ul
                                #row_list
                                tabindex="-1"
                                class="divide-base-300/60 border-base-300/60 -mx-2 mt-6 max-w-4xl divide-y border-y outline-none"
                            >
                                @for (row of visible_rows(); track row.key) {
                                    <li>
                                        @if (row.route) {
                                            <a
                                                ripple
                                                class="hover:bg-base-200 flex min-h-12 flex-col justify-center px-2 py-2 transition-colors"
                                                [routerLink]="row.route"
                                                [queryParams]="{ check: null }"
                                                queryParamsHandling="merge"
                                            >
                                                <ng-container
                                                    [ngTemplateOutlet]="
                                                        row_text
                                                    "
                                                    [ngTemplateOutletContext]="{
                                                        $implicit: row,
                                                    }"
                                                />
                                            </a>
                                        } @else if (row.media) {
                                            <button
                                                type="button"
                                                ripple
                                                class="hover:bg-base-200 flex min-h-12 w-full flex-col justify-center px-2 py-2 text-left transition-colors"
                                                (click)="preview(row.media)"
                                            >
                                                <ng-container
                                                    [ngTemplateOutlet]="
                                                        row_text
                                                    "
                                                    [ngTemplateOutletContext]="{
                                                        $implicit: row,
                                                    }"
                                                />
                                            </button>
                                        }
                                    </li>
                                }
                            </ul>
                            @if (visible_rows().length < active.rows.length) {
                                <button
                                    btn
                                    ripple
                                    type="button"
                                    class="inverse mt-4"
                                    (click)="
                                        show_all.set(true);
                                        row_list.focus({ preventScroll: true })
                                    "
                                >
                                    {{
                                        'SIGNAGE_MANAGER.REPORT_SHOW_ALL'
                                            | translate
                                                : { count: active.rows.length }
                                    }}
                                </button>
                            }
                        } @else if (!active.note) {
                            <p class="mt-6 flex items-center gap-2 text-sm">
                                <icon class="text-success text-lg"
                                    >check_circle</icon
                                >
                                {{
                                    'SIGNAGE_MANAGER.REPORT_ALL_CLEAR'
                                        | translate
                                }}
                            </p>
                        }
                    </section>
                </div>
            }
        </div>

        <ng-template #row_text let-row>
            <span class="flex w-full items-center gap-2">
                <span class="min-w-0 truncate">{{ row.label }}</span>
                <playlist-status-badge [status]="row.status || null" />
            </span>
            @if (row.detail) {
                <span class="text-base-content/70 w-full truncate text-sm">{{
                    row.detail
                }}</span>
            }
        </ng-template>
    `,
    imports: [
        NgTemplateOutlet,
        SpinnerComponent,
        RouterLink,
        IconComponent,
        TranslatePipe,
        PlaylistStatusBadgeComponent,
    ],
})
export class ContentReportComponent {
    private readonly _inventory_service = inject(SignageInventoryService);
    private readonly _media_preview = inject(MediaPreviewService);
    private readonly _locale = inject(LOCALE_ID);

    /** Section to show, from the `check` query parameter */
    public readonly check = input<string>();

    public readonly state_icons = STATE_ICONS;
    public readonly window_days = CONFLICT_WINDOW_DAYS;
    // Loads when the page opens, when the group changes and after a save.
    // The refresh button loads it again.
    public readonly report = resource({
        params: () => this._inventory_service.inventory_key(),
        loader: ({ abortSignal }) =>
            this._inventory_service.loadContentReport(Date.now(), abortSignal),
    });

    private readonly _sections = computed<ReportSection[]>(() => {
        const report = this.report.value();
        if (!report) return [];
        // Use the time that the report checked, so rows match its choices
        const now = report.checked_at;
        return [
            {
                id: 'conflicts',
                title: 'SIGNAGE_MANAGER.REPORT_CONFLICTS',
                hint: 'SIGNAGE_MANAGER.REPORT_CONFLICTS_HINT',
                rows: report.conflicts.map((conflict) => ({
                    key: `${conflict.display.id}-${conflict.playlists[0].id}-${conflict.playlists[1].id}`,
                    label: `${conflict.playlists[0].name} · ${conflict.playlists[1].name}`,
                    detail: `${conflict.display.display_name || conflict.display.name} · ${format(conflict.starts_at, 'EEE d MMM, HH:mm')}`,
                    route: ['/displays', conflict.display.id],
                })),
            },
            {
                id: 'empty-displays',
                title: 'SIGNAGE_MANAGER.REPORT_EMPTY_DISPLAYS',
                hint: 'SIGNAGE_MANAGER.REPORT_EMPTY_DISPLAYS_HINT',
                rows: report.empty_displays.map((display) => ({
                    key: display.id,
                    label: display.display_name || display.name,
                    detail: display.description || '',
                    route: ['/displays', display.id],
                })),
            },
            {
                id: 'offline-displays',
                title: 'SIGNAGE_MANAGER.REPORT_OFFLINE_DISPLAYS',
                hint: 'SIGNAGE_MANAGER.REPORT_OFFLINE_DISPLAYS_HINT',
                rows: report.offline_displays.map((display) => ({
                    key: display.id,
                    label: display.display_name || display.name,
                    detail: i18n(
                        displayStatusKey(display.signage_last_seen, now),
                        {
                            time: displayLastSeen(
                                display.signage_last_seen,
                                now,
                                this._locale,
                            ),
                        },
                    ),
                    route: ['/displays', display.id],
                })),
            },
            {
                id: 'unassigned-playlists',
                title: 'SIGNAGE_MANAGER.REPORT_UNASSIGNED_PLAYLISTS',
                hint: 'SIGNAGE_MANAGER.REPORT_UNASSIGNED_PLAYLISTS_HINT',
                rows: report.unassigned_playlists.map((playlist) => ({
                    key: playlist.id,
                    label: playlist.name,
                    detail: playlist.description || '',
                    route: ['/playlists', playlist.id],
                })),
            },
            {
                id: 'expired-playlists',
                title: 'SIGNAGE_MANAGER.REPORT_EXPIRED_PLAYLISTS',
                hint: 'SIGNAGE_MANAGER.REPORT_EXPIRED_PLAYLISTS_HINT',
                rows: report.expired_playlists.map((playlist) => ({
                    key: playlist.id,
                    label: playlist.name,
                    detail: format(
                        playlistExpiredAt(playlist) * 1000,
                        'd MMM yyyy',
                    ),
                    route: ['/playlists', playlist.id],
                })),
            },
            {
                id: 'expiring-playlists',
                title: 'SIGNAGE_MANAGER.REPORT_EXPIRING_PLAYLISTS',
                hint: 'SIGNAGE_MANAGER.REPORT_EXPIRING_PLAYLISTS_HINT',
                rows: report.expiring_playlists.map((playlist) => ({
                    key: playlist.id,
                    label: playlist.name,
                    detail: format(
                        playlistEndsAt(playlist) * 1000,
                        'd MMM yyyy',
                    ),
                    route: ['/playlists', playlist.id],
                })),
            },
            {
                id: 'never-played',
                title: 'SIGNAGE_MANAGER.REPORT_NEVER_PLAYED',
                hint: 'SIGNAGE_MANAGER.REPORT_NEVER_PLAYED_HINT',
                rows: report.never_played.map((playlist) => ({
                    key: playlist.id,
                    label: playlist.name,
                    detail: playlist.description || '',
                    route: ['/playlists', playlist.id],
                })),
            },
            {
                id: 'awaiting-review',
                title: 'SIGNAGE_MANAGER.REPORT_AWAITING_REVIEW',
                hint: 'SIGNAGE_MANAGER.REPORT_AWAITING_REVIEW_HINT',
                // Requested reviews first, as someone is waiting for them
                rows: [
                    ...report.awaiting_review.map((playlist) => ({
                        playlist,
                        status: 'awaiting_review' as const,
                    })),
                    ...report.awaiting_approval.map((playlist) => ({
                        playlist,
                        status: 'awaiting_approval' as const,
                    })),
                ].map(({ playlist, status }) => ({
                    key: playlist.id,
                    label: playlist.name,
                    detail: playlist.description || '',
                    route: ['/playlists', playlist.id],
                    status,
                })),
                note: report.awaiting_review_unchecked
                    ? i18n(
                          'SIGNAGE_MANAGER.REPORT_AWAITING_REVIEW_PARTIAL',
                          { count: report.awaiting_review_unchecked },
                          report.awaiting_review_unchecked,
                      )
                    : '',
            },
            {
                id: 'expired-media',
                title: 'SIGNAGE_MANAGER.REPORT_EXPIRED_MEDIA',
                hint: 'SIGNAGE_MANAGER.REPORT_EXPIRED_MEDIA_HINT',
                rows: report.expired_media.map(({ media, playlists }) => ({
                    key: media.id,
                    label: media.name,
                    detail: playlists.map(({ name }) => name).join(', '),
                    media,
                })),
                note: report.expired_media_unchecked
                    ? i18n(
                          'SIGNAGE_MANAGER.REPORT_EXPIRED_MEDIA_PARTIAL',
                          { count: report.expired_media_unchecked },
                          report.expired_media_unchecked,
                      )
                    : '',
            },
        ];
    });

    public readonly sections = computed(() =>
        this._sections().map((section) => ({
            ...section,
            state: sectionState(section),
        })),
    );

    /** Section that the user picked. Small screens show the list without one. */
    public readonly chosen_section = computed(() =>
        this.sections().find(({ id }) => id === this.check()),
    );

    /** Section on screen: the picked one, or the first that needs attention */
    public readonly active_section = computed(
        () =>
            this.chosen_section() ||
            this.sections().find(({ state }) => state === 'attention') ||
            this.sections()[0],
    );

    /** Whether to show every row. Each section starts with `MAX_ROWS`. */
    public readonly show_all = linkedSignal({
        source: () => this.active_section()?.id,
        computation: () => false,
    });

    public readonly visible_rows = computed(() => {
        const rows = this.active_section()?.rows || [];
        return this.show_all() ? rows : rows.slice(0, MAX_ROWS);
    });

    public preview(media: PlaylistItem) {
        void this._media_preview.previewMedia(media);
    }
}
