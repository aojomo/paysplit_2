import { type User as SupabaseUser } from '@supabase/supabase-js';
export declare class SupabaseAuthService {
    private client?;
    private getClient;
    verifyAccessToken(token: string): Promise<SupabaseUser>;
}
