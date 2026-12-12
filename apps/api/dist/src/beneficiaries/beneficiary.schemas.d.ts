import { z } from 'zod';
export declare const createBeneficiarySchema: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodString;
    bankCode: z.ZodOptional<z.ZodString>;
    bankName: z.ZodOptional<z.ZodString>;
    accountName: z.ZodOptional<z.ZodString>;
    accountNumber: z.ZodString;
    narration: z.ZodOptional<z.ZodString>;
    currency: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type CreateBeneficiaryInput = z.infer<typeof createBeneficiarySchema>;
