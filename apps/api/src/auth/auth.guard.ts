import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
import { SupabaseAuthService } from './supabase-auth.service.js';
import { UsersService } from '../users/users.service.js';
import type { UserRole } from '../../generated/prisma/enums.js';

export type AuthenticatedUser = {
  id: string;
  authUserId: string;
  email: string;
  role: UserRole;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
};
export type AuthenticatedRequest = Request & { user: AuthenticatedUser };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly auth: SupabaseAuthService,
    private readonly users: UsersService,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const header = request.headers.authorization;
    const match = header?.match(/^Bearer\s+(.+)$/i);
    if (!match) throw new UnauthorizedException('Bearer access token required');
    // Verify the token with Supabase on the server; browser session state is not authorization.
    const identity = await this.auth.verifyAccessToken(match[1]);
    const user = await this.users.provisionFromVerifiedIdentity({
      id: identity.id,
      email: identity.email!,
      metadata: identity.user_metadata as Record<string, unknown>,
    });
    request.user = { ...user, authUserId: identity.id };
    return true;
  }
}
