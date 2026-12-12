import { z } from 'zod';

export const registrationSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Enter your first name.').max(80, 'Use 80 characters or fewer.'),
    lastName: z.string().trim().min(1, 'Enter your last name.').max(80, 'Use 80 characters or fewer.'),
    email: z.email('Enter a valid email.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Confirm your password.'),
  })
  // Prevent an account from being created with a mistyped password confirmation.
  .refine((value) => !value.confirmPassword || value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The passwords do not match.',
  });
export type RegistrationValues = z.infer<typeof registrationSchema>;
