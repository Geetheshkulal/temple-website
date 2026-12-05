import { temple } from "../data/temple";
import type { Period, Festival } from "../types/content";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: temple.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function isOpen(now: Date, periods: Period[]) {
  const t = clock.format(now);
  return periods.some(({ start, end }) =>
    start > end ? t >= start || t < end : t >= start && t < end,
  );
}
export function nextFestival(now: number, events: Festival[]) {
  return events
    .filter((f) => Date.parse(f.date) > now)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0];
}
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: temple.timezone,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}
