import { render, screen } from '@testing-library/react';
import CVPrimeReviewPage from '@/app/(marketing)/cv-prime-review/page';

describe('CV Prime review page', () => {
  it('says who wrote it and shows no self-assigned scores', () => {
    const { container } = render(<CVPrimeReviewPage />);
    expect(screen.getByText(/written by the CV Prime team, so it is not an independent review/i)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\b[45]\.\d\b/);
  });

  it('links the pages that back its main claims', () => {
    render(<CVPrimeReviewPage />);
    expect(screen.getByRole('link', { name: 'How the ATS score is calculated' })).toHaveAttribute('href', '/ats-score-methodology');
    expect(screen.getByRole('link', { name: 'Refund policy' })).toHaveAttribute('href', '/refund');
  });
});
