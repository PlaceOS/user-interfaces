import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
    OrganisationService,
    setCurrentUser,
    SettingsService,
    StaffUser,
    UploadsService,
    user_groups_loaded,
} from '@placeos/common';
import {
    groups as groups_v7,
    type GroupsCurrentGroup,
    playlist,
    playlist_media,
    signage_plugins,
    signage_templates,
    systems,
    zones,
} from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import { from } from 'rxjs';

import { Dialog } from '@angular/cdk/dialog';
import { httpFailure } from '@placeos/common/tests';
import { SignageMediaService } from '../app/media/signage-media.service';
import { SignagePlaylistService } from '../app/playlists/signage-playlist.service';
import { SignageContextService } from '../app/signage-context.service';
import { SignagePluginService } from '../app/signage-plugin.service';
import { signageGroup } from './signage-test-models';

vi.mock('@placeos/ts-client', { spy: true });

const STORAGE_KEY = 'PlaceOS.SIGNAGE:selected-group:v1';
const READ = 1 << 0;
const UPDATE = 1 << 2;
const MANAGE = 1 << 6;
const SHARE = 1 << 7;
const EMPTY_PAGE = mockPage({ data: [], total: 0 });

function groupWithId(id: string) {
    return signageGroup({ id, name: id, subsystems: ['signage'] });
}

function membership(
    id: string,
    permissions = READ | UPDATE,
): GroupsCurrentGroup {
    return { group: groupWithId(id), permissions };
}

function signIn(groups: string[] = []) {
    setCurrentUser(
        new StaffUser({ id: 'user-1', email: 'user@place.tech', groups }),
    );
}

/** Group ID of every media list query, `''` for an org-wide query */
function mediaQueryGroups() {
    return vi
        .mocked(playlist_media.query)
        .mock.calls.map(([options]) => options?.group_id || '');
}

