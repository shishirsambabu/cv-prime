import { act } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { CVCard } from '@/components/dashboard/CVCard';

jest.mock('next/navigation', () => ({ useRouter: () => ({ refresh: jest.fn(), push: jest.fn() }) }));

it('hydrates cleanly when the minute changes between server and browser', async () => {
  const now = jest.spyOn(Date, 'now');
  const edited = Date.UTC(2026, 11, 31, 10, 0, 0);
  const card = (
    <CVCard id="cv-1" title="My CV" templateId="classic" lastEdited={new Date(edited).toISOString()}
      atsScore={null} isPublic={false} plan="free" />
  );
  const onRecoverableError = jest.fn();
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  const container = document.createElement('div');

  now.mockReturnValue(edited + 299_000);
  container.innerHTML = renderToString(card);
  expect(container.textContent).toContain('4m ago');
  now.mockReturnValue(edited + 301_000);
  const root = await act(async () => hydrateRoot(container, card, { onRecoverableError }));

  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(consoleError).not.toHaveBeenCalled();
  await act(async () => root.unmount());
  jest.restoreAllMocks();
});
