import { createComponentFactory, Spectator } from '@ngneat/spectator/vitest';
import {
    currentUser,
    MapsPeopleService,
    OrganisationService,
    settingSignal,
    SettingsService,
} from '@placeos/common';
import { createSettingsServiceMock } from '@placeos/common/tests';
import { MockComponent, MockDirective, MockProvider } from 'ng-mocks';
import type { Mock } from 'vitest';

import { Booking } from '@placeos/common';
import { IconComponent } from 'libs/components/src/lib/icon.component';
import { ImageCarouselComponent } from 'libs/components/src/lib/image-carousel.component';
import { InteractiveMapComponent } from 'libs/components/src/lib/interactive-map.component';
import { StatusPillComponent } from 'libs/components/src/lib/status-pill.component';
import { BehaviorSubject, NEVER, of } from 'rxjs';
import { BookingDetailsModalComponent } from '../lib/booking-details-modal.component';

// `checkinBooking` runs for real; only the ts-client `post` beneath it is
// stubbed so the check-in request resolves.
vi.mock('@placeos/ts-client/staff', { spy: true });

import { Dialog, DIALOG_DATA } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { mockReply } from '@placeos/ts-client/compat';
import {
    bookings,
    type Booking as StaffBooking,
} from '@placeos/ts-client/staff';

/** Reply of a staff booking operation with partial test data */
const bookingReply = (data: Partial<StaffBooking>) =>
    mockReply({ ...data } as StaffBooking);

