import { signal } from '@angular/core';
import {
    createServiceFactory,
    SpectatorService,
} from '@ngneat/spectator/vitest';
import { AssetGroup, OrganisationService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import {
    EmergencyContact,
    EmergencyContactsService,
} from '../../app/staff/emergency-contacts.service';

vi.mock('@placeos/ts-client', { spy: true });

import { httpFailure, mockData } from '@placeos/common/tests';
import * as ts_client from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import { toJsonValue } from '../../app/metadata';

describe('EmergencyContactsService', () => {
    let spectator: SpectatorService<EmergencyContactsService>;
    const createService = createServiceFactory({
        service: EmergencyContactsService,
        providers: [
            MockProvider(OrganisationService, {
                active_building: signal(null),
                building: { id: 'bld-1' },
                organisation: { id: 'org-1' },
                region: { id: 'reg-1' },
                levelWithID: vi.fn(() => ({ id: 'lvl-1' })),
                waitUntilInitialised: () => Promise.resolve(),
            } as any),
        ],
    });

    beforeEach(async () => {
        // @placeos/assets wraps these ts-client primitives; only ts-client can
        // be spied under the bundling builder, so stub at that boundary.
        vi.mocked(ts_client.assets.query).mockResolvedValue(
            mockPage({ data: [] } as any),
        );
        vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        vi.mocked(ts_client.asset_types.query).mockResolvedValue(
            mockPage({
                data: [],
            } as any),
        );
        vi.mocked(ts_client.assets.create).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.assets.update).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.asset_categories.create).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.asset_categories.update).mockResolvedValue(
            mockReply({} as any),
        );
        vi.mocked(ts_client.asset_types.create).mockResolvedValue(
            mockReply({
                id: 'at1',
            } as any),
        );
        vi.mocked(ts_client.asset_types.update).mockResolvedValue(
            mockReply({
                id: 'at1',
            } as any),
        );
        vi.mocked(ts_client.assets.destroy).mockResolvedValue(mockReply(''));
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () =>
                    ({
                        details: {},
                    }) as any,
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        vi.mocked(ts_client.metadata.update).mockResolvedValue(
            mockReply({} as any),
        );
        spectator = createService();
        // Let the constructor's ensureCategoryAndTypeExist() chain settle so
        // its write calls don't leak into the per-test assertions.
        await new Promise((r) => setTimeout(r));
        vi.mocked(ts_client.assets.create).mockClear();
        vi.mocked(ts_client.assets.update).mockClear();
        vi.mocked(ts_client.asset_categories.create).mockClear();
        vi.mocked(ts_client.asset_categories.update).mockClear();
        vi.mocked(ts_client.asset_types.create).mockClear();
        vi.mocked(ts_client.asset_types.update).mockClear();
        vi.mocked(ts_client.assets.destroy).mockClear();
    });

    it('should share one category request between calls that run together', async () => {
        const service = spectator.service as any;
        await Promise.all([
            service._queryCategory({ id: 'bld-2' }),
            service._queryCategory({ id: 'bld-2' }),
        ]);
        const calls = vi
            .mocked(ts_client.asset_categories.query)
            .mock.calls.filter(([query]: any[]) => query?.zone_id === 'bld-2');
        expect(calls).toHaveLength(1);
    });

    it('should load contacts saved in the hidden contacts category', async () => {
        vi.mocked(ts_client.assets.query).mockResolvedValue(
            mockPage({
                data: [{ id: 'a1', asset_type_id: 'at1', other_data: {} }],
            } as any),
        );
        // The contacts type is in a hidden category, so it is not a visible type
        vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
            mockPage({ data: [{ id: 'cat1', hidden: true }] } as any),
        );
        vi.mocked(ts_client.asset_types.query).mockResolvedValue(
            mockPage({ data: [{ id: 'at1', category_id: 'cat1' }] } as any),
        );
        const contacts = await (spectator.service as any)._queryContacts(
            { id: 'bld-1' },
            { id: 'at1' },
            new AbortController().signal,
        );
        expect(contacts.map((c: EmergencyContact) => c.id)).toEqual(['a1']);
    });

    it('should generate prefixed contact ids', () => {
        expect(spectator.service.generateContactId()).toMatch(/^contact-/);
    });

    it('should save a contact as an asset when a type exists', async () => {
        spectator.service.asset_type.set({ id: 'at1' } as any);
        const ok = await spectator.service.saveContact({
            id: 'contact-new',
            name: 'Jane',
            email: 'jane@x.com',
            phone: '1',
            roles: ['Warden'],
            zone: 'lvl-1',
        });
        expect(ok).toBe(true);
        // contact id starts with `contact-` => new asset => addAsset
        expect(ts_client.assets.create).toHaveBeenCalledWith({
            body: expect.objectContaining({
                asset_type_id: 'at1',
                identifier: 'Jane',
            }),
        });
    });

    it('should remove a contact by id', async () => {
        const ok = await spectator.service.deleteContact('asset-9');
        expect(ok).toBe(true);
        expect(ts_client.assets.destroy).toHaveBeenCalledWith({
            id: 'asset-9',
        });
    });

    it('should skip persisting a role that already exists', async () => {
        spectator.service.roles.set(['Warden']);
        vi.mocked(ts_client.asset_categories.create).mockClear();
        vi.mocked(ts_client.asset_categories.update).mockClear();
        const ok = await spectator.service.addRole('Warden');
        expect(ok).toBe(true);
        expect(ts_client.asset_categories.create).not.toHaveBeenCalled();
        expect(ts_client.asset_categories.update).not.toHaveBeenCalled();
    });

    it('should persist a new sorted role list on add', async () => {
        spectator.service.category.set({ id: 'cat-1' } as any);
        spectator.service.roles.set(['Warden']);
        vi.mocked(ts_client.asset_categories.update).mockClear();
        const ok = await spectator.service.addRole('Aider');
        expect(ok).toBe(true);
        // category has an id => saveAssetCategory => updateAssetCategory
        expect(ts_client.asset_categories.update).toHaveBeenCalledWith({
            id: 'cat-1',
            body: expect.objectContaining({
                description: JSON.stringify({ roles: ['Aider', 'Warden'] }),
            }),
        });
    });

    describe('role changes', () => {
        const contact = (id: string, roles: string[]): EmergencyContact => ({
            id,
            name: id,
            email: `${id}@x.com`,
            phone: '',
            roles,
            zone: '',
        });

        beforeEach(() => {
            spectator.service.category.set(
                mockData(ts_client.AssetCategory, { id: 'cat-1' }),
            );
            spectator.service.asset_type.set({ id: 'at1' } as AssetGroup);
            spectator.service.roles.set(['Aider', 'Warden']);
            spectator.service.contacts.set([
                contact('asset-1', ['Warden', 'Aider']),
                contact('asset-2', ['Aider']),
            ]);
        });

        it('should rename a role in the role list and in each contact that has it', async () => {
            const ok = await spectator.service.renameRole('Warden', 'Chief');

            expect(ok).toBe(true);
            expect(ts_client.asset_categories.update).toHaveBeenCalledWith({
                id: 'cat-1',
                body: expect.objectContaining({
                    description: JSON.stringify({ roles: ['Aider', 'Chief'] }),
                }),
            });
            expect(ts_client.assets.update).toHaveBeenCalledTimes(1);
            expect(ts_client.assets.update).toHaveBeenCalledWith({
                id: 'asset-1',
                body: expect.objectContaining({
                    other_data: expect.objectContaining({
                        roles: ['Chief', 'Aider'],
                    }),
                }),
            });
        });

        it('should remove a role from the role list and from each contact that has it', async () => {
            const ok = await spectator.service.removeRole('Aider');

            expect(ok).toBe(true);
            expect(ts_client.asset_categories.update).toHaveBeenCalledWith({
                id: 'cat-1',
                body: expect.objectContaining({
                    description: JSON.stringify({ roles: ['Warden'] }),
                }),
            });
            const updated = vi
                .mocked(ts_client.assets.update)
                .mock.calls.map(([{ id, body }]) => [
                    id,
                    body.other_data?.['roles'],
                ]);
            expect(updated).toEqual([
                ['asset-1', ['Warden']],
                ['asset-2', []],
            ]);
        });
    });

    describe('needsMigration', () => {
        const legacy: EmergencyContact = {
            id: 'c1',
            name: 'Jane',
            email: 'jane@x.com',
            phone: '',
            roles: [],
            zone: '',
        };

        it.each([
            [{ contacts: [legacy], roles: [] }, true],
            [{ contacts: [], roles: ['Warden'] }, true],
            [{ contacts: [legacy], roles: [], migrated: true }, false],
            [{ contacts: [], roles: [] }, false],
        ])('should check the legacy metadata %j', async (details, expected) => {
            vi.mocked(ts_client.metadata.show).mockResolvedValue(
                mockReply({
                    emergency_contacts: mockData(ts_client.Metadata, {
                        details: toJsonValue(details),
                    }),
                }),
            );

            expect(await spectator.service.needsMigration()).toBe(expected);
        });

        it('should not need migration when the metadata cannot be read', async () => {
            vi.mocked(ts_client.metadata.show).mockRejectedValue(
                new Error('404'),
            );

            expect(await spectator.service.needsMigration()).toBe(false);
        });
    });

    describe('migrateFromMetadata', () => {
        const legacy: EmergencyContact = {
            id: 'contact-1',
            name: 'Jane',
            email: 'jane@x.com',
            phone: '123',
            roles: ['Warden'],
            zone: '',
        };

        beforeEach(() => {
            vi.mocked(ts_client.metadata.update).mockClear();
            vi.mocked(ts_client.metadata.show).mockResolvedValue(
                mockReply({
                    emergency_contacts: mockData(ts_client.Metadata, {
                        details: toJsonValue({
                            contacts: [legacy],
                            roles: ['Warden'],
                        }),
                    }),
                }),
            );
            vi.mocked(ts_client.asset_categories.query).mockResolvedValue(
                mockPage({
                    data: [
                        mockData(ts_client.AssetCategory, {
                            id: 'cat-1',
                            name: '_EMERGENCY_CONTACTS_',
                        }),
                    ],
                }),
            );
            vi.mocked(ts_client.asset_types.query).mockResolvedValue(
                mockPage({
                    data: [
                        mockData(ts_client.AssetType, {
                            id: 'at1',
                            name: '_EMERGENCY_CONTACTS_',
                            category_id: 'cat-1',
                        }),
                    ],
                }),
            );
        });

        it('should move the roles and contacts to assets, then mark the metadata as migrated', async () => {
            expect(await spectator.service.migrateFromMetadata()).toBe(true);

            expect(ts_client.asset_categories.update).toHaveBeenCalledWith({
                id: 'cat-1',
                body: expect.objectContaining({
                    description: JSON.stringify({ roles: ['Warden'] }),
                }),
            });
            expect(ts_client.assets.create).toHaveBeenCalledWith({
                body: expect.objectContaining({
                    asset_type_id: 'at1',
                    identifier: 'Jane',
                    other_data: {
                        email: 'jane@x.com',
                        phone: '123',
                        roles: ['Warden'],
                    },
                }),
            });
            expect(ts_client.metadata.update).toHaveBeenCalledWith({
                id: 'bld-1',
                body: expect.objectContaining({
                    name: 'emergency_contacts',
                    details: { contacts: [], roles: [], migrated: true },
                }),
            });
        });

        it.each([
            ['the roles', () => ts_client.asset_categories.update],
            ['a contact', () => ts_client.assets.create],
        ])(
            'should keep the legacy metadata when %s cannot be saved',
            async (_, write) => {
                vi.mocked(write()).mockResolvedValue(httpFailure(500));

                expect(await spectator.service.migrateFromMetadata()).toBe(
                    false,
                );

                expect(write()).toHaveBeenCalled();
                expect(ts_client.metadata.update).not.toHaveBeenCalled();
            },
        );

        it('should not report success when the legacy metadata cannot be marked as migrated', async () => {
            vi.mocked(ts_client.metadata.update).mockResolvedValue(
                httpFailure(500),
            );

            expect(await spectator.service.migrateFromMetadata()).toBe(false);
            expect(ts_client.metadata.update).toHaveBeenCalled();
        });
    });
});
