import { z } from 'zod';

export const beneficiarySchema = z.object({
  name: z.string().trim().min(1).max(100),
  category: z.string().trim().min(1).max(40),
  bankName: z.string().trim().max(100),
  bankCode: z.string().trim().max(20),
  accountName: z.string().trim().max(100),
  accountNumber: z.string().regex(/^[0-9]{8,20}$/, 'Enter 8 to 20 digits.'),
  narration: z.string().trim().max(100),
});

export type BeneficiaryFormValues = z.infer<typeof beneficiarySchema>;
