import {
  meetingDateLimit
} from "./chunk-MSCJ4SKK.js";
import {
  addMinutes,
  endOfDay,
  format,
  getNextBookableTime,
  i18n,
  roundToNearestMinutes,
  startOfDay,
  toZonedTime,
  zonedDayStart,
  zonedHourStart
} from "./chunk-D4WGAXOH.js";
import {
  notifyWarn
} from "./chunk-4DOPOL5G.js";

// apps/concierge/src/app/ui/building-time.ts
function buildingDayStart(date, timezone) {
  if (!timezone)
    return startOfDay(date);
  return zonedDayStart(format(date, "yyyy-MM-dd"), timezone);
}
function buildingDayEnd(date, timezone) {
  if (!timezone)
    return endOfDay(date);
  return new Date(zonedDayStart(format(date, "yyyy-MM-dd"), timezone, 1).valueOf() - 1);
}
function checkMeetingDate(date, settings, timezone = "") {
  const limit = meetingDateLimit(settings.get("app.events.allowed_future_days") ?? 180, timezone);
  if (date <= limit)
    return true;
  notifyWarn(i18n("APP.CONCIERGE.MEETING_DATE_LIMIT", {
    date: new Intl.DateTimeFormat(void 0, {
      timeZone: timezone || void 0,
      dateStyle: "long"
    }).format(limit)
  }));
  return false;
}
function bookingStart(day, type, settings, building_timezone = "") {
  const setting = (name) => settings.get(`app.${type}.${name}`) ?? (type === "events" ? void 0 : settings.get(`app.bookings.${name}`));
  const timezone = setting("use_building_timezone") ? building_timezone : "";
  const next = roundToNearestMinutes(addMinutes(Date.now(), 3), {
    nearestTo: 5
  });
  if (!day)
    return next.valueOf();
  const now = timezone ? toZonedTime(Date.now(), timezone) : /* @__PURE__ */ new Date();
  const hours = setting("bookable_hours");
  if (startOfDay(day) <= startOfDay(now)) {
    const custom = setting("custom_duration_options");
    const durations = (Array.isArray(custom) ? custom : []).map((duration) => Math.round(duration)).filter((duration) => duration > 0);
    const slot = getNextBookableTime(hours, next.valueOf(), timezone, Math.min(setting("min_duration") ?? 30, ...durations)) ?? next.valueOf();
    const local_slot = timezone ? toZonedTime(slot, timezone) : new Date(slot);
    if (hours && startOfDay(day) < startOfDay(local_slot)) {
      notifyWarn(i18n("COMMON.BOOKABLE_HOURS_ERROR"));
    }
    return slot;
  }
  const clock = timezone ? toZonedTime(next, timezone) : next;
  const start = hours?.start ?? clock.getHours() + clock.getMinutes() / 60;
  return zonedHourStart(format(day, "yyyy-MM-dd"), timezone, start).valueOf();
}

export {
  buildingDayStart,
  buildingDayEnd,
  checkMeetingDate,
  bookingStart
};
//# debugId=456faf81-b279-5a80-95f0-878fbde47554
//# sourceMappingURL=chunk-4HQB5JZM.js.map
