import { createDefaultCVData } from '@/lib/cv';
import { getKnownVersion, saveCv, setKnownVersion } from '@/lib/saveCv';

// Regression coverage: autosave and export-triggered saves used to fire raw,
// independent fetch() calls to the same PATCH endpoint. If an earlier
// (slower) request resolved after a later (faster) one, the earlier request
// would win and silently overwrite the newer save with stale data. saveCv()
// must serialize writes per CV so responses always land in send order.

// jsdom has no Response; enough of one for saveCv (it reads a clone).
function jsonResponse(payload: unknown, status: number): Response {
  const make = (): Response =>
    ({ ok: status >= 200 && status < 300, status, json: async () => payload, clone: make }) as unknown as Response;
  return make();
}

describe('saveCv', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('runs saves to the same CV strictly in the order they were sent, even if an earlier one is slower', async () => {
    const started: string[] = [];
    const finished: string[] = [];

    global.fetch = jest.fn(async (_url, init) => {
      const body = JSON.parse(String(init?.body)) as { data?: { personal?: { name?: string } } };
      const label = body.data?.personal?.name ?? 'unknown';
      started.push(label);

      // The first call is deliberately slower than the second, mimicking a
      // slow network response for an earlier autosave.
      const delay = label === 'first' ? 30 : 0;
      await new Promise((resolve) => setTimeout(resolve, delay));

      finished.push(label);
      return { ok: true, json: async () => ({ ok: true }) } as Response;
    }) as unknown as typeof fetch;

    const firstCall = saveCv('cv-1', { data: { personal: { name: 'first' } } as never });
    const secondCall = saveCv('cv-1', { data: { personal: { name: 'second' } } as never });

    await Promise.all([firstCall, secondCall]);

    // Requests are still issued in call order...
    expect(started).toEqual(['first', 'second']);
    // ...but critically, they also *complete* in that order: the queue
    // waits for "first" to finish before "second" is even sent, so a slow
    // earlier request can never resolve after a faster later one.
    expect(finished).toEqual(['first', 'second']);
  });

  it('keeps saving to a CV after an earlier save in the queue fails', async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValueOnce(new Error('network error'))
      .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) } as Response) as unknown as typeof fetch;

    await expect(saveCv('cv-2', { templateId: 'classic' })).rejects.toThrow('network error');

    const secondResponse = await saveCv('cv-2', { templateId: 'modern' });
    expect(secondResponse.ok).toBe(true);
  });

  it('does not serialize saves to different CVs against each other', async () => {
    const order: string[] = [];
    global.fetch = jest.fn(async (url) => {
      order.push(String(url));
      return { ok: true, json: async () => ({ ok: true }) } as Response;
    }) as unknown as typeof fetch;

    await Promise.all([
      saveCv('cv-a', { templateId: 'classic' }),
      saveCv('cv-b', { templateId: 'classic' }),
    ]);

    expect(order.sort()).toEqual(['/api/cvs/cv-a', '/api/cvs/cv-b']);
  });

  // Regression: a stale tab's autosave overwrote another tab's newer edits.
  // Every content save carries the version its copy is based on, read when
  // the request is sent, so a save queued behind another uses its result.
  it('sends the known version with content saves and advances it from each response', async () => {
    const sent: Array<Record<string, unknown>> = [];
    let next = 1;
    global.fetch = jest.fn(async (_url, init) => {
      sent.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      return jsonResponse({ ok: true, version: `v${++next}` }, 200);
    }) as unknown as typeof fetch;

    setKnownVersion('cv-v', 'v1');
    await Promise.all([
      saveCv('cv-v', { templateId: 'classic' }),
      saveCv('cv-v', { templateId: 'modern' }),
    ]);

    expect(sent.map((body) => body.baseVersion)).toEqual(['v1', 'v2']);
    expect(getKnownVersion('cv-v')).toBe('v3');
  });

  it('leaves the version alone on a refused save, and omits it for an explicit keep-mine save', async () => {
    const sent: Array<Record<string, unknown>> = [];
    global.fetch = jest
      .fn()
      .mockImplementationOnce(async (_url, init) => {
        sent.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
        return jsonResponse({ error: 'CONFLICT', version: 'theirs' }, 409);
      })
      .mockImplementationOnce(async (_url, init) => {
        sent.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
        return jsonResponse({ ok: true, version: 'mine' }, 200);
      }) as unknown as typeof fetch;

    setKnownVersion('cv-c', 'base');
    const refused = await saveCv('cv-c', { templateId: 'classic' });
    expect(refused.status).toBe(409);
    expect(getKnownVersion('cv-c')).toBe('base');

    await saveCv('cv-c', { templateId: 'classic' }, { force: true });
    expect(sent[0]?.baseVersion).toBe('base');
    expect(sent[1]).not.toHaveProperty('baseVersion');
    expect(getKnownVersion('cv-c')).toBe('mine');
  });

  // Regression: a save that reached the database but whose response was lost
  // (flaky mobile network, 504) made the retry look like a conflict with
  // "another tab", which stopped autosave until the user picked a version.
  describe('after a save whose response was lost', () => {
    function named(name: string) {
      const data = createDefaultCVData();
      data.personal.name = name;
      return data;
    }

    // Applies PATCHes like the real route; `loseNext` drops one response.
    function fakeServer(cvId: string) {
      const row = { data: named('original') as unknown, template_id: 'classic', version: 1 };
      const state = { row, loseNext: null as null | 'network' | 504, gets: 0 };
      setKnownVersion(cvId, 'v1');
      global.fetch = jest.fn(async (_url, init) => {
        if (init?.method !== 'PATCH') {
          state.gets += 1;
          return jsonResponse({ cv: { ...row }, version: `v${row.version}` }, 200);
        }
        const body = JSON.parse(String(init.body)) as Record<string, unknown>;
        if (body.baseVersion && body.baseVersion !== `v${row.version}`) {
          return jsonResponse({ error: 'CONFLICT' }, 409);
        }
        row.data = body.data;
        row.template_id = String(body.templateId);
        row.version += 1;
        const lose = state.loseNext;
        state.loseNext = null;
        if (lose === 'network') throw new TypeError('Failed to fetch');
        if (lose === 504) return jsonResponse({}, 504);
        return jsonResponse({ ok: true, version: `v${row.version}` }, 200);
      }) as unknown as typeof fetch;
      return state;
    }

    it.each(['network', 504] as const)('recognises its own save and goes through (%s)', async (kind) => {
      const cvId = `cv-lost-${kind}`;
      const server = fakeServer(cvId);
      server.loseNext = kind;
      await saveCv(cvId, { data: named('first'), templateId: 'classic' }).catch(() => undefined);

      const retry = await saveCv(cvId, { data: named('second'), templateId: 'classic' });

      expect(retry.status).toBe(200);
      expect(server.row.data).toEqual(named('second'));
      expect(getKnownVersion(cvId)).toBe('v3');
    });

    it('still refuses when another tab changed the CV after the lost save', async () => {
      const server = fakeServer('cv-lost-other');
      server.loseNext = 'network';
      await saveCv('cv-lost-other', { data: named('first'), templateId: 'classic' }).catch(() => undefined);
      server.row.data = named('from another tab');
      server.row.version += 1;

      const retry = await saveCv('cv-lost-other', { data: named('second'), templateId: 'classic' });

      expect(retry.status).toBe(409);
      expect(server.row.data).toEqual(named('from another tab'));
    });

    it('does not re-check an ordinary conflict', async () => {
      const server = fakeServer('cv-plain-conflict');
      server.row.version += 1;
      const refused = await saveCv('cv-plain-conflict', { data: named('mine'), templateId: 'classic' });
      expect(refused.status).toBe(409);
      expect(server.gets).toBe(0);
    });
  });
});
