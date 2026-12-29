import { fireEvent, render, screen } from '@testing-library/react';
import { ResumeBulletAnalyzer } from '@/components/tools/ResumeBulletAnalyzer';
import { stripListMarker } from '@/lib/bulletInput';

describe('stripListMarker', () => {
  it.each([
    ['- Built an API', 'Built an API'],
    ['• Built an API', 'Built an API'],
    ['1. Built an API', 'Built an API'],
    ['12) Built an API', 'Built an API'],
    ['2.Built an API', 'Built an API'],
    ['40% fewer tickets', '40% fewer tickets'],
    ['- 3 engineers mentored', '3 engineers mentored'],
    ['12.5% growth', '12.5% growth'],
    ['10,000 users onboarded', '10,000 users onboarded'],
  ])('%s', (input, expected) => {
    expect(stripListMarker(input)).toBe(expected);
  });
});

describe('ResumeBulletAnalyzer', () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn();
  });

  it('keeps the number a bullet opens with', () => {
    // Regression: "40% reduction…" was shown as "% reduction…", and
    // "3 engineers…" lost its only metric and was marked as not quantified.
    render(<ResumeBulletAnalyzer />);
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '3 engineers mentored into senior roles across the platform group' },
    });
    fireEvent.click(screen.getByRole('button', { name: /analyse/i }));
    expect(
      screen.getByText('3 engineers mentored into senior roles across the platform group', { selector: 'p' })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Add a number or %/)).not.toBeInTheDocument();
  });
});