/** Covers the selected group context: selection, permissions and flags. */
describe('SignageContextService group context', () => {
    const dialog = { open: vi.fn() };

    /** Run effects and timers past the 300 ms group debounce */
    async function settle() {
        for (let i = 0; i < 5; i++) {
            TestBed.tick();
            await vi.advanceTimersByTimeAsync(100);
        }
    }

    beforeEach(() => {
        vi.clearAllMocks();
        vi.useFakeTimers({ shouldAdvanceTime: true });
        localStorage.clear();
        signIn();
        user_groups_loaded.set(true);
        vi.mocked(groups_v7.current).mockResolvedValue(
            mockReply([membership('g1'), membership('g2')]),
        );
        vi.mocked(groups_v7.features).mockResolvedValue(mockReply({}));
        for (const list of [
            playlist_media.query,
            playlist.query,
            signage_templates.query,
            signage_plugins.query,
            systems.query,
            zones.query,
            groups_v7.query,
        ]) {
            vi.mocked(list).mockResolvedValue(EMPTY_PAGE as never);
        }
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
                { provide: Dialog, useValue: dialog },
            ],
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        TestBed.resetTestingModule();
    });

    describe('switching groups', () => {
        it('does not query lists org-wide before a member has a group', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            TestBed.inject(SignageMediaService);

            await settle();

            expect(mediaQueryGroups()).toEqual(['g1']);
        });

        // An admin can query org-wide at once, so without the wait the
        // lists load for "All groups" first and then for the saved group
        it('loads the lists of an admin once, for the saved group', async () => {
            signIn(['placeos_admin']);
            vi.mocked(groups_v7.query).mockResolvedValue(
                mockPage({ data: [groupWithId('g1')], total: 1 }) as never,
            );
            localStorage.setItem(STORAGE_KEY, 'g1');
            TestBed.inject(SignageMediaService);

            await settle();

            expect(mediaQueryGroups()).toEqual(['g1']);
        });

        it('sends one set of list queries, all for the new group', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            TestBed.inject(SignageMediaService);
            TestBed.inject(SignagePlaylistService);
            await settle();
            vi.mocked(playlist_media.query).mockClear();
            vi.mocked(playlist.query).mockClear();

            service.setSelectedGroup('g2');
            await settle();

            expect(mediaQueryGroups()).toEqual(['g2']);
            expect(playlist.query).toHaveBeenCalledTimes(1);
        });

        it('offers expanded tag actions from a read-only group when media may be writable', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.current).mockResolvedValue(
                mockReply([
                    membership('g1', READ),
                    {
                        group: signageGroup({
                            id: 'g2',
                            name: 'Child',
                            parent_id: 'g1',
                            subsystems: ['signage'],
                        }),
                        permissions: READ | UPDATE,
                    } as GroupsCurrentGroup,
                ]),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.can_update_media_tags()).toBe(false);

            service.setIncludeChildData(true);

            expect(service.can_update_media_tags()).toBe(true);
            expect(service.can_delete_tagged_media()).toBe(false);
        });
    });

    describe('startup', () => {
        it('applies the saved group at once, and debounces a switch', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            /** Run effects and pending promises, without the debounce */
            const flush = async () => {
                for (let i = 0; i < 5; i++) {
                    TestBed.tick();
                    await vi.advanceTimersByTimeAsync(0);
                }
            };

            await flush();
            expect(service.api_group_id_debounced.value()).toBe('g1');

            service.setSelectedGroup('g2');
            await flush();
            expect(service.api_group_id_debounced.value()).toBe('g1');

            await settle();
            expect(service.api_group_id_debounced.value()).toBe('g2');
        });

        it('keeps the saved group until the live user has loaded', async () => {
            localStorage.setItem(STORAGE_KEY, 'a');
            // The cached user is shown first and misses the admin role
            user_groups_loaded.set(false);
            vi.mocked(groups_v7.current).mockResolvedValue(mockReply([]));
            vi.mocked(groups_v7.query).mockResolvedValue(
                mockPage({
                    data: [groupWithId('a')],
                    total: 1,
                    next: () => null,
                }),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.selected_group_id()).toBe('a');
            expect(localStorage.getItem(STORAGE_KEY)).toBe('a');

            signIn(['placeos_admin']);
            user_groups_loaded.set(true);
            await settle();

            expect(service.selected_group()?.group.id).toBe('a');
        });
    });

    describe('group list failure', () => {
        it('keeps the saved group and restores it on retry', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.current).mockRejectedValueOnce(
                new Error('down'),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.signage_groups_failed()).toBe(true);
            expect(service.selected_group_id()).toBe('g1');
            expect(localStorage.getItem(STORAGE_KEY)).toBe('g1');

            service.reloadSignageGroups();
            await settle();

            expect(service.signage_groups_failed()).toBe(false);
            expect(service.selected_group()?.group.id).toBe('g1');
        });
    });

    describe('group list reload', () => {
        it('keeps the selected group and its permissions while the groups reload', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();
            expect(service.can_update()).toBe(true);

            vi.mocked(groups_v7.current).mockImplementation(
                fromV1Mock(() => new Promise<never>(() => undefined), ['...']),
            );
            service.reloadSignageGroups();
            await settle();

            expect(service.signage_groups_loaded()).toBe(false);
            expect(service.selected_group()?.group.id).toBe('g1');
            expect(service.can_update()).toBe(true);
        });
    });

    describe('group list reload failure', () => {
        it('keeps the selected group and its permissions when a reload fails', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();

            vi.mocked(groups_v7.current).mockRejectedValue(new Error('down'));
            service.reloadSignageGroups();
            await settle();

            expect(service.signage_groups_failed()).toBe(true);
            expect(service.selected_group()?.group.id).toBe('g1');
            expect(service.can_update()).toBe(true);
        });
    });

    describe('sharing', () => {
        it('returns false without a rejected promise when the share fails', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.current).mockResolvedValue(
                mockReply([membership('g1', READ | SHARE), membership('g2')]),
            );
            // A dialog closes after it opens, never during the subscribe
            dialog.open.mockReturnValue({
                closed: from(Promise.resolve('g2')),
            });
            vi.mocked(playlist_media.share).mockRejectedValue(
                new Error('down'),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();

            await expect(service.shareItems('media', ['m1'])).resolves.toBe(
                false,
            );
            expect(playlist_media.share).toHaveBeenCalledWith({
                items: ['m1'],
                to: 'g2',
            });
        });
    });

    describe('group feature flags', () => {
        it('allows no feature or plugin when the flags fail to load', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.features).mockRejectedValue(new Error('down'));
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.features_ready()).toBe(true);
            expect(service.features()).toEqual([]);
            expect(service.group_features().available_plugins).toEqual([]);
        });

        it('keeps the global features when the backend has no flags route', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.features).mockResolvedValue(httpFailure(404));
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.templates_enabled()).toBe(true);
            expect(service.group_features()).toEqual({});
        });

        it('allows nothing when the flags read is refused', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.features).mockResolvedValue(httpFailure(403));
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.features()).toEqual([]);
        });

        it('does not carry the flags of the previous group', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();
            expect(service.templates_enabled()).toBe(true);
            // Flags for the next group never arrive
            vi.mocked(groups_v7.features).mockImplementation(
                fromV1Mock(() => new Promise(() => {}), ['id', '...']),
            );

            service.setSelectedGroup('g2');
            TestBed.tick();

            expect(service.templates_enabled()).toBe(false);
            expect(service.features_ready()).toBe(false);
        });
    });

    describe('plugins', () => {
        it('does not query plugins before a member has a group', async () => {
            vi.mocked(groups_v7.current).mockRejectedValue(new Error('down'));
            TestBed.inject(SignagePluginService);
            await settle();

            expect(signage_plugins.query).not.toHaveBeenCalled();
        });

        // The plugin index takes no group, and the features of the new
        // group filter the loaded plugins, so a switch sends no request
        it('does not query the plugins again after a switch', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            TestBed.inject(SignagePluginService);
            await settle();
            expect(signage_plugins.query).toHaveBeenCalledTimes(2);

            service.changed();
            service.setSelectedGroup('g2');
            await settle();

            expect(signage_plugins.query).toHaveBeenCalledTimes(2);
        });
    });

    describe('"All groups" view', () => {
        it('lets support pick "All groups" again, read only', async () => {
            signIn(['placeos_support']);
            const service = TestBed.inject(SignageContextService);
            await settle();
            expect(service.selected_group_id()).toBe('');

            service.setSelectedGroup('g1');
            service.setSelectedGroup('');

            expect(service.selected_group_id()).toBe('');
            expect(service.can_update()).toBe(false);
            expect(service.can_update_media_tags()).toBe(false);
        });

        it('offers "All groups" in the selector to support', async () => {
            signIn(['placeos_support']);
            const service = TestBed.inject(SignageContextService);
            await settle();
            dialog.open.mockReturnValue({
                closed: {
                    subscribe: (handler: (value: string) => void) => {
                        Promise.resolve().then(() => handler('g2'));
                        return { unsubscribe: vi.fn() };
                    },
                },
            });

            await service.selectGroup();

            expect(dialog.open.mock.calls[0][1].data.show_all_groups).toBe(
                true,
            );
            expect(service.selected_group_id()).toBe('g2');
        });

        it('does not let a group member pick "All groups"', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();

            service.setSelectedGroup('');

            expect(service.selected_group_id()).toBe('g1');
        });
    });

    describe('group selection', () => {
        it('opens the first group when the saved group is gone', async () => {
            localStorage.setItem(STORAGE_KEY, 'removed');
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.selected_group()?.group.id).toBe('g1');
            expect(localStorage.getItem(STORAGE_KEY)).toBe('g1');
        });

        it('ignores a switch to a group the user is not in', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();

            service.setSelectedGroup('other');

            expect(service.selected_group_id()).toBe('g1');
        });
    });

    describe('group permissions', () => {
        it('allows only the actions the permission bits grant', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.can_update()).toBe(true);
            expect(service.can_create()).toBe(false);
            expect(service.can_delete()).toBe(false);
            expect(service.can_approve()).toBe(false);
            expect(service.can_share()).toBe(false);
        });

        it('allows every action to a group manager', async () => {
            localStorage.setItem(STORAGE_KEY, 'g1');
            vi.mocked(groups_v7.current).mockResolvedValue(
                mockReply([membership('g1', MANAGE)]),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();

            expect(service.can_create()).toBe(true);
            expect(service.can_delete()).toBe(true);
            expect(service.can_approve()).toBe(true);
            expect(service.can_share()).toBe(true);
            expect(service.canManageSignageGroup('g1')).toBe(true);
            expect(service.canManageSignageGroup('g2')).toBe(false);
        });
    });

    describe('groupsHolding', () => {
        const holds = (ids: string[]) => ({ data: ids.map((id) => ({ id })) });

        it('uses only the selected group, without a query', async () => {
            localStorage.setItem(STORAGE_KEY, 'g2');
            const service = TestBed.inject(SignageContextService);
            await settle();
            const query = vi.fn();

            const groups = await service.groupsHolding('item-1', query);

            expect(groups.map(({ group }) => group.id)).toEqual(['g2']);
            expect(query).not.toHaveBeenCalled();
        });

        it('finds the groups that hold the item in "All groups"', async () => {
            signIn(['placeos_support']);
            vi.mocked(groups_v7.current).mockResolvedValue(
                mockReply([
                    membership('g1'),
                    membership('g2'),
                    membership('g3'),
                ]),
            );
            const service = TestBed.inject(SignageContextService);
            await settle();
            const query = vi.fn(async (group_id: string) => {
                if (group_id === 'g2') throw new Error('403');
                return holds(group_id === 'g3' ? ['item-1'] : ['other']);
            });

            const groups = await service.groupsHolding('item-1', query);

            // A group the user cannot query is left out, not an error
            expect(groups.map(({ group }) => group.id)).toEqual(['g3']);
        });
    });

    it('lists every page of groups for system admins', async () => {
        signIn(['placeos_admin']);
        vi.mocked(groups_v7.query).mockImplementation(
            fromV1Mock(
                async () => ({
                    data: [groupWithId('a')],
                    total: 2,
                    next: async () => ({
                        data: [groupWithId('b')],
                        total: 2,
                        next: () => null,
                    }),
                }),
                ['...'],
                'page',
            ),
        );
        const service = TestBed.inject(SignageContextService);
        await settle();

        expect(service.signage_groups().map(({ group }) => group.id)).toEqual([
            'a',
            'b',
        ]);
    });
});
