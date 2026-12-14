import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    CalendarEvent,
    OrganisationService,
    SettingsService,
    Space,
    User,
} from '@placeos/common';
import { MockDirective, MockPipe, MockProvider } from 'ng-mocks';
import { AttendeeListComponent } from '../lib/attendee-list.component';

import { DatePipe } from '@angular/common';
import { startMockPlaceClient } from '@placeos/common/tests';
import { deregisterSystem, registerSystem } from '@placeos/ts-client/compat';
import { mockComponent } from 'libs/common/src/tests/test-helpers';
import { BindingDirective } from 'libs/components/src/lib/binding.directive';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { ImageCarouselComponent } from 'libs/components/src/lib/image-carousel.component';
import { InteractiveMapComponent } from 'libs/components/src/lib/interactive-map.component';
import { StatusPillComponent } from 'libs/components/src/lib/status-pill.component';
import { UserAvatarComponent } from 'libs/components/src/lib/user-avatar.component';
import { SpacePipe } from 'libs/events/src/lib/space.pipe';
import { UserPipe } from 'libs/users/src/lib/user.pipe';
import { EventDetailsModalComponent } from '../lib/event-details-modal.component';

import { DIALOG_DATA } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { mockReply } from '@placeos/ts-client/compat';
import { events } from '@placeos/ts-client/staff';
import { TooltipDirective } from 'libs/components/src/lib/controls/tooltip.directive';

// The real events.fn wrappers run; only the staff operations are stubbed.
vi.mock('@placeos/ts-client/staff', { spy: true });

