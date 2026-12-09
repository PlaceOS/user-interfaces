import { computed, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type PlaylistItemSchedule } from '@placeos/ts-client';
import { MediaPreviewService } from '../../app/media/media-preview.service';
import { PlaylistActionsComponent } from '../../app/playlists/playlist-actions.component';
import { PlaylistItemsComponent } from '../../app/playlists/playlist-items.component';
import { SignagePlaylistService } from '../../app/playlists/signage-playlist.service';
import { SignageContextService } from '../../app/signage-context.service';
import { playlistItemSchedule } from '../../app/signage-models';
import { playlistItemScheduleMap } from '../../app/signage-playlist.util';

const NEXT_PLAY_SORT_KEY = 'PlaceOS.SIGNAGE:playlist-next-play-sort:v1';

function media(id: string, media_type = 'image') {
    return { id, name: id, media_type } as any;
}

describe('PlaylistItemsComponent', () => {
    const selected_playlist = signal<unknown>(null);
    const selected_playlist_item = signal<unknown>(null);
    const selected_playlist_item_index = signal<number | null>(null);
    const playlist_item_entries = signal<{ id: string; media: any }[]>([]);
    const playlist_media_items = computed(() =>
        playlist_item_entries().map(({ media }) => media),
    );
    const playlist_item_schedule_list = signal<PlaylistItemSchedule[]>([]);
    const playlist_item_schedules = computed(() =>
        playlistItemScheduleMap({ schedules: playlist_item_schedule_list() }),
    );
    /**
     * Show items in the playlist. Saved ids default to the media ids, as in
     * a playlist that is not a distribution playlist.
     */
    function setItems(items: any[], ids = items.map(({ id }) => id)) {
        playlist_item_entries.set(
            items.map((media, index) => ({ id: ids[index], media })),
        );
    }
    const can_update = signal(true);
    const playlist_media_loading = signal(false);
    const playlist_media_error = signal(false);
    const reload_media = vi.fn();
    const reorder = vi.fn();
    const remove_media = vi.fn().mockResolvedValue(undefined);
    const remove_media_items = vi.fn().mockResolvedValue(true);
    const edit_item_schedules = vi.fn().mockResolvedValue(true);
    const preview_media = vi.fn();

    const context_stub = { can_update };
    const media_stub = { previewMedia: preview_media };
    const playlist_stub = {
        selected_playlist,
        selected_playlist_item,
        selected_playlist_item_index,
        playlist_media_loading,
        playlist_media_error,
        reloadPlaylistMedia: reload_media,
        playlist_item_entries,
        playlist_media_items,
        playlist_item_schedules,
        playlist_item_schedule_list,
        reorderPlaylistMedia: reorder,
        removeMediaFromPlaylist: remove_media,
        removeMediaItemsFromPlaylist: remove_media_items,
        editPlaylistItemSchedules: edit_item_schedules,
    };

    async function make() {
        await TestBed.configureTestingModule({
            imports: [PlaylistItemsComponent],
            providers: [
                { provide: SignageContextService, useValue: context_stub },
                { provide: MediaPreviewService, useValue: media_stub },
                { provide: SignagePlaylistService, useValue: playlist_stub },
            ],
        })
            .overrideComponent(PlaylistItemsComponent, {
                set: { template: '' },
            })
            .compileComponents();
        return TestBed.createComponent(PlaylistItemsComponent)
            .componentInstance;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        selected_playlist.set(null);
        selected_playlist_item.set(null);
        selected_playlist_item_index.set(null);
        playlist_item_entries.set([]);
        playlist_item_schedule_list.set([]);
        can_update.set(true);
        playlist_media_loading.set(false);
        playlist_media_error.set(false);
        localStorage.removeItem(NEXT_PLAY_SORT_KEY);
    });

    /** Render the real template, without the playlist action buttons */
    async function render() {
        await TestBed.configureTestingModule({
            imports: [PlaylistItemsComponent],
            providers: [
                { provide: SignageContextService, useValue: context_stub },
                { provide: MediaPreviewService, useValue: media_stub },
                { provide: SignagePlaylistService, useValue: playlist_stub },
            ],
        })
            .overrideComponent(PlaylistItemsComponent, {
                remove: { imports: [PlaylistActionsComponent] },
                add: { schemas: [NO_ERRORS_SCHEMA] },
            })
            .compileComponents();
        const fixture = TestBed.createComponent(PlaylistItemsComponent);
        fixture.detectChanges();
        return fixture;
    }

    it.each([false, true])(
        'marks expired media in the playlist (distribution: %s)',
        async (distribution) => {
            const now_s = Math.floor(Date.now() / 1000);
            selected_playlist.set({ id: 'pl-1', name: 'Lobby', distribution });
            setItems([
                { ...media('old'), valid_until: now_s - 60 },
                { ...media('new'), valid_until: now_s + 3600 },
                media('always'),
            ]);
            const element: HTMLElement = (await render()).nativeElement;
            const rows = [...element.querySelectorAll('[role="listitem"]')];

            expect(
                rows.map((row) => !!row.querySelector('[expired-badge]')),
            ).toEqual([true, false, false]);
            expect(
                rows.map((row) => !!row.querySelector('.expired-item')),
            ).toEqual([true, false, false]);
        },
    );

    it('keeps the items on screen while they reload', async () => {
        const component = await make();
        playlist_media_loading.set(true);
        expect(component.loading()).toBe(true);

        setItems([media('a')]);
        expect(component.loading()).toBe(false);
    });

    it('selects an item through the shared service signal', async () => {
        const component = await make();
        const item = media('a');
        component.selectItem(item, 0);
        expect(selected_playlist_item()).toBe(item);
        expect(selected_playlist_item_index()).toBe(0);
    });

    it('selects only one occurrence when the playlist contains duplicates', async () => {
        const item = media('a');
        const component = await make();

        component.selectItem(item, 1);

        expect(component.isItemSelected(item, 0)).toBe(false);
        expect(component.isItemSelected(item, 1)).toBe(true);
    });

    it('bulk-selects duplicate media by playlist position', async () => {
        const item = media('a');
        setItems([item, item]);
        const component = await make();

        component.toggleSelection(0);
        component.toggleSelection(1);

        expect(component.selected_count()).toBe(2);
        expect(component.isBulkItemSelected(0)).toBe(true);
        expect(component.isBulkItemSelected(1)).toBe(true);

        component.toggleSelection(0);
        expect(component.selected_count()).toBe(1);
    });

    it('clears the bulk selection when playlist items change', async () => {
        setItems([media('a')]);
        const component = await make();
        component.toggleSelection(0);

        setItems([media('b')]);

        expect(component.selected_count()).toBe(0);
    });

    it('flags a distribution playlist', async () => {
        selected_playlist.set({ id: 'pl-1', distribution: true });
        const component = await make();
        expect(component.is_distribution()).toBe(true);
    });

    it('uses the schedule of each saved distribution item', async () => {
        const item = media('a');
        const [first, second] = ['schedule-1', 'schedule-2'].map((id) =>
            playlistItemSchedule({
                id,
                item_id: item.id,
                media: item,
            }),
        );
        selected_playlist.set({ id: 'pl-1', distribution: true });
        setItems([item, item], ['schedule-1', 'schedule-2']);
        // The API does not list schedules in the saved item order
        playlist_item_schedule_list.set([second, first]);
        const component = await make();

        expect(component.itemSchedule(item, 0)).toBe(first);
        expect(component.itemSchedule(item, 1)).toBe(second);
    });

    it('uses the schedule of the media, then a fresh schedule', async () => {
        const item = media('b');
        const mapped = playlistItemSchedule({ item_id: 'b' });
        setItems([item]);
        playlist_item_schedule_list.set([mapped]);
        const component = await make();
        expect(component.itemSchedule(item, 0)).toBe(mapped);

        playlist_item_schedule_list.set([]);
        const fresh = component.itemSchedule(item, 0);
        expect(fresh.schedules).toEqual([]);
        expect(fresh.item_id).toBe('b');
    });

    it('toggles a single item schedule open/closed', async () => {
        const item = media('a');
        setItems([item]);
        const component = await make();
        const event = { preventDefault: vi.fn(), stopPropagation: vi.fn() };
        // Schedules default to open.
        expect(component.schedulesOpen(item, 0)).toBe(true);
        component.toggleSchedules(event as any, item, 0);
        expect(component.schedulesOpen(item, 0)).toBe(false);
    });

    it('collapses and expands all schedules together', async () => {
        const items = [media('a'), media('b')];
        setItems(items);
        const component = await make();
        const event = { preventDefault: vi.fn(), stopPropagation: vi.fn() };

        expect(component.allSchedulesCollapsed()).toBe(false);
        component.toggleAllSchedules(event as any);
        expect(component.allSchedulesCollapsed()).toBe(true);
        component.toggleAllSchedules(event as any);
        expect(component.allSchedulesCollapsed()).toBe(false);
    });

    it('builds a tooltip with the next play blocks for a schedule', async () => {
        const component = await make();
        const valid_until = Math.floor(Date.UTC(2027, 0, 2, 18, 45) / 1000);
        const tooltip = component.scheduleTooltip({
            play_cron: '0 9 * * *',
            play_period: 30,
            valid_until,
        });
        expect(tooltip).toContain('–');
        expect(tooltip).toContain(
            new Date(valid_until * 1000).toLocaleString(),
        );
    });

    it('reorders media on drop when updates are permitted', async () => {
        const items = [media('a'), media('b'), media('c')];
        setItems(items);
        selected_playlist.set({ id: 'pl-1' });
        const component = await make();

        await component.onDrop({ previousIndex: 0, currentIndex: 2 } as any);

        expect(reorder).toHaveBeenCalledWith('pl-1', ['b', 'c', 'a']);
    });

    it('moves an item one place for keyboard users', async () => {
        setItems([media('a'), media('b'), media('c')]);
        selected_playlist.set({ id: 'pl-1' });
        const component = await make();

        await component.moveItem(1, -1);
        expect(reorder).toHaveBeenLastCalledWith('pl-1', ['b', 'a', 'c']);

        await component.moveItem(1, 1);
        expect(reorder).toHaveBeenLastCalledWith('pl-1', ['a', 'c', 'b']);

        reorder.mockClear();
        await component.moveItem(0, -1);
        await component.moveItem(2, 1);
        expect(reorder).not.toHaveBeenCalled();
    });

    it('renders items as list items', async () => {
        setItems([media('a'), media('b')]);
        selected_playlist.set({ id: 'pl-1' });
        const fixture = await render();
        const element: HTMLElement = fixture.nativeElement;

        const list = element.querySelector('[role="list"]');
        expect(list?.children).toHaveLength(2);
        for (const child of Array.from(list?.children || [])) {
            expect(child.getAttribute('role')).toBe('listitem');
        }
    });

    it('keeps each row when the items are reordered', async () => {
        const [a, b, c] = [media('a'), media('b'), media('c')];
        setItems([a, b, a, c]);
        selected_playlist.set({ id: 'pl-1' });
        const fixture = await render();
        const rows = () =>
            Array.from(
                fixture.nativeElement.querySelector('[role="list"]').children,
            );
        const [a0, b0, a1, c0] = rows();

        setItems([c, a, b, a]);
        fixture.detectChanges();

        // The same elements, moved, not new rows
        const moved = [c0, a0, b0, a1];
        rows().forEach((row, index) => expect(row).toBe(moved[index]));
    });

    it('selects an item from a button that holds no other controls', async () => {
        const item = media('a');
        setItems([item]);
        selected_playlist.set({ id: 'pl-1' });
        const fixture = await render();
        const element: HTMLElement = fixture.nativeElement;

        // The checkbox and actions menu sit beside the button, not in it
        const select = element.querySelector<HTMLButtonElement>(
            '[role="listitem"] button:not([icon])',
        );
        expect(select?.querySelector('button, input')).toBeNull();
        // The CDK menu trigger adds role="button" to its own native button
        expect(element.querySelector(':not(button)[role="button"]')).toBeNull();

        select?.click();
        await fixture.whenStable();
        expect(selected_playlist_item()).toBe(item);
        expect(select?.getAttribute('aria-current')).toBe('true');
    });

    it('shows a load error with retry when the items fail to load', async () => {
        selected_playlist.set({ id: 'pl-1' });
        playlist_media_error.set(true);
        const fixture = await render();
        const element: HTMLElement = fixture.nativeElement;

        expect(element.textContent).not.toContain('No items');
        const retry =
            element.querySelector<HTMLButtonElement>('load-error button');
        retry?.click();
        expect(reload_media).toHaveBeenCalled();
    });

    it('does not reorder distribution playlists or without update rights', async () => {
        setItems([media('a'), media('b')]);
        selected_playlist.set({ id: 'pl-1', distribution: true });
        const component = await make();
        await component.onDrop({ previousIndex: 0, currentIndex: 1 } as any);
        expect(reorder).not.toHaveBeenCalled();

        selected_playlist.set({ id: 'pl-1' });
        can_update.set(false);
        await component.onDrop({ previousIndex: 0, currentIndex: 1 } as any);
        expect(reorder).not.toHaveBeenCalled();
    });

    it('removes an item and clears the selection when it was selected', async () => {
        const item = media('a');
        selected_playlist.set({ id: 'pl-1' });
        selected_playlist_item.set(item);
        selected_playlist_item_index.set(3);
        const component = await make();

        await component.removeItem(item, 3);

        expect(remove_media).toHaveBeenCalledWith('pl-1', 'a', 3);
        expect(selected_playlist_item()).toBeNull();
        expect(selected_playlist_item_index()).toBeNull();
    });

    it('removes a distribution item by its saved schedule item id', async () => {
        const item = media('media-1');
        selected_playlist.set({ id: 'pl-1', distribution: true });
        setItems([item, item], ['schedule-1', 'schedule-2']);
        const component = await make();

        await component.removeItem(item, 1);

        expect(remove_media).toHaveBeenCalledWith('pl-1', 'schedule-2', 1);
    });

    it('removes selected playlist occurrences and clears the bulk selection', async () => {
        const items = [media('a'), media('b'), media('a')];
        selected_playlist.set({ id: 'pl-1' });
        setItems(items);
        const component = await make();
        component.toggleSelection(0);
        component.toggleSelection(2);

        await component.deleteSelected();

        expect(remove_media_items).toHaveBeenCalledWith('pl-1', [
            { id: 'a', index: 0 },
            { id: 'a', index: 2 },
        ]);
        expect(component.selected_count()).toBe(0);
    });

    it('applies the first selected schedule to all selected distribution items', async () => {
        const first_item = media('a');
        const second_item = media('b');
        const first_schedule = playlistItemSchedule({
            id: 'schedule-1',
            item_id: first_item.id,
            media: first_item,
            schedules: [
                {
                    play_cron: '0 9 * * *',
                    play_period: 30,
                    play_takeover: false,
                },
            ],
        });
        const second_schedule = playlistItemSchedule({
            id: 'schedule-2',
            item_id: second_item.id,
            media: second_item,
        });
        selected_playlist.set({ id: 'pl-1', distribution: true });
        setItems([first_item, second_item], ['schedule-1', 'schedule-2']);
        playlist_item_schedule_list.set([first_schedule, second_schedule]);
        const component = await make();
        component.toggleSelection(0);
        component.toggleSelection(1);

        await component.applyScheduleToSelected();

        expect(edit_item_schedules).toHaveBeenCalledWith([
            first_schedule,
            second_schedule,
        ]);
        expect(component.selected_count()).toBe(0);
    });

    describe('next play sort', () => {
        const now = Date.now();
        const hours = (count: number) =>
            Math.floor((now + count * 3_600_000) / 1000);

        function distribution() {
            const items = ['later', 'none', 'soon', 'now', 'past'].map((id) =>
                media(id),
            );
            const plays: Record<string, number | null> = {
                later: hours(3),
                none: null,
                soon: hours(1),
                now: hours(-0.25),
                past: hours(-48),
            };
            selected_playlist.set({ id: 'playlist-1', distribution: true });
            setItems(
                items,
                items.map(({ id }) => `schedule-${id}`),
            );
            playlist_item_schedule_list.set(
                items.map((item) =>
                    playlistItemSchedule({
                        id: `schedule-${item.id}`,
                        item_id: item.id,
                        media: item,
                        schedules: plays[item.id]
                            ? [
                                  {
                                      play_at: plays[item.id],
                                      play_period: 60,
                                  } as any,
                              ]
                            : [],
                    }),
                ),
            );
            return items;
        }

        const names = (component: PlaylistItemsComponent) =>
            component.distribution_rows().map(({ item }) => item.id);

        it('keeps the saved order until the sort is turned on', async () => {
            distribution();
            const component = await make();

            expect(names(component)).toEqual([
                'later',
                'none',
                'soon',
                'now',
                'past',
            ]);
        });

        it('orders items by next play, with unscheduled items last in saved order', async () => {
            distribution();
            const component = await make();

            component.toggleNextPlaySort();

            expect(component.sort_by_next_play()).toBe(true);
            expect(names(component)).toEqual([
                'now',
                'soon',
                'later',
                'none',
                'past',
            ]);
            component.toggleNextPlaySort();
            expect(names(component)[0]).toBe('later');
        });

        it('keeps the sort in the browser for the next session', async () => {
            distribution();
            const component = await make();

            component.toggleNextPlaySort();
            expect(localStorage.getItem(NEXT_PLAY_SORT_KEY)).toBe('true');
            component.toggleNextPlaySort();
            expect(localStorage.getItem(NEXT_PLAY_SORT_KEY)).toBe('false');
        });

        it('opens distribution playlists sorted when the sort was kept', async () => {
            localStorage.setItem(NEXT_PLAY_SORT_KEY, 'true');
            distribution();
            const component = await make();

            expect(component.sort_by_next_play()).toBe(true);
            expect(names(component)).toEqual([
                'now',
                'soon',
                'later',
                'none',
                'past',
            ]);
        });

        it('keeps the saved index of each row, so item actions use the saved item', async () => {
            distribution();
            const component = await make();
            component.toggleNextPlaySort();

            const [first] = component.distribution_rows();
            expect(first.index).toBe(3);
            component.toggleSelection(first.index);
            expect(component.selected_items()).toEqual([
                { item: first.item, index: 3 },
            ]);
        });

        it('does not save the sorted order', async () => {
            distribution();
            const component = await make();

            component.toggleNextPlaySort();
            component.distribution_rows();

            expect(reorder).not.toHaveBeenCalled();
        });

        it('shows the sort button on the left of the expand all button', async () => {
            distribution();
            const fixture = await render();
            const toolbar: HTMLElement = fixture.nativeElement.querySelector(
                '[role="list"] > div',
            );
            const [sort, expand] = Array.from(
                toolbar.querySelectorAll('button'),
            );

            expect(sort.textContent).toContain('Sort by next play');
            expect(sort.getAttribute('aria-pressed')).toBe('false');
            expect(expand.textContent).toMatch(/collapse all|expand all/i);

            sort.click();
            fixture.detectChanges();

            expect(sort.getAttribute('aria-pressed')).toBe('true');
            const rows = Array.from(
                fixture.nativeElement.querySelectorAll('[role="listitem"]'),
            ).map((row: any) =>
                row.querySelector('.truncate')?.textContent?.trim(),
            );
            expect(rows).toEqual(['now', 'soon', 'later', 'none', 'past']);
        });
    });
});
