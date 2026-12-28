import { act, render, screen } from '@testing-library/react';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useCVStore } from '@/store/cvStore';
import { createDefaultCVData } from '@/lib/cv';

// Regression coverage: the autosave timer used to reset on every store
// change (i.e. every keystroke), so a user typing continuously without a
// 30s pause never triggered a save at all. Closing the tab right after
// finishing an edit silently lost the work.

function Harness(): null {
  useAutoSave();
  return null;
}

function StatusHarness(): JSX.Element {
  const { sessionExpired, cvMissing, saveRejected } = useAutoSave();
  return (
    <>
      <div data-testid="session-status">{sessionExpired ? 'expired' : 'ok'}</div>
      <div data-testid="cv-status">{cvMissing ? 'missing' : 'present'}</div>
      <div data-testid="save-status">{saveRejected ? 'rejected' : 'fine'}</div>
    </>
  );
}

function mockFetchOk() {
  return jest.fn(async () => ({
    ok: true,
    json: async () => ({}),
  })) as unknown as jest.MockedFunction<typeof fetch>;
}

// A save that resolves instantly always sees `data` still match at resolve
// time (no keystroke has landed yet), which cannot reproduce the ceiling
// regression below — that only manifests when a save is still in flight as
// further keystrokes arrive, exactly like a real network round-trip.
function mockFetchWithLatency(ms: number) {
  return jest.fn(
    () =>
      new Promise<{ ok: boolean; json: () => Promise<unknown> }>((resolve) => {
        setTimeout(() => resolve({ ok: true, json: async () => ({}) }), ms);
      })
  ) as unknown as jest.MockedFunction<typeof fetch>;
}

