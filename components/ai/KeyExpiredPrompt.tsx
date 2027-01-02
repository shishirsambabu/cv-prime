import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

interface KeyExpiredPromptProps {
  reason?: 'NO_CREDITS' | 'KEY_INVALID' | null;
}

export function KeyExpiredPrompt({ reason }: KeyExpiredPromptProps): JSX.Element {
  const noCredits = reason === 'NO_CREDITS';

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-base font-bold">
            {noCredits ? 'OpenRouter credits needed' : 'Update your OpenRouter key'}
          </h3>
          <p className="mt-1 text-sm leading-6 text-amber-900">
            {noCredits
              ? 'Your API key is connected, but your OpenRouter account is out of credits or the key has reached its spend limit. Add at least $1 in OpenRouter Credits or raise the key spend limit, then try again.'
              : 'OpenRouter rejected this API key (expired, revoked, or spending limit reached). Check your key or OpenRouter credits and save a working key in Settings.'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {noCredits ? (
              <a
                href="https://openrouter.ai/settings/credits"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-amber-900 px-3 py-1.5 text-xs font-bold text-white"
              >
                Add OpenRouter credits
              </a>
            ) : null}
            <Link
              href="/settings"
              className={
                noCredits
                  ? 'inline-flex rounded-full border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900'
                  : 'inline-flex rounded-full bg-amber-900 px-3 py-1.5 text-xs font-bold text-white'
              }
            >
              {noCredits ? 'Key settings' : 'Update key'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
