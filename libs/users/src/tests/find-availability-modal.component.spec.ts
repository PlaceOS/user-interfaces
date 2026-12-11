vi.mock('@placeos/ts-client', { spy: true });
vi.mock('@placeos/ts-client/staff', { spy: true });

import { FormsModule } from '@angular/forms';
import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import { User } from '@placeos/common';
import { mockReply } from '@placeos/ts-client/compat';
import { calendars, CalendarsAvailability } from '@placeos/ts-client/staff';
import { getUnixTime } from 'date-fns';
import { MockComponent, MockProvider } from 'ng-mocks';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { mockData } from 'libs/common/src/tests/mock-data';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { UserAvatarComponent } from 'libs/components/src/lib/user-avatar.component';
import { DateFieldComponent } from 'libs/form-fields/src/lib/date-field.component';
import { UserSearchFieldComponent } from 'libs/form-fields/src/lib/user-search-field.component';
import {
    FindAvailabilityData,
    FindAvailabilityModalComponent,
} from '../lib/find-availability-modal/find-availability-modal.component';
import { UserAvailabilityComponent } from '../lib/find-availability-modal/user-availability.component';

const freeBusy = vi.mocked(calendars.freeBusy);

const HOST = new User({ email: 'host@place.tech', name: 'Host' });
const NINE_AM = new Date('2030-06-01T09:00:00').valueOf();

/** Create the modal factory with the given dialog data */
const modalFactory = (data: Partial<FindAvailabilityData>) =>
    createComponentFactory({
        component: FindAvailabilityModalComponent,
        declarations: [
            MockComponent(IconComponent),
            MockComponent(UserAvatarComponent),
            MockComponent(DateFieldComponent),
            MockComponent(UserSearchFieldComponent),
            MockComponent(UserAvailabilityComponent),
        ],
        providers: [
            MockProvider(DialogRef),
            { provide: DIALOG_DATA, useValue: data },
        ],
        imports: [FormsModule],
    });

describe('FindAvailabilityModalComponent dialog data', () => {
    const caller_users = [new User({ email: 'a@place.tech' })];
    const createComponent = modalFactory({ host: HOST, users: caller_users });

    beforeEach(() => freeBusy.mockResolvedValue(mockReply([])));
    afterEach(() => vi.useRealTimers());

    it('should default to now and one hour without a date or duration', () => {
        vi.useFakeTimers({ now: NINE_AM, toFake: ['Date'] });
        const spectator = createComponent();
        expect(spectator.component.date()).toBe(NINE_AM);
        expect(spectator.component.duration()).toBe(60);
    });

    it('should not change the caller user list when adding users', () => {
        const spectator = createComponent();
        spectator.component.addUser(new User({ email: 'b@place.tech' }));
        expect(caller_users).toHaveLength(1);
    });
});

