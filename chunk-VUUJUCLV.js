import {
  i18n
} from "./chunk-5ITSPBFZ.js";

// apps/concierge/src/app/ui/bulk-booking-actions.ts
function bookingRowKey(booking) {
  return `${booking.id}:${booking.instance || ""}`;
}
function selectedBookings(list, keys) {
  const selected = new Set(keys);
  return list.filter((booking) => selected.has(bookingRowKey(booking)));
}
function bulkRejectOptions(count, dialog) {
  return {
    dialog,
    confirm: {
      title: i18n("APP.CONCIERGE.BULK_REJECT_TITLE"),
      content: i18n("APP.CONCIERGE.BULK_REJECT_MSG", { count }),
      icon: "event_busy"
    }
  };
}

export {
  bookingRowKey,
  selectedBookings,
  bulkRejectOptions
};
//# debugId=4075e524-a004-5692-a4f1-a9cf8cc38ee1
//# sourceMappingURL=chunk-VUUJUCLV.js.map
