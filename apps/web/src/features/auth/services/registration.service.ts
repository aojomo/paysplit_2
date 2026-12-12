import type { SupabaseClient } from '@supabase/supabase-js';
import { registrationSchema } from '../schemas/registration.schema';

export type CreateAccountInput = {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  emailRedirectTo: string;
};

/** Send only the credentials and profile metadata needed by Supabase Auth. */
export async function createSupabaseAccount(
  supabase: SupabaseClient,
  input: CreateAccountInput,
) {
  const validated = registrationSchema.safeParse(input);
  if (!validated.success) {
    throw new Error('Account details did not pass validation.');
  }

  return supabase.auth.signUp({
    email: validated.data.email.trim().toLowerCase(),
    password: validated.data.password,
    options: {
      data: { first_name: validated.data.firstName, last_name: validated.data.lastName },
      emailRedirectTo: input.emailRedirectTo,
    },
  });
}