describe('FindAvailabilityModalComponent', () => {
    let spectator: Spectator<FindAvailabilityModalComponent>;
    const createComponent = modalFactory({
        host: HOST,
        users: [new User({ email: 'a@place.tech', name: 'Alice' })],
        date: NINE_AM,
        duration: 90,
    });

    /** Fire a touch event with one touch point on the window */
    const touch = (type: string, clientX = 0) => {
        const event = new Event(type);
        Object.defineProperty(event, 'touches', { value: [{ clientX }] });
        return event as TouchEvent;
    };

    beforeEach(() => {
        freeBusy.mockReset();
        freeBusy.mockResolvedValue(mockReply([]));
        spectator = createComponent();
    });
    afterEach(() => vi.useRealTimers());

    it('should seed users, date and duration from the dialog data', () => {
        expect(spectator.component.users().map((u) => u.email)).toEqual([
            'a@place.tech',
        ]);
        expect(spectator.component.date()).toBe(NINE_AM);
        expect(spectator.component.duration()).toBe(90);
        expect(spectator.component.host).toBe(HOST);
    });

    it('should show an unnamed attendee email instead of the host email', () => {
        spectator.component.users.set([
            new User({ email: 'unnamed@place.tech' }),
        ]);
        spectator.detectChanges();

        expect(spectator.query('[person]')?.textContent).toContain(
            'unnamed@place.tech',
        );
        expect(spectator.query('[person]')?.textContent).not.toContain(
            HOST.email,
        );
    });

    it('should add a new user and clear the search selection', () => {
        const bob = new User({ email: 'b@place.tech', name: 'Bob' });
        spectator.component.user.set(bob);
        spectator.component.addUser(bob);
        expect(spectator.component.users().map((u) => u.email)).toEqual([
            'a@place.tech',
            'b@place.tech',
        ]);
        expect(spectator.component.user()).toBeUndefined();
    });

    it('should not add a user again when the email differs only in case', () => {
        // the user search field emits the search result, then the same user
        // with the stored PlaceOS details, whose email case can differ
        spectator.component.addUser(
            new User({ email: 'carol@place.tech', name: 'Carol' }),
        );
        spectator.component.addUser(
            new User({ email: 'Carol@Place.Tech', name: 'Carol Smith' }),
        );
        expect(spectator.component.users().length).toBe(2);
        expect(spectator.component.users()[1].name).toBe('Carol Smith');
    });

    it('should remove a user whose email differs only in case', () => {
        spectator.component.removeUser(
            new User({ email: 'A@PLACE.TECH', name: 'Alice' }),
        );
        expect(spectator.component.users().length).toBe(0);
    });

    it('should ignore adding a falsy user', () => {
        spectator.component.addUser(undefined);
        expect(spectator.component.users().length).toBe(1);
    });

    it('should flag a date on the current day as today', () => {
        spectator.component.onDateChange(Date.now());
        expect(spectator.component.today()).toBe(true);
        spectator.component.onDateChange(NINE_AM);
        expect(spectator.component.today()).toBe(false);
    });

    it('should disable the past hours of today only', () => {
        vi.useFakeTimers({
            now: new Date('2030-06-01T09:30:00'),
            toFake: ['Date'],
        });
        spectator = createComponent();
        const disabled = () =>
            spectator
                .queryAll('[hour]')
                .map((hour) => hour.getAttribute('disabled'));
        // 00:00 to 08:00 have passed; the current 09:00 hour is open
        expect(disabled()).toEqual([
            ...new Array(9).fill('true'),
            ...new Array(15).fill('false'),
        ]);
        spectator.component.onDateChange(NINE_AM + 24 * 60 * 60 * 1000);
        spectator.detectChanges();
        expect(disabled()).toEqual(new Array(24).fill('false'));
    });

    it('should map busy periods to positions keyed by lower case email', async () => {
        const start = new Date('2030-06-01T06:00:00');
        const starts_at = getUnixTime(start);
        freeBusy.mockResolvedValue(
            mockReply([
                mockData(CalendarsAvailability, {
                    id: 'A@PLACE.TECH',
                    availability: [
                        {
                            status: 'busy',
                            starts_at,
                            ends_at: starts_at + 90 * 60,
                        },
                        { status: 'free', starts_at, ends_at: starts_at + 60 },
                    ],
                }),
            ]),
        );
        spectator = createComponent();
        await vi.waitFor(() =>
            expect(spectator.component.availability()['a@place.tech']).toEqual([
                {
                    date: start.valueOf(),
                    duration: 90,
                    start: 25,
                    size: 6.25,
                },
            ]),
        );
        expect(freeBusy).toHaveBeenLastCalledWith(
            expect.objectContaining({
                calendars: 'host@place.tech,a@place.tech',
                period_start: getUnixTime(new Date('2030-06-01T00:00:00')),
                period_end: getUnixTime(new Date('2030-06-01T23:59:59')),
            }),
            expect.anything(),
        );
    });

    it('should not request free/busy again for a new time on the same day', async () => {
        await vi.waitFor(() => expect(freeBusy).toHaveBeenCalled());
        freeBusy.mockClear();
        // The timeline scrolls after 300ms, and jsdom has no `scrollTo`
        spectator.query<HTMLElement>('[scroll]')!.scrollTo = () => undefined;
        spectator.component.onDateChange(NINE_AM + 2 * 60 * 60 * 1000);
        // Wait longer than the 300ms date debounce
        await new Promise((resolve) => setTimeout(resolve, 350));
        await spectator.fixture.whenStable();
        expect(freeBusy).not.toHaveBeenCalled();
    });

    it('should request free/busy again for an added user and for a new day', async () => {
        // The timeline scrolls after 300ms, and jsdom has no `scrollTo`
        spectator.query<HTMLElement>('[scroll]')!.scrollTo = () => undefined;
        await vi.waitFor(() => expect(freeBusy).toHaveBeenCalled());
        spectator.component.addUser(new User({ email: 'B@Place.Tech' }));
        await vi.waitFor(() =>
            expect(freeBusy).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    calendars: 'host@place.tech,a@place.tech,b@place.tech',
                }),
                expect.anything(),
            ),
        );
        spectator.component.onDateChange(NINE_AM + 24 * 60 * 60 * 1000);
        await vi.waitFor(() =>
            expect(freeBusy).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    period_start: getUnixTime(new Date('2030-06-02T00:00:00')),
                    period_end: getUnixTime(new Date('2030-06-02T23:59:59')),
                }),
                expect.anything(),
            ),
        );
    });

    it('should show no busy periods when the free/busy request fails', async () => {
        freeBusy.mockRejectedValue(new Error('nope'));
        spectator = createComponent();
        await vi.waitFor(() => expect(freeBusy).toHaveBeenCalled());
        await spectator.fixture.whenStable();
        expect(spectator.component.availability()).toEqual({});
    });

    it('should scroll the timeline to just before the selected time', () => {
        vi.useFakeTimers({ toFake: ['setTimeout'] });
        spectator = createComponent();
        const container = spectator.query<HTMLElement>('[scroll]')!;
        container.scrollTo = ((x: number) => {
            container.scrollLeft = x;
        }) as typeof container.scrollTo;
        vi.advanceTimersByTime(300);
        // 9:00 at 80px per hour, less 48px so the selection is not at the edge
        expect(spectator.component.offset_x()).toBe(9 * 80 - 48);
    });

    it('should move the selection by dragging, in 5 minute steps and not into the past', () => {
        vi.useFakeTimers({
            now: new Date('2030-06-01T08:30:00'),
            toFake: ['Date'],
        });
        const minutes = (n: number) => NINE_AM + n * 60 * 1000;
        expect(spectator.component.selection_left()).toBe(45);
        expect(spectator.component.selection_width()).toBe(7.5);
        spectator.component.startMovePeriod(
            new MouseEvent('mousedown', { clientX: 500 }),
        );
        expect(spectator.component.move_time()).toBe(true);
        // 80px is one hour; 10px is 7.5 minutes, which rounds down to 5
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 580 }));
        expect(spectator.component.date()).toBe(minutes(60));
        expect(spectator.component.selection_left()).toBe(50);
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 490 }));
        expect(spectator.component.date()).toBe(minutes(-5));
        // 08:00 is before the current time, so the last valid time is kept
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 420 }));
        expect(spectator.component.date()).toBe(minutes(-5));
        window.dispatchEvent(new MouseEvent('mouseup'));
        expect(spectator.component.move_time()).toBe(false);
    });

    it('should move the selection with touch events', () => {
        vi.useFakeTimers({
            now: new Date('2030-06-01T08:30:00'),
            toFake: ['Date'],
        });
        spectator.component.startMovePeriod(touch('touchstart', 500));
        expect(spectator.component.move_time()).toBe(true);
        window.dispatchEvent(touch('touchmove', 580));
        expect(spectator.component.date()).toBe(NINE_AM + 60 * 60 * 1000);
        window.dispatchEvent(touch('touchend'));
        expect(spectator.component.move_time()).toBe(false);
        window.dispatchEvent(touch('touchmove', 660));
        expect(spectator.component.date()).toBe(NINE_AM + 60 * 60 * 1000);
    });

    it('should resize the duration by dragging, down to 30 minutes', () => {
        // The 24 hour timeline is 1920px wide, so 80px is one hour
        spectator.component.startMoveDuration(
            new MouseEvent('mousedown', { clientX: 500 }),
        );
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 580 }));
        expect(spectator.component.duration()).toBe(150);
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 0 }));
        expect(spectator.component.duration()).toBe(30);
        window.dispatchEvent(new MouseEvent('mouseup'));
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: 660 }));
        expect(spectator.component.duration()).toBe(30);
    });
});
