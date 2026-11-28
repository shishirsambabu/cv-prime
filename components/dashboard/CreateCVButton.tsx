'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { captureClientEvent } from '@/lib/clientAnalytics';

export function CreateCVButton(): JSX.Element {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (): Promise<void> => {
    setError(null);
    setIsPending(true);

    try {
      const response = await fetch('/api/cvs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      const payload = (await response.json()) as
        | { cv?: { id: string } }
        | { error?: string; message?: string };

      if (!response.ok) {
        setError(
          'message' in payload && payload.message
            ? payload.message
            : 'Could not create a new CV right now.'
        );
        setIsPending(false);
        return;
      }

      if (!('cv' in payload) || !payload.cv?.id) {
        setError('Could not create a new CV right now.');
        setIsPending(false);
        return;
      }

      captureClientEvent('cv_created', { templateId: 'classic' });
      // Deliberately left pending: the button stays on screen until the
      // editor route has loaded, and re-enabling it here let a second click
      // during that wait create a duplicate "Untitled CV".
      router.push(`/editor/${payload.cv.id}`);
      router.refresh();
    } catch {
      setError('Could not create a new CV right now.');
      setIsPending(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button type="button" onClick={handleCreate} disabled={isPending}>
        <Plus className="mr-2 h-4 w-4" />
        {isPending ? 'Creating CV...' : 'Create CV'}
      </Button>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
