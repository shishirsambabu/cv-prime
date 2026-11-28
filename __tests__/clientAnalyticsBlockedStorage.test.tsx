import { fireEvent, render, screen } from '@testing-library/react';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';

jest.mock('next/navigation', () => ({ usePathname: () => '/' }));
jest.mock('posthog-js', () => ({ __esModule: true, default: { init: jest.fn(), capture: jest.fn() } }));

/**
 * With site data blocked (Chrome "Block all cookies", Safari "Block all
 * cookies", some webviews) every touch of window.localStorage throws a
 * SecurityError. The consent banner is mounted in the root layout and read
 * the stored consent in an effect, so that throw took every page down.
 */
function blockLocalStorage(): () => void {
  const original = Object.getOwnPropertyDescriptor(window, 'localStorage');
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    get: () => {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    },
  });
  return () => {
    if (original) Object.defineProperty(window, 'localStorage', original);
  };
}

describe('analytics with blocked localStorage', () => {
  let restore: () => void;

  beforeEach(() => {
    jest.resetModules();
    restore = blockLocalStorage();
  });

  afterEach(() => restore());

  it('reads consent as unanswered instead of throwing', async () => {
    const analytics = await import('@/lib/clientAnalytics');
    expect(() => analytics.getAnalyticsConsent()).not.toThrow();
    expect(analytics.getAnalyticsConsent()).toBeNull();
    expect(analytics.hasAnalyticsConsent()).toBe(false);
  });

  it('remembers a choice for the visit when it cannot be stored', async () => {
    const analytics = await import('@/lib/clientAnalytics');
    expect(() => analytics.setAnalyticsConsent('declined')).not.toThrow();
    expect(analytics.getAnalyticsConsent()).toBe('declined');
  });

  it('never throws from captureClientEvent', async () => {
    const analytics = await import('@/lib/clientAnalytics');
    expect(() => analytics.captureClientEvent('cv_created', { templateId: 'classic' })).not.toThrow();
  });
});

describe('consent banner with blocked localStorage', () => {
  it('renders and accepts a choice instead of crashing the page', () => {
    const restore = blockLocalStorage();
    try {
      render(<AnalyticsProvider />);
      expect(screen.getByText('Help us improve CV Prime')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Decline' }));
      expect(screen.queryByText('Help us improve CV Prime')).not.toBeInTheDocument();
    } finally {
      restore();
    }
  });
});

describe('analytics when posthog itself throws', () => {
  beforeEach(() => jest.resetModules());

  it('does not surface the throw to the caller', async () => {
    process.env.NEXT_PUBLIC_POSTHOG_KEY = 'phc_test';
    const posthog = (await import('posthog-js')).default as unknown as { capture: jest.Mock; init: jest.Mock };
    posthog.capture.mockImplementation(() => {
      throw new Error('posthog exploded');
    });
    const analytics = await import('@/lib/clientAnalytics');
    analytics.setAnalyticsConsent('accepted');
    expect(() => analytics.captureClientEvent('pdf_exported', {})).not.toThrow();
    expect(posthog.capture).toHaveBeenCalled();
    delete process.env.NEXT_PUBLIC_POSTHOG_KEY;
    window.localStorage.clear();
  });
});
