import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MediaPreviewService } from '../../app/media/media-preview.service';
import { ContentReportComponent } from '../../app/report/content-report.component';
import { SignageInventoryService } from '../../app/signage-inventory.service';

describe('ContentReportComponent', () => {
    const flush = () => new Promise((resolve) => setTimeout(resolve));
    const load_report = vi.fn();
    const preview_media = vi.fn();
    const inventory_key = signal({ group_id: 'g-1', change: 1 });

    async function make(check?: string) {
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: SignageInventoryService,
                    useValue: {
                        inventory_key,
                        loadContentReport: load_report,
                    },
                },
                {
                    provide: MediaPreviewService,
                    useValue: { previewMedia: preview_media },
                },
            ],
        }).overrideComponent(ContentReportComponent, {
            set: { template: '' },
        });
        const fixture = TestBed.createComponent(ContentReportComponent);
        fixture.componentRef.setInput('check', check);
        const component = fixture.componentInstance;
        TestBed.tick();
        await flush();
        return component;
    }

    beforeEach(() => {
        vi.clearAllMocks();
        inventory_key.set({ group_id: 'g-1', change: 1 });
        load_report.mockResolvedValue({
            expired_media_unchecked: 0,
            never_played: [],
            awaiting_review: [{ id: 'p2', name: 'Launch', description: '' }],
            awaiting_approval: [{ id: 'p3', name: 'Menu', description: '' }],
            awaiting_review_unchecked: 0,
            checked_at: new Date(2026, 8, 20).valueOf(),
            empty_displays: [
                { id: 'd1', name: 'SIGNAGE 1', display_name: 'Lobby' },
            ],
            offline_displays: [{ id: 'd3', name: 'Hall' }],
            unassigned_playlists: [],
            expired_playlists: [],
            // Its last schedule ends before its own end date
            expiring_playlists: [
                {
                    id: 'p1',
                    name: 'Sale',
                    valid_until: new Date(2026, 8, 25).valueOf() / 1000,
                    schedules: [
                        { valid_until: new Date(2026, 8, 22).valueOf() / 1000 },
                    ],
                },
            ],
            expired_media: [
                {
                    media: { id: 'm1', name: 'Poster' },
                    playlists: [{ name: 'News' }, { name: 'Cafe' }],
                },
            ],
            conflicts: [
                {
                    display: { id: 'd2', name: 'Cafe' },
                    playlists: [
                        { id: 'a', name: 'Fire drill' },
                        { id: 'b', name: 'Launch' },
                    ],
                    starts_at: new Date(2026, 8, 28, 9, 30),
                    ends_at: new Date(2026, 8, 28, 10),
                },
            ],
        });
    });

    it('builds a section with rows for each kind of problem', async () => {
        const component = await make();
        const rows = Object.fromEntries(
            component
                .sections()
                .map((section) => [
                    section.id,
                    section.rows.map(
                        ({ label, detail }) => `${label} | ${detail}`,
                    ),
                ]),
        );

        expect(rows).toEqual({
            conflicts: ['Fire drill · Launch | Cafe · Mon 28 Sep, 09:30'],
            'empty-displays': ['Lobby | '],
            'offline-displays': ['Hall | Offline · Never seen'],
            'unassigned-playlists': [],
            'expired-playlists': [],
            'expiring-playlists': ['Sale | 22 Sep 2026'],
            'never-played': [],
            'awaiting-review': ['Launch | ', 'Menu | '],
            'expired-media': ['Poster | News, Cafe'],
        });
    });

    it('links displays and playlists, and previews media', async () => {
        const component = await make();
        const sections = Object.fromEntries(
            component.sections().map((section) => [section.id, section]),
        );
        const conflicts = sections['conflicts'];
        const empty_displays = sections['empty-displays'];
        const expired_media = sections['expired-media'];

        expect(conflicts.rows[0].route).toEqual(['/displays', 'd2']);
        expect(empty_displays.rows[0].route).toEqual(['/displays', 'd1']);
        component.preview(expired_media.rows[0].media);
        expect(preview_media).toHaveBeenCalledWith({
            id: 'm1',
            name: 'Poster',
        });
    });

    it('lists requested reviews before playlists with no request', async () => {
        const component = await make();
        const section = component
            .sections()
            .find(({ id }) => id === 'awaiting-review');

        expect(section?.rows.map(({ key, status }) => [key, status])).toEqual([
            ['p2', 'awaiting_review'],
            ['p3', 'awaiting_approval'],
        ]);
    });

    it('loads again when the group changes', async () => {
        await make();
        inventory_key.set({ group_id: 'g-2', change: 1 });
        TestBed.tick();
        await flush();

        expect(load_report).toHaveBeenCalledTimes(2);
    });

    it('warns when some expired media was not checked', async () => {
        load_report.mockResolvedValue({
            ...(await load_report()),
            expired_media: [],
            expired_media_unchecked: 3,
        });
        const component = await make();
        const expired_media = component
            .sections()
            .find(({ id }) => id === 'expired-media');

        expect(expired_media?.note).toBe(
            'The report did not check 3 more expired media items.',
        );
    });

    it('opens the first check that needs attention, or the picked one', async () => {
        const component = await make();
        expect(component.chosen_section()).toBeUndefined();
        expect(component.active_section()?.id).toBe('conflicts');

        TestBed.resetTestingModule();
        load_report.mockResolvedValue({
            ...(await load_report()),
            conflicts: [],
        });
        const without_conflicts = await make();
        expect(without_conflicts.active_section()?.id).toBe('empty-displays');

        TestBed.resetTestingModule();
        const picked = await make('expired-media');
        expect(picked.active_section()?.id).toBe('expired-media');
    });

    it('marks a check with no rows as clear only when it checked everything', async () => {
        load_report.mockResolvedValue({
            ...(await load_report()),
            expired_media: [],
            expired_media_unchecked: 3,
        });
        const component = await make();
        const states = Object.fromEntries(
            component.sections().map(({ id, state }) => [id, state]),
        );

        expect(states['conflicts']).toBe('attention');
        expect(states['never-played']).toBe('clear');
        expect(states['expired-media']).toBe('unchecked');
    });

    it('shows 50 rows until the user asks for all of them', async () => {
        load_report.mockResolvedValue({
            ...(await load_report()),
            empty_displays: Array.from({ length: 60 }, (_, index) => ({
                id: `d${index}`,
                name: `Display ${index}`,
            })),
        });
        const component = await make('empty-displays');

        expect(component.visible_rows()).toHaveLength(50);
        component.show_all.set(true);
        expect(component.visible_rows()).toHaveLength(60);
    });
});
