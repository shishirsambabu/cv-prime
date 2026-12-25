import { render, screen } from '@testing-library/react';
import AtsReport2026Page from '@/app/(marketing)/ats-report-2026/page';

describe('AtsReport2026Page', () => {
  it('links every statistic to an external https source', () => {
    render(<AtsReport2026Page />);
    const sourceLinks = screen.getAllByRole('link', { name: /^Source/ });
    expect(sourceLinks.length).toBeGreaterThanOrEqual(10);
    for (const link of sourceLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });

  it('never presents the unsourced 75% rejection claim or misattributed figures as statistics', () => {
    const { container } = render(<AtsReport2026Page />);
    const statFigures = Array.from(container.querySelectorAll('p.font-display')).map((node) => node.textContent);
    for (const removed of ['75%', '98%', '6 sec', '8M+', '55%', '68%', '40%']) {
      expect(statFigures).not.toContain(removed);
    }
    expect(screen.getByRole('heading', { name: /What changed from version 2.0/ })).toBeInTheDocument();
  });

  it('emits Report, FAQPage and BreadcrumbList JSON-LD with citations and no compiled Dataset', () => {
    const { container } = render(<AtsReport2026Page />);
    const jsonLd = Array.from(container.querySelectorAll('script[type="application/ld+json"]'))
      .map((node) => node.innerHTML)
      .join('\n');
    expect(jsonLd).toContain('"Report"');
    expect(jsonLd).toContain('"FAQPage"');
    expect(jsonLd).toContain('"BreadcrumbList"');
    expect(jsonLd).toContain('"citation"');
    expect(jsonLd).not.toContain('"Dataset"');
  });
});
