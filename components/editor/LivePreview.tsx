'use client';

import { useEffect, useRef, useState } from 'react';
import { useCVStore } from '@/store/cvStore';
import { templateMap } from '@/components/templates';
import { FALLBACK_TEMPLATE_ID } from '@/lib/templateId';

const CV_WIDTH = 794; // A4 at 96 dpi
export const A4_PAGE_HEIGHT = 1123; // A4 at 96 dpi (print uses @page margin 0)

/** Whole A4 pages needed to show a template of `contentHeight` unscaled px. */
export function pageCountFor(contentHeight: number): number {
  if (!Number.isFinite(contentHeight) || contentHeight <= A4_PAGE_HEIGHT) return 1;
  // A pixel or two of sub-pixel rounding past a page edge is not a new page.
  return Math.ceil((contentHeight - 2) / A4_PAGE_HEIGHT);
}

export function LivePreview(): JSX.Element {
  const data = useCVStore((state) => state.data);
  const templateId = useCVStore((state) => state.templateId);
  const Template = templateMap[templateId] ?? templateMap[FALLBACK_TEMPLATE_ID];

  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setScale(entry.contentRect.width / CV_WIDTH);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The template grows past one A4 page when the CV is long. The frame used to
  // be clipped to exactly one page, so anything on page two or later was
  // invisible while editing even though it was exported. Measure the real
  // (unscaled — transforms do not affect offsetHeight) height instead.
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const measure = (): void => setPageCount(pageCountFor(el.offsetHeight));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const pageHeight = A4_PAGE_HEIGHT * scale;
  const scaledHeight = Math.round(pageHeight * pageCount);

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div>
          <p className="font-display text-sm font-bold text-slate-950">Live preview</p>
          <p className="mt-1 text-xs font-medium text-slate-500" data-testid="preview-page-count">
            A4 layout, {pageCount} {pageCount === 1 ? 'page' : 'pages'}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold capitalize text-slate-600">
          {templateId}
        </span>
      </div>

      {/* bg tray */}
      <div className="bg-[#dfe7ef] p-3 shadow-inner">
        {/* measure available width */}
        <div ref={containerRef} className="w-full">
          {/* frame — as tall as the whole pages the CV fills, scaled */}
          <div
            className="relative mx-auto overflow-hidden rounded-lg shadow-2xl shadow-slate-950/20"
            style={{ width: '100%', height: scaledHeight }}
            data-testid="preview-frame"
          >
            {/* full-width template, scaled down */}
            <div
              ref={contentRef}
              style={{
                width: CV_WIDTH,
                transformOrigin: 'top left',
                transform: `scale(${scale})`,
              }}
            >
              <Template data={data} />
            </div>
            {/* where the exported PDF will start each new page */}
            {Array.from({ length: pageCount - 1 }, (_, index) => (
              <div
                key={index}
                aria-hidden="true"
                data-testid="preview-page-break"
                className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-sky-400/70"
                style={{ top: Math.round(pageHeight * (index + 1)) }}
              >
                <span className="absolute right-2 -translate-y-1/2 rounded-full bg-sky-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  Page {index + 2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
