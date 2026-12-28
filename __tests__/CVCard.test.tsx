import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { CVCard } from '@/components/dashboard/CVCard';

const mockRefresh = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    refresh: mockRefresh,
  }),
}));

describe('CVCard', () => {
  const originalFetch = global.fetch;
  const originalConfirm = window.confirm;

  afterEach(() => {
    global.fetch = originalFetch;
    window.confirm = originalConfirm;
    jest.clearAllMocks();
  });

  it('renames a CV inline', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => ({ ok: true }) as Response
    );
    global.fetch = fetchMock;

    render(
      <CVCard
        id="11111111-1111-4111-8111-111111111111"
        title="Original CV"
        templateId="modern"
        lastEdited={null}
        atsScore={82}
        isPublic={false}
        plan="free"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    fireEvent.change(screen.getByLabelText('CV title'), {
      target: { value: 'Product marketing CV' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save CV title' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/cvs/11111111-1111-4111-8111-111111111111',
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ title: 'Product marketing CV' }),
        })
      );
    });
    await waitFor(() => {
      expect(screen.getByText('CV renamed.')).toBeInTheDocument();
    });
    expect(mockRefresh).toHaveBeenCalled();
  });

  it('enables sharing and exposes the public link action', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => ({ ok: true }) as Response
    );
    global.fetch = fetchMock;

    render(
      <CVCard
        id="22222222-2222-4222-8222-222222222222"
        title="Shared CV"
        templateId="minimal"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/cvs/22222222-2222-4222-8222-222222222222',
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ isPublic: true }),
        })
      );
    });
    expect(screen.getByRole('button', { name: 'Copy public share link' })).toBeInTheDocument();
  });

  it('does not leave an earlier success message beside a new error', async () => {
    const fetchMock = jest.fn(async () => ({ ok: true }) as Response) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;
    window.confirm = () => true;
    render(
      <CVCard id="cv-1" title="Original CV" templateId="modern" lastEdited={null} atsScore={null} isPublic={false} plan="free" />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    expect(await screen.findByText('Share link enabled.')).toBeInTheDocument();

    fetchMock.mockResolvedValue({ ok: false } as Response);
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Could not delete this CV.')).toBeInTheDocument();
    expect(screen.queryByText('Share link enabled.')).not.toBeInTheDocument();
  });

  it('recovers the delete button after a network failure instead of disabling it forever', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => {
        throw new TypeError('Failed to fetch');
      }
    );
    global.fetch = fetchMock;
    window.confirm = jest.fn(() => true);

    render(
      <CVCard
        id="33333333-3333-4333-8333-333333333333"
        title="Offline CV"
        templateId="modern"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    const deleteButton = screen.getByRole('button', { name: 'Delete' });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.getByText('Could not reach the server. Check your connection and try again.')).toBeInTheDocument();
    });
    expect(deleteButton).not.toBeDisabled();
    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it('recovers the clone button after a network failure instead of disabling it forever', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => {
        throw new TypeError('Failed to fetch');
      }
    );
    global.fetch = fetchMock;

    render(
      <CVCard
        id="44444444-4444-4444-8444-444444444444"
        title="Offline Clone CV"
        templateId="modern"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    const cloneButton = screen.getByRole('button', { name: 'Clone' });
    fireEvent.click(cloneButton);

    await waitFor(() => {
      expect(screen.getByText('Could not reach the server. Check your connection and try again.')).toBeInTheDocument();
    });
    expect(cloneButton).not.toBeDisabled();
  });

  it('recovers the rename button after a network failure instead of disabling it forever', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => {
        throw new TypeError('Failed to fetch');
      }
    );
    global.fetch = fetchMock;

    render(
      <CVCard
        id="55555555-5555-4555-8555-555555555555"
        title="Offline Rename CV"
        templateId="modern"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    fireEvent.change(screen.getByLabelText('CV title'), {
      target: { value: 'New title' },
    });
    const saveButton = screen.getByRole('button', { name: 'Save CV title' });
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Could not reach the server. Check your connection and try again.')).toBeInTheDocument();
    });
    expect(mockRefresh).not.toHaveBeenCalled();
  });

  it('lets a rename be abandoned, and shows the saved title again', () => {
    // There was no way out of the rename box: no Cancel, no Escape, and the
    // card went on displaying the unsaved draft as if it were the title.
    render(
      <CVCard
        id="66666666-6666-4666-8666-666666666666"
        title="Saved title"
        templateId="modern"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    const input = screen.getByLabelText('CV title');
    expect(input).toHaveAttribute('maxLength', '80');
    fireEvent.change(input, { target: { value: 'Half-typed' } });
    fireEvent.keyDown(input, { key: 'Escape' });

    expect(screen.queryByLabelText('CV title')).not.toBeInTheDocument();
    expect(screen.getByText('Saved title')).toBeInTheDocument();
    expect(screen.queryByText('Half-typed')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    fireEvent.change(screen.getByLabelText('CV title'), { target: { value: 'Again' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cancel renaming' }));
    expect(screen.getByText('Saved title')).toBeInTheDocument();
  });

  it('saves a rename when Enter is pressed', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () => ({ ok: true }) as Response
    );
    global.fetch = fetchMock;

    render(
      <CVCard
        id="77777777-7777-4777-8777-777777777777"
        title="Old"
        templateId="modern"
        lastEdited={null}
        atsScore={null}
        isPublic={false}
        plan="free"
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    const input = screen.getByLabelText('CV title');
    fireEvent.change(input, { target: { value: 'New by Enter' } });
    fireEvent.submit(input.closest('form') as HTMLFormElement);

    await waitFor(() => expect(screen.getByText('New by Enter')).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByLabelText('CV title')).not.toBeInTheDocument();
  });
});
