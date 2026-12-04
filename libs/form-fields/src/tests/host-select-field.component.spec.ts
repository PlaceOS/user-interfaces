import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { MockComponent, MockProvider } from 'ng-mocks';

import {
    EMPTY_USER,
    OrganisationService,
    SettingsService,
    StaffUser,
    User,
} from '@placeos/common';
import { setCurrentUser } from 'libs/common/src/lib/user-state';
import { HostSelectFieldComponent } from '../lib/host-select-field.component';

// CalendarService and queryCalendars (libs/events) run for real; only the
// staff API operation beneath them is stubbed.
vi.mock('@placeos/ts-client/staff', { spy: true });

import { mockReply } from '@placeos/ts-client/compat';
import { calendars, PlaceCalendarCalendar } from '@placeos/ts-client/staff';
import { mockData } from 'libs/common/src/tests/mock-data';
import { FormFieldComponent } from 'libs/components/src/lib/controls/form-field.component';
import { OptionComponent } from 'libs/components/src/lib/controls/option.component';
import { SelectComponent } from 'libs/components/src/lib/controls/select.component';
import { CalendarService } from 'libs/events/src/lib/calendar.service';

describe('HostSelectFieldComponent', () => {
    let spectator: Spectator<HostSelectFieldComponent>;
    const me = new StaffUser({ id: 'me', name: 'Me', email: 'me@place.tech' });
    const createComponent = createComponentFactory({
        component: HostSelectFieldComponent,
        imports: [
            MockComponent(FormFieldComponent),
            MockComponent(SelectComponent),
            MockComponent(OptionComponent),
            FormsModule,
        ],
        providers: [
            CalendarService,
            MockProvider(OrganisationService, {
                initialised: signal(true),
            } as unknown as Partial<OrganisationService>),
            MockProvider(SettingsService),
        ],
    });

    beforeEach(async () => {
        vi.clearAllMocks();
        setCurrentUser(me);
        vi.mocked(calendars.query).mockResolvedValue(
            mockReply(
                [
                    { id: 'me@place.tech', primary: true, can_edit: true },
                    { id: 'zoe@place.tech', summary: 'Zoe', can_edit: true },
                    { id: 'read-only@place.tech', summary: 'Read Only' },
                    { id: 'amy@place.tech', summary: 'Amy', can_edit: true },
                ].map((item) => mockData(PlaceCalendarCalendar, item)),
            ),
        );
        spectator = createComponent();
        await spectator.fixture.whenStable();
    });

    afterEach(() => setCurrentUser(EMPTY_USER as StaffUser));

    it('should list the current user and editable calendars by name', () => {
        expect(spectator.component.users().map((_) => _.email)).toEqual([
            'amy@place.tech',
            'me@place.tech',
            'zoe@place.tech',
        ]);
    });

    it('should default an empty written value to the current user', () => {
        spectator.component.writeValue(null);
        expect(spectator.component.item()).toBe(me);
        const user = new StaffUser({ email: 'zoe@place.tech' });
        spectator.component.writeValue(user);
        expect(spectator.component.item()).toBe(user);
    });

    it('should emit the listed user for a picked email, or a new user for others', () => {
        const on_change = vi.fn();
        spectator.component.registerOnChange(on_change);

        spectator.component.setValue('zoe@place.tech');
        expect(on_change).toHaveBeenLastCalledWith(
            expect.objectContaining({ email: 'zoe@place.tech', name: 'Zoe' }),
        );

        spectator.component.setValue('other@place.tech');
        const other = on_change.mock.lastCall[0];
        expect(other).toBeInstanceOf(User);
        expect(other.email).toBe('other@place.tech');
    });
});
