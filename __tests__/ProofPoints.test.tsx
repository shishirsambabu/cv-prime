import { render, screen } from '@testing-library/react';
import { ProofPoints } from '@/components/marketing/ProofPoints';

describe('ProofPoints', () => {
  beforeAll(() => {
    class IntersectionObserverStub {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    }
    Object.defineProperty(window, 'IntersectionObserver', { writable: true, value: IntersectionObserverStub });
  });

  it('links to the pages that back up its claims', () => {
    render(<ProofPoints />);
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual(['/ats-score-methodology', '/editorial-standards', '/compare']);
  });

  it('states that free downloads carry a watermark', () => {
    render(<ProofPoints />);
    expect(screen.getByText('Free PDF downloads')).toBeInTheDocument();
    expect(screen.getByText('with a CV Prime watermark')).toBeInTheDocument();
  });
});
