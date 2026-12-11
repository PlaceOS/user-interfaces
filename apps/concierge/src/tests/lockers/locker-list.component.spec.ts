import { Clipboard } from '@angular/cdk/clipboard';
import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { Locker, LockerBank } from '@placeos/bookings';
import { IconComponent, SimpleTableComponent } from '@placeos/components';
import { MockComponent, MockProvider } from 'ng-mocks';

import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { LockerListComponent } from '../../app/lockers/locker-list.component';
import { LockerStateService } from '../../app/lockers/locker-state.service';

describe('LockerListComponent', () => {
    let spectator: Spectator<LockerListComponent>;
    let state: any;
    let clipboard: { copy: any };

    const createComponent = createComponentFactory({
        component: LockerListComponent,
        declarations: [
            MockComponent(IconComponent),
            MockComponent(SimpleTableComponent),
        ],
        imports: [CdkMenu, CdkMenuItem, CdkMenuTrigger],
    });

    beforeEach(() => {
        clipboard = { copy: vi.fn(() => true) };
        state = {
            filtered_banks: signal([]),
            loading: signal(''),
            search: signal(''),
            has_driver: true,
            editLocker: vi.fn(),
            editLockerBank: vi.fn(),
            releaseLocker: vi.fn(),
        };
        spectator = createComponent({
            providers: [
                { provide: LockerStateService, useValue: state },
                MockProvider(Clipboard, clipboard),
            ],
        });
    });

    it('should give only banks with lockers a row expander', () => {
        const bank = (lockers: Locker[]) => ({ lockers }) as LockerBank;

        expect(spectator.component.hasLockers(bank([]))).toBe(false);
        expect(
            spectator.component.hasLockers(bank([{ id: 'l1' } as Locker])),
        ).toBe(true);
    });

    it('should copy the provided value to the clipboard', () => {
        spectator.component.copyToClipboard('locker-id');
        expect(clipboard.copy).toHaveBeenCalledWith('locker-id');
    });

    it('should release lockers via the state service with force flag', () => {
        const locker = { id: 'l1' };
        spectator.component.releaseLocker(locker);
        expect(state.releaseLocker).toHaveBeenCalledWith(locker, true);
    });
});
