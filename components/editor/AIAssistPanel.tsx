'use client';

import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NoKeyPrompt } from '@/components/ai/NoKeyPrompt';
import { KeyExpiredPrompt } from '@/components/ai/KeyExpiredPrompt';
import { captureClientEvent } from '@/lib/clientAnalytics';
import { MAX_SUGGEST_BULLET_LENGTH } from '@/lib/bulletInput';
import { SESSION_EXPIRED_MESSAGE } from '@/lib/sessionExpired';
import { useCVStore } from '@/store/cvStore';
import type { CVData, Plan } from '@/types/cv.types';
import { UpgradeModal } from '@/components/payments/UpgradeModal';

interface AISuggestResponse {
  alternatives?: string[];
  error?: unknown;
  reason?: unknown;
  message?: string;
}

type AISuggestError = 'NO_KEY' | 'KEY_INVALID' | 'RATE_LIMITED' | 'PLAN_GATE' | 'OTHER';

interface BulletTarget {
  id: string;
  experienceId: string;
  bulletIndex: number;
  label: string;
  bullet: string;
  role: string;
  company: string;
}

function parseError(payload: AISuggestResponse): AISuggestError {
  if (payload.error === 'NO_KEY') {
    return 'NO_KEY';
  }

  if (payload.error === 'KEY_INVALID') {
    return 'KEY_INVALID';
  }

  if (payload.error === 'RATE_LIMITED') {
    return 'RATE_LIMITED';
  }

  // The route re-checks the plan on every call. The `plan` prop is only what
  // it was when the editor loaded, so a Pro plan that lapses mid-session
  // reaches here — and used to read as "Something went wrong" on every retry.
  if (payload.error === 'PLAN_GATE') {
    return 'PLAN_GATE';
  }

  return 'OTHER';
}

function replaceBullet(
  data: CVData,
  experienceId: string,
  bulletIndex: number,
  nextBullet: string
): CVData {
  return {
    ...data,
    experience: data.experience.map((experience) => {
      if (experience.id !== experienceId) {
        return experience;
      }

      return {
        ...experience,
        bullets: experience.bullets.map((bullet, index) =>
          index === bulletIndex ? nextBullet : bullet
        ),
      };
    }),
  };
}

// Alternatives are generated for one bullet, but applying one can happen
// much later (the user reads three options, maybe edits other bullets in
// the meantime). `experienceId`+`bulletIndex` alone can silently drift to a
// different bullet if the user added/removed/reordered bullets in that same
// experience entry while the suggestions sat on screen. Confirming the text
// at that address still matches what was rewritten catches that drift.
function findCurrentBullet(data: CVData, experienceId: string, bulletIndex: number): string | null {
  const experience = data.experience.find((entry) => entry.id === experienceId);
  return experience?.bullets[bulletIndex] ?? null;
}

