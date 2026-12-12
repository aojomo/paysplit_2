import { z } from 'zod';
const minor = z.string().regex(/^[1-9][0-9]{0,17}$/, 'Enter a positive amount in minor units');
export const createWalletSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.string().trim().min(1).max(40),
  description: z.string().trim().max(500).optional(),
  targetMinor: minor.nullable().optional(),
  currency: z
    .string()
    .regex(/^[A-Z]{3}$/)
    .default('NGN'),
});
export const updateWalletSchema = createWalletSchema.partial();
export type CreateWalletInput = z.infer<typeof createWalletSchema>;
export type UpdateWalletInput = z.infer<typeof updateWalletSchema>;
