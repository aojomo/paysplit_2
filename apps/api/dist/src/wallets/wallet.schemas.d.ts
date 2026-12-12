import { z } from 'zod';
export declare const createWalletSchema: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    targetMinor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currency: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export declare const updateWalletSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    targetMinor: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
    currency: z.ZodOptional<z.ZodDefault<z.ZodString>>;
}, z.core.$strip>;
export type CreateWalletInput = z.infer<typeof createWalletSchema>;
export type UpdateWalletInput = z.infer<typeof updateWalletSchema>;
