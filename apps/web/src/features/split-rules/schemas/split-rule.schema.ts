import { z } from 'zod';
import { toBasisPoints } from '../utils/amount-conversion';

// The UI validates fixed amounts and percentages separately to prevent ambiguous payload values.
export const splitRuleSchema = z
  .object({
    name: z.string().trim().min(1).max(80),
    destinationType: z.enum(['WALLET', 'BENEFICIARY']),
    destinationId: z.string().min(1),
    method: z.enum(['FIXED', 'PERCENTAGE']),
    amount: z.string().optional(),
    priority: z.string().regex(/^[1-9][0-9]{0,3}$/),
  })
  .superRefine((value, context) => {
    if (
      value.method === 'FIXED' &&
      !/^(?:0|[1-9][0-9]*)(?:\.[0-9]{1,2})?$/.test(value.amount ?? '')
    ) {
      context.addIssue({
        code: 'custom',
        path: ['amount'],
        message: 'Enter a positive amount with up to two decimal places.',
      });
    } else if (value.method === 'FIXED' && BigInt((value.amount ?? '').replace('.', '')) === BigInt(0)) {
      context.addIssue({
        code: 'custom',
        path: ['amount'],
        message: 'Enter an amount greater than zero.',
      });
    }
    if (
      value.method === 'PERCENTAGE' &&
      !/^(?:100(?:\.0{1,2})?|(?:0|[1-9][0-9]?)(?:\.[0-9]{1,2})?)$/.test(value.amount ?? '')
    ) {
      context.addIssue({
        code: 'custom',
        path: ['amount'],
        message: 'Enter a percentage from 0.01 to 100.',
      });
    } else if (
      value.method === 'PERCENTAGE' &&
      toBasisPoints(value.amount ?? '') === 0
    ) {
      context.addIssue({
        code: 'custom',
        path: ['amount'],
        message: 'Enter a percentage greater than zero.',
      });
    }
  });

export type SplitRuleFormValues = z.infer<typeof splitRuleSchema>;
