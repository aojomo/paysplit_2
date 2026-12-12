import type { AuthenticatedUser } from './auth.guard.js';
export declare class AuthController {
    me(user: AuthenticatedUser): AuthenticatedUser;
}