describe('useAutoSave', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.useFakeTimers();
    useCVStore.setState({
      cvId: 'cv-1',
      data: createDefaultCVData(),
      templateId: 'classic',
      isDirty: false,
      lastSaved: null,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('saves within 30s even when the user keeps typing continuously', async () => {
    const fetchMock = mockFetchOk();
    global.fetch = fetchMock;

    render(<Harness />);

    // A store update every 5s for 40s straight — well inside the old 30s
    // "wait for a pause" idle window, so the previous implementation would
    // never fire a save across this whole run.
    for (let elapsed = 0; elapsed < 40_000; elapsed += 5_000) {
      act(() => {
        const current = useCVStore.getState().data;
        useCVStore.getState().setData({
          ...current,
          personal: { ...current.personal, name: `Name at ${elapsed}` },
        });
      });

      await act(async () => {
        jest.advanceTimersByTime(5_000);
        await Promise.resolve();
      });
    }

    expect(fetchMock).toHaveBeenCalled();
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/cvs/cv-1');
  });

  it('does not make a request while there are no unsaved changes', async () => {
    const fetchMock = mockFetchOk();
    global.fetch = fetchMock;

    render(<Harness />);

    await act(async () => {
      jest.advanceTimersByTime(60_000);
      await Promise.resolve();
    });

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('never has two saves in flight at once, even when typing continues past the max-wait window', async () => {
    // Regression: once MAX_UNSAVED_MS had elapsed, every further keystroke
    // recomputed delay=0 and re-armed an immediate timer. If the in-flight
    // save from the first firing was still pending (slow network), this
    // fired a second, overlapping PATCH request — and if it resolved before
    // the first, the first's stale response would land afterward and
    // overwrite the newer save.
    let inFlight = 0;
    let maxConcurrent = 0;
    const pendingResolvers: Array<() => void> = [];

    const fetchMock = jest.fn(async () => {
      inFlight += 1;
      maxConcurrent = Math.max(maxConcurrent, inFlight);
      await new Promise<void>((resolve) => {
        pendingResolvers.push(resolve);
      });
      inFlight -= 1;
      return { ok: true, json: async () => ({}) } as Response;
    }) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<Harness />);

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'First edit' },
      });
    });

    // Advance to just past the 30s max-wait so the first save fires and
    // starts awaiting the (deliberately unresolved) fetch above.
    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(inFlight).toBe(1);

    // Keep typing while that save is still pending.
    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Second edit while saving' },
      });
    });
    await act(async () => {
      jest.advanceTimersByTime(1_000);
      await Promise.resolve();
    });

    // The second edit must not have started a second, overlapping request.
    expect(maxConcurrent).toBe(1);

    // Drain every queued request (the first firing, plus the one the second
    // edit queued behind it) so this test doesn't leave a permanently-pending
    // promise sitting in saveCv's module-level per-CV queue for later tests.
    await act(async () => {
      while (pendingResolvers.length > 0) {
        pendingResolvers.shift()?.();
        await Promise.resolve();
      }
      await Promise.resolve();
    });
  });

  it('does not crash with an unhandled rejection when the network is unavailable', async () => {
    // Regression: saveCv's fetch() rejects (not a non-ok response) on a
    // network failure. The autosave timer awaited it with no try/catch, so
    // offline/DNS failures surfaced as an unhandled promise rejection
    // instead of failing gracefully and leaving the edit to retry.
    const fetchMock = jest.fn(async () => {
      throw new TypeError('Failed to fetch');
    }) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    const onUnhandledRejection = jest.fn();
    process.on('unhandledRejection', onUnhandledRejection);

    // A CV id unique to this test, so it can never queue behind (or be
    // affected by) another test's pending saveCv() calls in the shared
    // module-level queue.
    useCVStore.setState({ cvId: 'cv-offline-regression' });
    render(<Harness />);

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Offline edit' },
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    process.off('unhandledRejection', onUnhandledRejection);

    expect(fetchMock).toHaveBeenCalled();
    expect(onUnhandledRejection).not.toHaveBeenCalled();
    // The failed save must leave the edit marked dirty rather than silently
    // discarding it.
    expect(useCVStore.getState().isDirty).toBe(true);
  });

  it('keeps isDirty true if the user edits again while a save is still in flight', async () => {
    // Regression: markSaved() used to unconditionally clear isDirty whenever
    // *any* save resolved successfully, even one dispatched before the
    // user's latest keystroke. That falsely showed "Saved" and disarmed the
    // beforeunload warning while newer, still-unsaved content sat in the
    // store — if the tab closed in that window before the next autosave
    // fired, the newest edit could be lost silently.
    // lib/saveCv.ts keys its FIFO queue by cvId in a module-level map that
    // outlives any one test, so this uses a cvId no other test in this file
    // touches to avoid queuing behind another test's already-resolved chain.
    useCVStore.setState({ cvId: 'cv-race-test' });

    let resolveFirst: ((value: { ok: boolean; json: () => Promise<unknown> }) => void) | null =
      null;
    let callCount = 0;

    const fetchMock = jest.fn(async () => {
      callCount += 1;
      if (callCount === 1) {
        return new Promise((resolve) => {
          resolveFirst = resolve;
        });
      }
      return { ok: true, json: async () => ({}) };
    }) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<Harness />);

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'First edit' },
      });
    });

    // Fire the first autosave; its request stays pending (slow network).
    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // The user keeps typing while that first save is still in flight.
    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Second edit while saving' },
      });
    });
    expect(useCVStore.getState().isDirty).toBe(true);

    // The stale first request now resolves.
    await act(async () => {
      resolveFirst?.({ ok: true, json: async () => ({}) });
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    // It must not have wiped out the fact that newer, unsaved edits exist.
    expect(useCVStore.getState().isDirty).toBe(true);
    expect(useCVStore.getState().data.personal.name).toBe('Second edit while saving');
  });

  it('throttles saves to once per ceiling window under sustained continuous typing, instead of firing on every keystroke', async () => {
    // Regression: once MAX_UNSAVED_MS had elapsed since the first edit, the
    // "how long has this been dirty" clock only reset when a save resolved
    // matching the *exact* data it was sent with. During continuous typing a
    // dispatched save is virtually guaranteed to see newer data land before
    // it resolves, so the clock stayed stuck in the past forever: every
    // subsequent keystroke recomputed a delay of 0 and fired an immediate
    // PATCH — several requests per second, well past the endpoint's 60/hour
    // rate limit within seconds, after which saves failed with no retry and
    // no user-visible indication, silently losing every further edit.
    useCVStore.setState({ cvId: 'cv-throttle-test' });
    // A realistic round-trip: still in flight when the next few keystrokes
    // land, so a resolving save's `data` snapshot is already stale by the
    // time it resolves — the exact condition the old implementation's
    // exact-match reset could never satisfy under continuous typing.
    const fetchMock = mockFetchWithLatency(400);
    global.fetch = fetchMock;

    render(<Harness />);

    // Simulate a keystroke every 200ms (fast, realistic typing) for a full
    // 90 seconds — three full ceiling windows — well past the point where
    // the old implementation degenerated into a save per keystroke.
    for (let elapsed = 0; elapsed < 90_000; elapsed += 200) {
      act(() => {
        const current = useCVStore.getState().data;
        useCVStore.getState().setData({
          ...current,
          personal: { ...current.personal, name: `Name at ${elapsed}` },
        });
      });

      await act(async () => {
        jest.advanceTimersByTime(200);
        await Promise.resolve();
      });
    }

    // At most one save per 30s ceiling window (90s of typing -> at most 3
    // attempts), never one per keystroke (which would be ~450 calls).
    expect(fetchMock.mock.calls.length).toBeGreaterThan(0);
    expect(fetchMock.mock.calls.length).toBeLessThanOrEqual(4);
  });

  it('surfaces a session-expired flag when a save comes back 401, and clears it once a save succeeds', async () => {
    // Regression: a 401 (expired/invalidated session cookie) is a non-ok
    // response, and the hook used to do nothing at all in that branch — no
    // retry state, no error, no signal of any kind reached the caller. The
    // "Unsaved changes" badge stayed up looking like an ordinary pending
    // save, giving the user no indication their edits were not being
    // persisted or that they needed to sign in again.
    useCVStore.setState({ cvId: 'cv-session-expired-test' });

    let respondWith401 = true;
    const fetchMock = jest.fn(async () =>
      respondWith401
        ? ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) } as Response)
        : ({ ok: true, json: async () => ({}) } as Response)
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<StatusHarness />);
    expect(screen.getByTestId('session-status')).toHaveTextContent('ok');

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Edited after session expired' },
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('session-status')).toHaveTextContent('expired');
    // A 401 must not be mistaken for a successful save.
    expect(useCVStore.getState().isDirty).toBe(true);

    // The user signs back in elsewhere and keeps editing; the next autosave
    // succeeds and the flag must clear.
    respondWith401 = false;
    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Edited after signing back in' },
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(screen.getByTestId('session-status')).toHaveTextContent('ok');
  });

  it('flags the CV as missing when a save comes back 404, without retrying or claiming it saved', async () => {
    // Regression: the CV was deleted from the dashboard in another tab while
    // still open here. The save can never succeed, and nothing told the user.
    useCVStore.setState({ cvId: 'cv-deleted-elsewhere' });
    const fetchMock = jest.fn(
      async () => ({ ok: false, status: 404, json: async () => ({ error: 'Not found' }) }) as Response
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<StatusHarness />);
    expect(screen.getByTestId('cv-status')).toHaveTextContent('present');

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Edited after the CV was deleted' },
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(screen.getByTestId('cv-status')).toHaveTextContent('missing');
    expect(useCVStore.getState().isDirty).toBe(true);

    await act(async () => {
      jest.advanceTimersByTime(120_000);
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // The flag belongs to that CV only.
    act(() => {
      useCVStore.setState({ cvId: 'another-cv', isDirty: false });
    });
    expect(screen.getByTestId('cv-status')).toHaveTextContent('present');
  });

  it('reports a save the server refuses outright, and clears the report once a save lands', async () => {
    // Regression: a 400/403/413 matched none of the handled statuses, so the
    // hook neither retried nor told anyone. "Unsaved changes" stayed up for
    // the rest of the session with no way to know the edits were going nowhere.
    let status = 400;
    const fetchMock = jest.fn(
      async () => ({ ok: status === 200, status, json: async () => ({}) }) as Response
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<StatusHarness />);
    expect(screen.getByTestId('save-status')).toHaveTextContent('fine');

    const edit = (name: string): void => {
      act(() => {
        const current = useCVStore.getState().data;
        useCVStore.getState().setData({ ...current, personal: { ...current.personal, name } });
      });
    };
    const settle = async (): Promise<void> => {
      await act(async () => {
        jest.advanceTimersByTime(30_000);
        await Promise.resolve();
        await Promise.resolve();
      });
    };

    edit('Refused');
    await settle();
    expect(screen.getByTestId('save-status')).toHaveTextContent('rejected');
    expect(useCVStore.getState().isDirty).toBe(true);
    // Not a session or missing-CV problem, and not retried in a loop.
    expect(screen.getByTestId('session-status')).toHaveTextContent('ok');
    expect(screen.getByTestId('cv-status')).toHaveTextContent('present');
    await act(async () => {
      jest.advanceTimersByTime(120_000);
      await Promise.resolve();
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    status = 200;
    edit('Accepted');
    await settle();
    expect(screen.getByTestId('save-status')).toHaveTextContent('fine');
    expect(useCVStore.getState().isDirty).toBe(false);
  });

  it('retries a failed save on its own, even if the user never types again', async () => {
    // Regression: a 429/5xx/network failure left the edit dirty but scheduled
    // nothing — the only retry trigger was another keystroke. A user who
    // finished editing right as a save failed sat on "Unsaved changes"
    // forever while nothing ever retried.
    useCVStore.setState({ cvId: 'cv-retry-regression' });

    let failNext = true;
    const fetchMock = jest.fn(async () =>
      failNext
        ? ({ ok: false, status: 429, json: async () => ({ error: 'Rate limited' }) } as Response)
        : ({ ok: true, status: 200, json: async () => ({}) } as Response)
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<Harness />);

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Last edit before walking away' },
      });
    });

    await act(async () => {
      jest.advanceTimersByTime(30_000);
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(useCVStore.getState().isDirty).toBe(true);

    failNext = false;
    // No further typing — only time passes.
    for (let i = 0; i < 4; i += 1) {
      await act(async () => {
        jest.advanceTimersByTime(5_000);
        await Promise.resolve();
        await Promise.resolve();
        await Promise.resolve();
      });
    }

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(useCVStore.getState().isDirty).toBe(false);
  });

  it('saves as soon as the user comes back after signing in again', async () => {
    // The session-expired notice promises exactly this, but a 401 schedules no
    // retry, so nothing was sent until the user happened to type again.
    useCVStore.setState({ cvId: 'cv-back-after-sign-in' });
    let respondWith401 = true;
    const fetchMock = jest.fn(async () =>
      respondWith401
        ? ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) } as Response)
        : ({ ok: true, json: async () => ({}) } as Response)
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    async function settle(ms: number): Promise<void> {
      await act(async () => {
        jest.advanceTimersByTime(ms);
        for (let i = 0; i < 10; i += 1) await Promise.resolve();
      });
    }

    render(<StatusHarness />);
    act(() => {
      useCVStore.getState().updateField('personal.name', 'Edited before signing out');
    });

    // Focus alone, with no expired session, must not trigger a save.
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });
    await settle(0);
    expect(fetchMock).not.toHaveBeenCalled();

    await settle(30_000);
    expect(screen.getByTestId('session-status')).toHaveTextContent('expired');

    respondWith401 = false;
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });
    await settle(0);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(useCVStore.getState().isDirty).toBe(false);
    expect(screen.getByTestId('session-status')).toHaveTextContent('ok');
  });

  it('does not retry a 401, which only re-authentication can fix', async () => {
    useCVStore.setState({ cvId: 'cv-no-retry-401' });
    const fetchMock = jest.fn(
      async () =>
        ({ ok: false, status: 401, json: async () => ({ error: 'Unauthorized' }) }) as Response
    ) as unknown as jest.MockedFunction<typeof fetch>;
    global.fetch = fetchMock;

    render(<Harness />);
    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'x' },
      });
    });

    for (let i = 0; i < 6; i += 1) {
      await act(async () => {
        jest.advanceTimersByTime(30_000);
        await Promise.resolve();
        await Promise.resolve();
      });
    }

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('warns before closing the tab with unsaved changes, but not when clean', () => {
    render(<Harness />);

    const cleanEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    window.dispatchEvent(cleanEvent);
    expect(cleanEvent.defaultPrevented).toBe(false);

    act(() => {
      const current = useCVStore.getState().data;
      useCVStore.getState().setData({
        ...current,
        personal: { ...current.personal, name: 'Dirty edit' },
      });
    });

    const dirtyEvent = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent;
    window.dispatchEvent(dirtyEvent);
    expect(dirtyEvent.defaultPrevented).toBe(true);
  });
});

