import { describe, expect, it, vi } from 'vitest';
import { registrationSchema } from '../../../web/src/features/auth/schemas/registration.schema.js';
import { createSupabaseAccount } from '../../../web/src/features/auth/services/registration.service.js';
import { createSubmissionLock } from '../../../web/src/features/auth/services/submission-lock.js';
import { registrationErrorMessage } from '../../../web/src/features/auth/services/registration-error.js';

const validRegistration = {
  firstName: 'Taylor',
  lastName: 'Jones',
  email: 'taylor@example.test',
  password: 'correct-horse',
  confirmPassword: 'correct-horse',
};

describe('registration flow', () => {
  it('rejects a missing password and a missing confirmation', () => {
    expect(registrationSchema.safeParse({ ...validRegistration, password: '' }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...validRegistration, confirmPassword: '' }).success).toBe(false);
  });

  it('enforces the existing eight-character minimum and matching confirmation', () => {
    expect(registrationSchema.safeParse({ ...validRegistration, password: 'short', confirmPassword: 'short' }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...validRegistration, confirmPassword: 'different-password' }).success).toBe(false);
    expect(registrationSchema.safeParse(validRegistration).success).toBe(true);
    expect(registrationSchema.safeParse({ ...validRegistration, email: 'not-an-email' }).success).toBe(false);
  });

  it('transmits only the password, email and profile metadata to Supabase', async () => {
    const signUp = vi.fn().mockResolvedValue({ data: { user: null, session: null }, error: null });
    const supabase = { auth: { signUp } } as never;
    await createSupabaseAccount(supabase, {
      email: 'taylor@example.test',
      password: 'correct-horse',
      confirmPassword: 'correct-horse',
      firstName: 'Taylor',
      lastName: 'Jones',
      emailRedirectTo: 'https://paysplit.example/auth/callback',
    });
    expect(signUp).toHaveBeenCalledWith({
      email: 'taylor@example.test',
      password: 'correct-horse',
      options: {
        data: { first_name: 'Taylor', last_name: 'Jones' },
        emailRedirectTo: 'https://paysplit.example/auth/callback',
      },
    });
    expect(JSON.stringify(signUp.mock.calls[0]?.[0])).not.toContain('confirmPassword');
  });

  it('preserves Supabase registration errors for safe user-facing mapping', async () => {
    const error = new Error('weak password');
    const signUp = vi.fn().mockResolvedValue({ data: { user: null, session: null }, error });
    const supabase = { auth: { signUp } } as never;
    await expect(createSupabaseAccount(supabase, {
      email: 'taylor@example.test',
      password: 'correct-horse',
      confirmPassword: 'correct-horse',
      firstName: 'Taylor',
      lastName: 'Jones',
      emailRedirectTo: 'https://paysplit.example/auth/callback',
    })).resolves.toMatchObject({ error });
  });

  it('does not call Supabase when passwords are missing or do not match', async () => {
    const signUp = vi.fn();
    const supabase = { auth: { signUp } } as never;
    const input = {
      email: 'taylor@example.test',
      password: 'correct-horse',
      confirmPassword: 'different-password',
      firstName: 'Taylor',
      lastName: 'Jones',
      emailRedirectTo: 'https://paysplit.example/auth/callback',
    };

    await expect(createSupabaseAccount(supabase, input)).rejects.toThrow('did not pass validation');
    await expect(createSupabaseAccount(supabase, { ...input, password: '', confirmPassword: '' })).rejects.toThrow('did not pass validation');
    expect(signUp).not.toHaveBeenCalled();
  });

  it('allows only one registration operation while the first submission is pending', async () => {
    const lock = createSubmissionLock();
    let finishFirst: (() => void) | undefined;
    const operation = vi.fn(() => new Promise<void>((resolve) => { finishFirst = resolve; }));
    const first = lock.run(operation);
    const duplicate = await lock.run(operation);

    expect(duplicate).toBeUndefined();
    expect(operation).toHaveBeenCalledTimes(1);
    finishFirst?.();
    await first;
  });

  it('maps duplicate, weak-password, invalid-email and network errors to safe copy', () => {
    expect(registrationErrorMessage(new Error('User already registered')).field).toBe('email');
    expect(registrationErrorMessage(new Error('Weak password')).field).toBe('password');
    expect(registrationErrorMessage(new Error('Invalid email')).message).toBe('Enter a valid email address.');
    expect(registrationErrorMessage(new Error('fetch failed')).message).toContain('connection');
  });
});
