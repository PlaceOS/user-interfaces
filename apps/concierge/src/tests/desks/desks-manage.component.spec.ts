import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { Desk, OrganisationService, SettingsService } from '@placeos/common';
import { mockData } from '@placeos/common/tests';
import { Zone } from '@placeos/ts-client';
import { MockComponent, MockProvider } from 'ng-mocks';

import { ItemListFieldComponent } from '@placeos/form-fields';
import {
    deskRowKey,
    DesksManageComponent,
} from '../../app/desks/desks-manage.component';
import {
    DeskQrItem,
    DesksStateService,
} from '../../app/desks/desks-state.service';

vi.mock('@placeos/ts-client', { spy: true });

import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    FormFieldComponent,
    IconComponent,
    SimpleTableComponent,
    SpinnerComponent,
} from '@placeos/components';

describe('DesksManageComponent', () => {
    let spectator: Spectator<DesksManageComponent>;
    let print_desk: ReturnType<typeof signal<DeskQrItem | null>>;
    const createComponent = createComponentFactory({
        component: DesksManageComponent,
        providers: [
            MockProvider(SettingsService, { get: vi.fn() }),
            MockProvider(DesksStateService, {
                setFilters: vi.fn(),
                desks: signal([{ id: '1' }]),
                new_desks: signal([]),
                filters: signal({}),
                loading: signal(false),
                clearNewDesks: vi.fn(),
                editDesk: vi.fn(),
            } as any),
            MockProvider(OrganisationService, {
                active_levels: signal([]),
                initialised: signal(true),
                levelWithID: vi.fn(() => ({ id: 'lvl-1' })),
                buildings: [],
            } as unknown as Partial<OrganisationService>),
            MockProvider(Dialog, { open: vi.fn() }),
        ],
        declarations: [
            MockComponent(ItemListFieldComponent),
            MockComponent(IconComponent),
            MockComponent(SimpleTableComponent),
        ],
        imports: [
            FormFieldComponent,
            CdkMenu,
            CdkMenuItem,
            CdkMenuTrigger,
            SpinnerComponent,
        ],
    });

    beforeEach(() => {
        print_desk = signal<DeskQrItem | null>(null);
        spectator = createComponent();
        Object.defineProperty(spectator.component, 'link_path', {
            value: vi.fn(() => '/#/book/code?asset_id={asset_id}'),
        });
        Object.defineProperty(
            spectator.inject(DesksStateService),
            'print_desk',
            {
                value: print_desk,
            },
        );
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should print the selected desk QR code', () => {
        vi.spyOn(window, 'print').mockImplementation(() => {});
        const timeout = vi
            .spyOn(spectator.component as any, 'timeout')
            .mockImplementation((_name: string, fn: () => void) => fn());
        // generateQRCode (@placeos/common/qr-code) can't be spied under the bundling
        // builder; assert on its real output shape (a data URL) instead.
        const desk = { id: 'desk-1', name: 'Desk 1' };

        spectator.component.print(desk);

        expect(print_desk()?.qr_link).toBe(
            `${window.location.origin}/workplace/#/book/code?asset_id=desk-1`,
        );
        expect(print_desk()?.qr_code).toMatch(/^data:image\/svg\+xml,/);
        expect(print_desk()?.name).toBe('Desk 1');

        expect(timeout).toHaveBeenCalledWith('print', expect.any(Function));
        expect(window.print).toHaveBeenCalled();

        window.dispatchEvent(new Event('afterprint'));

        expect(print_desk()).toBeNull();
    });

    it('should give a desk listed on two levels a row key for each level', () => {
        const on_level = (id: string) =>
            new Desk({ id: 'desk-1', zone: mockData(Zone, { id }) });

        expect(deskRowKey(on_level('lvl-1'))).not.toBe(
            deskRowKey(on_level('lvl-2')),
        );
        expect(deskRowKey(on_level('lvl-1'))).toBe(
            deskRowKey(on_level('lvl-1')),
        );
    });
});
