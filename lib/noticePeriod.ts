/**
 * Notice period / last working day calculations.
 *
 * All dates are handled as UTC calendar dates ('YYYY-MM-DD') so results never
 * shift by a day because of the viewer's timezone.
 */

export type NoticeUnit = 'days' | 'weeks' | 'months';

export interface NoticeInput {
  /** Date the resignation was submitted / accepted, 'YYYY-MM-DD'. */
  resignationDate: string;
  /** Length of the notice period in `unit`s. */
  amount: number;
  unit: NoticeUnit;
  /**
   * When true (the most common convention in India), the resignation date is
   * counted as day 1 of the notice period: 90 days from 1 Jan ends on 31 Mar.
   * When false, the notice starts the next day: 90 days from 1 Jan ends on 1 Apr.
   */
  countResignationDay: boolean;
  /** Days released early (leave adjusted against notice, or bought out). */
  earlyReleaseDays: number;
}

export interface NoticeResult {
  /** First day of the notice period. */
  noticeStart: string;
  /** Last day if the full notice is served. */
  fullTermLastDay: string;
  /** Actual last working day after any early release. */
  lastWorkingDay: string;
  /** Inclusive calendar days served (noticeStart → lastWorkingDay). */
  calendarDaysServed: number;
  /** Inclusive calendar days in the full notice term. */
  fullTermDays: number;
  /** Monday–Friday days between noticeStart and lastWorkingDay, inclusive. */
  weekdaysServed: number;
  /** Early release actually applied (capped so the LWD is never before the notice start). */
  appliedEarlyRelease: number;
  /** True when the last working day is a Saturday or Sunday. */
  endsOnWeekend: boolean;
}

const MS_PER_DAY = 86_400_000;

const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseISODate(value: string): Date | null {
  const match = ISO_RE.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

/** Adds calendar months, clamping to the last day of the target month (31 Jan + 1 month = 28/29 Feb). */
export function addCalendarMonths(date: Date, months: number): Date {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const lastDayOfTarget = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDayOfTarget)));
}

export function daysBetweenInclusive(start: Date, end: Date): number {
  return Math.round((end.getTime() - start.getTime()) / MS_PER_DAY) + 1;
}

export function countWeekdays(start: Date, end: Date): number {
  if (end.getTime() < start.getTime()) return 0;
  let count = 0;
  for (let d = start; d.getTime() <= end.getTime(); d = addDays(d, 1)) {
    const dow = d.getUTCDay();
    if (dow !== 0 && dow !== 6) count += 1;
  }
  return count;
}

/** Returns null when the input cannot produce a meaningful result. */
export function calculateNoticePeriod(input: NoticeInput): NoticeResult | null {
  const resignation = parseISODate(input.resignationDate);
  if (!resignation) return null;
  if (!Number.isInteger(input.amount) || input.amount < 1 || input.amount > 365) return null;
  if (!Number.isFinite(input.earlyReleaseDays) || input.earlyReleaseDays < 0) return null;

  // Exclusive end: the day after the notice would finish if counted from the resignation date.
  let exclusiveEnd: Date;
  if (input.unit === 'months') {
    exclusiveEnd = addCalendarMonths(resignation, input.amount);
  } else {
    exclusiveEnd = addDays(resignation, input.amount * (input.unit === 'weeks' ? 7 : 1));
  }

  const noticeStart = input.countResignationDay ? resignation : addDays(resignation, 1);
  // Subtracting a day assumes the target month has the resignation date. When it
  // does not (31 Dec + 2 months), the term already ends on that month's last day.
  const clampedToMonthEnd =
    input.unit === 'months' && exclusiveEnd.getUTCDate() !== resignation.getUTCDate();
  const fullTermLastDay =
    input.countResignationDay && !clampedToMonthEnd ? addDays(exclusiveEnd, -1) : exclusiveEnd;
  const fullTermDays = daysBetweenInclusive(noticeStart, fullTermLastDay);

  // You always serve at least one day (the notice start), so cap the release.
  const appliedEarlyRelease = Math.min(Math.floor(input.earlyReleaseDays), fullTermDays - 1);
  const lastWorkingDay = addDays(fullTermLastDay, -appliedEarlyRelease);
  const dow = lastWorkingDay.getUTCDay();

  return {
    noticeStart: toISODate(noticeStart),
    fullTermLastDay: toISODate(fullTermLastDay),
    lastWorkingDay: toISODate(lastWorkingDay),
    calendarDaysServed: daysBetweenInclusive(noticeStart, lastWorkingDay),
    fullTermDays,
    weekdaysServed: countWeekdays(noticeStart, lastWorkingDay),
    appliedEarlyRelease,
    endsOnWeekend: dow === 0 || dow === 6,
  };
}

/**
 * Estimated notice-pay buyout: (monthly salary ÷ divisor) × days bought out.
 * Employers differ on whether "salary" means basic or gross and on the divisor
 * (30 calendar days or 26 working days), so this is always an estimate.
 */
export function estimateBuyout(monthlySalary: number, days: number, divisor: 30 | 26): number | null {
  if (!Number.isFinite(monthlySalary) || monthlySalary <= 0) return null;
  if (!Number.isFinite(days) || days <= 0) return null;
  return Math.round((monthlySalary / divisor) * days);
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-03-31' → 'Tuesday, 31 Mar 2026' (timezone-independent). */
export function formatLongDate(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  return `${WEEKDAYS[date.getUTCDay()]}, ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
