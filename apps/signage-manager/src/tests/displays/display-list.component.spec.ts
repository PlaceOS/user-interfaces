import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DisplayListComponent } from '../../app/displays/display-list.component';
import { signageDisplay } from '../../app/displays/signage-display';
import { SignageDisplayService } from '../../app/displays/signage-display.service';
import { SignageVideoWallService } from '../../app/zones/signage-video-wall.service';

describe('DisplayListComponent', () => {
    const display_search_term = signal('');
    const filtered_displays = signal<unknown[]>([]);
    const selected_display = signal<unknown>(null);
    const displays_has_more = signal(false);
    const displays_loading = signal(false);
    const displays_error = signal(false);
    const load_more = vi.fn();
    const retry_displays = vi.fn();
    const refresh_displays = vi.fn();
    const display_stub = {
        display_search_term,
        filtered_displays,
        selected_display,
        displays_has_more,
        displays_loading,
        displays_error,
        loadMoreDisplays: load_more,
        retryDisplays: retry_displays,
        refreshDisplays: refresh_displays,
    };

    function makeFixture() {
        TestBed.configureTestingModule({
            providers: [
                provideRouter([]),
                { provide: SignageDisplayService, useValue: display_stub },
            ],
        });
        return TestBed.createComponent(DisplayListComponent);
    }

    function make() {
        return makeFixture().componentInstance;
    }

    afterEach(() => vi.useRealTimers());

    beforeEach(() => {
        load_more.mockReset();
        retry_displays.mockReset();
        refresh_displays.mockReset();
        displays_error.set(false);
        display_search_term.set('');
        filtered_displays.set([]);
        selected_display.set(null);
        displays_has_more.set(false);
        displays_loading.set(false);
    });

    it('shows a video wall display as its place in the wall', () => {
        TestBed.overrideProvider(SignageVideoWallService, {
            useValue: {
                load: vi.fn(),
                wall: (id: string) =>
                    id === 'wall-1'
                        ? { id, name: 'Foyer', sign_layout: '111\n111' }
                        : undefined,
            },
        });
        filtered_displays.set([
            signageDisplay({
                id: 'd1',
                name: 'Left',
                sign_sync_zone_id: 'wall-1',
                sign_sync_index: 2,
            }),
            signageDisplay({ id: 'd2', name: 'Lobby' }),
        ]);
        const fixture = makeFixture();
        fixture.detectChanges();
        const [wall, lobby] = fixture.nativeElement.querySelectorAll(
            '[id^="display-status-"]',
        ) as NodeListOf<HTMLElement>;
        const cells = [...wall.querySelectorAll('[cell]')];

        expect(
            fixture.nativeElement.querySelectorAll('video-wall-layout').length,
        ).toBe(1);
        expect(wall.querySelector('icon')).toBeNull();
        expect(cells.findIndex((cell) => cell.hasAttribute('highlight'))).toBe(
            2,
        );
        expect(wall.getAttribute('aria-label')).toContain('Foyer');
        expect(lobby.querySelector('icon')?.textContent).toContain('tv');
    });

    it('reports a display offline when its player has not checked in recently', () => {
        const component = make();
        const now_s = Date.now() / 1000;
        expect(component.isOnline({ signage_last_seen: now_s - 60 })).toBe(
            true,
        );
        expect(component.isOnline({ signage_last_seen: now_s - 10 * 60 })).toBe(
            false,
        );
        expect(component.statusLabel({})).toBe(
            'SIGNAGE_MANAGER.DISPLAY_STATUS_NEVER_SEEN',
        );
        expect(
            component.statusLabel({ signage_last_seen: now_s - 10 * 60 }),
        ).toBe('SIGNAGE_MANAGER.DISPLAY_STATUS_OFFLINE');
    });

    // PlaceSystem sets a missing last check-in to now, so displays are built
    // from the raw API data to keep it
    it('shows a display from the API that never checked in as never seen', () => {
        const component = make();
        const display = signageDisplay({ id: 'd1', name: 'A &amp; B' });

        expect(display.name).toBe('A & B');
        expect(component.isOnline(display)).toBe(false);
        expect(component.statusLabel(display)).toBe(
            'SIGNAGE_MANAGER.DISPLAY_STATUS_NEVER_SEEN',
        );
        expect(
            signageDisplay({ signage_last_seen: 1234 }).signage_last_seen,
        ).toBe(1234);
    });

    it('shows the date of a last check-in before today', () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date(2026, 8, 30, 10, 0));
        const component = make();
        const at = (hours: number, day = 30) =>
            new Date(2026, 8, day, hours, 36).getTime() / 1000;

        expect(component.lastSeen({ signage_last_seen: at(21, 29) })).toBe(
            '9/29/26, 9:36\u202fPM',
        );
        expect(component.lastSeen({ signage_last_seen: at(7) })).toBe(
            '7:36\u202fAM',
        );
    });

    it('shows a check-in within the last hour as time ago', () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date(2026, 8, 30, 10, 0));
        const component = make();
        const seen_at = new Date(2026, 8, 30, 9, 36).getTime() / 1000;

        expect(component.lastSeen({ signage_last_seen: seen_at })).toBe(
            '24 min',
        );
    });

    it('loads the check-in times again every two minutes', () => {
        vi.useFakeTimers();
        make();

        vi.advanceTimersByTime(2 * 60 * 1000);

        expect(refresh_displays).toHaveBeenCalledTimes(1);
    });

    it('requests the next page when the sentinel triggers a load', () => {
        const component = make();
        component.loadMore();
        expect(load_more).toHaveBeenCalledTimes(1);
    });

    it.each([
        ['no displays loaded', []],
        ['some displays loaded', [{ id: 'd1', name: 'Lobby' }]],
    ])(
        'offers a retry in place of the list end when a page fails with %s',
        (_, items) => {
            filtered_displays.set(items);
            displays_error.set(true);
            make();
            const fixture = TestBed.createComponent(DisplayListComponent);
            fixture.detectChanges();
            const element: HTMLElement = fixture.nativeElement;

            expect(element.querySelector('load-error')).not.toBeNull();
            expect(element.textContent).not.toContain('No displays');
            expect(element.textContent).not.toContain('End of list');

            element
                .querySelector<HTMLButtonElement>('load-error button')!
                .click();
            expect(retry_displays).toHaveBeenCalledTimes(1);
        },
    );
});
