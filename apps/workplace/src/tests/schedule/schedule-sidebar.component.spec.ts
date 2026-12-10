import { signal } from '@angular/core';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    Building,
    OrganisationService,
    SettingsService,
} from '@placeos/common';
import {
    DateCalendarComponent,
    DateRangeCalendarComponent,
} from '@placeos/form-fields';
import { MockComponents, MockProvider } from 'ng-mocks';

import { ScheduleSidebarComponent } from '../../app/schedule/schedule-sidebar.component';
import { ScheduleStateService } from '../../app/schedule/schedule-state.service';

const CALENDARS = [DateCalendarComponent, DateRangeCalendarComponent];

describe('ScheduleSidebarComponent', () => {
    let spectator: Spectator<ScheduleSidebarComponent>;
    const building = signal<Building | null>(null);
    const end_date = signal<number | null>(null);
    /** Features of the building settings */
    let features: string[] = [];
    const createComponent = createComponentFactory({
        component: ScheduleSidebarComponent,
        detectChanges: false,
        overrideComponents: [
            [
                ScheduleSidebarComponent,
                {
                    remove: { imports: CALENDARS },
                    add: { imports: MockComponents(...CALENDARS) },
                },
            ],
        ],
        providers: [
            MockProvider(ScheduleStateService, {
                filters: signal({ shown_types: [] }),
                date: signal(Date.now()),
                end_date,
                week_date: signal(0),
                week_options: signal([]),
                hasFeature: (feat: string[]) =>
                    feat.some((_) => features.includes(_)),
                getOptions: () => ({ period: 'day' }),
                setDate: vi.fn(),
                setEndDate: vi.fn(),
                setTypeDefaults: vi.fn(),
            } as any),
            MockProvider(OrganisationService, { active_building: building }),
            MockProvider(SettingsService, { get: vi.fn() }),
        ],
    });

    beforeEach(() => {
        building.set(null);
        end_date.set(null);
        features = [];
        spectator = createComponent();
    });

    afterEach(() => vi.useRealTimers());

    it('clears the end date when the user picks a new start date in the list view', () => {
        spectator.setInput('view', 'list');
        const state = spectator.inject(ScheduleStateService);
        const start = new Date(2026, 5, 1).valueOf();
        // The user has a range selected
        end_date.set(new Date(2026, 5, 20).valueOf());
        spectator.detectChanges();

        spectator.triggerEventHandler(
            'date-range-calendar',
            'startChange',
            start,
        );

        expect(state.setDate).toHaveBeenCalledWith(start);
        expect(state.setEndDate).toHaveBeenCalledWith(null);
    });

    it('shows the types of the building features after the building settings load', () => {
        vi.useFakeTimers();
        const state = spectator.inject(ScheduleStateService);
        building.set(new Building({ id: 'bld-1' }));
        spectator.detectChanges();
        vi.advanceTimersByTime(500);
        // A building change during the wait starts the wait again
        building.set(new Building({ id: 'bld-2' }));
        spectator.detectChanges();
        // The settings of the building load during the wait
        features = ['desks'];
        vi.advanceTimersByTime(999);
        expect(state.setTypeDefaults).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);
        expect(state.setTypeDefaults).toHaveBeenCalledTimes(1);
        expect(state.setTypeDefaults).toHaveBeenCalledWith('bld-2', {
            desk: true,
            event: false,
            parking: false,
            visitor: false,
            locker: false,
            'group-event': false,
        });
    });
});
