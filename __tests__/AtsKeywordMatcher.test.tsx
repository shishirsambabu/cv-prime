import { fireEvent, render, screen, within } from '@testing-library/react';
import { AtsKeywordMatcher } from '@/components/tools/AtsKeywordMatcher';

function run(resume: string, jd: string): { matched: string; missing: string } {
  render(<AtsKeywordMatcher />);
  fireEvent.change(screen.getByLabelText('Your resume text'), { target: { value: resume } });
  fireEvent.change(screen.getByLabelText('Job description'), { target: { value: jd } });
  fireEvent.click(screen.getByRole('button', { name: /check keyword match/i }));
  const card = (heading: RegExp): string =>
    screen.getByText(heading).parentElement?.textContent ?? '';
  return { matched: card(/Matched keywords/), missing: card(/Missing keywords/) };
}

describe('AtsKeywordMatcher', () => {
  it('finds a phrase that ends a sentence, in either text', () => {
    const { matched, missing } = run(
      'Five years building production models in machine learning.',
      'The candidate will own our recommendation stack. You need machine learning.'
    );
    expect(matched).toContain('machine learning');
    expect(missing).not.toContain('machine learning');
  });

  it('still checks java and sql when javascript and mysql are also listed', () => {
    const { missing } = run(
      'Frontend developer shipping JavaScript applications backed by MySQL databases.',
      'We want JavaScript, Java, MySQL and SQL. JavaScript with MySQL every day.'
    );
    const chips = within(screen.getByText(/Missing keywords/).parentElement as HTMLElement);
    expect(missing).toContain('java');
    expect(chips.getByText('java')).toBeTruthy();
    expect(chips.getByText('sql')).toBeTruthy();
  });

  it('keeps the leading dot of .net and matches node.js before a full stop', () => {
    const { matched } = run(
      'Backend engineer who has shipped services on .NET and also Node.js.',
      'Hiring an engineer for .NET services, with exposure to Node.js.'
    );
    expect(matched).toContain('.net');
    expect(matched).toContain('node.js');
  });
});
