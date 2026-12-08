import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { clearToasts, OrganisationService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { mockData } from '@placeos/common/tests';
import * as ts_client from '@placeos/ts-client';
import { Module, System } from '@placeos/ts-client';
import { fromV1Mock, mockPage, mockReply } from '@placeos/ts-client/compat';
import {
    type BindingRow,
    bindingDetails,
    bindingRows,
    KNOWN_BINDINGS,
    knownBinding,
    searchSystems,
    SystemBindingsModalComponent,
    systemNames,
} from '../../app/zone-manager/system-bindings-modal.component';

vi.mock('@placeos/ts-client', { spy: true });

/** A row of a binding that the zone does not store yet */
const row = (key: string, id: string, mod = ''): BindingRow => ({
    key,
    id,
    mod,
    stored: null,
    known: !!knownBinding(key),
});

describe('bindingRows', () => {
    it('should read each stored binding shape', () => {
        const rows = bindingRows({
            approvals: 'sys-1',
            lockers: { id: 'sys-2', mod: 'Lockers' },
            location_services: { system_id: 'sys-3', module: 'LS' },
            occupancy: { sys: 'sys-4', module: 'Occ', index: 2 },
            custom: 'sys-5',
        });

        const find = (key: string) => rows.find((_) => _.key === key);
        expect(find('approvals')).toEqual({
            ...row('approvals', 'sys-1'),
            stored: 'sys-1',
        });
        expect(find('lockers')).toMatchObject({ id: 'sys-2', mod: 'Lockers' });
        expect(find('location_services')).toMatchObject({
            id: 'sys-3',
            mod: 'LS',
        });
        expect(find('occupancy')).toMatchObject({ id: 'sys-4', mod: 'Occ' });
        expect(find('custom')).toMatchObject({ id: 'sys-5', known: false });
    });

    it('should list each known binding, sorted by name', () => {
        const rows = bindingRows({ custom: 'sys-1' });

        expect(rows.map((_) => _.key)).toEqual(
            [...KNOWN_BINDINGS.map((_) => _.key), 'custom'].sort(),
        );
        expect(rows.find((_) => _.key === 'smtp')).toEqual(row('smtp', ''));
    });
});

describe('bindingDetails', () => {
    it('should save a system ID, or an object when a module is set', () => {
        expect(
            bindingDetails([
                row(' approvals ', ' sys-1 '),
                row('lockers', 'sys-2', 'Lockers'),
                row('smtp', ''),
                row('', '', ''),
            ]),
        ).toEqual({
            approvals: 'sys-1',
            lockers: { id: 'sys-2', module: 'Lockers' },
        });
    });

    it('should save new objects in the shape that their reader needs', () => {
        expect(
            bindingDetails([
                row('location_services', 'sys-1'),
                row('occupancy', 'sys-2', 'Occ'),
            ]),
        ).toEqual({
            location_services: {
                system_id: 'sys-1',
                module: 'LocationServices',
                priority: [],
            },
            occupancy: { sys: 'sys-2', module: 'Occ' },
        });
    });

    it('should save an unchanged row as it is stored', () => {
        const stored = {
            location_services: { id: 'sys-1 ', system_id: 'sys-2' },
            extra: { priority: ['wireless'] },
        };

        expect(bindingDetails(bindingRows(stored))).toEqual(stored);
    });

    it('should keep the fields of a stored object binding', () => {
        const [location] = bindingRows({
            location_services: {
                system_id: 'sys-1',
                mod: 'LS',
                priority: ['wireless'],
            },
        }).filter((_) => _.key === 'location_services');

        expect(bindingDetails([{ ...location, id: 'sys-2', mod: '' }])).toEqual(
            {
                location_services: {
                    system_id: 'sys-2',
                    mod: 'LocationServices',
                    module: 'LocationServices',
                    priority: ['wireless'],
                },
            },
        );
        expect(bindingDetails([{ ...location, mod: 'Other' }])).toEqual({
            location_services: {
                system_id: 'sys-1',
                mod: 'Other',
                module: 'Other',
                priority: ['wireless'],
            },
        });
    });

    it('should add the fields that the occupancy reader reads', () => {
        const [occupancy] = bindingRows({
            occupancy: { id: 'sys-1', mod: 'Old', index: 2 },
        }).filter((_) => _.key === 'occupancy');

        expect(bindingDetails([{ ...occupancy, mod: 'Occ' }])).toEqual({
            occupancy: {
                id: 'sys-1',
                sys: 'sys-1',
                mod: 'Occ',
                module: 'Occ',
                index: 2,
            },
        });
    });

    it.each([
        ['no name', [row('', 'sys-1')]],
        ['a module but no system', [row('approvals', '', 'Mod')]],
        ['no module that its reader needs', [row('occupancy', 'sys-1')]],
        [
            'a duplicate name',
            [row('approvals', 'sys-1'), row('approvals', 'sys-2')],
        ],
    ])('should reject a row with %s', (_, rows) => {
        expect(bindingDetails(rows)).toBeNull();
    });
});

describe('systemNames', () => {
    afterEach(() => vi.restoreAllMocks());

    it('should give each name, and null for a system that does not exist', async () => {
        vi.mocked(ts_client.systems.show).mockImplementation(
            async ({ sys_id }) =>
                sys_id === 'sys-1'
                    ? mockReply(
                          mockData(System, { id: 'sys-1', name: 'Lobby' }),
                      )
                    : ({
                          ok: false,
                          error: { kind: 'http', status: 404 },
                      } as any),
        );

        expect(await systemNames(['sys-1', 'sys-2'])).toEqual({
            'sys-1': 'Lobby',
            'sys-2': null,
        });
    });
});

describe('searchSystems', () => {
    afterEach(() => vi.restoreAllMocks());

    it('should give matching systems and the systems of matching modules', async () => {
        vi.mocked(ts_client.systems.query).mockResolvedValue(
            mockPage({
                data: [mockData(System, { id: 'sys-1', name: 'Lobby' })],
            }),
        );
        vi.mocked(ts_client.modules.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(Module, {
                        id: 'mod-1',
                        name: 'Bookings',
                        control_system_id: 'sys-2',
                        control_system: { name: 'Room 1', zone_data: [] },
                    }),
                ],
            }),
        );

        expect(await searchSystems('bo')).toEqual([
            { id: 'sys-1', name: 'Lobby', mod: '' },
            { id: 'sys-2', name: 'Room 1', mod: 'Bookings' },
        ]);
    });

    it('should find the systems of a module without a control system', async () => {
        vi.mocked(ts_client.systems.query).mockImplementation(async (input) =>
            mockPage({
                data: input?.module_id
                    ? [mockData(System, { id: 'sys-3', name: 'Floor 3' })]
                    : [],
            }),
        );
        vi.mocked(ts_client.modules.query).mockResolvedValue(
            mockPage({
                data: [mockData(Module, { id: 'mod-3', name: 'Mailer' })],
            }),
        );

        expect(await searchSystems('mail')).toEqual([
            { id: 'sys-3', name: 'Floor 3', mod: 'Mailer' },
        ]);
        expect(ts_client.systems.query).toHaveBeenCalledWith({
            module_id: 'mod-3',
            limit: 10,
        });
    });

    it('should show each system and module pair once', async () => {
        vi.mocked(ts_client.systems.query).mockImplementation(async (input) =>
            mockPage({
                data: input?.module_id
                    ? [mockData(System, { id: 'sys-1', name: 'Room 1' })]
                    : [],
            }),
        );
        vi.mocked(ts_client.modules.query).mockResolvedValue(
            mockPage({
                data: [
                    mockData(Module, { id: 'mod-1', name: 'Display' }),
                    mockData(Module, { id: 'mod-2', name: 'Display' }),
                ],
            }),
        );

        expect(await searchSystems('disp')).toEqual([
            { id: 'sys-1', name: 'Room 1', mod: 'Display' },
        ]);
    });

    it('should keep the system results when the module search fails', async () => {
        vi.mocked(ts_client.systems.query).mockResolvedValue(
            mockPage({
                data: [mockData(System, { id: 'sys-1', name: 'Lobby' })],
            }),
        );
        vi.mocked(ts_client.modules.query).mockRejectedValue(
            new Error('Forbidden'),
        );

        expect(await searchSystems('lo')).toEqual([
            { id: 'sys-1', name: 'Lobby', mod: '' },
        ]);
    });
});

