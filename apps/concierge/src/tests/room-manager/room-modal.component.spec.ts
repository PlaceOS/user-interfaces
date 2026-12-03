import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { OrganisationService } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { Dialog, DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import * as ts_client_mod from '@placeos/ts-client';
import { fromV1Mock } from '@placeos/ts-client/compat';
import { RoomModalComponent } from '../../app/room-manager/room-modal.component';

vi.mock('@placeos/ts-client', { spy: true });

describe('RoomModalComponent', () => {
    let spectator: Spectator<RoomModalComponent>;
    let dialog_data: { room: unknown };

    const createComponent = createComponentFactory({
        component: RoomModalComponent,
        providers: [
            { provide: DIALOG_DATA, useFactory: () => dialog_data },
            MockProvider(DialogRef, { close: vi.fn() }),
            MockProvider(OrganisationService, {
                organisation: { id: 'org-1' },
                building: { id: 'bld-1', parent_id: 'region-1' },
                active_levels: signal([{ id: 'lvl-1' }]),
                levelWithID: vi.fn(),
            } as any),
            MockProvider(Dialog, {}),
        ],
    });

    const build = (room: unknown) => {
        dialog_data = { room };
        return createComponent({ detectChanges: false });
    };

    beforeEach(() => {
        vi.clearAllMocks();
        (ts_client_mod.metadata.show as any).mockImplementation(
            fromV1Mock(
                () => ({
                    details: {},
                }),
                ['id', 'name'],
                'data',
                'name',
            ),
        );
    });

    it('should flag a room without an id as new', () => {
        spectator = build({});
        expect(spectator.component.is_new).toBe(true);
    });

    it('should flag a room with an id as existing', () => {
        spectator = build({ id: 'sys-1', name: 'Boardroom' });
        expect(spectator.component.is_new).toBe(false);
    });

    it('should add a typed feature to the form and clear the input', () => {
        spectator = build({ id: 'sys-1', name: 'Boardroom' });
        spectator.detectChanges();
        const input = spectator.query<HTMLInputElement>('#room-modal-features');
        spectator.typeInElement('  Whiteboard  ', input);
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        expect(spectator.component.model().features).toEqual(['Whiteboard']);
        expect(input.value).toBe('');
    });

    it('should remove a feature from the form', () => {
        spectator = build({ id: 'sys-1', features: ['AV', 'TV'] });
        spectator.detectChanges();
        spectator.click('app-chip-list .chip-action');
        expect(spectator.component.model().features).toEqual(['TV']);
    });
});
