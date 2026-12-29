import type { Show } from "./types";

const ZONE = "Africa/Accra";

/** Today's date in Ghana as YYYY-MM-DD, wherever the server happens to be. */
function today(now: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONE }).format(now);
}

function weekdayToday(now: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, weekday: "long" }).format(now);
}

export function isToday(show: Show, now = new Date()) {
  return show.repeats === "weekly"
    ? show.weekday === weekdayToday(now)
    : show.date === today(now);
}

/**
 * Splits shows into upcoming and past. A one-off show stays upcoming for the
 * whole of its day. Order: on today, then dated shows soonest first, then weekly.
 */
export function splitShows(shows: Show[], now = new Date()) {
  const t = today(now);
  const isPast = (s: Show) => s.repeats === "once" && !!s.date && s.date < t;
  const rank = (s: Show) => (isToday(s, now) ? 0 : s.repeats === "once" ? 1 : 2);

  return {
    upcoming: shows
      .filter((s) => !isPast(s))
      .sort((a, b) => rank(a) - rank(b) || (a.date ?? "").localeCompare(b.date ?? "")),
    past: shows
      .filter(isPast)
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")),
  };
}

export function formatDate(date: string, withWeekday = true) {
  const day = new Date(`${date}T00:00:00Z`);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(day);
  const full = part({ day: "numeric", month: "long", year: "numeric" });
  return withWeekday ? `${part({ weekday: "long" })} ${full}` : full;
}

/** "Every Thursday, 7:30 PM", "Tonight, 7 PM", "Saturday 18 April 2026, 7 PM" */
export function formatWhen(show: Show, now = new Date()) {
  const day =
    show.repeats === "weekly"
      ? `Every ${show.weekday}`
      : isToday(show, now)
        ? "Today"
        : show.date
          ? formatDate(show.date)
          : "Date to be announced";
  return [day, show.time].filter(Boolean).join(", ");
}

export function formatWhere(show: Show) {
  return [show.address, show.city].filter(Boolean).join(", ");
}