// Regression coverage: leaving the editor inside the app (browser Back, a
// router.push) unmounts the hook. Its cleanup cancelled the pending idle
// timer and nothing else ever sent the edit, so anything typed in the last
// 30 seconds was silently dropped.
describe('useAutoSave flushes unsaved edits when the editor goes away', () => {
  const realFetch = global.fetch;

  beforeEach(() => {
    useCVStore.getState().hydrate({
      cvId: '44444444-4444-4444-8444-444444444444',
      data: createDefaultCVData(),
      templateId: 'classic',
    });
  });

  afterEach(() => {
    global.fetch = realFetch;
  });

  it('saves a dirty CV on unmount and clears the dirty flag once it lands', async () => {
    const fetchMock = mockFetchOk();
    global.fetch = fetchMock;
    const { unmount } = render(<Harness />);

    act(() => {
      useCVStore.getState().updateField('personal.name', 'Typed just before leaving');
    });
    expect(fetchMock).not.toHaveBeenCalled();

    unmount();
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const init = fetchMock.mock.calls[0]?.[1];
    expect(String(init?.body)).toContain('Typed just before leaving');
    expect(init?.keepalive).toBe(true);
    expect(useCVStore.getState().isDirty).toBe(false);
  });

  it('sends nothing on unmount when there is nothing to save', () => {
    const fetchMock = mockFetchOk();
    global.fetch = fetchMock;
    const { unmount } = render(<Harness />);

    unmount();

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('saves when the tab is hidden, where beforeunload cannot be relied on', async () => {
    const fetchMock = mockFetchOk();
    global.fetch = fetchMock;
    render(<Harness />);

    act(() => {
      useCVStore.getState().updateField('personal.name', 'Phone user switches app');
    });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    await act(async () => {
      document.dispatchEvent(new Event('visibilitychange'));
      await Promise.resolve();
      await Promise.resolve();
    });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0]?.[1]?.body)).toContain('Phone user switches app');
  });
});
