import { z } from 'zod';
const fixed = z.object({
  name: z.string().trim().min(1).max(80),
  destinationType: z.enum(['WALLET', 'BENEFICIARY']),
  destinationId: z.string().min(1),
  method: z.literal('FIXED'),
  fixedMinor: z.string().regex(/^[1-9][0-9]{0,17}$/),
  percentageBps: z.never().optional(),
  priority: z.number().int().min(1).max(10000),
});
const percentage = z.object({
  name: z.string().trim().min(1).max(80),
  destinationType: z.enum(['WALLET', 'BENEFICIARY']),
  destinationId: z.string().min(1),
  method: z.literal('PERCENTAGE'),
  percentageBps: z.number().int().min(1).max(10000),
  fixedMinor: z.never().optional(),
  priority: z.number().int().min(1).max(10000),
});
export const createSplitRuleSchema = z.discriminatedUnion('method', [fixed, percentage]);
export type CreateSplitRuleInput = z.infer<typeof createSplitRuleSchema>;
