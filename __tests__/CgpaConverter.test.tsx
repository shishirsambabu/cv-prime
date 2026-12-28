import { fireEvent, render, screen } from '@testing-library/react';
import { CgpaConverter } from '@/components/tools/CgpaConverter';

describe('CgpaConverter', () => {
  it('converts with the default formula', () => {
    render(<CgpaConverter />);
    fireEvent.change(screen.getByLabelText(/Your CGPA/), { target: { value: '8.2' } });
    expect(screen.getByText('77.90%')).toBeInTheDocument();
  });

  it.each(['', '0'])('asks for a multiplier instead of silently using 9.5 (%j)', (mult) => {
    render(<CgpaConverter />);
    fireEvent.change(screen.getByLabelText(/Your CGPA/), { target: { value: '8' } });
    fireEvent.change(screen.getByLabelText('Conversion formula'), { target: { value: 'custom' } });
    fireEvent.change(screen.getByLabelText('Custom multiplier'), { target: { value: mult } });
    expect(screen.queryByText('76.00%')).not.toBeInTheDocument();
    expect(screen.getByText('Enter a multiplier greater than 0.')).toBeInTheDocument();
  });
});
