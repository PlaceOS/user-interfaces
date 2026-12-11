import { signal } from '@angular/core';
import {
    createRoutingFactory,
    SpectatorRouting,
} from '@ngneat/spectator/vitest';
import { clearToasts, toasts } from '@placeos/common';
import { mockComponent } from '@placeos/common/tests';
import { TranslatePipe } from '@placeos/components';
import { ngMocks } from 'ng-mocks';

import { CheckinTimetableComponent } from '../../app/checkin/checkin-timetable.component';
import { CheckinViewComponent } from '../../app/checkin/checkin-view.component';
import { PanelStateService } from '../../app/panel-state.service';

/** Action button on the "Now" card */
const NOW_BUTTON = 'button[aria-describedby="checkin-now"]';

describe('CheckinViewComponent', () => {
    let spectator: SpectatorRouting<CheckinViewComponent>;

    const status = signal<string>('free');
    const space = signal<unknown>(null);
    const bookings = signal<unknown[]>([]);
    const current = signal<unknown>(null);
    const next = signal<unknown>(null);
    const setting = vi.fn<(key: string) => unknown>();
    const start_meeting = vi.fn();
    const new_booking = vi.fn();

    const state_service = {
        clock: signal(Date.now()),
        time_format: signal('h:mm a'),
        status,
        space,
        bookings,
        current,
        next,
        setting,
        startMeeting: start_meeting,
        newBooking: new_booking,
        system: '',
    };

    const createComponent = createRoutingFactory({
        component: CheckinViewComponent,
        detectChanges: false,
        params: { system_id: 'sys-42' },
        declarations: [mockComponent(CheckinTimetableComponent)],
        componentProviders: [
            { provide: PanelStateService, useValue: state_service },
        ],
    });

    beforeEach(() => {
        status.set('free');
        space.set(null);
        bookings.set([]);
        current.set(null);
        next.set(null);
        setting.mockReset();
        setting.mockReturnValue(undefined);
        start_meeting.mockReset();
        new_booking.mockReset();
        state_service.system = '';
        clearToasts();
        spectator = createComponent();
    });

    it('should display the space name', () => {
        space.set({ display_name: 'Meeting Room A' });
        spectator.detectChanges();
        expect('[name]').toContainText('Meeting Room A');
    });

    it('should fall back to a placeholder when the space is unknown', () => {
        space.set(null);
        spectator.detectChanges();
        expect('[name]').toContainText('Unknown Space');
    });

    it('should read the system id from the route on init', () => {
        spectator.detectChanges();
        expect(state_service.system).toBe('sys-42');
    });

    it('should ask for a host when the link has user=false', () => {
        spectator.setRouteQueryParam('user', 'false');
        spectator.detectChanges();
        spectator.click(NOW_BUTTON);
        expect(new_booking).toHaveBeenCalledWith(
            expect.any(Number),
            false,
            false,
            true,
        );
    });

    it('should render the room image background when configured', () => {
        setting.mockImplementation((k) =>
            k === 'room_image' ? 'https://img/room.png' : undefined,
        );
        spectator.detectChanges();
        expect('div[style*="https://img/room.png"]').toExist();
    });

    it('should check in the current meeting when the checkin button is used', () => {
        status.set('pending');
        spectator.detectChanges();
        spectator.click(NOW_BUTTON);
        expect(start_meeting).toHaveBeenCalledTimes(1);
    });

    it('should start a new booking when the book button is used', () => {
        status.set('free');
        spectator.detectChanges();
        spectator.click(NOW_BUTTON);
        expect(new_booking).toHaveBeenCalledTimes(1);
        const args = new_booking.mock.calls[0];
        expect(args[1]).toBe(true); // has_user
        expect(args[2]).toBe(false); // not future
        expect(args[3]).toBe(true); // force api
    });

    it('should book the next free slot when an upcoming event exists', () => {
        status.set('busy');
        const now = Date.now();
        const current_event = { date: now - 10 * 60 * 1000, duration: 30 };
        const next_event = { date: now + 20 * 60 * 1000, duration: 30 };
        current.set(current_event);
        next.set(next_event);
        bookings.set([current_event, next_event]);
        spectator.detectChanges();
        const free_start = next_event.date + 30 * 60 * 1000;
        expect(spectator.component.start()).toBe(free_start);
        spectator.click('[book-next]');
        expect(new_booking).toHaveBeenCalledWith(free_start, true, true, true);
    });

    it('should not offer booking when QR booking is disabled', () => {
        status.set('free');
        setting.mockImplementation((k) => k === 'disable_qr_booking');
        spectator.detectChanges();
        expect('button').not.toExist();
    });

    it('should ignore new booking requests when booking is disabled', () => {
        setting.mockReturnValue(true);
        spectator.detectChanges();
        spectator.component.newBooking(Date.now(), false);
        expect(new_booking).not.toHaveBeenCalled();
    });

    it('should treat slots in the future as future bookings', () => {
        setting.mockReturnValue(undefined);
        spectator.detectChanges();
        const future = Date.now() + 60 * 60 * 1000;
        spectator.component.bookSlot(future);
        expect(new_booking).toHaveBeenCalledWith(future, true, true, true);
    });

    it('should treat slots at or before now as immediate bookings', () => {
        setting.mockReturnValue(undefined);
        spectator.detectChanges();
        const past = Date.now() - 60 * 1000;
        spectator.component.bookSlot(past);
        expect(new_booking).toHaveBeenCalledWith(past, true, false, true);
    });

    it('should not book a timetable slot that has ended', () => {
        setting.mockReturnValue(undefined);
        spectator.detectChanges();
        spectator.component.bookSlot(Date.now() - 20 * 60 * 1000);
        expect(new_booking).not.toHaveBeenCalled();
        expect(toasts()).toMatchObject([
            { type: 'error', message: 'This time is not available to book' },
        ]);
    });

    it('should offer one book button while the room is free', () => {
        status.set('free');
        spectator.detectChanges();
        expect('button').toHaveLength(1);
        expect(NOW_BUTTON).toExist();
    });

    describe('with translation keys rendered', () => {
        beforeAll(() =>
            ngMocks.defaultMock(TranslatePipe, () => ({
                transform: (key: string) => key,
            })),
        );
        afterAll(() => ngMocks.defaultMock(TranslatePipe, undefined));

        it('should show a single message when under a minute is free', () => {
            next.set({ date: Date.now() + 30 * 1000, duration: 30 });
            spectator.detectChanges();
            const text = spectator.element.textContent;
            expect(text).toContain('FREE_FOR_LESS_THAN_MINUTE');
            expect(text).not.toContain('FREE_FOR_MINUTES');
        });
    });
});
