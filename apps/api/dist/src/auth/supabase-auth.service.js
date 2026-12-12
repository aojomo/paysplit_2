var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { createClient, } from '@supabase/supabase-js';
let SupabaseAuthService = class SupabaseAuthService {
    client;
    getClient() {
        if (this.client)
            return this.client;
        const url = process.env.SUPABASE_URL;
        const key = process.env.SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_ANON_KEY;
        if (!url || !key)
            throw new ServiceUnavailableException('Supabase Auth is not configured');
        this.client = createClient(url, key, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
                detectSessionInUrl: false,
            },
        });
        return this.client;
    }
    async verifyAccessToken(token) {
        try {
            const { data, error } = await this.getClient().auth.getUser(token);
            if (error || !data.user?.email || !data.user.email_confirmed_at)
                throw new UnauthorizedException('Invalid or expired access token');
            return data.user;
        }
        catch (error) {
            if (error instanceof UnauthorizedException || error instanceof ServiceUnavailableException)
                throw error;
            throw new ServiceUnavailableException('Identity service could not verify the access token');
        }
    }
};
SupabaseAuthService = __decorate([
    Injectable()
], SupabaseAuthService);
export { SupabaseAuthService };
//# sourceMappingURL=supabase-auth.service.js.map