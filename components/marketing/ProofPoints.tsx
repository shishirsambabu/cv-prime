import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/marketing/Reveal';

/**
 * Claims a visitor can check for themselves. Add user counts, ratings or
 * customer quotes only when they are real and the evidence is on file.
 */
const facts: Array<{ value: string; label: string; detail: string }> = [
  { value: '₹0', label: 'To start', detail: 'no card needed' },
  { value: '3', label: 'Free PDF downloads', detail: 'with a CV Prime watermark' },
  { value: '8', label: 'CV templates', detail: '3 free, 5 with Pro' },
  { value: '₹999', label: 'Lifetime Pro', detail: 'one payment, no renewals' },
];

const sources: Array<{ href: string; title: string; body: string }> = [
  {
    href: '/ats-score-methodology',
    title: 'How the scores work',
    body: 'What each CV score measures, how it is calculated, and what it cannot tell you.',
  },
  {
    href: '/editorial-standards',
    title: 'How we check our content',
    body: 'How guides are written, sourced and corrected.',
  },
  {
    href: '/compare',
    title: 'How we compare',
    body: 'CV Prime next to other resume builders, including where they are the better pick.',
  },
];

export function ProofPoints(): JSX.Element {
  return (
    <section className="render-deferred grain relative overflow-hidden bg-[#05070e] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_44%_at_50%_-6%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(44%_42%_at_88%_10%,rgba(16,185,129,0.12),transparent_62%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-[-0.04em] text-white text-glow sm:text-5xl">
            Check it before you <span className="text-gradient-warm">pay for it</span>.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300">
            Build a CV and download it on the free plan. Our scoring method is published too, so you can see what a number means.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-card border border-white/10 bg-white/[0.04] p-6 text-center"
            >
              <div className="text-gradient font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                {fact.value}
              </div>
              <div className="mt-3 text-sm font-semibold text-white">{fact.label}</div>
              <div className="mt-1 text-xs text-slate-400">{fact.detail}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {sources.map((source) => (
            <Link
              key={source.href}
              href={source.href}
              className="group rounded-card border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                {source.title}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{source.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
