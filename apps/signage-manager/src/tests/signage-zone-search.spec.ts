import { Dialog } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    OrganisationService,
    setCurrentUser,
    SettingsService,
    UploadsService,
} from '@placeos/common';
import { zones } from '@placeos/ts-client';
import { mockPage } from '@placeos/ts-client/compat';
import { SignageContextService } from '../app/signage-context.service';
import { signageZone } from '../app/signage-models';
import { SignageZoneService } from '../app/zones/signage-zone.service';

vi.mock('@placeos/ts-client', { spy: true });

describe('SignageZoneService zone search', () => {
    const flush = () => new Promise((resolve) => setTimeout(resolve));

    beforeEach(() => {
        vi.clearAllMocks();
        vi.useFakeTimers({ shouldAdvanceTime: true });
        setCurrentUser({
            id: 'user-1',
            email: 'a@b.c',
            sys_admin: true,
        } as any);
        (zones.query as any).mockResolvedValue(
            mockPage({ data: [], total: 0 }),
        );
        TestBed.configureTestingModule({
            providers: [
                { provide: UploadsService, useValue: {} },
                {
                    provide: SettingsService,
                    useValue: {
                        get: vi.fn(),
                        signal: (_name: string, default_value?: unknown) =>
                            signal(default_value),
                    },
                },
                {
                    provide: OrganisationService,
                    useValue: {
                        initialised: signal(true),
                        organisation: { id: 'org-1' },
                    },
                },
                { provide: Dialog, useValue: { open: vi.fn() } },
            ],
        });
    });

    afterEach(() => vi.useRealTimers());

    it('queries zones by search term under the selected zone', async () => {
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();
        (zones.query as any).mockResolvedValue(
            mockPage({
                data: [signageZone({ id: 'lobby', display_name: 'Lobby' })],
                total: 1,
            }),
        );

        service.selected_zone.set(signageZone({ id: 'parent-1' }));
        service.zone_search_term.set(' lobby ');
        await vi.advanceTimersByTimeAsync(500);
        TestBed.tick();
        await flush();

        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            parent_id: ['parent-1'],
            limit: 2500,
            include_children_count: true,
        });
        expect(service.filtered_zones().map((zone) => zone.id)).toEqual([
            'lobby',
        ]);
    });

    it('reports a failed zone load and loads it again on retry', async () => {
        vi.mocked(zones.query).mockRejectedValue(new Error('offline'));
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();
        expect(service.zones_error()).toBe(true);
        expect(service.all_zones()).toEqual([]);

        vi.mocked(zones.query).mockResolvedValue(
            mockPage({
                data: [signageZone({ id: 'z1', tags: ['signage'] })],
                total: 7,
                next: null,
            }),
        );
        service.reloadZones();
        TestBed.tick();
        await flush();

        expect(service.zones_error()).toBe(false);
        expect(service.all_zones().map(({ id }) => id)).toEqual(['z1']);
        // The header count reads the signage zone list, so it reloads too
        expect(service.signage_zone_count()).toBe(7);
    });

    it('counts signage zones from the server total', async () => {
        vi.mocked(zones.query).mockResolvedValue(
            mockPage({
                data: [signageZone({ id: 'z1', tags: ['signage'] })],
                total: 7,
                next: null,
            }),
        );
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();

        expect(service.signage_zone_count()).toBe(7);
        expect(zones.query).toHaveBeenCalledWith(
            expect.objectContaining({ tags: ['signage'] }),
            { signal: expect.any(AbortSignal) },
        );
    });

    // The tree loads from other lists, so it can look complete without it
    it('reports a failed signage zone count and loads it again on retry', async () => {
        let fail_count = true;
        vi.mocked(zones.query).mockImplementation(async (input) => {
            if (input?.tags?.includes('signage') && fail_count) {
                throw new Error('offline');
            }
            return mockPage({
                data: [signageZone({ id: 'z1', tags: ['signage'] })],
                total: 7,
            });
        });
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();

        expect(service.all_zones().map(({ id }) => id)).toEqual(['z1']);
        expect(service.signage_zone_count()).toBeNull();
        expect(service.zones_error()).toBe(true);

        fail_count = false;
        service.reloadZones();
        TestBed.tick();
        await flush();

        expect(service.signage_zone_count()).toBe(7);
        expect(service.zones_error()).toBe(false);
    });

    it('searches selectable zones beneath the selected zone', () => {
        const service = TestBed.inject(SignageZoneService);

        service.querySelectableZones(' lobby ', 'parent-1');

        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            parent_id: ['parent-1'],
            limit: 2500,
            include_children_count: true,
        });
    });

    it('searches all reachable zones with no selection in All groups', async () => {
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();
        (zones.query as any).mockResolvedValue(
            mockPage({
                data: [signageZone({ id: 'lobby', name: 'Lobby' })],
                total: 1,
            }),
        );
        service.zone_search_term.set(' lobby ');
        await vi.advanceTimersByTimeAsync(500);
        TestBed.tick();
        await flush();

        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            limit: 2500,
            include_children_count: true,
        });
        expect(service.filtered_zones().map(({ id }) => id)).toEqual(['lobby']);
    });

    it('searches descendants of the debounced selected group and reloads on group changes', async () => {
        const context = TestBed.inject(SignageContextService);
        const group_id = signal('group-1');
        Object.defineProperty(context, 'api_group_id_debounced', {
            value: { value: group_id },
        });
        const service = TestBed.inject(SignageZoneService);
        service.zone_search_term.set(' lobby ');
        await vi.advanceTimersByTimeAsync(500);
        TestBed.tick();
        await flush();

        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            group_id: 'group-1',
            descendants: true,
            limit: 2500,
            include_children_count: true,
        });

        group_id.set('group-2');
        TestBed.tick();
        await flush();
        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            group_id: 'group-2',
            descendants: true,
            limit: 2500,
            include_children_count: true,
        });
    });

    it('keeps selected-zone searches limited to direct children even with a group', () => {
        const service = TestBed.inject(SignageZoneService);
        service.querySelectableZones(' lobby ', 'parent-1', 'group-1');
        expect((zones.query as any).mock.calls.at(-1)[0]).toEqual({
            q: 'lobby',
            parent_id: ['parent-1'],
            limit: 2500,
            include_children_count: true,
        });
    });

    it('leaves failed searches empty and can search again', async () => {
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();
        (zones.query as any).mockRejectedValue(new Error('403'));
        service.zone_search_term.set('lobby');
        await vi.advanceTimersByTimeAsync(500);
        TestBed.tick();
        await flush();
        expect(service.filtered_zones()).toEqual([]);

        (zones.query as any).mockResolvedValue(
            mockPage({
                data: [signageZone({ id: 'hall', name: 'Hall' })],
                total: 1,
            }),
        );
        service.zone_search_term.set('hall');
        await vi.advanceTimersByTimeAsync(500);
        TestBed.tick();
        await flush();
        expect(service.filtered_zones().map(({ id }) => id)).toEqual(['hall']);
    });

    it('does not query on an empty search without a selection', () => {
        const service = TestBed.inject(SignageZoneService);
        expect(service.querySelectableZones('  ', '')).toBeNull();
        expect(zones.query).not.toHaveBeenCalled();
    });

    it('does not promote an updated child zone into the root zone list', async () => {
        vi.mocked(zones.query).mockImplementation(async (input) => {
            const root = !!input?.parent_id?.includes('root');
            return mockPage({
                data: root
                    ? [
                          signageZone({
                              id: 'org-1',
                              display_name: 'Organisation',
                          }),
                      ]
                    : [],
                total: root ? 1 : 0,
            });
        });
        const service = TestBed.inject(SignageZoneService);
        TestBed.tick();
        await flush();

        (service as any)._assignments.cache(
            signageZone({ id: 'level-1', display_name: 'Level 1' }),
        );

        expect(service.root_zones().map((zone) => zone.id)).toEqual(['org-1']);
    });
});