describe('SystemBindingsModalComponent', () => {
    let spectator: Spectator<SystemBindingsModalComponent>;
    const building = { id: 'bld-1', bindings: {} };

    const createComponent = createComponentFactory({
        component: SystemBindingsModalComponent,
        detectChanges: false,
        providers: [
            MockProvider(DIALOG_DATA, { id: 'bld-1', name: 'Building' }),
            MockProvider(DialogRef, { close: vi.fn() }),
            MockProvider(OrganisationService, {
                organisation: { id: 'org-1' } as any,
                find: vi.fn(() => building as any),
            }),
        ],
    });

    beforeEach(() => {
        clearToasts();
        vi.mocked(ts_client.metadata.update).mockReset();
        vi.mocked(ts_client.metadata.show).mockClear();
        vi.mocked(ts_client.metadata.show).mockImplementation(
            fromV1Mock(
                () => ({
                    details: { approvals: 'sys-1' },
                    description: 'Bindings',
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );
        vi.mocked(ts_client.metadata.update).mockResolvedValue(
            mockReply({ id: 'meta' }) as any,
        );
        vi.mocked(ts_client.systems.show).mockReset();
        vi.mocked(ts_client.systems.show).mockResolvedValue(
            mockReply(mockData(System, { id: 'sys-1', name: 'Lobby' })),
        );
        spectator = createComponent();
        spectator.inject(DialogRef).close.mockClear();
    });

    afterEach(() => {
        clearToasts();
        vi.restoreAllMocks();
    });

    /** Index of the row with the name `key` */
    const indexOf = (key: string) =>
        spectator.component.rows().findIndex((_) => _.key === key);

    it('should load the names of the bound systems', async () => {
        await spectator.component.ngOnInit();
        await vi.waitFor(() =>
            expect(spectator.component.names()).toEqual({ 'sys-1': 'Lobby' }),
        );
        expect(ts_client.systems.show).toHaveBeenCalledTimes(1);
    });

    it('should save the edited bindings to the zone and apply them', async () => {
        await spectator.component.ngOnInit();
        spectator.component.pick(indexOf('lockers'), {
            id: 'sys-2',
            name: 'Room',
            mod: 'Lockers',
        });

        await spectator.component.save();

        expect(ts_client.metadata.show).toHaveBeenCalledTimes(1);
        const details = {
            approvals: 'sys-1',
            lockers: { id: 'sys-2', module: 'Lockers' },
        };
        expect(ts_client.metadata.update).toHaveBeenCalledWith({
            id: 'bld-1',
            body: { name: 'bindings', details, description: 'Bindings' },
        });
        expect(building.bindings).toEqual(details);
        expect(spectator.component.names()['sys-2']).toBe('Room');
        expect(spectator.inject(DialogRef).close).toHaveBeenCalled();
    });

    it('should not search with the ID of a picked result', async () => {
        await spectator.component.ngOnInit();
        const index = indexOf('lockers');
        // The autocomplete writes the picked ID to the input first
        spectator.component.onSystemInput(index, 'sys-2');
        spectator.component.pick(index, { id: 'sys-2', name: 'Room', mod: '' });

        expect(spectator.component.search()).toEqual({ index: -1, text: '' });
        expect(spectator.component.searching()).toBe(false);
    });

    it('should keep a removed known binding in the list without a value', async () => {
        await spectator.component.ngOnInit();
        const count = spectator.component.rows().length;

        spectator.component.removeRow(indexOf('approvals'));

        expect(spectator.component.rows()).toHaveLength(count);
        expect(spectator.component.rows()[indexOf('approvals')].id).toBe('');
    });

    it('should not save rows that are not valid', async () => {
        await spectator.component.ngOnInit();
        spectator.component.updateRow(indexOf('approvals'), {
            id: '',
            mod: 'Mod',
        });

        await spectator.component.save();

        expect(ts_client.metadata.update).not.toHaveBeenCalled();
        expect(spectator.inject(DialogRef).close).not.toHaveBeenCalled();
    });
});
