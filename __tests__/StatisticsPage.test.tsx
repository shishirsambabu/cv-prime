import { render, screen } from '@testing-library/react';
import StatisticsPage from '@/app/(marketing)/statistics/page';

describe('StatisticsPage', () => {
  it('links every statistic source to an external https URL', () => {
    render(<StatisticsPage />);
    const sourceLinks = screen.getAllByRole('link', { name: /^Source/ });
    expect(sourceLinks.length).toBeGreaterThanOrEqual(7);
    for (const link of sourceLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });

  it('does not present the unsourced 75% ATS rejection claim as a statistic', () => {
    const { container } = render(<StatisticsPage />);
    const statFigures = Array.from(container.querySelectorAll('p.font-display')).map((node) => node.textContent);
    expect(statFigures).not.toContain('75%');
    expect(screen.getByText(/75% of resumes are rejected by ATS before a human sees them/)).toBeInTheDocument();
  });

  it('does not repeat the incorrect 8M+ engineering graduates figure', () => {
    const { container } = render(<StatisticsPage />);
    expect(container.textContent).not.toContain('8M+');
  });

  it('emits Article and FAQPage JSON-LD but no Dataset of compiled figures', () => {
    const { container } = render(<StatisticsPage />);
    const jsonLd = Array.from(container.querySelectorAll('script[type="application/ld+json"]'))
      .map((node) => node.innerHTML)
      .join('\n');
    expect(jsonLd).toContain('"FAQPage"');
    expect(jsonLd).toContain('"Article"');
    expect(jsonLd).not.toContain('"Dataset"');
  });
});
