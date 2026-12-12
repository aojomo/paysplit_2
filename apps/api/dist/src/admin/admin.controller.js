var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { AdminGuard } from './admin.guard.js';
import { AdminService } from './admin.service.js';
let AdminController = class AdminController {
    admin;
    constructor(admin) {
        this.admin = admin;
    }
    session(user) {
        return {
            id: user.id,
            email: user.email,
            role: user.role,
            firstName: user.firstName ?? null,
            lastName: user.lastName ?? null,
        };
    }
    overview() {
        return this.admin.overview();
    }
    users(page = 1, limit = 20, status, search) {
        if (page < 1 || limit < 1 || limit > 100)
            throw new BadRequestException('page must be positive and limit must be between 1 and 100');
        if (status && !['all', 'verified', 'unverified'].includes(status))
            throw new BadRequestException('Unsupported user verification filter');
        return this.admin.users({ page: String(page), limit: String(limit), status, search });
    }
    user(id) {
        return this.admin.user(id);
    }
    activity(id, page = 1, limit = 20, tab) {
        if (page < 1 || limit < 1 || limit > 100)
            throw new BadRequestException('page must be positive and limit must be between 1 and 100');
        if (tab && !['transactions', 'split', 'wallets', 'beneficiaries', 'profile'].includes(tab))
            throw new BadRequestException('Unsupported user activity view');
        return this.admin.activity(id, { page: String(page), limit: String(limit), tab });
    }
};
__decorate([
    Get('session'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "session", null);
__decorate([
    Get('overview'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "overview", null);
__decorate([
    Get('users'),
    __param(0, Query('page', new ParseIntPipe({ optional: true }))),
    __param(1, Query('limit', new ParseIntPipe({ optional: true }))),
    __param(2, Query('status')),
    __param(3, Query('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "users", null);
__decorate([
    Get('users/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "user", null);
__decorate([
    Get('users/:id/activity'),
    __param(0, Param('id')),
    __param(1, Query('page', new ParseIntPipe({ optional: true }))),
    __param(2, Query('limit', new ParseIntPipe({ optional: true }))),
    __param(3, Query('tab')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, String]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "activity", null);
AdminController = __decorate([
    ApiTags('Admin'),
    ApiBearerAuth(),
    UseGuards(AuthGuard, AdminGuard),
    Controller('admin'),
    __metadata("design:paramtypes", [AdminService])
], AdminController);
export { AdminController };
//# sourceMappingURL=admin.controller.js.map