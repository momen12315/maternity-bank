const DAY = 86_400_000;
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));
/** Parses a yyyy-mm-dd string (from <input type=date>) as a UTC date; null when invalid. */
export function parseDay(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const date = utc(+m[1], +m[2] - 1, +m[3]);
  return date.getUTCMonth() === +m[2] - 1 ? date : null;
}
/** Naegele's rule: first day of the last period + 7 days - 3 months + 1 year. */
export function naegele(lmp: Date): Date {
  return utc(lmp.getUTCFullYear() + 1, lmp.getUTCMonth() - 3, lmp.getUTCDate() + 7);
}
export interface Gestation {
  weeks: number;
  days: number;
  trimester: 1 | 2 | 3;
  daysLeft: number;
}
/** Gestational age on `today` counted from the first day of the last period. */
export function gestation(lmp: Date, today: Date): Gestation | null {
  const total = Math.floor((today.getTime() - lmp.getTime()) / DAY);
  if (total < 0 || total > 301) return null;
  const weeks = Math.floor(total / 7);
  return { weeks, days: total % 7, trimester: weeks < 13 ? 1 : weeks < 27 ? 2 : 3, daysLeft: 280 - total };
}
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);
