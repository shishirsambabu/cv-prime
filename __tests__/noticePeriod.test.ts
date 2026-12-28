import {
  addCalendarMonths,
  calculateNoticePeriod,
  countWeekdays,
  estimateBuyout,
  formatLongDate,
  parseISODate,
  toISODate,
} from '@/lib/noticePeriod';
import type { NoticeInput } from '@/lib/noticePeriod';

const base: NoticeInput = {
  resignationDate: '2027-01-15',
  amount: 30,
  unit: 'days',
  countResignationDay: true,
  earlyReleaseDays: 0,
};

describe('parseISODate', () => {
  it('rejects malformed and impossible dates', () => {
    expect(parseISODate('')).toBeNull();
    expect(parseISODate('2027-02-30')).toBeNull();
    expect(parseISODate('15/01/2027')).toBeNull();
    expect(parseISODate('2028-02-29')).not.toBeNull();
  });
});

describe('addCalendarMonths', () => {
  it('clamps to the end of shorter months', () => {
    const jan31 = parseISODate('2027-01-31') as Date;
    expect(toISODate(addCalendarMonths(jan31, 1))).toBe('2027-02-28');
    expect(toISODate(addCalendarMonths(parseISODate('2028-01-31') as Date, 1))).toBe('2028-02-29');
    expect(toISODate(addCalendarMonths(parseISODate('2027-11-15') as Date, 3))).toBe('2028-02-15');
  });
});

describe('calculateNoticePeriod', () => {
  it('counts the resignation date as day 1 by default convention', () => {
    const r = calculateNoticePeriod(base);
    expect(r?.lastWorkingDay).toBe('2027-02-13');
    expect(r?.calendarDaysServed).toBe(30);
  });

  it('starts the next day when the resignation date is not counted', () => {
    const r = calculateNoticePeriod({ ...base, countResignationDay: false });
    expect(r?.noticeStart).toBe('2027-01-16');
    expect(r?.lastWorkingDay).toBe('2027-02-14');
    expect(r?.calendarDaysServed).toBe(30);
  });

  it('90 days from 1 Jan ends on 31 Mar (non-leap year)', () => {
    const r = calculateNoticePeriod({ ...base, resignationDate: '2027-01-01', amount: 90 });
    expect(r?.lastWorkingDay).toBe('2027-03-31');
  });

  it('90 days and 3 months diverge (FAQ example: resign 1 Jun 2027)', () => {
    const days = calculateNoticePeriod({ ...base, resignationDate: '2027-06-01', amount: 90 });
    const months = calculateNoticePeriod({ ...base, resignationDate: '2027-06-01', amount: 3, unit: 'months' });
    expect(days?.lastWorkingDay).toBe('2027-08-29');
    expect(months?.lastWorkingDay).toBe('2027-08-31');
    expect(months?.calendarDaysServed).toBe(92);
  });

  it.each([
    ['2026-12-31', 2, '2027-02-28'],
    ['2027-01-29', 1, '2027-02-28'],
    ['2028-01-31', 1, '2028-02-29'],
    ['2027-08-31', 1, '2027-09-30'],
    // The target month has the date: unchanged.
    ['2027-01-28', 1, '2027-02-27'],
    ['2027-01-31', 2, '2027-03-30'],
  ])('month notice from %s for %i month(s) ends on %s', (resignationDate, amount, lastDay) => {
    const r = calculateNoticePeriod({ ...base, resignationDate, amount, unit: 'months' });
    expect(r?.lastWorkingDay).toBe(lastDay);
  });

  it('handles weeks', () => {
    const r = calculateNoticePeriod({ ...base, amount: 2, unit: 'weeks' });
    expect(r?.lastWorkingDay).toBe('2027-01-28');
    expect(r?.weekdaysServed).toBe(10);
  });

  it('applies early release and caps it at the notice length', () => {
    const r = calculateNoticePeriod({ ...base, earlyReleaseDays: 10 });
    expect(r?.lastWorkingDay).toBe('2027-02-03');
    expect(r?.fullTermLastDay).toBe('2027-02-13');
    expect(r?.appliedEarlyRelease).toBe(10);

    const capped = calculateNoticePeriod({ ...base, earlyReleaseDays: 500 });
    expect(capped?.lastWorkingDay).toBe('2027-01-15');
    expect(capped?.appliedEarlyRelease).toBe(29);
  });

  it('flags weekend endings', () => {
    // 2027-02-13 is a Saturday.
    expect(calculateNoticePeriod(base)?.endsOnWeekend).toBe(true);
    expect(calculateNoticePeriod({ ...base, amount: 28 })?.endsOnWeekend).toBe(false);
  });

  it('rejects invalid input', () => {
    expect(calculateNoticePeriod({ ...base, resignationDate: '' })).toBeNull();
    expect(calculateNoticePeriod({ ...base, amount: 0 })).toBeNull();
    expect(calculateNoticePeriod({ ...base, amount: 1.5 })).toBeNull();
    expect(calculateNoticePeriod({ ...base, amount: Number.NaN })).toBeNull();
    expect(calculateNoticePeriod({ ...base, earlyReleaseDays: -1 })).toBeNull();
  });
});

describe('countWeekdays', () => {
  it('counts Mon–Fri inclusive', () => {
    // Mon 2027-01-04 .. Sun 2027-01-10
    expect(countWeekdays(parseISODate('2027-01-04') as Date, parseISODate('2027-01-10') as Date)).toBe(5);
  });
});

describe('estimateBuyout', () => {
  it('uses salary / divisor × days', () => {
    expect(estimateBuyout(60000, 15, 30)).toBe(30000);
    expect(estimateBuyout(52000, 13, 26)).toBe(26000);
    expect(estimateBuyout(0, 10, 30)).toBeNull();
    expect(estimateBuyout(50000, 0, 30)).toBeNull();
  });
});

describe('formatLongDate', () => {
  it('formats timezone-independently', () => {
    expect(formatLongDate('2027-01-15')).toBe('Friday, 15 Jan 2027');
  });
});
