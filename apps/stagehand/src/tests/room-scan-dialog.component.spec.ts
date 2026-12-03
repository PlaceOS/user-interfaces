import { DialogRef } from '@angular/cdk/dialog';
import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import type { Mock } from 'vitest';

import {
    ROOM_CODE_ERRORS,
    RoomScanDialogComponent,
} from '../app/room-scan-dialog.component';
import { SupportService } from '../app/support.service';

describe('RoomScanDialogComponent', () => {
    let spectator: Spectator<RoomScanDialogComponent>;
    let close: Mock;
    const loading = signal(false);
    const rooms = [{ id: 'sys-A1', name: 'alpha', display_name: 'Alpha Room' }];

    const createComponent = createComponentFactory({
        component: RoomScanDialogComponent,
        shallow: true,
        detectChanges: false,
    });

    beforeEach(() => {
        close = vi.fn();
        loading.set(false);
        spectator = createComponent({
            providers: [
                { provide: DialogRef, useValue: { close } },
                {
                    provide: SupportService,
                    useValue: { loading, space_list: signal(rooms) },
                },
            ],
        });
    });

    it('should close with the room of a typed code', () => {
        spectator.component.setCode('Alpha Room');
        spectator.component.submit();
        expect(close).toHaveBeenCalledWith(rooms[0]);
    });

    it('should say why a code opens no room', () => {
        expect(spectator.component.check('sys-ZZ')).toBe(false);
        expect(spectator.component.error()).toBe(ROOM_CODE_ERRORS.unknown);
        spectator.component.check('https://evil.example/#/sys-A1');
        expect(spectator.component.error()).toBe(ROOM_CODE_ERRORS.other_site);
        expect(close).not.toHaveBeenCalled();
        spectator.component.setCode('a');
        expect(spectator.component.error()).toBe('');
    });

    it('should ask the user to wait while the rooms load', () => {
        loading.set(true);
        expect(spectator.component.check('sys-A1')).toBe(false);
        expect(spectator.component.error()).toBe(ROOM_CODE_ERRORS.loading);
        expect(close).not.toHaveBeenCalled();
    });

    it('should offer typed codes when there is no camera', () => {
        spectator.detectChanges();
        expect(spectator.component.camera_error()).toBe(true);
        expect(spectator.query('video')).toBeNull();
        expect(spectator.query('input[name="room_code"]')).toExist();
    });
});
