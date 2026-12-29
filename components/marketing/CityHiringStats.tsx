import { atsStats } from '@/lib/verifiedStats';

/** Stats strip for the city landing pages. Only figures with a linked source are shown. */
export function CityHiringStats() {
  return (
    <section aria-label="Resume screening statistics" className="border-b border-white/10 bg-white/[0.03] px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-10 text-center">
        {atsStats.slice(0, 3).map((item) => (
          <div key={item.label} className="w-[180px]">
            <p className="font-display text-3xl font-bold text-brand">{item.stat}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{item.label}</p>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-xs leading-5 text-slate-400 underline hover:text-white"
            >
              {item.source}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
