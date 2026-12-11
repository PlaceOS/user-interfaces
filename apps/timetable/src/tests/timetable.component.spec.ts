import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { OrganisationService, SettingsService, Space } from '@placeos/common';
import { type FakeSession, startFakePlaceClient } from '@placeos/common/tests';
import { SpacesService } from '@placeos/events';
import { MockProvider } from 'ng-mocks';
import { BehaviorSubject } from 'rxjs';

import { AppTimetableComponent } from '../app/timetable.component';

vi.mock('@placeos/ts-client', { spy: true });

describe('AppTimetableComponent', () => {
    let spectator: SpectatorRouting<AppTimetableComponent>;
    /** Values returned by `SettingsService.get` */
    let settings: Record<string, unknown> = {};
    let space_list: Space[] = [];
    const time_format = signal<'h:mm a' | 'HH:mm'>('h:mm a');
    /** Value of `SpacesService.initialised` */
    const spaces_ready = signal(true);
    /** Login session that sets the result of `isOnline` */
    let place: FakeSession;
    const createComponent = createRoutingFactory({
        component: AppTimetableComponent,
        detectChanges: false,
        providers: [
            MockProvider(SettingsService, {
                get: <T>(key: string) => settings[key] as T,
                initialised: new BehaviorSubject(true),
                time_format_signal: time_format,
            }),
            MockProvider(OrganisationService, {
                active_building: signal(null),
                waitUntilInitialised: vi.fn().mockResolvedValue(undefined),
            }),
            MockProvider(SpacesService, {
                initialised: spaces_ready,
                find: (id: string) => space_list.find((_) => _.id === id),
                filter: (predicate: (_: Space) => boolean) =>
                    space_list.filter(predicate),
            }),
        ],
    });

    /** Create the component with the query params and wait for `ngOnInit` */
    async function init(query: Record<string, string> = {}) {
        const on_init = vi.spyOn(AppTimetableComponent.prototype, 'ngOnInit');
        spectator = createComponent({ queryParams: query });
        // Runs `ngOnInit` and the `toObservable` effect for `SpacesService`
        TestBed.tick();
        const calls = on_init.mock.results.map(({ value }) => value);
        on_init.mockRestore();
        expect(calls).toHaveLength(1);
        await calls[0];
        return spectator.component;
    }

    beforeEach(() => {
        settings = {};
        space_list = [];
        time_format.set('h:mm a');
        spaces_ready.set(true);
        place = startFakePlaceClient();
        place.signIn();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        document.body.classList.remove('eink');
    });

    describe('query parameters', () => {
        it('should list sys_ids in order, then bookable zone spaces by name', async () => {
            const space = (id: string, name: string, data = {}) =>
                new Space({ id, name, bookable: true, zones: ['z1'], ...data });
            space_list = [
                // Sorted by display name before name
                space('alpha', 'Alpha'),
                space('zulu', 'Zulu', { display_name: 'Aardvark' }),
                space('closed', 'Closed', { bookable: false }),
                space('other', 'Other', { zones: ['z2'] }),
                space('listed', 'Listed'),
            ];

            const component = await init({
                sys_ids: 'listed, unknown ,other,',
                zone_ids: 'z1',
            });

            expect(component.columns().map(({ id }) => id)).toEqual([
                'listed',
                'other',
                'zulu',
                'alpha',
                'unknown',
            ]);
            expect(component.missing_ids()).toEqual(['unknown']);
        });

        it('should wait for spaces to load before reading the query', async () => {
            spaces_ready.set(false);
            space_list = [new Space({ id: 'a' })];
            let done = false;
            const loaded = init({ sys_ids: 'a' }).then(() => (done = true));
            await new Promise((resolve) => setTimeout(resolve));

            expect(done).toBe(false);
            expect(spectator.component.columns()).toEqual([]);

            spaces_ready.set(true);
            TestBed.tick();
            await loaded;
            expect(spectator.component.columns().map(({ id }) => id)).toEqual([
                'a',
            ]);
        });

        it('should show the new spaces from the first page when the query changes', async () => {
            settings = { 'app.page_interval': 20 };
            space_list = ['a', 'b', 'c'].map((id) => new Space({ id }));
            const component = await init({ sys_ids: 'a,b' });
            // Room for one column
            component.grid_width.set(400);
            component.goToPage(1);

            spectator.setRouteQueryParam('sys_ids', 'c,a');

            expect(component.columns().map(({ id }) => id)).toEqual(['c', 'a']);
            expect(component.current_page()).toBe(0);
        });

        it.each([
            [{}, {}, { eink: false, page_interval: 20 }],
            [
                { 'app.page_interval': -5 },
                {},
                { eink: false, page_interval: 0 },
            ],
            [
                { 'app.page_interval': 'x' },
                {},
                { eink: false, page_interval: 0 },
            ],
            [{ 'app.eink_mode': true }, {}, { eink: true, page_interval: 60 }],
            [
                { 'app.eink_mode': true, 'app.page_interval': 0 },
                {},
                { eink: true, page_interval: 0 },
            ],
            [
                { 'app.eink_mode': true, 'app.page_interval': 90 },
                { eink: 'false' },
                { eink: false, page_interval: 90 },
            ],
            [
                { 'app.page_interval': 30 },
                { eink: 'true' },
                { eink: true, page_interval: 60 },
            ],
        ])(
            'should read e-ink mode and page interval from %o and query %o',
            async (values, query, expected) => {
                settings = values;
                const component = await init(query);

                expect({
                    eink: component.eink(),
                    page_interval: component.page_interval(),
                }).toEqual(expected);
            },
        );

        it.each([
            [undefined, undefined, 0, 24],
            [8.7, 18, 8, 10],
            [25, 3, 23, 1],
            [-4, 30, 0, 24],
            [10, 6, 10, 1],
        ])(
            'should limit hours from block_start %s and block_end %s',
            async (block_start, block_end, offset, length) => {
                settings = {
                    'app.block_start': block_start,
                    'app.block_end': block_end,
                };
                const component = await init();

                expect(component.offset()).toBe(offset);
                expect(component.length()).toBe(length);
                expect(component.hours()).toEqual(
                    Array.from({ length }, (_, i) => offset + i),
                );
            },
        );
    });

    describe('timers', () => {
        const start = new Date(2026, 0, 1, 10, 0, 30);
        // jsdom has no `scrollBy`
        const scroll = vi.fn();
        const original_scroll = Element.prototype.scrollBy;

        beforeAll(() => (Element.prototype.scrollBy = scroll));
        afterAll(() => (Element.prototype.scrollBy = original_scroll));

        beforeEach(() => {
            scroll.mockClear();
            vi.useFakeTimers({ now: start });
        });

        it('should scroll to the current time after load and after user input stops', async () => {
            const component = await init();

            vi.advanceTimersByTime(500);
            expect(scroll).toHaveBeenCalledTimes(1);

            component.onInteraction();
            vi.advanceTimersByTime(2 * 60 * 1000 - 1);
            expect(scroll).toHaveBeenCalledTimes(1);
            vi.advanceTimersByTime(1);
            expect(scroll).toHaveBeenCalledTimes(2);
            expect(scroll).toHaveBeenLastCalledWith(
                expect.objectContaining({ behavior: 'smooth' }),
            );
        });

        it('should keep the current-time line in the upper part of the grid while idle', async () => {
            await init();
            const grid = spectator.query<HTMLElement>('.overflow-auto');
            const line = spectator.query('[now]');
            /** Place the grid top at 100px and the line at `top` */
            const layout = (top: number) => {
                vi.spyOn(grid, 'getBoundingClientRect').mockReturnValue(
                    new DOMRect(0, 100, 0, 0),
                );
                vi.spyOn(line, 'getBoundingClientRect').mockReturnValue(
                    new DOMRect(0, top, 0, 0),
                );
            };
            Object.defineProperty(grid, 'clientHeight', { value: 600 });

            // Line half way down the grid
            layout(400);
            vi.advanceTimersByTime(500);
            expect(scroll).not.toHaveBeenCalled();

            // Line near the top. Checked again after 5 minutes idle
            layout(160);
            vi.advanceTimersByTime(5 * 60 * 1000 - 1);
            expect(scroll).not.toHaveBeenCalled();
            vi.advanceTimersByTime(1);
            expect(scroll).toHaveBeenCalledWith({
                top: 60 - 600 / 3,
                behavior: 'smooth',
            });

            // Line near the bottom
            layout(500);
            vi.advanceTimersByTime(5 * 60 * 1000);
            expect(scroll).toHaveBeenLastCalledWith({
                top: 400 - 600 / 3,
                behavior: 'smooth',
            });
        });

        it('should record when the connection drops and clear it on reconnect', async () => {
            const component = await init();
            place.signOut();

            vi.advanceTimersByTime(2000);
            const offline_at = start.valueOf() + 2000;
            expect(component.offline_since()).toBe(offline_at);

            vi.advanceTimersByTime(2000);
            expect(component.offline_since()).toBe(offline_at);
            spectator.detectChanges();
            expect('[offline]').toContainText('Offline since 10:00 AM');

            place.signIn();
            vi.advanceTimersByTime(2000);
            expect(component.offline_since()).toBe(0);
            spectator.detectChanges();
            expect('[offline]').not.toExist();
        });

        it('should change page after the interval and wait after user input', async () => {
            settings = { 'app.page_interval': 20 };
            space_list = [new Space({ id: 'a' }), new Space({ id: 'b' })];
            const component = await init({ sys_ids: 'a,b' });
            // Room for one column
            component.grid_width.set(400);

            vi.advanceTimersByTime(18_000);
            expect(component.current_page()).toBe(0);
            vi.advanceTimersByTime(2000);
            expect(component.current_page()).toBe(1);

            vi.advanceTimersByTime(10_000);
            component.onInteraction();
            vi.advanceTimersByTime(18_000);
            expect(component.current_page()).toBe(1);
            vi.advanceTimersByTime(2000);
            expect(component.current_page()).toBe(0);
        });

        it('should change page on e-ink panels at each interval of 60 s', async () => {
            // Ticks land a little after the minute, as on a real panel
            vi.setSystemTime(new Date(2026, 0, 1, 10, 0, 30, 500));
            settings = { 'app.page_interval': 60 };
            space_list = [new Space({ id: 'a' }), new Space({ id: 'b' })];
            const component = await init({ eink: 'true', sys_ids: 'a,b' });
            component.grid_width.set(400);

            // First change at 10:02, as the clock shows 10:01 at 30 s
            vi.advanceTimersByTime(90_000);
            expect(component.current_page()).toBe(1);
            vi.advanceTimersByTime(60_000);
            expect(component.current_page()).toBe(0);
        });

        it('should not change page at night', async () => {
            settings = {
                'app.page_interval': 20,
                'app.night_mode': true,
                'app.block_start': 12,
                'app.block_end': 18,
            };
            space_list = [new Space({ id: 'a' }), new Space({ id: 'b' })];
            const component = await init({ sys_ids: 'a,b' });
            component.grid_width.set(400);

            vi.advanceTimersByTime(60_000);
            expect(component.night()).toBe(true);
            expect(component.current_page()).toBe(0);
        });

        it('should update e-ink panels once per minute', async () => {
            const component = await init({ eink: 'true' });
            spectator.detectChanges();
            expect(document.body.classList).toContain('eink');

            // E-ink panels cannot animate a smooth scroll
            vi.advanceTimersByTime(500);
            expect(scroll).toHaveBeenCalledWith(
                expect.objectContaining({ behavior: 'instant' }),
            );

            vi.advanceTimersByTime(1500);
            expect(component.date()).toBe(new Date(2026, 0, 1, 10).valueOf());
        });
    });

    describe('template', () => {
        it('should label hours in the configured clock format', async () => {
            settings = { 'app.block_start': 8, 'app.block_end': 14 };
            await init();
            spectator.detectChanges();
            const labels = () =>
                spectator
                    .queryAll('[hour] [text]')
                    .map((_) => _.textContent.replace(/\s+/g, ' ').trim());

            // The first hour has no label, as it sits on the top edge
            expect(labels()).toEqual([
                '',
                '9 AM',
                '10 AM',
                '11 AM',
                '12 PM',
                '1 PM',
            ]);

            time_format.set('HH:mm');
            spectator.detectChanges();
            expect(labels()).toEqual([
                '',
                '09:00',
                '10:00',
                '11:00',
                '12:00',
                '13:00',
            ]);
        });

        it('should show the current-time line only inside the displayed hours', async () => {
            settings = { 'app.block_start': 8, 'app.block_end': 14 };
            const component = await init();
            const lineAt = (hour: number, minute = 0) => {
                component.date.set(
                    new Date(2026, 0, 1, hour, minute).valueOf(),
                );
                spectator.detectChanges();
                return spectator.query<HTMLElement>('[now]')?.style.top ?? null;
            };

            expect(lineAt(11)).toBe('50%');
            expect(lineAt(9, 30)).toBe('25%');
            expect(lineAt(7)).toBeNull();
            expect(lineAt(15)).toBeNull();
        });

        it('should show page dots that change the page', async () => {
            settings = { 'app.page_interval': 20 };
            const component = await init({ sys_ids: 'a,b' });
            spectator.detectChanges();
            // Paging waits for the grid width
            expect('[pages]').not.toExist();

            component.grid_width.set(400);
            spectator.detectChanges();
            const dots = spectator.queryAll('[pages] button');
            expect(dots).toHaveLength(2);
            expect(dots[0]).toHaveClass('bg-base-content');

            spectator.click(dots[1]);
            expect(component.current_page()).toBe(1);
            expect('[missing] .font-mono').toHaveExactTrimmedText('b');
            expect(dots[1]).toHaveClass('bg-base-content');
            expect(dots[0]).not.toHaveClass('bg-base-content');
        });

        it('should show a placeholder for unknown spaces and for no spaces', async () => {
            await init({ sys_ids: 'unknown-id' });
            spectator.detectChanges();
            expect('[missing]').toContainText('Space not found');
            expect('[missing]').toContainText('unknown-id');

            spectator.component.missing_ids.set([]);
            spectator.detectChanges();
            expect('[missing]').not.toExist();
            expect(spectator.element).toContainText(
                'No spaces have been selected',
            );
        });
    });

    it('should split columns into pages that fit the grid', () => {
        spectator = createComponent();
        const { component } = spectator;
        component.spaces.set(
            ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }) as Space),
        );
        component.missing_ids.set(['unknown']);
        component.page_interval.set(20);
        // Room for four 320px columns after the 64px hour column
        component.grid_width.set(64 + 4 * 320 + 10);

        expect(component.page_count()).toBe(2);
        component.page.set(1);
        expect(component.visible_columns().map(({ id }) => id)).toEqual([
            'e',
            'unknown',
        ]);
        expect(component.page_padding().length).toBe(2);

        component.page_interval.set(0);
        expect(component.visible_columns().length).toBe(6);

        // The page wraps when columns are removed
        component.page_interval.set(20);
        component.spaces.set([{ id: 'a' } as Space]);
        expect(component.page_count()).toBe(1);
        expect(component.current_page()).toBe(0);
        expect(component.visible_columns().map(({ id }) => id)).toEqual([
            'a',
            'unknown',
        ]);

        // A grid narrower than one column still shows one column
        component.grid_width.set(200);
        expect(component.page_size()).toBe(1);
    });

    it('should page by the measured grid width and stop measuring on destroy', async () => {
        let resize: () => void = () => undefined;
        const observe = vi.fn();
        const disconnect = vi.fn();
        vi.stubGlobal(
            'ResizeObserver',
            class {
                constructor(callback: () => void) {
                    resize = callback;
                }
                observe = observe;
                disconnect = disconnect;
            },
        );
        settings = { 'app.page_interval': 20 };
        const component = await init({ sys_ids: 'a,b' });
        spectator.detectChanges();
        const grid = spectator.query<HTMLElement>('.overflow-auto');
        expect(observe).toHaveBeenCalledWith(grid);

        Object.defineProperty(grid, 'clientWidth', { value: 400 });
        resize();
        expect(component.grid_width()).toBe(400);
        expect(component.page_count()).toBe(2);

        spectator.fixture.destroy();
        expect(disconnect).toHaveBeenCalled();
    });

    it('should cover the grid outside the displayed hours in night mode', () => {
        spectator = createComponent();
        const { component } = spectator;
        component.offset.set(8);
        component.length.set(10);
        const nightAt = (hour: number) => {
            component.date.set(new Date(2026, 0, 1, hour).valueOf());
            return component.night();
        };

        expect(nightAt(20)).toBe(false);
        component.night_mode.set(true);
        expect([7, 8, 17, 18].map(nightAt)).toEqual([true, false, false, true]);

        nightAt(7);
        spectator.detectChanges();
        expect('[night]').toContainText('7:00 AM');
        nightAt(8);
        spectator.detectChanges();
        expect('[night]').not.toExist();
    });

    it('should move the UI and night clock over time unless e-ink', () => {
        spectator = createComponent();
        const { component } = spectator;
        /** Matches `SHIFT_INTERVAL` */
        const step = 10 * 60 * 1000;
        component.date.set(step);
        expect(component.pixel_shift()).toBeNull();

        component.burn_in_protection.set(true);
        expect(component.pixel_shift()).toBe('translate(2px, 0px)');
        expect(component.night_position()).toEqual({ left: 57, top: 73 });
        component.date.set(2 * step);
        expect(component.pixel_shift()).toBe('translate(2px, 2px)');
        expect(component.night_position()).toEqual({ left: 33, top: 65 });
        // The pattern repeats after nine steps
        component.date.set(10 * step);
        expect(component.pixel_shift()).toBe('translate(2px, 0px)');

        // The night clock stays on screen
        for (let i = 0; i < 61; i++) {
            component.date.set(i * step);
            const { left, top } = component.night_position();
            expect([left, top].every((_) => _ >= 20 && _ <= 80)).toBe(true);
        }

        component.eink.set(true);
        expect(component.pixel_shift()).toBeNull();
        expect(component.night_position()).toEqual({ left: 50, top: 50 });
    });
});
