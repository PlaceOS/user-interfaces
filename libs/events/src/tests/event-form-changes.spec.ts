import { CalendarEvent } from '@placeos/common';

import { eventFormValue, type EventFormValue } from '../lib/event-form';
import { eventDetailsKey } from '../lib/event-form-changes';

describe('eventDetailsKey', () => {
    const base = eventFormValue(
        new CalendarEvent({
            id: 'event-1',
            title: 'Sync',
            date: new Date(2028, 5, 15, 10).valueOf(),
            duration: 60,
        }),
    );
    /** Details key of the base form value with the given fields */
    const key = (data: Partial<EventFormValue>) =>
        eventDetailsKey({ ...base, ...data });

    it.each([
        '<div>Line one</div><div>Line two</div>',
        '<p>Line one</p><p>Line two​</p>',
        '<div>Line one </div><div> Line two</div>',
    ])('should treat the editor markup of "%s" as unchanged notes', (body) => {
        expect(key({ body })).toBe(key({ body: 'Line one<br>Line two' }));
    });

    it('should treat links with the same attributes in another order as unchanged', () => {
        expect(
            key({ body: '<a title="Agenda" href="/agenda">Agenda</a>' }),
        ).toBe(key({ body: '<a href="/agenda" title="Agenda">Agenda</a>' }));
    });

    it('should see a change of formatting in the notes', () => {
        expect(key({ body: '<b>Line one</b>' })).not.toBe(
            key({ body: 'Line one' }),
        );
    });

    it('should compare the rooms by email, in any order and case', () => {
        // Plain objects, as `Space` already lower-cases its email
        const rooms = (...emails: string[]) =>
            emails.map((email) => ({ email }));

        expect(
            key({ resources: rooms('Room-1@test.com', 'room-2@test.com') }),
        ).toBe(key({ resources: rooms('room-2@test.com', 'room-1@test.com') }));
        expect(key({ resources: rooms('room-1@test.com') })).not.toBe(
            key({ resources: rooms('room-1@test.com', 'room-2@test.com') }),
        );
    });
});
