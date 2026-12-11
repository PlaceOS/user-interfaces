import { findBooking } from '../api/bookings.mock';

/**
 * Mock of the `ParkingApproval` driver. It has only the method that the
 * concierge bay blockout calls.
 */
class ParkingApprovalModule {
    /**
     * Take the bay from the booking and put it on the wait list. The real
     * driver moves only `instance` of a series. The mock has no instance
     * overrides, so it moves the whole booking.
     */
    $move_to_waitlist(id: string | number, _instance?: number) {
        const booking = findBooking(id);
        booking.asset_id = `unallocated-${booking.id}`;
        booking.asset_ids = [booking.asset_id];
        booking.approved = false;
        booking.rejected = false;
        booking.process_state = 'wait_list';
        return true;
    }
}

export const createParkingApprovalModule = () => new ParkingApprovalModule();
