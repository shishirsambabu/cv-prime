/**
 * @jest-environment node
 *
 * /pricing and /print/[cvId] are not protected, but their Server Components
 * call supabase.auth.getUser(). A Server Component cannot write cookies, so an
 * expired access token refreshed there rotates the refresh token and drops the
 * new pair - the browser keeps a spent refresh token and the user is later
 * signed out. Middleware must refresh (and persist) the session on those
 * routes, without ever redirecting them.
 */

const getUserMock = jest.fn();

jest.mock('@supabase/ssr', () => ({
  createServerClient: jest.fn(() => ({
    auth: {
      getUser: getUserMock,
    },
  })),
}));

import { NextRequest } from 'next/server';
import { config, middleware } from '@/middleware';

function makeRequest(pathname: string): NextRequest {
  return new NextRequest(new URL(pathname, 'https://cv-prime.in'));
}

describe('middleware session refresh on public auth-aware pages', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon-key',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('includes /pricing and /print in the matcher', () => {
    expect(config.matcher).toEqual(expect.arrayContaining(['/pricing', '/print/:path*']));
  });

  it.each(['/pricing', '/print/cv-123'])(
    'refreshes the session on %s without redirecting a signed-out visitor',
    async (pathname) => {
      getUserMock.mockResolvedValue({ data: { user: null } });

      const response = await middleware(makeRequest(pathname));

      expect(getUserMock).toHaveBeenCalledTimes(1);
      expect(response.headers.get('location')).toBeNull();
      expect(response.status).toBe(200);
    },
  );

  it('does not redirect a signed-in visitor away from /pricing', async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: 'u1' } } });

    const response = await middleware(makeRequest('/pricing'));

    expect(response.headers.get('location')).toBeNull();
  });

  it.each(['/pricing-guide', '/printable-resume', '/ai-cv-builder'])(
    'skips the auth round-trip on the look-alike public page %s',
    async (pathname) => {
      const response = await middleware(makeRequest(pathname));

      expect(getUserMock).not.toHaveBeenCalled();
      expect(response.headers.get('location')).toBeNull();
    },
  );

  it('still redirects a signed-out visitor from a protected route', async () => {
    getUserMock.mockResolvedValue({ data: { user: null } });

    const response = await middleware(makeRequest('/dashboard'));

    expect(response.headers.get('location')).toContain('/login');
  });
});
