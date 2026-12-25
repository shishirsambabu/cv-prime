/**
 * @jest-environment jsdom
 */
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider';

jest.mock('next/navigation', () => ({ usePathname: jest.fn() }));
jest.mock('@/lib/clientAnalytics', () => ({
  captureClientEvent: jest.fn(),
  getAnalyticsConsent: jest.fn(() => null),
  initAnalytics: jest.fn(),
  setAnalyticsConsent: jest.fn(),
}), { virtual: true });

const pathnameMock = usePathname as jest.Mock;
const HEADING = 'Help us improve CV Prime';

describe('AnalyticsProvider consent banner', () => {
  it('is not rendered on the PDF export route', () => {
    pathnameMock.mockReturnValue('/print/22222222-2222-4222-8222-222222222222');
    render(<AnalyticsProvider />);
    expect(screen.queryByText(HEADING)).not.toBeInTheDocument();
  });

  it('is shown elsewhere, inside a wrapper that is hidden on paper', () => {
    pathnameMock.mockReturnValue('/dashboard');
    render(<AnalyticsProvider />);
    expect(screen.getByText(HEADING).closest('.print\\:hidden')).not.toBeNull();
  });
});
