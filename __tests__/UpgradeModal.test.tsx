import { fireEvent, render, screen } from '@testing-library/react';
import { UpgradeModal } from '@/components/payments/UpgradeModal';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: jest.fn(),
  }),
}));

describe('UpgradeModal', () => {
  afterEach(() => jest.useRealTimers());

  it('opens the upgrade details with lifetime Pro pricing', () => {
    jest.useFakeTimers({ now: new Date('2026-07-01T12:00:00+05:30') });
    render(<UpgradeModal triggerLabel="Upgrade now" />);

    fireEvent.click(screen.getByRole('button', { name: /Upgrade now/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Pay once. Use CV Prime Pro forever.')).toBeInTheDocument();
    expect(screen.getByText('₹999')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Get lifetime access/i })).toBeInTheDocument();
  });

  it('shows the festive price that checkout will charge', () => {
    jest.useFakeTimers({ now: new Date('2026-12-25T12:00:00+05:30') });
    render(<UpgradeModal triggerLabel="Upgrade now" />);

    fireEvent.click(screen.getByRole('button', { name: /Upgrade now/i }));

    expect(screen.getByRole('button', { name: /Get lifetime access — ₹249/ })).toBeInTheDocument();
    expect(screen.getByText(/One payment of ₹249/)).toBeInTheDocument();
    expect(screen.getByText(/Christmas Offer/)).toBeInTheDocument();
  });
});
