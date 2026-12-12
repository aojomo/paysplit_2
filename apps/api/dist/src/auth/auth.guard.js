var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SupabaseAuthService } from './supabase-auth.service.js';
import { UsersService } from '../users/users.service.js';
let AuthGuard = class AuthGuard {
    auth;
    users;
    constructor(auth, users) {
        this.auth = auth;
        this.users = users;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const header = request.headers.authorization;
        const match = header?.match(/^Bearer\s+(.+)$/i);
        if (!match)
            throw new UnauthorizedException('Bearer access token required');
        const identity = await this.auth.verifyAccessToken(match[1]);
        const user = await this.users.provisionFromVerifiedIdentity({
            id: identity.id,
            email: identity.email,
            metadata: identity.user_metadata,
        });
        request.user = { ...user, authUserId: identity.id };
        return true;
    }
};
AuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [SupabaseAuthService,
        UsersService])
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map