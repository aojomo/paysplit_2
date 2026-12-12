import { CanActivate, ExecutionContext } from '@nestjs/common';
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
export type AuthenticatedRequest = Request & {
    user: AuthenticatedUser;
};
export declare class AuthGuard implements CanActivate {
    private readonly auth;
    private readonly users;
    constructor(auth: SupabaseAuthService, users: UsersService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
