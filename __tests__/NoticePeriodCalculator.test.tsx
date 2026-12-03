import { fireEvent, render, screen } from '@testing-library/react';
import { NoticePeriodCalculator } from '@/components/tools/NoticePeriodCalculator';

describe('NoticePeriodCalculator', () => {
  it('shows the last working day for the default 90-day notice', () => {
    render(<NoticePeriodCalculator defaultDate="2027-01-01" />);
    expect(screen.getByTestId('np-lwd')).toHaveTextContent('Wednesday, 31 Mar 2027');
  });

  it('updates when a preset is chosen', () => {
    render(<NoticePeriodCalculator defaultDate="2027-01-15" />);
    fireEvent.click(screen.getByRole('button', { name: '30 days' }));
    expect(screen.getByTestId('np-lwd')).toHaveTextContent('Saturday, 13 Feb 2027');
    expect(screen.getByText(/falls on a weekend/i)).toBeInTheDocument();
  });

  it('applies early release and estimates the buyout', () => {
    render(<NoticePeriodCalculator defaultDate="2027-01-15" />);
    fireEvent.click(screen.getByRole('button', { name: '30 days' }));
    fireEvent.change(screen.getByLabelText(/early release days/i), { target: { value: '15' } });
    expect(screen.getByTestId('np-lwd')).toHaveTextContent('29 Jan 2027');
    fireEvent.change(screen.getByLabelText(/monthly salary/i), { target: { value: '60000' } });
    expect(screen.getByTestId('np-buyout')).toHaveTextContent('30,000');
  });

  it('shows a validation hint for an invalid notice length', () => {
    render(<NoticePeriodCalculator defaultDate="2027-01-15" />);
    fireEvent.change(screen.getByLabelText('Notice period'), { target: { value: '0' } });
    expect(screen.getByTestId('np-lwd')).toHaveTextContent('—');
    expect(screen.getByText(/enter a valid date/i)).toBeInTheDocument();
  });
});
