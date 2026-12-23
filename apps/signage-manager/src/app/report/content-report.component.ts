import {
    Component,
    computed,
    inject,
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

/** Most rows shown in each report section */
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
    icon: string;
    title: string;
    hint: string;
    rows: ReportRow[];
    /** Warning that the section is not complete */
    note?: string;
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
        <div class="absolute inset-0 flex flex-col overflow-auto p-6">
            <div class="mb-6 flex items-start gap-4">
                <div class="flex-1">
                    <h1 class="mb-1 text-2xl">
                        {{ 'SIGNAGE_MANAGER.REPORT_HEADER' | translate }}
                    </h1>
                    <p class="text-base-content/60 text-sm">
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
            </div>
            @if (report.isLoading()) {
                <div
                    class="flex flex-1 flex-col items-center justify-center gap-3 opacity-70"
                    role="status"
                >
                    <app-spinner diameter="32" aria-hidden="true" />
                    <p>
                        {{ 'SIGNAGE_MANAGER.REPORT_LOADING' | translate }}
                    </p>
                </div>
            } @else if (report.error()) {
                <p
                    class="border-error text-error rounded border p-3 text-sm"
                    role="alert"
                >
                    {{ 'SIGNAGE_MANAGER.REPORT_ERROR' | translate }}
                </p>
            } @else {
                <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    @for (section of sections(); track section.id) {
                        <section
                            class="border-base-300 min-w-0 rounded-lg border"
                            [attr.aria-labelledby]="'report-' + section.id"
                        >
                            <header
                                class="border-base-300 flex items-center gap-2 border-b px-4 py-3"
                            >
                                <icon class="text-xl opacity-60">{{
                                    section.icon
                                }}</icon>
                                <h2
                                    class="min-w-0 flex-1 font-medium"
                                    [id]="'report-' + section.id"
                                >
                                    {{ section.title | translate }}
                                </h2>
                                <span
                                    class="rounded-full px-2 text-sm tabular-nums"
                                    [class.bg-warning]="section.rows.length"
                                    [class.text-warning-content]="
                                        section.rows.length
                                    "
                                    [class.bg-base-200]="!section.rows.length"
                                >
                                    {{ section.rows.length }}
                                </span>
                            </header>
                            <p class="px-4 pt-2 text-xs opacity-60">
                                {{
                                    section.hint
                                        | translate: { days: window_days }
                                }}
                            </p>
                            @if (section.note) {
                                <p
                                    class="text-warning flex items-center gap-2 px-4 pt-2 text-xs"
                                >
                                    <icon>warning</icon>
                                    {{ section.note }}
                                </p>
                            }
                            @if (section.rows.length) {
                                <ul class="p-2">
                                    @for (
                                        row of visibleRows(section);
                                        track row.key
                                    ) {
                                        <li>
                                            @if (row.route) {
                                                <a
                                                    ripple
                                                    class="hover:bg-base-200 block rounded px-2 py-1.5"
                                                    [routerLink]="row.route"
                                                    queryParamsHandling="merge"
                                                >
                                                    <div
                                                        class="flex items-center gap-2"
                                                    >
                                                        <span
                                                            class="min-w-0 truncate"
                                                        >
                                                            {{ row.label }}
                                                        </span>
                                                        <playlist-status-badge
                                                            [status]="
                                                                row.status ||
                                                                null
                                                            "
                                                        />
                                                    </div>
                                                    @if (row.detail) {
                                                        <div
                                                            class="truncate text-xs opacity-60"
                                                        >
                                                            {{ row.detail }}
                                                        </div>
                                                    }
                                                </a>
                                            } @else if (row.media) {
                                                <button
                                                    type="button"
                                                    ripple
                                                    class="hover:bg-base-200 block w-full rounded px-2 py-1.5 text-left"
                                                    (click)="preview(row.media)"
                                                >
                                                    <div class="truncate">
                                                        {{ row.label }}
                                                    </div>
                                                    <div
                                                        class="truncate text-xs opacity-60"
                                                    >
                                                        {{ row.detail }}
                                                    </div>
                                                </button>
                                            }
                                        </li>
                                    }
                                    @if (section.rows.length > max_rows) {
                                        <li
                                            class="px-2 py-1.5 text-xs opacity-60"
                                        >
                                            +{{
                                                section.rows.length - max_rows
                                            }}
                                        </li>
                                    }
                                </ul>
                            } @else if (!section.note) {
                                <p
                                    class="flex items-center gap-2 px-4 py-3 text-sm opacity-60"
                                >
                                    <icon class="text-success"
                                        >check_circle</icon
                                    >
                                    {{
                                        'SIGNAGE_MANAGER.REPORT_ALL_CLEAR'
                                            | translate
                                    }}
                                </p>
                            }
                        </section>
                    }
                </div>
            }
        </div>
    `,
    imports: [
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

    public readonly max_rows = MAX_ROWS;
    public readonly window_days = CONFLICT_WINDOW_DAYS;
    // Loads when the page opens, when the group changes and after a save.
    // The refresh button loads it again.
    public readonly report = resource({
        params: () => this._inventory_service.inventory_key(),
        loader: ({ abortSignal }) =>
            this._inventory_service.loadContentReport(Date.now(), abortSignal),
    });

    public readonly sections = computed<ReportSection[]>(() => {
        const report = this.report.value();
        if (!report) return [];
        // Use the time that the report checked, so rows match its choices
        const now = report.checked_at;
        return [
            {
                id: 'conflicts',
                icon: 'warning',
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
                icon: 'tv_off',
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
                icon: 'cloud_off',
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
                icon: 'playlist_remove',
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
                icon: 'event_busy',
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
                icon: 'schedule',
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
                icon: 'play_disabled',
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
                icon: 'pending_actions',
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
                icon: 'hide_image',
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

    public visibleRows(section: ReportSection) {
        return section.rows.slice(0, MAX_ROWS);
    }

    public preview(media: PlaylistItem) {
        void this._media_preview.previewMedia(media);
    }
}
