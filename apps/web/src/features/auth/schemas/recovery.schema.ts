import { z } from 'zod';

export const recoveryEmailSchema = z.object({ email: z.email() });
// Keep the reset flow's minimum password length and confirmation rule aligned with registration.
export const resetPasswordSchema = z
  .object({ password: z.string().min(8), confirmPassword: z.string() })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The passwords do not match.',
  });
export type RecoveryEmailValues = z.infer<typeof recoveryEmailSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
