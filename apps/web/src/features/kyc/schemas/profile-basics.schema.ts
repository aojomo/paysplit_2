import { z } from 'zod';

export const profileBasicsSchema = z.object({
  country: z.literal('NG'),
  phone: z
    .string()
    .trim()
    .regex(/^(?:0?[789][0-9]{9})$/, 'Enter a valid Nigerian mobile number.'),
});

export type ProfileBasicsValues = z.infer<typeof profileBasicsSchema>;

export function toE164NigerianPhone(phone: string) {
  return `+234${phone.trim().replace(/^0/, '')}`;
}

export function toLocalNigerianPhone(phone: string | null | undefined) {
  if (!phone) return '';
  const national = phone.replace(/^\+234/, '').replace(/\D/g, '');
  return national.startsWith('0') ? national.slice(1) : national;
}
