import { z } from 'zod';

// Accept decimal text only; conversion to minor units happens with BigInt in the service.
const optionalMoney = z
  .string()
  .regex(/^(?:0|[1-9][0-9]*)(?:\.[0-9]{1,2})?$/, 'Enter an amount with up to two decimal places.')
  .optional()
  .or(z.literal(''));

export const walletSchema = z.object({
  name: z.string().trim().min(1).max(80),
  category: z.string().trim().min(1).max(40),
  description: z.string().max(500),
  target: optionalMoney,
});

export type WalletFormValues = z.infer<typeof walletSchema>;
