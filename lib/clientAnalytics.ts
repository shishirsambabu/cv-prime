'use client';

import posthog from 'posthog-js';

export type AnalyticsEvent =
  | 'user_signed_up'
  | 'cv_created'
  | 'ats_score_checked'
  | 'ats_fix_applied'
  | 'ai_bullet_rewritten'
  | 'cover_letter_generated'
  | 'jd_tailor_used'
  | 'pdf_exported'
  | 'upgrade_modal_opened'
  | 'user_upgraded'
  | 'ltd_checkout_started'
  | 'ltd_checkout_completed'
  | 'page_viewed';

export type AnalyticsProperties = Record<string, string | number | boolean | null>;

const consentKey = 'cv-prime-analytics-consent';
let analyticsStarted = false;

/**
 * localStorage throws (SecurityError) instead of returning null when the
 * browser blocks site data — Chrome "Block all cookies" or a per-site "not
 * allowed to save data" setting, Safari with all cookies blocked, some
 * embedded webviews. The consent banner reads it from the root layout on
 * every page, so an unguarded read took the whole page down to the error
 * screen. A blocked store now reads as "no answer yet" and writes are
 * dropped; the user's choice still applies for the rest of the visit.
 */
let memoryConsent: 'accepted' | 'declined' | null = null;

function readConsent(): string | null {
  try {
    return window.localStorage.getItem(consentKey);
  } catch {
    return memoryConsent;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return readConsent() === 'accepted';
}

export function setAnalyticsConsent(value: 'accepted' | 'declined'): void {
  if (typeof window === 'undefined') {
    return;
  }

  memoryConsent = value;
  try {
    window.localStorage.setItem(consentKey, value);
  } catch {
    // Storage is unavailable; the in-memory answer covers this visit.
  }
}

export function getAnalyticsConsent(): 'accepted' | 'declined' | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const value = readConsent();
  return value === 'accepted' || value === 'declined' ? value : null;
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
    return;
  }

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || analyticsStarted) {
    return;
  }

  try {
    posthog.init(key, {
      api_host: 'https://app.posthog.com',
      capture_pageview: false,
      persistence: 'localStorage+cookie',
    });
    analyticsStarted = true;
  } catch {
    // Analytics is optional; never let it break the page.
  }
}

export function captureClientEvent(
  event: AnalyticsEvent,
  properties: AnalyticsProperties = {}
): void {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
    return;
  }

  initAnalytics();

  if (!analyticsStarted) {
    return;
  }

  // Callers fire this right after real work succeeds (a CV created, a PDF
  // exported), often inside the same try block that reports failure. A throw
  // here must not turn a success into "Could not create a new CV".
  try {
    posthog.capture(event, properties);
  } catch {
    // Dropped event; nothing for the user to see.
  }
}
