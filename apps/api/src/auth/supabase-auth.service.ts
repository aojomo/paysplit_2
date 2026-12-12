import { Injectable, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import {
  createClient,
  type SupabaseClient,
  type User as SupabaseUser,
} from '@supabase/supabase-js';

@Injectable()
export class SupabaseAuthService {
  private client?: SupabaseClient;
  private getClient(): SupabaseClient {
    if (this.client) return this.client;
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY;
    if (!url || !key) throw new ServiceUnavailableException('Supabase Auth is not configured');
    this.client = createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    });
    return this.client;
  }
  async verifyAccessToken(token: string): Promise<SupabaseUser> {
    try {
      const { data, error } = await this.getClient().auth.getUser(token);
      if (error || !data.user?.email || !data.user.email_confirmed_at)
        throw new UnauthorizedException('Invalid or expired access token');
      return data.user;
    } catch (error) {
      if (error instanceof UnauthorizedException || error instanceof ServiceUnavailableException)
        throw error;
      throw new ServiceUnavailableException('Identity service could not verify the access token');
    }
  }
}
