'use client';

import { useState } from 'react';

export type AiGateCode = 'AUTH' | 'NO_KEY' | 'KEY_INVALID' | 'RATE_LIMITED' | 'INVALID' | 'ERROR';

interface AiToolState<T> {
  run: (body: unknown) => Promise<void>;
  reset: () => void;
  loading: boolean;
  gate: AiGateCode | null;
  /** What to change, when the server refused the input (gate INVALID). */
  gateMessage: string | null;
  data: T | null;
}

/**
 * Client hook for the gated BYOK AI tools. POSTs the body to the tool's
 * endpoint and maps the response into a result or a gate code that the
 * shared <AiGate> renders (sign in, connect key, rate limited, etc.).
 */
export function useAiTool<T>(endpoint: string): AiToolState<T> {
  const [loading, setLoading] = useState(false);
  const [gate, setGate] = useState<AiGateCode | null>(null);
  const [gateMessage, setGateMessage] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  async function run(body: unknown): Promise<void> {
    setLoading(true);
    setGate(null);
    setGateMessage(null);
    setData(null);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setData((await res.json()) as T);
        return;
      }

      const payload = (await res.json().catch(() => ({}))) as {
        error?: unknown;
        message?: unknown;
      };
      const serverMessage =
        typeof payload.message === 'string' && payload.message.trim()
          ? payload.message
          : null;

      if (res.status === 429) {
        setGate('RATE_LIMITED');
      } else if (payload.error === 'KEY_INVALID') {
        setGate('KEY_INVALID');
        setGateMessage(serverMessage);
      } else if (res.status === 401) {
        setGate('AUTH');
      } else if (payload.error === 'NO_KEY') {
        setGate('NO_KEY');
      } else if (res.status === 400 && serverMessage) {
        // The input was refused (e.g. a paste over the length limit).
        // Retrying cannot help, so say what to change.
        setGate('INVALID');
        setGateMessage(serverMessage);
      } else {
        setGate('ERROR');
        setGateMessage(
          serverMessage ??
            (res.status >= 502
              ? 'The AI service timed out or could not be reached. Please try again.'
              : null)
        );
      }
    } catch {
      setGate('ERROR');
      setGateMessage('Could not reach the server. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return {
    run,
    reset: () => {
      setGate(null);
      setGateMessage(null);
      setData(null);
    },
    loading,
    gate,
    gateMessage,
    data,
  };
}
