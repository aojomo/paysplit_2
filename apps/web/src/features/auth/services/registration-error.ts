export type RegistrationErrorField = 'email' | 'password';
export type RegistrationErrorMessage = {
  field?: RegistrationErrorField;
  message: string;
};

/** Converts provider errors into safe copy without displaying provider internals. */
export function registrationErrorMessage(cause: unknown): RegistrationErrorMessage {
  const providerMessage = cause instanceof Error ? cause.message.toLowerCase() : '';

  if (/already registered|already exists|user exists/.test(providerMessage)) {
    return {
      field: 'email',
      message: 'An account may already use this email. Sign in or reset your password.',
    };
  }
  if (/weak password|password.*(weak|strength|characters)/.test(providerMessage)) {
    return { field: 'password', message: 'Choose a stronger password and try again.' };
  }
  if (/invalid email/.test(providerMessage)) {
    return { field: 'email', message: 'Enter a valid email address.' };
  }
  return { message: 'We could not create your account. Check your connection and try again.' };
}
