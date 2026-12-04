import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, resource, signal } from '@angular/core';
import { i18n, notifyError, notifySuccess, notifyWarn } from '@placeos/common';
import {
    AnnounceDirective,
    DialogCloseDirective,
    DialogTitleDirective,
    IconComponent,
    SpinnerComponent,
    TranslatePipe,
} from '@placeos/components';
import {
    type Playlist,
    playlist as playlist_v7,
    type PlaylistItem,
} from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';
import { MediaPreviewService } from '../media/media-preview.service';
import { SignagePlaylistService } from '../playlists/signage-playlist.service';
import { SignageContextService } from '../signage-context.service';
import { playlistMediaItems } from '../signage-playlist.util';
import { PlaylistApprovalPreviewComponent } from './playlist-approval-preview.component';
import {
    loadPlaylistApprovalVersions,
    playlistChangedSince,
} from './playlist-approval.util';

interface PlaylistApproveModalData {
    playlist: Playlist;
}

@Component({
    selector: 'playlist-approve-modal',
    template: `
        <div class="p-2">
            <header class="bg-base-200 rounded-sm p-2">
                <h2 appDialogTitle class="px-2 text-xl font-medium">
                    {{ 'SIGNAGE_MANAGER.APPROVE_PLAYLIST' | translate }}
                </h2>
                @if (!loading()) {
                    <button
                        icon
                        type="button"
                        ripple
                        appDialogClose
                        [attr.aria-label]="
                            'SIGNAGE_MANAGER.CLOSE_APPROVE_PLAYLIST' | translate
                        "
                    >
                        <icon>close</icon>
                    </button>
                }
            </header>
            @if (!loading()) {
                <div class="max-h-[60vh] gap-2 overflow-auto py-2">
                    @if (versions_error()) {
                        <div
                            class="text-base-content/70 flex flex-col items-center justify-center space-y-2 p-8"
                            role="alert"
                        >
                            <icon class="text-error text-4xl">error</icon>
                            <p class="text-sm">
                                {{
                                    'SIGNAGE_MANAGER.PLAYLIST_VERSIONS_LOAD_ERROR'
                                        | translate
                                }}
                            </p>
                        </div>
                    } @else {
                        <playlist-approval-preview
                            [versions]="playlist_versions()"
                            [media]="playlist_media()"
                            (preview)="previewItem($event)"
                        />
                    }
                </div>
                <footer
                    class="bg-base-200 flex items-center justify-end space-x-2 rounded-sm p-2"
                >
                    @if (can_update()) {
                        <button
                            btn
                            type="button"
                            ripple
                            class="inverse bg-base-100 w-40"
                            [disabled]="!has_previous_version()"
                            (click)="undoChanges()"
                        >
                            {{ 'SIGNAGE_MANAGER.UNDO_CHANGES' | translate }}
                        </button>
                    }
                    <button
                        btn
                        type="button"
                        ripple
                        class="w-40"
                        [disabled]="!versions_loaded()"
                        (click)="approve()"
                    >
                        {{ 'COMMON.APPROVE' | translate }}
                    </button>
                </footer>
            } @else {
                <div>
                    <div
                        class="flex flex-col items-center justify-center space-y-4 px-32 py-16"
                    >
                        <app-spinner diameter="32" aria-hidden="true" />
                        <p announce>{{ loading() }}</p>
                    </div>
                </div>
            }
        </div>
    `,
    imports: [
        AnnounceDirective,
        CommonModule,
        IconComponent,
        DialogCloseDirective,
        DialogTitleDirective,
        SpinnerComponent,
        PlaylistApprovalPreviewComponent,
        TranslatePipe,
    ],
})
export class PlaylistApproveModalComponent {
    private readonly _data = inject<PlaylistApproveModalData>(DIALOG_DATA);
    private readonly _dialog_ref = inject(
        DialogRef<unknown, PlaylistApproveModalComponent>,
    );
    private readonly _context = inject(SignageContextService);
    private readonly _media_preview = inject(MediaPreviewService);
    private readonly _playlist_service = inject(SignagePlaylistService);

    public readonly loading = signal('');
    public readonly can_update = this._context.can_update;

    // The version to approve and the last approved version. The approver
    // must see the changes, so a failed load blocks approval.
    private readonly _playlist_versions = resource({
        params: () => this._data?.playlist?.id || '',
        loader: async ({ params, abortSignal }) => {
            if (!params) return [];
            this.loading.set(i18n('SIGNAGE_MANAGER.LOADING_VERSIONS'));
            try {
                return await loadPlaylistApprovalVersions(params, {
                    signal: abortSignal,
                });
            } catch (error) {
                // A closed modal cancels the load. That is not an error.
                if (!abortSignal.aborted) {
                    notifyError(
                        i18n('SIGNAGE_MANAGER.PLAYLIST_VERSIONS_LOAD_ERROR'),
                    );
                }
                throw error;
            } finally {
                this.loading.set('');
            }
        },
    });
    public readonly versions_loaded = computed(() =>
        this._playlist_versions.hasValue(),
    );
    public readonly versions_error = computed(
        () => this._playlist_versions.status() === 'error',
    );
    public readonly playlist_versions = () =>
        this._playlist_versions.hasValue()
            ? this._playlist_versions.value()
            : [];
    public readonly has_previous_version = computed(
        () => this.playlist_versions().length > 1,
    );
    public readonly playlist_media = () =>
        this.playlist_versions().map((playlist) =>
            playlistMediaItems(playlist),
        );

    /** Restore the last approved version. The service asks the user to confirm. */
    public async undoChanges() {
        const [, previous_version] = this.playlist_versions();
        if (!previous_version) return;
        const undone = await this._playlist_service.undoPlaylistChanges(
            this._data.playlist,
            previous_version,
        );
        if (undone) this._dialog_ref.close(true);
    }

    /**
     * Approve the playlist. When it changed after the changes were loaded,
     * show the new changes and a warning instead, as the server approves
     * the latest version.
     */
    public async approve() {
        if (!this.versions_loaded()) return;
        const playlist_id = this._data.playlist.id;
        this.loading.set(i18n('SIGNAGE_MANAGER.APPROVING_PLAYLIST'));
        this._dialog_ref.disableClose = true;
        try {
            const [shown] = this.playlist_versions();
            if (await playlistChangedSince(playlist_id, shown)) {
                notifyWarn(
                    i18n('SIGNAGE_MANAGER.PLAYLIST_CHANGED_BEFORE_APPROVAL'),
                );
                this._playlist_versions.reload();
                return;
            }
            await playlist_v7.approveMedia({ id: playlist_id }).then(orThrow);
            this._playlist_service.setPlaylistApprovalStatus(playlist_id, true);
            notifySuccess(i18n('SIGNAGE_MANAGER.PLAYLIST_APPROVED'));
            this._dialog_ref.close(true);
            this._context.changed();
        } catch {
            notifyError(i18n('SIGNAGE_MANAGER.PLAYLIST_APPROVE_ERROR'));
        } finally {
            this.loading.set('');
            this._dialog_ref.disableClose = false;
        }
    }

    public previewItem(item: PlaylistItem) {
        this._media_preview.previewMedia(item);
    }
}
