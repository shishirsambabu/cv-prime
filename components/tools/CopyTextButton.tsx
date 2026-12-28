'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { copyText } from '@/lib/copyText';

interface CopyTextButtonProps {
  text: string;
  /** Visible label. Without it the button is icon-only. */
  label?: string;
  className?: string;
}

const LABELLED =
  'inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/[0.12]';
const ICON_ONLY =
  'shrink-0 rounded-lg border border-white/10 bg-white/[0.05] p-1.5 text-slate-300 transition hover:bg-white/[0.1] hover:text-white';

/** Copy button that says "Copied" only when the text really was copied. */
export function CopyTextButton({ text, label, className }: CopyTextButtonProps): JSX.Element {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  async function handleClick(): Promise<void> {
    const copied = await copyText(text);
    setState(copied ? 'copied' : 'failed');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), copied ? 1800 : 4000);
  }

  const status =
    state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed. Select the text instead.' : null;

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      className={className ?? (label ? LABELLED : ICON_ONLY)}
      aria-label={label ? undefined : status ?? 'Copy'}
      title={label ? undefined : status ?? undefined}
    >
      {state === 'copied' ? (
        <Check className="h-3.5 w-3.5 text-emerald-300" />
      ) : state === 'failed' ? (
        <X className="h-3.5 w-3.5 text-rose-300" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {label ? <span aria-live="polite">{status ?? label}</span> : null}
    </button>
  );
}
