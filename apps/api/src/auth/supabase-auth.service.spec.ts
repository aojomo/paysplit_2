import { UnauthorizedException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';

const { getUser } = vi.hoisted(() => ({ getUser: vi.fn() }));

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ auth: { getUser } }),
}));

import { SupabaseAuthService } from './supabase-auth.service.js';

describe('SupabaseAuthService', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('accepts a valid token only after the email is confirmed', async () => {
    vi.stubEnv('SUPABASE_URL', 'https://project.supabase.co');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'publishable-test-key');
    const identity = {
      id: 'auth-user-1',
      email: 'verified@example.test',
      email_confirmed_at: '2026-12-09T12:00:00.000Z',
    };
    getUser.mockResolvedValue({ data: { user: identity }, error: null });

    await expect(new SupabaseAuthService().verifyAccessToken('fixture-token')).resolves.toEqual(
      identity,
    );
  });

  it('rejects a valid token for an unconfirmed email address', async () => {
    vi.stubEnv('SUPABASE_URL', 'https://project.supabase.co');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'publishable-test-key');
    getUser.mockResolvedValue({
      data: {
        user: { id: 'auth-user-2', email: 'pending@example.test', email_confirmed_at: null },
      },
      error: null,
    });

    await expect(new SupabaseAuthService().verifyAccessToken('fixture-token')).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
