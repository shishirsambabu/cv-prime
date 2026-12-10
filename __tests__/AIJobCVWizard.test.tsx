import { fireEvent, render, screen, waitFor } from '@testing-library/react';

// Relative paths, not the `@/...` alias: jest.mock's resolver doesn't apply
// this project's tsconfig path mapping (only the real-import transform
// does), so `jest.mock('@/...')` used to register an orphaned mock that
// nothing consumed — the real TemplatePreview/ExportPDFButton/clientAnalytics
// modules were rendered/called instead, silently, with no test failure to
// signal it.
jest.mock('../components/templates/TemplatePreview', () => ({
  TemplatePreview: () => <div data-testid="template-preview" />,
}));

jest.mock('../components/editor/ExportPDFButton', () => ({
  ExportPDFButton: ({ templateId }: { templateId?: string }) => (
    <button type="button">Export PDF {templateId}</button>
  ),
}));

jest.mock('../lib/clientAnalytics', () => ({
  captureClientEvent: jest.fn(),
}));

import { AIJobCVWizard } from '@/components/tailor/AIJobCVWizard';

describe('AIJobCVWizard', () => {
  const originalFetch = global.fetch;

  function jsonResponse(payload: unknown, ok = true): Response {
    return {
      ok,
      json: async () => payload,
    } as Response;
  }

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('asks users to connect OpenRouter before generating', () => {
    render(<AIJobCVWizard hasOpenRouterKey={false} plan="free" pdfExportsUsed={0} />);

    expect(screen.getByText('Connect your OpenRouter key')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]).toBeDisabled();
  });

  it('generates a tailored CV from pasted JD and CV text', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(
      async () =>
        jsonResponse({
          cvId: '11111111-1111-4111-8111-111111111111',
          title: 'Product marketing manager CV',
          score: 87,
          suggestions: ['Add more lifecycle marketing keywords.'],
          missingKeywords: ['Lifecycle'],
          presentKeywords: ['GTM'],
        })
    );
    global.fetch = fetchMock;

    render(<AIJobCVWizard hasOpenRouterKey plan="free" pdfExportsUsed={1} />);

    fireEvent.change(screen.getByLabelText('Paste the job description'), {
      target: {
        value:
          'We need a product marketing manager with GTM, lifecycle, positioning, sales enablement, and campaign analytics experience.',
      },
    });
    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: {
        value:
          'Product marketer with experience launching B2B campaigns, supporting sales teams, creating positioning, and improving conversion across funnel experiments.',
      },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    await waitFor(() => {
      expect(screen.getByText('87/100')).toBeInTheDocument();
    });
    expect(screen.getByText('Product marketing manager CV')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith('/api/ai-generate-cv', expect.objectContaining({
      method: 'POST',
    }));
  });

  // Regression: handleGenerate() called fetch() with no try/catch. A dropped
  // connection rejects fetch() rather than resolving with a non-ok response,
  // so `loading` (set true just before the call) never got reset — the
  // "Generate tailored CV" button stayed disabled/stuck forever, with no
  // error shown and no way to recover short of reloading the page.
  it('resets the loading state and shows an error if the generate request fails outright', async () => {
    const fetchMock = jest.fn(async () => {
      throw new TypeError('Failed to fetch');
    }) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<AIJobCVWizard hasOpenRouterKey plan="free" pdfExportsUsed={1} />);

    fireEvent.change(screen.getByLabelText('Paste the job description'), {
      target: {
        value:
          'We need a product marketing manager with GTM, lifecycle, positioning, sales enablement, and campaign analytics experience.',
      },
    });
    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: {
        value:
          'Product marketer with experience launching B2B campaigns, supporting sales teams, creating positioning, and improving conversion across funnel experiments.',
      },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]).not.toBeDisabled();
    });
    expect(screen.getAllByText(/Could not reach the AI service/i).length).toBeGreaterThan(0);
  });

  // Regression: the route answered an over-long JD with a 400 and no
  // `message`, so the wizard said "Please try again" on every attempt.
  it('caps the job description at the route limit and shows a refused input message', async () => {
    const fetchMock = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(async () =>
      jsonResponse(
        { error: {}, message: 'The job description is too long. Keep it under 15,000 characters.' },
        false
      )
    );
    global.fetch = fetchMock;

    render(<AIJobCVWizard hasOpenRouterKey plan="free" pdfExportsUsed={0} />);

    const jdBox = screen.getByLabelText('Paste the job description');
    expect(jdBox).toHaveAttribute('maxLength', '15000');
    fireEvent.change(jdBox, { target: { value: 'x'.repeat(15_000) } });
    expect(screen.getByText(/Only the first 15,000 characters are used/)).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: { value: 'Backend engineer with six years building ledger and payout services at scale in Go.' },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    expect(
      (await screen.findAllByText('The job description is too long. Keep it under 15,000 characters.')).length
    ).toBeGreaterThan(0);
  });

  it('saves a new template choice on an already generated CV', async () => {
    const cvId = '11111111-1111-4111-8111-111111111111';
    const fetchMock = jest
      .fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>()
      .mockResolvedValueOnce(jsonResponse({ cvId, title: 'Tailored CV', score: 84 }))
      .mockResolvedValueOnce(jsonResponse({ ok: true }));
    global.fetch = fetchMock;

    render(<AIJobCVWizard hasOpenRouterKey plan="free" pdfExportsUsed={0} />);

    fireEvent.change(screen.getByLabelText('Paste the job description'), {
      target: {
        value:
          'We need a product manager with customer research, roadmap ownership, stakeholder management, analytics, and launch experience.',
      },
    });
    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: {
        value:
          'Product manager with extensive experience running customer interviews, prioritising roadmaps, analysing adoption, and leading cross-functional product launches.',
      },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    await screen.findByText('Modern template applied');
    fireEvent.click(screen.getByRole('button', { name: 'Minimal template' }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenNthCalledWith(
        2,
        `/api/cvs/${cvId}`,
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ templateId: 'minimal' }),
        }),
      );
    });
    expect(await screen.findByText('Minimal template applied')).toBeInTheDocument();
  });

  it('does not select a Pro template on the free plan', () => {
    render(<AIJobCVWizard hasOpenRouterKey plan="free" pdfExportsUsed={0} />);

    const technicalCard = screen.getByRole('button', { name: 'Technical template - Pro' });
    const modernCard = screen.getByRole('button', { name: 'Modern template' });
    expect(modernCard).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(technicalCard);

    expect(modernCard).toHaveAttribute('aria-pressed', 'true');
    expect(technicalCard).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByText('Upgrade for unlimited resumes').length).toBeGreaterThan(0);
  });

  it('surfaces NO_CREDITS guidance instead of a generic error', async () => {
    global.fetch = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(async () => ({
      ok: false,
      status: 401,
      json: async () => ({
        error: 'KEY_INVALID',
        reason: 'NO_CREDITS',
        message: 'Your OpenRouter account has no remaining credits.',
      }),
    }) as unknown as Response);

    render(<AIJobCVWizard hasOpenRouterKey plan="pro" pdfExportsUsed={0} />);

    fireEvent.change(screen.getByLabelText('Paste the job description'), {
      target: {
        value:
          'We need a product marketing manager with GTM, lifecycle, positioning, sales enablement, and campaign analytics experience.',
      },
    });
    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: {
        value:
          'Product marketer with experience launching B2B campaigns, supporting sales teams, creating positioning, and improving conversion across funnel experiments.',
      },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    expect(await screen.findByText('OpenRouter credits needed')).toBeInTheDocument();
    expect(screen.getAllByText(/out of credits/i).length).toBeGreaterThan(0);
  });

  it('explains HTTP 504 gateway timeouts instead of swallowing them', async () => {
    global.fetch = jest.fn<Promise<Response>, [RequestInfo | URL, RequestInit?]>(async () => ({
      ok: false,
      status: 504,
      json: async () => {
        throw new SyntaxError('Unexpected token <');
      },
    }) as unknown as Response);

    render(<AIJobCVWizard hasOpenRouterKey plan="pro" pdfExportsUsed={0} />);

    fireEvent.change(screen.getByLabelText('Paste the job description'), {
      target: {
        value:
          'We need a product marketing manager with GTM, lifecycle, positioning, sales enablement, and campaign analytics experience.',
      },
    });
    fireEvent.change(screen.getByPlaceholderText('Optional fallback: paste CV text here...'), {
      target: {
        value:
          'Product marketer with experience launching B2B campaigns, supporting sales teams, creating positioning, and improving conversion across funnel experiments.',
      },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Generate tailored CV' })[0]!);

    expect((await screen.findAllByText(/HTTP 504/)).length).toBeGreaterThan(0);
  });
});