describe('EventDetailsModalComponent', () => {
    let spectator: Spectator<EventDetailsModalComponent>;
    const edit_fn = vi.fn();
    const remove_fn = vi.fn();
    const user_pipe_transform = vi.fn(
        async (user_id: string, lookup_mode?: string) =>
            new User({
                email: user_id,
                name: lookup_mode === 'email-prefix' ? 'Katherine Savage' : '',
            }),
    );
    const createComponent = createComponentFactory({
        component: EventDetailsModalComponent,
        providers: [
            MockProvider(DIALOG_DATA, {
                event: new CalendarEvent({
                    host: 'katherine.savage@royhill.com.au',
                }),
                edit_fn,
                remove_fn,
            }),
            MockProvider(OrganisationService, {
                levelWithID: vi.fn(),
                locationWithID: vi.fn(() => ({ label: 'Building A, Level 2' })),
                buildings: [],
                building: { timezone: 'UTC' } as any,
            }),
            MockProvider(SettingsService, {
                get: vi.fn(),
                time_format: 'h:mm a',
                app_name: 'concierge',
            }),
        ],
        componentProviders: [
            MockProvider(SpacePipe, {
                transform: vi.fn(async () => new Space()),
            }),
        ],
        declarations: [
            mockComponent(ImageCarouselComponent),
            mockComponent(InteractiveMapComponent),
            mockComponent(IconComponent),
            mockComponent(UserAvatarComponent),
            mockComponent(AttendeeListComponent),
            MockPipe(UserPipe, user_pipe_transform),
            MockDirective(BindingDirective),
            mockComponent(StatusPillComponent),
        ],
        imports: [
            CdkMenu,
            CdkMenuItem,
            CdkMenuTrigger,
            MockDirective(TooltipDirective),
            MockPipe(DatePipe),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        spectator = createComponent();
        spectator.inject(DIALOG_DATA).allow_delete = true;
    });

    it('should show images', () => {
        expect('image-carousel').not.toExist();
        spectator.component.event.set(
            new CalendarEvent({
                system: { images: ['test.png'] },
            } as any),
        );
        spectator.detectChanges();
        expect('image-carousel').toExist();
    });

    it('blocks single and series cancellation when Concierge deletion is disabled', () => {
        const data = spectator.inject(DIALOG_DATA);
        data.allow_delete = false;
        const event = new CalendarEvent({
            date: Date.now() + 3600000,
            duration: 60,
        });
        spectator.component.event.set(event);
        expect(spectator.component.can_cancel).toBe(false);
        spectator.component.remove(event, true);
        expect(remove_fn).not.toHaveBeenCalled();
    });

    it('should not delete ended events', () => {
        const event = new CalendarEvent({
            id: 'event-1',
            date: Date.now() - 2 * 60 * 60 * 1000,
            duration: 60,
        });

        spectator.component.remove(event);

        expect(remove_fn).not.toHaveBeenCalled();
    });

    it.each([
        { offset: -5, status: 'busy', can_cancel: false },
        { offset: 0, status: 'busy', can_cancel: false },
        { offset: 5, status: 'busy', can_cancel: true },
        { offset: -5, status: 'pending', can_cancel: true },
        { offset: -5, status: 'free', can_cancel: true },
    ])(
        'should set cancellation to $can_cancel with status $status and start offset $offset minutes',
        async ({ offset, status, can_cancel }) => {
            const event = new CalendarEvent({
                id: 'event-1',
                date: Date.now() + offset * 60 * 1000,
                duration: 60,
            });
            spectator.component.event.set(event);
            spectator.component.room_status.set(status);
            await spectator.fixture.whenStable();

            expect(spectator.component.can_cancel).toBe(can_cancel);
            // The menu items render in an overlay when the menu opens
            const trigger = spectator.query(CdkMenuTrigger);
            trigger.open();
            const cancel_button = spectator
                .queryAll('button[cdkMenuItem]', { root: true })
                .find((button) => button.textContent.includes('delete'));
            expect(!!cancel_button).toBe(can_cancel);
            trigger.close();

            spectator.component.remove(event, false);
            expect(remove_fn).toHaveBeenCalledTimes(can_cancel ? 1 : 0);
        },
    );

    it('should resolve an aliased host name by email prefix', async () => {
        expect(user_pipe_transform).toHaveBeenCalledWith(
            'katherine.savage@royhill.com.au',
            'email-prefix',
        );
        await spectator.fixture.whenStable();
        await vi.waitFor(() => {
            spectator.detectChanges();
            expect('[host]').toHaveText('Katherine Savage');
            expect('[host]').toHaveText('katherine.savage@royhill.com.au');
        });
    });

    it('should resolve the host name from attendee details when the user lookup has no name', async () => {
        user_pipe_transform.mockResolvedValueOnce(
            new User({ email: 'fallback.host@example.com' }),
        );
        spectator.component.event.set(
            new CalendarEvent({
                host: 'fallback.host@example.com',
                attendees: [
                    new User({
                        email: 'FALLBACK.HOST@EXAMPLE.COM',
                        name: 'Fallback Host',
                    }),
                ],
            }),
        );

        await spectator.fixture.whenStable();
        await vi.waitFor(() => {
            spectator.detectChanges();
            expect('[host]').toHaveText('Fallback Host');
        });
    });

    it('should not show the room as checked in when the check-in fails', async () => {
        startMockPlaceClient();
        registerSystem('sys-1', {
            Bookings: [
                {
                    $checkin: () => {
                        throw new Error('offline');
                    },
                },
            ],
        });
        spectator.component.space.set(new Space({ id: 'sys-1' } as any));
        spectator.component.room_status.set('pending');

        await spectator.component.checkin();

        expect(spectator.component.room_status()).toBe('pending');
        expect(spectator.component.checking_in()).toBe(false);
        deregisterSystem('sys-1');
    });

    it('should check in the room for the event start and show it as busy', async () => {
        startMockPlaceClient();
        const checkin = vi.fn().mockReturnValue(true);
        registerSystem('sys-1', { Bookings: [{ $checkin: checkin }] });
        const date = new Date(2028, 5, 15, 10).valueOf();
        spectator.component.event.set(new CalendarEvent({ date }));
        spectator.component.space.set(new Space({ id: 'sys-1' } as any));

        await spectator.component.checkin();

        expect(checkin).toHaveBeenCalledWith(date / 1000);
        expect(spectator.component.room_status()).toBe('busy');
        expect(spectator.component.checking_in()).toBe(false);
        deregisterSystem('sys-1');
    });

    it('should not check in when the event has no room', async () => {
        startMockPlaceClient();
        const checkin = vi.fn();
        registerSystem('sys-1', { Bookings: [{ $checkin: checkin }] });
        spectator.component.space.set(new Space());

        await spectator.component.checkin();

        expect(checkin).not.toHaveBeenCalled();
        expect(spectator.component.room_status()).toBe('');
        deregisterSystem('sys-1');
    });

    it.each([
        { system_id: '', label: 'CALENDAR_EVENT.ROOM_REQUIRED' },
        { system_id: 'other@test.com', label: 'CALENDAR_EVENT.ROOM_REQUIRED' },
        {
            system_id: 'room@test.com',
            label: 'Building A, Level 2 / Boardroom',
        },
        { system_id: 'sys-1', label: 'Building A, Level 2 / Boardroom' },
    ])(
        'should label a catering order for room "$system_id" as "$label"',
        ({ system_id, label }) => {
            spectator.component.event.set(
                new CalendarEvent({
                    resources: [
                        new Space({
                            id: 'sys-1',
                            email: 'room@test.com',
                            display_name: 'Boardroom',
                            zones: ['bld-1', 'lvl-2'],
                        } as any),
                    ],
                }),
            );

            expect(
                spectator.component.cateringRoomLabel({ system_id } as any),
            ).toBe(label);
        },
    );

    it('should count the attendee responses, with needsAction as pending', () => {
        spectator.component.event.set(
            new CalendarEvent({
                attendees: (
                    [
                        'accepted',
                        'declined',
                        'declined',
                        'tentative',
                        'needsAction',
                        'needsAction',
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                    ] as const
                ).map(
                    (response_status, i) =>
                        new User({
                            email: `user-${i}@test.com`,
                            response_status,
                        }),
                ),
            }),
        );

        expect(spectator.component.accept_count()).toBe(1);
        expect(spectator.component.declined_count()).toBe(2);
        expect(spectator.component.pending_count()).toBe(3);
    });

    describe('room metadata', () => {
        /** Load the details of `event` with its room resolved as sys-1 */
        const load = (event: CalendarEvent) => {
            vi.mocked(
                spectator.inject(SpacePipe, true).transform,
            ).mockResolvedValueOnce(new Space({ id: 'sys-1' }));
            spectator.component.event.set(event);
            spectator.component.ngOnInit();
        };

        it('should add the catering in the room metadata to the event', async () => {
            vi.mocked(events.getMetadata).mockResolvedValueOnce(
                mockReply({ catering: [{ id: 'order-1' }] }),
            );

            load(
                new CalendarEvent({
                    id: 'event-1',
                    host: 'host@test.com',
                    system: { id: 'sys-1' },
                    extension_data: { featured: true },
                } as any),
            );

            await vi.waitFor(() =>
                expect(spectator.component.has_catering()).toBe(true),
            );
            const { catering, featured } =
                spectator.component.event().extension_data;
            expect(catering.map(({ id }) => id)).toEqual(['order-1']);
            expect(featured).toBe(true);
            expect(events.getMetadata).toHaveBeenCalledWith(
                expect.objectContaining({ id: 'event-1', system_id: 'sys-1' }),
            );
        });

        it('should not load the room metadata when the event has catering', async () => {
            load(
                new CalendarEvent({
                    id: 'event-1',
                    host: 'host@test.com',
                    system: { id: 'sys-1' },
                    extension_data: { catering: [{ id: 'order-1' }] },
                } as any),
            );

            await vi.waitFor(() =>
                expect(spectator.component.space().id).toBe('sys-1'),
            );
            await spectator.fixture.whenStable();
            expect(events.getMetadata).not.toHaveBeenCalled();
        });
    });

    it('should show attendees', () => {
        expect('attendee-list').not.toExist();
        spectator.click('button[show-attendees]');
        spectator.detectChanges();
        expect('attendee-list').toExist();
    });
});
