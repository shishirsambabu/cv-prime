import { StrictMode } from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CoverLetterEditor } from '@/components/cover-letter/CoverLetterEditor';
import { hasUnsavedLetter } from '@/lib/coverLetterDraft';

// A new id per test: edits left unsaved by one test are kept for that letter.
let letterCount = 0;
let LETTER_ID = '';
const fetchMock = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  letterCount += 1;
  LETTER_ID = `44444444-4444-4444-8444-${String(letterCount).padStart(12, '0')}`;
  global.fetch = fetchMock as unknown as typeof fetch;
  fetchMock.mockResolvedValue({ ok: true, status: 200 });
});

function renderEditor(initialContent = 'Dear team,', loadedAt = 1000): HTMLTextAreaElement {
  render(
    <CoverLetterEditor
      coverLetterId={LETTER_ID}
      initialContent={initialContent}
      loadedAt={loadedAt}
    />,
  );
  return screen.getByLabelText('Editable draft') as HTMLTextAreaElement;
}

function savedResponse(savedAt: number): unknown {
  return { ok: true, status: 200, json: async () => ({ ok: true, savedAt }) };
}

describe('CoverLetterEditor', () => {
  it('has nothing to save until the draft is edited', () => {
    renderEditor();

    expect(screen.getByRole('button', { name: /save changes/i })).toBeDisabled();
  });

  it('saves the edited draft', async () => {
    // Regression: the page rendered an uncontrolled textarea with no save at
    // all, so every edit to the "Editable draft" was silently discarded.
    const textarea = renderEditor();
    fireEvent.change(textarea, { target: { value: 'Dear team, I would love to join.' } });
    expect(screen.getByRole('status')).toHaveTextContent('Unsaved changes');

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }));
    });

    expect(fetchMock).toHaveBeenCalledWith(
      `/api/cover-letter/${LETTER_ID}`,
      expect.objectContaining({
        method: 'PATCH',
        body: JSON.stringify({ content: 'Dear team, I would love to join.' }),
      }),
    );
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Saved'));
    expect(screen.getByRole('button', { name: /save changes/i })).toBeDisabled();
  });

  it('keeps text typed while a save is in flight marked as unsaved', async () => {
    let resolveSave: (value: { ok: boolean; status: number }) => void = () => undefined;
    fetchMock.mockReturnValue(new Promise((resolve) => (resolveSave = resolve)));
    const textarea = renderEditor();
    fireEvent.change(textarea, { target: { value: 'first' } });
    fireEvent.click(screen.getByRole('button', { name: /save changes/i }));
    fireEvent.change(textarea, { target: { value: 'first, then more' } });

    await act(async () => {
      resolveSave({ ok: true, status: 200 });
    });

    expect(textarea.value).toBe('first, then more');
    expect(screen.getByRole('status')).toHaveTextContent('Unsaved changes');
    expect(screen.getByRole('button', { name: /save changes/i })).toBeEnabled();
  });

  it.each([
    [500, /could not save/i],
    [401, /session has expired/i],
    [404, /no longer exists/i],
    [429, /wait a few minutes/i],
  ])('keeps the text and explains a %i response', async (status, message) => {
    fetchMock.mockResolvedValue({ ok: false, status });
    const textarea = renderEditor();
    fireEvent.change(textarea, { target: { value: 'edited' } });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }));
    });

    expect(await screen.findByRole('alert')).toHaveTextContent(message);
    expect(textarea.value).toBe('edited');
    expect(screen.getByRole('button', { name: /save changes/i })).toBeEnabled();
  });

  it('survives a network failure', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    const textarea = renderEditor();
    fireEvent.change(textarea, { target: { value: 'edited' } });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }));
    });

    expect(await screen.findByRole('alert')).toHaveTextContent(/could not save/i);
    expect(textarea.value).toBe('edited');
  });

  it('copies the current text', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const textarea = renderEditor();
    fireEvent.change(textarea, { target: { value: 'copy me' } });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /copy text/i }));
    });

    expect(writeText).toHaveBeenCalledWith('copy me');
    expect(screen.getByRole('button', { name: /copied/i })).toBeInTheDocument();
  });

  // Leaving inside the app never unloads the document, so beforeunload does
  // not run and these edits used to be dropped without a word.
  it('saves unsaved edits when the page is left inside the app', async () => {
    fetchMock.mockResolvedValue(savedResponse(2000));
    fireEvent.change(renderEditor(), { target: { value: 'left behind' } });
    expect(hasUnsavedLetter()).toBe(true);

    await act(async () => cleanup());

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ content: 'left behind' });
    expect(hasUnsavedLetter()).toBe(false);
  });

  it('sends nothing on leaving when there is nothing unsaved', async () => {
    renderEditor();
    await act(async () => cleanup());
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('brings edits back as unsaved when the save on leaving failed', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    fireEvent.change(renderEditor(), { target: { value: 'left behind' } });
    await act(async () => cleanup());

    // StrictMode, as in development, runs mount effects twice.
    render(
      <StrictMode>
        <CoverLetterEditor coverLetterId={LETTER_ID} initialContent="Dear team," loadedAt={1000} />
      </StrictMode>,
    );
    expect(screen.getByLabelText('Editable draft')).toHaveValue('left behind');
    expect(screen.getByRole('status')).toHaveTextContent('Unsaved changes');
  });

  it('prefers its own save over a page read before it, but not over a newer one', async () => {
    fetchMock.mockResolvedValue(savedResponse(2000));
    fireEvent.change(renderEditor(), { target: { value: 'saved here' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save changes/i }));
    });
    cleanup();

    // Browser Back: the router's cached page, read before the save.
    expect(renderEditor('Dear team,', 1000).value).toBe('saved here');
    expect(screen.getByRole('button', { name: /save changes/i })).toBeDisabled();
    cleanup();

    // Edited on another device since: a later read wins.
    expect(renderEditor('edited elsewhere', 3000).value).toBe('edited elsewhere');
  });
});
