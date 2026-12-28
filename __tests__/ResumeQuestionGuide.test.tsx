import { render, screen } from '@testing-library/react';
import PhotoOnResumePage from '@/app/(marketing)/photo-on-resume-india/page';
import DeclarationInResumePage from '@/app/(marketing)/declaration-in-resume/page';

describe.each([
  ['photo', PhotoOnResumePage],
  ['declaration', DeclarationInResumePage],
])('%s guide page', (_name, Page) => {
  it('renders a single h1 and a short answer', () => {
    render(<Page />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/Short answer/)).toBeInTheDocument();
  });

  it('emits FAQPage, BreadcrumbList and Article JSON-LD', () => {
    const { container } = render(<Page />);
    const types = Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(
      (n) => (JSON.parse(n.innerHTML) as { '@type': string })['@type'],
    );
    expect(types).toEqual(expect.arrayContaining(['FAQPage', 'BreadcrumbList', 'Article']));
  });
});
