import { z } from 'zod';
export const createBeneficiarySchema = z.object({
  name: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(40),
  bankCode: z.string().trim().max(20).optional(),
  bankName: z.string().trim().max(100).optional(),
  accountName: z.string().trim().max(100).optional(),
  accountNumber: z.string().regex(/^[0-9]{8,20}$/, 'Account number must contain 8 to 20 digits'),
  narration: z.string().trim().max(100).optional(),
  currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .default('NGN'),
});
export type CreateBeneficiaryInput = z.infer<typeof createBeneficiarySchema>;
