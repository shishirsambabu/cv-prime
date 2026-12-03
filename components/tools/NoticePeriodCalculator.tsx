'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { calculateNoticePeriod, estimateBuyout, formatLongDate } from '@/lib/noticePeriod';
import type { NoticeUnit } from '@/lib/noticePeriod';

const PRESETS: Array<{ label: string; amount: number; unit: NoticeUnit }> = [
  { label: '30 days', amount: 30, unit: 'days' },
  { label: '60 days', amount: 60, unit: 'days' },
  { label: '90 days', amount: 90, unit: 'days' },
  { label: '1 month', amount: 1, unit: 'months' },
  { label: '2 months', amount: 2, unit: 'months' },
  { label: '3 months', amount: 3, unit: 'months' },
];

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-300 bg-white/[0.03] p-3 text-sm font-semibold text-white outline-none focus:border-brand focus:ring-2 focus:ring-brand/20';

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

interface NoticePeriodCalculatorProps {
  /** Initial resignation date, 'YYYY-MM-DD'. Injectable for deterministic tests. */
  defaultDate?: string;
}

function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function NoticePeriodCalculator({ defaultDate }: NoticePeriodCalculatorProps): JSX.Element {
  // Statically rendered page: start empty and fill in today's date on the client
  // so the server's build-time date never causes a hydration mismatch.
  const [resignationDate, setResignationDate] = useState<string>(defaultDate ?? '');
  useEffect(() => {
    if (!defaultDate) setResignationDate((current) => current || todayISO());
  }, [defaultDate]);
  const [amount, setAmount] = useState('90');
  const [unit, setUnit] = useState<NoticeUnit>('days');
  const [countResignationDay, setCountResignationDay] = useState(true);
  const [earlyRelease, setEarlyRelease] = useState('0');
  const [salary, setSalary] = useState('');
  const [divisor, setDivisor] = useState<30 | 26>(30);

  const parsedAmount = Number(amount);
  const parsedRelease = earlyRelease === '' ? 0 : Number(earlyRelease);
  const result = calculateNoticePeriod({
    resignationDate,
    amount: parsedAmount,
    unit,
    countResignationDay,
    earlyReleaseDays: parsedRelease,
  });
  const buyout = result ? estimateBuyout(Number(salary), result.appliedEarlyRelease, divisor) : null;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Common notice periods">
        {PRESETS.map((preset) => {
          const active = unit === preset.unit && parsedAmount === preset.amount;
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setAmount(String(preset.amount));
                setUnit(preset.unit);
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${
                active ? 'border-brand bg-brand text-brand-foreground' : 'border-white/10 text-slate-300 hover:border-brand'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="np-date" className="text-sm font-bold text-slate-200">Resignation date</label>
          <input
            id="np-date"
            type="date"
            value={resignationDate}
            onChange={(e) => setResignationDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="np-amount" className="text-sm font-bold text-slate-200">Notice period</label>
          <div className="flex gap-2">
            <input
              id="np-amount"
              type="number"
              inputMode="numeric"
              min={1}
              max={365}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={inputClass}
            />
            <select
              aria-label="Notice period unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as NoticeUnit)}
              className={inputClass}
            >
              <option value="days">days</option>
              <option value="weeks">weeks</option>
              <option value="months">months</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="np-release" className="text-sm font-bold text-slate-200">
            Early release days <span className="font-normal text-slate-400">(leave adjusted or bought out)</span>
          </label>
          <input
            id="np-release"
            type="number"
            inputMode="numeric"
            min={0}
            value={earlyRelease}
            onChange={(e) => setEarlyRelease(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex items-end">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={countResignationDay}
              onChange={(e) => setCountResignationDay(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand"
            />
            <span>Count the resignation date as day 1 of the notice (most common in India)</span>
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-slate-950 p-7 text-center text-white" aria-live="polite">
        <CalendarCheck className="h-5 w-5 text-brand" />
        <p className="mt-2 text-sm font-semibold text-slate-300">Your last working day</p>
        <p className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl" data-testid="np-lwd">
          {result ? formatLongDate(result.lastWorkingDay) : '—'}
        </p>
        {result ? (
          <dl className="mt-5 grid w-full gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-xl bg-white/[0.05] p-3">
              <dt className="text-slate-400">Days served</dt>
              <dd className="mt-1 text-lg font-bold">{result.calendarDaysServed} calendar</dd>
            </div>
            <div className="rounded-xl bg-white/[0.05] p-3">
              <dt className="text-slate-400">Working days (Mon–Fri)</dt>
              <dd className="mt-1 text-lg font-bold">{result.weekdaysServed}</dd>
            </div>
            <div className="rounded-xl bg-white/[0.05] p-3">
              <dt className="text-slate-400">Full-term end date</dt>
              <dd className="mt-1 text-lg font-bold">{formatLongDate(result.fullTermLastDay)}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-xs text-amber-300">Enter a valid date and a notice period between 1 and 365.</p>
        )}
        {result?.endsOnWeekend ? (
          <p className="mt-4 text-xs text-amber-300">
            This falls on a weekend. Many companies process exits on the last business day before it — confirm with HR.
          </p>
        ) : null}
        {result && parsedRelease > result.appliedEarlyRelease ? (
          <p className="mt-2 text-xs text-amber-300">
            Early release capped at {result.appliedEarlyRelease} days — you must serve at least the first day.
          </p>
        ) : null}
      </div>

      <details className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <summary className="cursor-pointer text-sm font-bold text-slate-200">Estimate notice buyout cost</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="np-salary" className="text-sm font-bold text-slate-200">Monthly salary used by your employer (₹)</label>
            <input
              id="np-salary"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="e.g. 50000"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="np-divisor" className="text-sm font-bold text-slate-200">Per-day divisor</label>
            <select
              id="np-divisor"
              value={divisor}
              onChange={(e) => setDivisor(e.target.value === '26' ? 26 : 30)}
              className={inputClass}
            >
              <option value={30}>30 (calendar days)</option>
              <option value={26}>26 (working days)</option>
            </select>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-300" data-testid="np-buyout">
          {buyout !== null
            ? `Estimated buyout for ${result?.appliedEarlyRelease ?? 0} days: ${inr.format(buyout)}`
            : 'Enter early release days and a monthly salary to estimate the buyout amount.'}
        </p>
        <p className="mt-2 text-xs text-slate-400">
          Estimate only: (salary ÷ divisor) × days bought out. Your offer letter decides whether basic or gross pay is used.
        </p>
      </details>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center">
        <p className="text-sm leading-6 text-slate-300">
          Serving notice? Use the time to get your next role lined up — tailor your resume to each job description before you apply.
        </p>
        <Link
          href="/signup?next=/ai-cv"
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-brand-foreground transition hover:bg-brand-strong"
        >
          Build an ATS resume free <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
