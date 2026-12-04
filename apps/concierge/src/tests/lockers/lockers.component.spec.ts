import { signal } from '@angular/core';
import { Router } from '@angular/router';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { of } from 'rxjs';

import { LockerStateService } from '../../app/lockers/locker-state.service';
import { LockersComponent } from '../../app/lockers/lockers.component';

describe('LockersComponent', () => {
    let spectator: Spectator<LockersComponent>;
    let state: any;
    let router: any;

    const createComponent = createComponentFactory({
        component: LockersComponent,
        detectChanges: false,
        overrideComponents: [
            [LockersComponent, { set: { template: '', imports: [] } }],
        ],
    });

    beforeEach(() => {
        router = {
            events: of({}),
            url: '/lockers/events',
        };
        state = {
            loading: signal(''),
            refreshLoaded: vi.fn(),
        };
        spectator = createComponent({
            providers: [
                { provide: Router, useValue: router },
                { provide: LockerStateService, useValue: state },
            ],
        });
    });

    it('should derive the active path from the router url', () => {
        expect(spectator.component.path()).toBe('events');
    });

    it('should refresh the locker bookings of an earlier visit on init', () => {
        spectator.component.ngOnInit();
        expect(state.refreshLoaded).toHaveBeenCalledTimes(1);
    });
});