describe('BookingDetailsModalComponent', () => {
    let spectator: Spectator<BookingDetailsModalComponent>;
    const refresh_fn = vi.fn();
    const edit_fn = vi.fn();
    const remove_fn = vi.fn();
    const end_fn = vi.fn();
    const createComponent = createComponentFactory({
        component: BookingDetailsModalComponent,
        providers: [
            MockProvider(DIALOG_DATA, {
                booking: new Booking({
                    id: '101',
                    booking_type: 'desk',
                    type: 'desk',
                    asset_id: 'desk-1',
                    asset_name: 'Desk 1',
                    date: Date.now(),
                    duration: 60,
                    status: 'approved',
                }),
                edit_fn,
                remove_fn,
                end_fn,
                refresh_fn,
            }),
            MockProvider(OrganisationService, {
                levelWithID: vi.fn(),
                buildings: [],
            }),
            MockProvider(SettingsService, createSettingsServiceMock()),
            MockProvider(MapsPeopleService, {
                use_mapsindoors$: new BehaviorSubject(false),
            } as any),
        ],
        declarations: [
            MockComponent(ImageCarouselComponent),
            MockComponent(InteractiveMapComponent),
            MockComponent(IconComponent),
            MockComponent(StatusPillComponent),
        ],
        imports: [
            MockDirective(CdkMenu),
            MockDirective(CdkMenuItem),
            MockDirective(CdkMenuTrigger),
        ],
    });

    beforeEach(() => {
        vi.clearAllMocks();
        spectator = createComponent();
    });

    it('should show images', () => {
        expect('image-carousel').not.toExist();
        spectator.component.booking.set(
            new Booking({
                extension_data: { images: [''] },
            }),
        );
        spectator.detectChanges();
        expect('image-carousel').toExist();
    });

    const hasMenuTrigger = () =>
        spectator
            .queryAll('[actions] button')
            .some((_) => _.textContent?.includes('more_horiz'));

    it('should not delete ended bookings', () => {
        const booking = new Booking({
            id: '101',
            booking_type: 'desk',
            type: 'desk',
            checked_out_at: Math.floor(Date.now() / 1000) - 60,
            date: Date.now(),
            duration: 60,
            status: 'approved',
        });

        spectator.component.remove(booking);

        expect(remove_fn).not.toHaveBeenCalled();
    });

    it('should end instead of cancel an ongoing checked-in visitor booking', () => {
        const booking = new Booking({
            id: 'visitor-booking-1',
            booking_type: 'visitor',
            type: 'visitor',
            checked_in: true,
            date: Date.now() - 30 * 60 * 1000,
            duration: 60,
            status: 'approved',
        });
        spectator.component.booking.set(booking);

        expect(spectator.component.is_in_progress()).toBe(true);
        expect(spectator.component.can_cancel()).toBe(false);

        spectator.component.remove(booking, false);

        expect(remove_fn).not.toHaveBeenCalled();
    });

    it('should hide the action menu for a booking checked in before its start', () => {
        const booking = new Booking({
            id: 'desk-booking-1',
            booking_type: 'desk',
            type: 'desk',
            asset_id: 'desk-1',
            checked_in: true,
            date: Date.now() + 10 * 60 * 1000,
            duration: 60,
            status: 'approved',
        });
        spectator.component.booking.set(booking);
        spectator.detectChanges();

        expect('[actions]').toExist();
        expect(spectator.component.has_menu_actions()).toBe(false);
        expect(hasMenuTrigger()).toBe(false);

        spectator.component.booking.set(
            new Booking({
                ...booking.toJSON(),
                date: Date.now() - 10 * 60 * 1000,
            }),
        );
        spectator.detectChanges();

        expect(spectator.component.has_menu_actions()).toBe(true);
        expect(hasMenuTrigger()).toBe(true);
    });

    it('should allow cancelling a visitor booking before check-in', () => {
        const booking = new Booking({
            id: 'visitor-booking-1',
            booking_type: 'visitor',
            type: 'visitor',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            status: 'approved',
        });
        spectator.component.booking.set(booking);

        expect(spectator.component.can_cancel()).toBe(true);

        spectator.component.remove(booking, false);

        expect(remove_fn).toHaveBeenCalledWith(booking, false);
    });

    it('should hide the action controls for a cancelled desk booking', () => {
        const booking = new Booking({
            id: 'desk-booking-1',
            booking_type: 'desk',
            type: 'desk',
            asset_id: 'desk-1',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            status: 'approved',
        });
        spectator.component.booking.set(booking);
        spectator.detectChanges();
        expect('[actions]').toExist();
        expect(spectator.component.can_edit()).toBe(true);
        expect(spectator.component.can_cancel()).toBe(true);

        spectator.component.booking.set(
            new Booking({ ...booking.toJSON(), deleted: true }),
        );
        spectator.detectChanges();

        expect(spectator.component.show_actions()).toBe(false);
        expect('[actions]').not.toExist();
        expect(spectator.component.can_edit()).toBe(false);
        expect(spectator.component.can_cancel()).toBe(false);
        expect(spectator.component.booking_status()).toBe('error');
    });

    it('should keep the group delete action for a cancelled group member', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'desk',
                type: 'desk',
                parent_id: 'booking-group',
                user_email: currentUser().email,
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                deleted: true,
                linked_parent_booking: {
                    id: 'booking-group',
                    booking_type: 'group',
                    user_email: currentUser().email,
                    date: Date.now() + 60 * 60 * 1000,
                    duration: 60,
                    status: 'approved',
                },
            } as any),
        );
        spectator.detectChanges();

        expect(spectator.component.can_manage_group()).toBe(true);
        expect(spectator.component.show_actions()).toBe(true);
        expect('[actions]').toExist();
        expect(spectator.component.can_edit()).toBe(false);
        expect(spectator.component.can_cancel()).toBe(false);
    });

    it('should block actions after a visitor booking is cancelled', () => {
        const allow_editing = settingSignal('visitors.allow_editing', false);
        const previous_value = allow_editing();
        allow_editing.set(true);
        const booking = new Booking({
            id: 'visitor-booking-1',
            booking_type: 'visitor',
            date: Date.now() + 60 * 60 * 1000,
            duration: 60,
            status: 'cancelled',
        });
        try {
            spectator.component.booking.set(
                new Booking({
                    ...booking.toJSON(),
                    status: 'approved',
                }),
            );
            expect(spectator.component.can_edit()).toBe(true);
            expect(spectator.component.can_cancel()).toBe(true);
            spectator.component.booking.set(booking);
            expect(spectator.component.can_edit()).toBe(false);
            expect(spectator.component.can_cancel()).toBe(false);
            expect(spectator.component.booking_status()).toBe('error');
            spectator.component.remove(booking, false);
            expect(remove_fn).not.toHaveBeenCalled();
        } finally {
            allow_editing.set(previous_value);
        }
    });

    it('should offer cancel but not edit for a rejected booking', () => {
        const allow_editing = settingSignal('visitors.allow_editing', false);
        const previous_value = allow_editing();
        allow_editing.set(true);
        try {
            for (const booking_type of ['desk', 'visitor']) {
                spectator.component.booking.set(
                    new Booking({
                        id: `rejected-${booking_type}`,
                        booking_type,
                        asset_id: 'desk-1',
                        date: Date.now() + 60 * 60 * 1000,
                        duration: 60,
                        rejected: true,
                    } as any),
                );
                expect(spectator.component.can_edit()).toBe(false);
                expect(spectator.component.can_cancel()).toBe(true);
            }
        } finally {
            allow_editing.set(previous_value);
        }
    });

    it('should hide all actions for a cancelled booking', () => {
        const booking = new Booking({
            id: 'booking-2',
            booking_type: 'desk',
            asset_id: 'desk-2',
            date: Date.now() + 5 * 60 * 1000,
            duration: 60,
            status: 'approved',
        });
        spectator.component.booking.set(booking);
        spectator.detectChanges();
        expect('[actions]').toExist();
        spectator.component.booking.set(
            new Booking({ ...booking, status: 'cancelled' } as any),
        );
        spectator.detectChanges();
        expect('[actions]').not.toExist();
    });

    it('should show cancel series for a recurring booking by default', () => {
        spectator.component.booking.set(
            new Booking({
                id: '101',
                booking_type: 'desk',
                type: 'desk',
                instance: Math.floor(Date.now() / 1000),
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                status: 'approved',
            }),
        );

        expect(spectator.component.allow_series_delete()).toBe(true);
    });

    it('should hide cancel series for an assigned booking by default', () => {
        spectator.component.booking.set(
            new Booking({
                id: '101',
                booking_type: 'locker',
                type: 'locker',
                instance: Math.floor(Date.now() / 1000),
                date: Date.now() + 60 * 60 * 1000,
                duration: 60,
                status: 'approved',
                extension_data: { is_assigned: true },
            }),
        );

        expect(spectator.component.allow_series_delete()).toBe(false);
    });

    it('should read series delete settings from the plural type, then the type, then bookings', () => {
        const get = spectator.inject(SettingsService).get as Mock;
        const allowed = (
            settings: Record<string, boolean>,
            assigned = false,
        ) => {
            get.mockImplementation((key: string) => settings[key]);
            spectator.component.booking.set(
                new Booking({
                    booking_type: 'desk',
                    type: 'desk',
                    extension_data: { is_assigned: assigned },
                }),
            );
            return spectator.component.allow_series_delete();
        };
        try {
            expect(
                allowed({
                    'app.desks.allow_series_delete': true,
                    'app.desk.allow_series_delete': false,
                    'app.bookings.allow_series_delete': false,
                }),
            ).toBe(true);
            expect(
                allowed({
                    'app.desk.allow_series_delete': false,
                    'app.bookings.allow_series_delete': true,
                }),
            ).toBe(false);
            expect(allowed({ 'app.bookings.allow_series_delete': false })).toBe(
                false,
            );
            // Assigned bookings use their own setting
            expect(
                allowed(
                    {
                        'app.desks.allow_series_delete': false,
                        'app.bookings.allow_assigned_series_delete': true,
                    },
                    true,
                ),
            ).toBe(true);
        } finally {
            get.mockImplementation(() => undefined);
        }
    });

    it('should format visitor name nicely in booking details', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'visitor',
                asset_name: 'jane.doe@example.com',
                asset_id: 'jane.doe@example.com',
            }),
        );

        expect(spectator.component.visitor_display_name()).toBe('Jane Doe');
        expect(spectator.component.visitor_email_label()).toBe(
            'jane.doe@example.com',
        );
    });

    it('should show booking title as display title and visitor name separately', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'visitor',
                title: 'Vendor Interview',
                description: 'Vendor Interview',
                asset_name: 'Vendor Interview',
                asset_id: 'visitor.one@example.com',
                attendees: [
                    { name: 'Visitor One', email: 'visitor.one@example.com' },
                ],
            } as any),
        );

        expect(spectator.component.display_title()).toBe('Vendor Interview');
        expect(spectator.component.visitor_display_name()).toBe('Visitor One');
    });

    it('should refresh parent state after toggling checked in', async () => {
        vi.mocked(bookings.checkIn).mockResolvedValue(
            bookingReply({ id: 101, checked_in: true }),
        );

        await spectator.component.toggleCheckedIn();

        expect(refresh_fn).toHaveBeenCalled();
        expect(spectator.component.booking().checked_in).toBe(true);
    });

    it('should keep the booking and report the error when check-in fails', async () => {
        vi.mocked(bookings.checkIn).mockResolvedValue({
            ok: false,
            error: {
                kind: 'http',
                status: 409,
                message: 'Desk is not available',
                body: { error: 'Desk is not available' },
                text: null,
            },
        });

        await expect(spectator.component.toggleCheckedIn()).rejects.toBe(
            'Desk is not available',
        );

        expect(spectator.component.booking().checked_in).toBe(false);
        expect(spectator.component.checking_in()).toBe(false);
        expect(refresh_fn).not.toHaveBeenCalled();
    });

    it('should confirm before checking out', async () => {
        const dialog: Dialog = (spectator.component as any)._dialog;
        vi.spyOn(dialog, 'open').mockReturnValue({
            componentInstance: { event: NEVER },
            closed: of(null),
            close: vi.fn(),
        } as any);
        spectator.component.booking.set(
            new Booking({
                id: '101',
                checked_in: true,
            }),
        );

        await spectator.component.toggleCheckedIn();

        expect(dialog.open).toHaveBeenCalledWith(
            expect.anything(),
            expect.objectContaining({
                data: expect.objectContaining({
                    title: 'COMMON.CHECK_OUT',
                    confirm_text: 'COMMON.CHECK_OUT',
                    icon: { content: 'logout' },
                }),
            }),
        );
        expect(bookings.checkIn).not.toHaveBeenCalled();
    });

    it('should check out parking and refresh the parent state', async () => {
        const dialog: Dialog = (spectator.component as any)._dialog;
        const close = vi.fn();
        vi.spyOn(dialog, 'open').mockReturnValue({
            componentInstance: {
                event: of({ reason: 'done' }),
                loading: { set: vi.fn() },
            },
            closed: NEVER,
            close,
        } as any);
        spectator.component.booking.set(
            new Booking({
                id: '102',
                booking_type: 'parking',
                type: 'parking',
                checked_in: true,
            }),
        );
        vi.mocked(bookings.checkIn).mockResolvedValue(
            bookingReply({
                id: 102,
                booking_type: 'parking',
                checked_in: false,
                checked_out_at: Math.floor(Date.now() / 1000),
            }),
        );

        await spectator.component.toggleCheckedIn();

        expect(dialog.open).toHaveBeenCalledWith(
            expect.anything(),
            expect.objectContaining({
                data: expect.objectContaining({
                    content:
                        'You are currently checked in.<br/>' +
                        'Would you like to check out of your parking space now?<br/>' +
                        'This will make the parking space available for others to book.',
                }),
            }),
        );
        expect(bookings.checkIn).toHaveBeenCalledWith(
            expect.objectContaining({ id: 102, state: false }),
        );
        expect(spectator.component.booking().checked_in).toBe(false);
        expect(spectator.component.checked_out()).toBe(true);
        expect(refresh_fn).toHaveBeenCalled();
        expect(close).toHaveBeenCalled();
    });

    it('should hide check-in for unallocated parking bookings', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                asset_id: 'unallocated-1',
            }),
        );

        expect(spectator.component.can_checkin()).toBe(false);
    });

    it('should allow check-in for allocated parking bookings', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                asset_id: 'parking-1',
            }),
        );

        expect(spectator.component.can_checkin()).toBe(true);
    });

    it('should show waitlisted status for parking requests when enabled', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                asset_id: 'unallocated-1',
                date: Date.now(),
                approved: false,
                status: 'tentative',
                process_state: 'wait_list',
            }),
        );

        expect(spectator.component.booking_status()).toBe('info');
    });

    it('should not show waiting approval parking requests as waitlisted', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                asset_id: 'unallocated-1',
                date: Date.now(),
                status: 'tentative',
                process_state: 'waiting_approval',
            }),
        );

        expect(spectator.component.booking_status()).toBe('warning');
    });

    it('should hide waitlisted status for parking requests when waitlist display is disabled', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((name: string) =>
            name === 'app.parking.show_waitlist' ? false : undefined,
        );
        spectator = createComponent();
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                asset_id: 'unallocated-1',
                date: Date.now(),
                approved: false,
                status: 'tentative',
                process_state: 'wait_list',
            }),
        );

        expect(spectator.component.booking_status()).toBe('warning');
    });

    it('should hide selected parking space when enabled', () => {
        const settings = spectator.inject(SettingsService);
        (settings.get as Mock).mockImplementation((name: string) =>
            name === 'app.parking.hide_selected_space' ? true : undefined,
        );
        spectator = createComponent();
        spectator.component.booking.set(
            new Booking({
                booking_type: 'parking',
                type: 'parking',
                title: '',
                asset_id: 'parking-1',
                asset_name: 'Parking 1',
            }),
        );

        expect(spectator.component.resource_details_label()).toBe(
            'RESOURCE.PARKING',
        );
        expect(spectator.component.display_title()).toBe('RESOURCE.PARKING');
    });

    it('should show group details from the linked group parent booking', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'desk',
                type: 'desk',
                parent_id: 'booking-group',
                linked_parent_booking: {
                    id: 'booking-group',
                    asset_id: 'group-1',
                    asset_name: 'Group Booking',
                    user_id: 'user-1',
                    user_name: 'User One',
                    description: 'Group Booking',
                    booking_type: 'group',
                    date: Date.now(),
                    duration: 60,
                    status: 'approved',
                    extension_data: {
                        group: 'group-ref',
                        group_resource_type: 'desk',
                        group_members: [
                            { email: 'one@example.com', name: 'One' },
                            { email: 'two@example.com', name: 'Two' },
                        ],
                    },
                },
            }),
        );
        spectator.detectChanges();

        expect(spectator.component.group_details()).toEqual({
            name: 'group-ref',
            resource_type: 'desk',
            size: 2,
        });
        expect(spectator.element.textContent).toContain('Group Booking');
    });

    it('should allow the group host to delete the linked group parent', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'desk',
                type: 'desk',
                parent_id: 'booking-group',
                user_email: currentUser().email,
                linked_parent_booking: {
                    id: 'booking-group',
                    asset_id: 'group-1',
                    asset_name: 'Group Booking',
                    user_id: 'current-user',
                    user_name: '<empty>',
                    user_email: currentUser().email,
                    description: 'Group Booking',
                    booking_type: 'group',
                    date: Date.now(),
                    duration: 60,
                    status: 'approved',
                    extension_data: {
                        group_resource_type: 'desk',
                        group_members: [
                            {
                                email: currentUser().email,
                                name: '<empty>',
                            },
                            { email: 'two@example.com', name: 'Two' },
                        ],
                    },
                },
            } as any),
        );

        expect(spectator.component.can_manage_group()).toBe(true);
        spectator.component.remove(spectator.component.group_parent_booking());

        expect(remove_fn).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'booking-group',
                booking_type: 'group',
            }),
        );
    });

    it('should hide group parent actions for non-host users', () => {
        spectator.component.booking.set(
            new Booking({
                booking_type: 'desk',
                type: 'desk',
                parent_id: 'booking-group',
                user_email: currentUser().email,
                linked_parent_booking: {
                    id: 'booking-group',
                    asset_id: 'group-1',
                    asset_name: 'Group Booking',
                    user_id: 'other-user',
                    user_name: 'Other User',
                    user_email: 'other.user@example.com',
                    description: 'Group Booking',
                    booking_type: 'group',
                    date: Date.now(),
                    duration: 60,
                    status: 'approved',
                },
            } as any),
        );

        expect(spectator.component.can_manage_group()).toBe(false);
    });
});
