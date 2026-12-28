import { fireEvent, render, screen } from '@testing-library/react';
import { CopyTextButton } from '@/components/tools/CopyTextButton';

// Regression: the AI tools showed "Copied" without waiting for the clipboard,
// so a refused copy (in-app browsers, denied permission) looked successful and
// the user pasted whatever they had copied before.
describe('CopyTextButton', () => {
  const originalExec = document.execCommand;

  function setClipboard(value: unknown): void {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value });
  }

  afterEach(() => {
    setClipboard(undefined);
    document.execCommand = originalExec;
  });

  it('says Copied once the clipboard has the text', async () => {
    const writeText = jest.fn(async () => undefined);
    setClipboard({ writeText });
    render(<CopyTextButton text="hello" label="Copy" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('falls back to a selection copy when the Clipboard API is missing', async () => {
    document.execCommand = jest.fn(() => true);
    render(<CopyTextButton text="hello" label="Copy" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(document.execCommand).toHaveBeenCalledWith('copy');
    expect(document.querySelector('textarea')).toBeNull();
  });

  it('never claims a refused copy worked', async () => {
    setClipboard({ writeText: jest.fn(async () => Promise.reject(new Error('denied'))) });
    document.execCommand = jest.fn(() => false);
    render(<CopyTextButton text="hello" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByRole('button', { name: /copy failed/i })).toBeInTheDocument();
  });
});
