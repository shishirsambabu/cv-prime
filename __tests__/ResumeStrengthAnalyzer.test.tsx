import { fireEvent, render, screen } from '@testing-library/react';
import { ResumeStrengthAnalyzer } from '@/components/tools/ResumeStrengthAnalyzer';

function analyse(text: string): void {
  render(<ResumeStrengthAnalyzer />);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: /check|analy|score/i }));
}

describe('ResumeStrengthAnalyzer', () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn();
  });

  it('does not count list numbering as a metric', () => {
    analyse(
      [
        '1. Managed the regional support team and its rota',
        '2. Built the internal reporting tool for finance',
        '3. Led the migration to the new billing platform',
      ].join('\n')
    );
    expect(screen.getByText(/Only 0% of bullets are quantified/)).toBeInTheDocument();
  });

  it('still counts a real number in a numbered bullet', () => {
    analyse(
      [
        '1. Managed the regional support team of 12 people',
        '2. Built a reporting tool that cut close time by 30%',
      ].join('\n')
    );
    expect(screen.getByText(/100% of bullets include a number/)).toBeInTheDocument();
  });
});
