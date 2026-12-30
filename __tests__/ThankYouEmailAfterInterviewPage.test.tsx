import { render, screen } from '@testing-library/react';
import ThankYouEmailAfterInterviewPage, { metadata } from '@/app/(marketing)/thank-you-email-after-interview/page';

describe('ThankYouEmailAfterInterviewPage', () => {
  it('renders 9 copy-ready email samples, each with a subject line', () => {
    const { container } = render(<ThankYouEmailAfterInterviewPage />);
    const articles = container.querySelectorAll('#samples article');
    expect(articles).toHaveLength(9);
    articles.forEach((article) => {
      expect(article.textContent).toContain('Subject:');
      expect(article.querySelector('pre')?.textContent?.length).toBeGreaterThan(100);
    });
  });

  it('emits FAQPage, HowTo and BreadcrumbList JSON-LD but no page-level SoftwareApplication', () => {
    const { container } = render(<ThankYouEmailAfterInterviewPage />);
    const blocks = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
      (node) => JSON.parse(node.innerHTML) as { '@type': string },
    );
    const types = blocks.map((b) => b['@type']);
    expect(types).toEqual(expect.arrayContaining(['FAQPage', 'HowTo', 'BreadcrumbList']));
    expect(types).not.toContain('SoftwareApplication');
  });

  it('has a self-referencing canonical and signup CTA that lands in the AI CV flow', () => {
    expect(metadata.alternates?.canonical).toBe('https://cv-prime.in/thank-you-email-after-interview');
    render(<ThankYouEmailAfterInterviewPage />);
    const ctas = screen.getAllByRole('link').filter((l) => l.getAttribute('href')?.startsWith('/signup'));
    expect(ctas.length).toBeGreaterThan(0);
    ctas.forEach((cta) => expect(cta.getAttribute('href')).toBe('/signup?next=/ai-cv'));
  });
});
