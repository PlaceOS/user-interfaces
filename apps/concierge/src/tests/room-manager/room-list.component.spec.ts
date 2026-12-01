import { Clipboard } from '@angular/cdk/clipboard';
import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { clearToasts, SettingsService, toasts } from '@placeos/common';
import { MockProvider } from 'ng-mocks';

import { RoomListComponent } from '../../app/room-manager/room-list.component';
import { RoomManagementService } from '../../app/room-manager/room-management.service';

describe('RoomListComponent', () => {
    let spectator: Spectator<RoomListComponent>;
    let manager: any;
    let clipboard: any;

    const createComponent = createComponentFactory({
        component: RoomListComponent,
        providers: [
            MockProvider(RoomManagementService, {
                load_error: signal(false),
                filtered_rooms: signal([]),
                editRoom: vi.fn(),
                setRoomAlert: vi.fn(),
                viewBookingHistory: vi.fn(),
            }),
            MockProvider(SettingsService, {
                signal: vi.fn(() => signal('')),
            } as any),
            MockProvider(Clipboard, { copy: vi.fn(() => true) }),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        clearToasts();
        spectator = createComponent({ detectChanges: false });
        manager = spectator.inject(RoomManagementService);
        clipboard = spectator.inject(Clipboard);
    });

    afterEach(() => {
        clearToasts();
    });

    it('should delegate room row actions to the management service', () => {
        const room = { id: 'sys-1' };
        spectator.component.editRoom(room);
        spectator.component.setRoomAlert(room);
        spectator.component.viewBookingHistory(room);
        expect(manager.editRoom).toHaveBeenCalledWith(room);
        expect(manager.setRoomAlert).toHaveBeenCalledWith(room);
        expect(manager.viewBookingHistory).toHaveBeenCalledWith(room);
    });

    it('should notify when copying a room id succeeds', () => {
        spectator.component.copyToClipboard('sys-1');
        expect(clipboard.copy).toHaveBeenCalledWith('sys-1');
        expect(toasts()).toContainEqual(
            expect.objectContaining({ type: 'success' }),
        );
    });

    it('should not notify when copying a room id fails', () => {
        clipboard.copy.mockReturnValue(false);
        spectator.component.copyToClipboard('sys-1');
        expect(toasts()).toEqual([]);
    });
});