export function AIAssistPanel({ plan }: { plan: Plan }): JSX.Element {
  const data = useCVStore((state) => state.data);
  const setData = useCVStore((state) => state.setData);
  const targets = useMemo<BulletTarget[]>(
    () =>
      data.experience.flatMap((experience) =>
        experience.bullets.map((bullet, bulletIndex) => ({
          id: `${experience.id}:${bulletIndex}`,
          experienceId: experience.id,
          bulletIndex,
          label: `${experience.role || 'Role'} at ${experience.company || 'Company'} - bullet ${bulletIndex + 1}`,
          bullet,
          role: experience.role || data.personal.title || 'Target role',
          company: experience.company || 'Company',
        }))
      ),
    [data]
  );
  // Identified by `id` (experienceId + bulletIndex), not `label`: two roles
  // with the same title and company produce identical labels, which used to
  // make the second one unselectable (`find` always resolved to the first
  // label match).
  const [selectedTargetId, setSelectedTargetId] = useState(() => targets[0]?.id ?? '');
  const activeTarget = targets.find((target) => target.id === selectedTargetId) ?? targets[0] ?? null;
  const bulletTooLong = (activeTarget?.bullet.trim().length ?? 0) > MAX_SUGGEST_BULLET_LENGTH;
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [errorState, setErrorState] = useState<AISuggestError | 'BULLET_CHANGED' | null>(null);
  // The route explains its own failures ("Could not rewrite this bullet…", a
  // validation message naming the field); a generic line hid that.
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [keyReason, setKeyReason] = useState<'NO_CREDITS' | 'KEY_INVALID' | null>(null);
  const [loading, setLoading] = useState(false);
  const [rewrittenTarget, setRewrittenTarget] = useState<BulletTarget | null>(null);

  function handleTargetChange(nextId: string): void {
    setSelectedTargetId(nextId);
    // Alternatives are only ever valid for the bullet that generated them.
    setAlternatives([]);
    setRewrittenTarget(null);
  }

  async function handleRewrite(): Promise<void> {
    if (!activeTarget) {
      return;
    }

    const requestedFor = activeTarget;
    setLoading(true);
    setErrorState(null);
    setErrorMessage(null);
    setKeyReason(null);
    setAlternatives([]);
    // Recorded only once the request SUCCEEDS, using the target captured
    // pre-flight — so a failed request leaves no stale target behind, and a
    // dropdown change mid-flight cannot retarget the returned suggestions.
    setRewrittenTarget(null);

    try {
      const response = await fetch('/api/ai-suggest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bullet: requestedFor.bullet,
          role: requestedFor.role,
          company: requestedFor.company,
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as AISuggestResponse;
      setLoading(false);

      // A 200 with no usable alternative is a failure too: leaving the panel
      // blank after the spinner told the user nothing.
      const usable = Array.isArray(payload.alternatives)
        ? payload.alternatives.filter(
            (alternative): alternative is string =>
              typeof alternative === 'string' && alternative.trim().length > 0
          )
        : [];
      if (!response.ok || usable.length === 0) {
        if (payload.error === 'KEY_INVALID') {
          setKeyReason(payload.reason === 'NO_CREDITS' ? 'NO_CREDITS' : 'KEY_INVALID');
        }
        setErrorState(parseError(payload));
        setErrorMessage(
          typeof payload.message === 'string' && payload.message.trim()
            ? payload.message
            : response.status === 401
              ? SESSION_EXPIRED_MESSAGE
              : response.status >= 502
                ? `The AI server timed out or returned HTTP ${response.status}. Please try again.`
                : null
        );
        return;
      }

      setAlternatives(usable);
      setRewrittenTarget(requestedFor);
      captureClientEvent('ai_bullet_rewritten');
    } catch {
      setLoading(false);
      setErrorMessage('Could not reach the AI service. Check your connection and try again.');
      setErrorState('OTHER');
    }
  }

  function handleApply(nextBullet: string): void {
    if (!rewrittenTarget) {
      return;
    }

    // Refuse if the targeted bullet no longer holds the text these
    // alternatives were generated from — it means the user changed that
    // experience entry (or the whole store, e.g. an undo) since generating,
    // and blindly writing by index would silently overwrite a different,
    // unrelated bullet.
    const current = findCurrentBullet(data, rewrittenTarget.experienceId, rewrittenTarget.bulletIndex);
    if (current !== rewrittenTarget.bullet) {
      setErrorState('BULLET_CHANGED');
      setAlternatives([]);
      return;
    }

    setData(replaceBullet(data, rewrittenTarget.experienceId, rewrittenTarget.bulletIndex, nextBullet));
    setAlternatives([]);
  }

  if (plan === 'free') {
    return (
      <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-brand">
          <Sparkles className="h-4 w-4" />
          AI rewrite
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">
          Rewrite weak bullets
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          AI-powered bullet rewrites are a Pro feature. Upgrade to generate stronger,
          role-specific alternatives instantly.
        </p>
        <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-800">
            Pro feature — upgrade to unlock AI rewrites, all premium templates, and unlimited PDF exports.
          </p>
          <div className="mt-4">
            <UpgradeModal triggerLabel="Upgrade to Pro — unlock AI rewrites" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-brand">
        <Sparkles className="h-4 w-4" />
        AI rewrite
      </div>
      <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">
        Rewrite weak bullets
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Pick a work-experience bullet and generate three stronger alternatives.
      </p>

      {targets.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Add work experience bullets before using AI rewrites.
        </p>
      ) : (
        <>
          <select
            // Without a name a screen reader announces this only as
            // "combobox" — the one control that decides which bullet the AI
            // rewrites.
            aria-label="Bullet to rewrite"
            className="mt-5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none transition focus:border-cyan-500"
            value={activeTarget?.id ?? ''}
            // Locked while a rewrite is in flight: switching bullets then
            // showed the newly selected bullet's text above alternatives
            // written for the previous one, and "Apply" rewrote the previous
            // bullet, which was no longer on screen.
            disabled={loading}
            onChange={(event) => handleTargetChange(event.target.value)}
          >
            {targets.map((target) => (
              <option key={target.id} value={target.id}>
                {target.label}
              </option>
            ))}
          </select>
          <div className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            {activeTarget?.bullet || 'This bullet is empty.'}
          </div>
          <Button
            type="button"
            className="mt-3"
            disabled={loading || !activeTarget?.bullet.trim() || bulletTooLong}
            onClick={handleRewrite}
          >
            {loading ? 'Writing...' : 'Generate alternatives'}
          </Button>
          {bulletTooLong ? (
            <p className="mt-3 text-xs font-semibold text-amber-700">
              This bullet is too long to rewrite in one go. Split it into shorter lines first.
            </p>
          ) : null}
        </>
      )}

      {errorState === 'NO_KEY' ? <div className="mt-4"><NoKeyPrompt /></div> : null}
      {errorState === 'KEY_INVALID' ? <div className="mt-4"><KeyExpiredPrompt reason={keyReason} /></div> : null}
      {errorState === 'RATE_LIMITED' ? (
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Too many AI requests. Try again in an hour.
        </p>
      ) : null}
      {errorState === 'PLAN_GATE' ? (
        <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-800">
            AI rewrites are part of Pro, and this account is no longer on Pro.
          </p>
          <div className="mt-4">
            <UpgradeModal triggerLabel="Upgrade to Pro — unlock AI rewrites" />
          </div>
        </div>
      ) : null}
      {errorState === 'OTHER' ? (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
          {errorMessage ?? 'Something went wrong. Please try again.'}
        </p>
      ) : null}
      {errorState === 'BULLET_CHANGED' ? (
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          This bullet changed since these alternatives were generated, so applying it now could
          overwrite the wrong line. Please generate alternatives again.
        </p>
      ) : null}

      {loading ? (
        <div className="mt-5 space-y-3">
          <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      ) : null}

      {alternatives.length > 0 ? (
        <div className="mt-5 space-y-3">
          {/* Keyed by position: the model can return two identical
              alternatives, and a repeated string as a React key would drop one
              of them. The list is replaced wholesale on each response, never
              reordered, so the index is a correct key. */}
          {alternatives.map((alternative, index) => (
            <article
              key={`${index}-${alternative}`}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="text-sm leading-6 text-slate-700">{alternative}</p>
              <Button
                type="button"
                size="sm"
                className="mt-3"
                onClick={() => handleApply(alternative)}
              >
                Apply this bullet
              </Button>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
