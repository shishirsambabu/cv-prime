import { render, screen } from '@testing-library/react';
import RelievingLetterFormatPage, { metadata } from '@/app/(marketing)/relieving-letter-format/page';
import sitemap from '@/app/sitemap';

describe('RelievingLetterFormatPage', () => {
  it('renders all seven samples with jump links', () => {
    const { container } = render(<RelievingLetterFormatPage />);
    const articles = container.querySelectorAll('#samples article');
    expect(articles).toHaveLength(7);
    const nav = screen.getByRole('navigation', { name: 'Relieving and experience letter samples' });
    for (const article of Array.from(articles)) {
      expect(nav.querySelector(`a[href="#${article.id}"]`)).not.toBeNull();
    }
  });

  it('emits FAQPage, HowTo and BreadcrumbList JSON-LD but no page-level SoftwareApplication', () => {
    const { container } = render(<RelievingLetterFormatPage />);
    const jsonLd = Array.from(container.querySelectorAll('script[type="application/ld+json"]'))
      .map((node) => node.innerHTML)
      .join('\n');
    expect(jsonLd).toContain('"FAQPage"');
    expect(jsonLd).toContain('"HowTo"');
    expect(jsonLd).toContain('"BreadcrumbList"');
    expect(jsonLd).not.toContain('"SoftwareApplication"');
  });

  it('has a self-referencing canonical and is listed in the sitemap', () => {
    expect(metadata.alternates?.canonical).toBe('https://cv-prime.in/relieving-letter-format');
    expect(sitemap().map((entry) => entry.url)).toContain('https://cv-prime.in/relieving-letter-format');
  });

  it('links to the sibling resignation letter page and the notice period calculator', () => {
    render(<RelievingLetterFormatPage />);
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('/resignation-letter');
    expect(hrefs).toContain('/tools/notice-period-calculator');
  });
});
