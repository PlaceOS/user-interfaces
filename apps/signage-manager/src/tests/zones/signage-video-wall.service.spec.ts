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
import { mockPage, mockReply } from '@placeos/ts-client/compat';
import { SignageContextService } from '../../app/signage-context.service';
import { signageZone } from '../../app/signage-models';
import { SignageVideoWallService } from '../../app/zones/signage-video-wall.service';

vi.mock('@placeos/ts-client', { spy: true });

describe('SignageVideoWallService', () => {
    const wall = signageZone({
        id: 'wall',
        display_name: 'Foyer &amp; lobby',
        sign_layout: '11',
    });

    beforeEach(() => {
        vi.clearAllMocks();
        setCurrentUser({
            id: 'user-1',
            email: 'a@b.c',
            sys_admin: true,
        } as any);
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

    it('loads each wall once, by its id, and retries a failed load', async () => {
        vi.mocked(zones.show).mockImplementation(async ({ id }) =>
            id === 'wall'
                ? mockReply(wall)
                : { ok: false, error: { kind: 'http', status: 404 } as never },
        );
        const service = TestBed.inject(SignageVideoWallService);

        service.load(['wall', 'wall', null, 'missing']);
        service.load(['wall']);

        await vi.waitFor(() => expect(service.wall('wall')?.id).toBe('wall'));
        expect(zones.show).toHaveBeenCalledTimes(2);
        expect(service.wall('wall')?.display_name).toBe('Foyer & lobby');
        // Once the failed load settles, the next load asks again
        await vi.waitFor(() => {
            service.load(['wall', 'missing']);
            expect(zones.show).toHaveBeenCalledTimes(3);
        });
        expect(zones.show).toHaveBeenLastCalledWith({ id: 'missing' });
        expect(service.wall('missing')).toBeUndefined();
        expect(service.wall(null)).toBeUndefined();
    });

    it('searches the video walls of the selected group and keeps them', async () => {
        vi.mocked(zones.query).mockResolvedValue(
            mockPage({ data: [wall], total: 1 }),
        );
        const context = TestBed.inject(SignageContextService);
        vi.spyOn(context, 'canQueryLists').mockReturnValue(true);
        vi.spyOn(context, 'api_group_id').mockReturnValue('group-1');
        const service = TestBed.inject(SignageVideoWallService);

        const page = await service.query(' foyer ');

        expect(zones.query).toHaveBeenCalledWith(
            {
                video_wall: true,
                limit: 100,
                q: 'foyer',
                descendants: true,
                group_id: 'group-1',
            },
            {},
        );
        expect(page?.data.map(({ id }) => id)).toEqual(['wall']);
        expect(service.wall('wall')?.display_name).toBe('Foyer & lobby');
        service.load(['wall']);
        expect(zones.show).not.toHaveBeenCalled();
    });

    it('does not search when the lists cannot be queried', () => {
        const context = TestBed.inject(SignageContextService);
        vi.spyOn(context, 'canQueryLists').mockReturnValue(false);
        const service = TestBed.inject(SignageVideoWallService);

        expect(service.query('')).toBeNull();
        expect(zones.query).not.toHaveBeenCalled();
    });
});
