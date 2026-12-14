import { Injector } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Booking, CalendarEvent, SettingsService, User } from '@placeos/common';

import {
    attendeeFlagsFrom,
    eventFormValue,
    generateEventForm,
} from '../lib/event-form';
import { generateSystemsFormFields } from '../lib/space.utilities';
import {
    meetingDateLimit,
    multipleSpacesEnabled,
    newCalendarEventFromBooking,
    organiserTimezone,
} from '../lib/utilities';

describe('utilities', () => {
    let injector: Injector;

    beforeEach(() => {
        injector = TestBed.inject(Injector);
    });

    it('includes the repeated last hour of the final meeting day', () => {
        vi.useFakeTimers({ toFake: ['Date'] });
        try {
            vi.setSystemTime(Date.parse('2026-04-03T14:00:00Z'));
            expect(meetingDateLimit(1, 'America/Santiago')).toBe(
                Date.parse('2026-04-05T03:59:59.999Z'),
            );
        } finally {
            vi.useRealTimers();
        }
    });

    describe('generateEventForm', () => {
        it('should disable start date for in-progress edited events', () => {
            const now = Date.now();
            const event = new CalendarEvent({
                id: 'evt-1',
                date: now - 30 * 60 * 1000,
                duration: 60,
            });

            const { form } = TestBed.runInInjectionContext(() =>
                generateEventForm(event, undefined, injector),
            );

            expect(form.date().disabled()).toBe(true);
        });

        it('should disable start date for started edited events', () => {
            const now = Date.now();
            const event = new CalendarEvent({
                id: 'evt-2',
                date: now - 5 * 60 * 1000,
                duration: 60,
            });

            const { form } = TestBed.runInInjectionContext(() =>
                generateEventForm(event, undefined, injector),
            );

            expect(form.date().disabled()).toBe(true);
        });

        it('should allow start date edits for completed events', () => {
            const now = Date.now();
            const event = new CalendarEvent({
                id: 'evt-3',
                date: now - 2 * 60 * 60 * 1000,
                duration: 30,
            });

            const { form } = TestBed.runInInjectionContext(() =>
                generateEventForm(event, undefined, injector),
            );

            expect(form.date().disabled()).toBe(false);
        });

        it('should keep the start date editable after updating an unlocked form', () => {
            const { model, form } = TestBed.runInInjectionContext(() =>
                generateEventForm(undefined, undefined, injector),
            );

            expect(form.date().disabled()).toBe(false);

            model.update((m) => ({ ...m, title: 'Update' }));
            expect(form.date().disabled()).toBe(false);
        });

        it('should keep the start date locked after updating a locked form', () => {
            const event = new CalendarEvent({
                id: 'evt-locked',
                date: Date.now() - 5 * 60 * 1000,
                duration: 60,
            });
            const { model, form } = TestBed.runInInjectionContext(() =>
                generateEventForm(event, undefined, injector),
            );

            expect(form.date().disabled()).toBe(true);

            model.update((m) => ({ ...m, title: 'Update' }));
            expect(form.date().disabled()).toBe(true);
        });

        it('should coerce undefined writes back to typed defaults so [formField] bindings survive', () => {
            const { model, form } = TestBed.runInInjectionContext(() =>
                generateEventForm(new CalendarEvent(), undefined, injector),
            );

            model.update((m) => ({ ...m, host: undefined }));

            // Sanitisation happens synchronously at the update() boundary, so
            // the field is never removed from the FieldTree.
            expect(typeof form.host).toBe('function');
            expect(model().host).toBeDefined();
        });

        it('should not loop when catering already has the current event time', () => {
            const date = Date.now();
            const { model } = TestBed.runInInjectionContext(() =>
                generateEventForm(
                    new CalendarEvent({ date, duration: 30 }),
                    undefined,
                    injector,
                ),
            );
            const catering = [{ id: 'order-1', event: { date, duration: 30 } }];

            model.update((m) => ({ ...m, catering }));
            TestBed.flushEffects();
            const synced_catering = model().catering;
            TestBed.flushEffects();

            expect(model().catering).toBe(synced_catering);
        });

        it.each([
            { _pattern: 'weekly', days: [3] },
            { _pattern: 'custom_display', days: [1] },
            { _pattern: 'none', days: [1] },
        ])(
            'should set the recurrence weekday from a new date only for $_pattern patterns that follow the date',
            ({ _pattern, days }) => {
                // 2028-06-12 is a Monday, 2028-06-14 is a Wednesday
                const monday = new Date(2028, 5, 12, 9).valueOf();
                const wednesday = new Date(2028, 5, 14, 9).valueOf();
                const { model } = TestBed.runInInjectionContext(() =>
                    generateEventForm(
                        new CalendarEvent({ date: monday, duration: 30 }),
                        undefined,
                        injector,
                    ),
                );
                model.update((m) => ({
                    ...m,
                    recurrence: {
                        pattern: 'weekly',
                        _pattern,
                        days_of_week: [1],
                    },
                }));
                TestBed.flushEffects();

                model.update((m) => ({ ...m, date: wednesday }));
                TestBed.flushEffects();

                expect(model().recurrence.days_of_week).toEqual(days);
            },
        );

        it('should not create a recurrence when the date of a one-off event changes', () => {
            const { model } = TestBed.runInInjectionContext(() =>
                generateEventForm(
                    new CalendarEvent({ date: Date.now(), duration: 30 }),
                    undefined,
                    injector,
                ),
            );

            model.update((m) => ({
                ...m,
                date: m.date + 24 * 60 * 60 * 1000,
            }));
            TestBed.flushEffects();

            expect(model().recurrence?.days_of_week).toBeUndefined();
        });
    });

    describe('generateSystemsFormFields', () => {
        it('should not reuse the source features array', () => {
            const system = { id: 'room-1', features: ['Display'] } as any;
            const { model, form } = TestBed.runInInjectionContext(() =>
                generateSystemsFormFields(system, injector),
            );

            model.update((m) => ({
                ...m,
                features: [...(m.features || []), 'Whiteboard'],
            }));

            expect(system.features).toEqual(['Display']);
            expect(form.features().value()).toEqual(['Display', 'Whiteboard']);
        });
    });

    describe('attendee flags', () => {
        const flagged_event = () =>
            new CalendarEvent({
                id: 'evt-flags',
                host: 'host@example.com',
                attendees: [
                    new User({ email: 'one@example.com', name: 'One' }),
                    new User({ email: 'two@example.com', name: 'Two' }),
                ],
                extension_data: {
                    attendee_flags: {
                        'one@example.com': {
                            international: true,
                            visitor_internal_or_external: 'external',
                        },
                    },
                },
            });

        it('should apply stored flags onto the matching attendee', () => {
            const value = eventFormValue(flagged_event());
            const flagged = value.attendees[0];
            const plain = value.attendees[1];
            expect(flagged.extension_data.international).toBe(true);
            expect(flagged.extension_data.visitor_internal_or_external).toBe(
                'external',
            );
            expect(plain.extension_data.international).toBeUndefined();
        });

        it('should collect flags from the attendees of a form value', () => {
            const value = eventFormValue(flagged_event());
            expect(attendeeFlagsFrom(value.attendees)).toEqual({
                'one@example.com': {
                    international: true,
                    visitor_internal_or_external: 'external',
                },
            });
        });

        it('should round trip flags through a save and reload', () => {
            const saved = attendeeFlagsFrom(
                eventFormValue(flagged_event()).attendees,
            );
            const reloaded = eventFormValue(
                new CalendarEvent({
                    id: 'evt-flags',
                    attendees: [new User({ email: 'one@example.com' })],
                    extension_data: { attendee_flags: saved },
                }),
            );
            expect(reloaded.attendees[0].extension_data.international).toBe(
                true,
            );
            expect(
                reloaded.attendees[0].extension_data
                    .visitor_internal_or_external,
            ).toBe('external');
        });

        it('should not invent flags for attendees without them', () => {
            const value = eventFormValue(
                new CalendarEvent({
                    attendees: [new User({ email: 'plain@example.com' })],
                }),
            );
            expect(attendeeFlagsFrom(value.attendees)).toEqual({});
        });
    });

    describe('multipleSpacesEnabled', () => {
        const settings = (values: Record<string, unknown>) =>
            ({ get: (key: string) => values[key] }) as SettingsService;

        it('should accept the current or the legacy setting', () => {
            expect(multipleSpacesEnabled(settings({}))).toBe(false);
            expect(
                multipleSpacesEnabled(
                    settings({ 'app.events.multiple_spaces': true }),
                ),
            ).toBe(true);
            expect(
                multipleSpacesEnabled(
                    settings({ 'app.events.allow_multiple_spaces': true }),
                ),
            ).toBe(true);
        });

        it('should ignore values that are not exactly true', () => {
            expect(
                multipleSpacesEnabled(
                    settings({ 'app.events.multiple_spaces': 'true' }),
                ),
            ).toBe(false);
        });
    });

    describe('organiserTimezone', () => {
        const organiser = (extension_data: Record<string, unknown>) =>
            ({ extension_data }) as unknown as User;

        it('should read either timezone field of the organiser', () => {
            expect(
                organiserTimezone(organiser({ timezone: 'Europe/London' })),
            ).toBe('Europe/London');
            expect(
                organiserTimezone(organiser({ time_zone: 'Asia/Tokyo' })),
            ).toBe('Asia/Tokyo');
        });

        it('should return an empty string without a text timezone', () => {
            expect(organiserTimezone(undefined)).toBe('');
            expect(organiserTimezone(organiser({ timezone: 10 }))).toBe('');
        });
    });

    describe('newCalendarEventFromBooking', () => {
        const booking = (fields: Partial<Booking>) =>
            new Booking({
                id: 'booking-1',
                user_id: 'host-1',
                user_name: 'Host',
                user_email: 'host@example.com',
                attendees: [new User({ email: 'guest@example.com' })],
                ...fields,
            });

        it('should make the booking user the host', () => {
            const event = newCalendarEventFromBooking(booking({}));
            expect(event.id).toBe('booking-1');
            expect(event.host).toBe('host@example.com');
            expect(event.from_bookings).toBe(true);
            expect(event.attendees.map((_) => _.email)).toEqual([
                'host@example.com',
                'guest@example.com',
            ]);
        });

        it('should add the visitor of a visitor booking as an attendee', () => {
            const event = newCalendarEventFromBooking(
                booking({
                    booking_type: 'visitor',
                    asset_id: 'visitor@example.com',
                    asset_name: 'Visitor',
                }),
            );
            expect(event.attendees.map((_) => _.email)).toEqual([
                'host@example.com',
                'visitor@example.com',
                'guest@example.com',
            ]);
            expect(event.attendees[1].name).toBe('Visitor');
        });
    });
});
