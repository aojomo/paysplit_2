import { z } from 'zod';
export declare const createSplitRuleSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    name: z.ZodString;
    destinationType: z.ZodEnum<{
        WALLET: "WALLET";
        BENEFICIARY: "BENEFICIARY";
    }>;
    destinationId: z.ZodString;
    method: z.ZodLiteral<"FIXED">;
    fixedMinor: z.ZodString;
    percentageBps: z.ZodOptional<z.ZodNever>;
    priority: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    name: z.ZodString;
    destinationType: z.ZodEnum<{
        WALLET: "WALLET";
        BENEFICIARY: "BENEFICIARY";
    }>;
    destinationId: z.ZodString;
    method: z.ZodLiteral<"PERCENTAGE">;
    percentageBps: z.ZodNumber;
    fixedMinor: z.ZodOptional<z.ZodNever>;
    priority: z.ZodNumber;
}, z.core.$strip>], "method">;
export type CreateSplitRuleInput = z.infer<typeof createSplitRuleSchema>;
