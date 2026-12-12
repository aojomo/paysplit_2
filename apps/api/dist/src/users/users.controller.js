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
import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { UsersService } from './users.service.js';
const profileSchema = z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    phone: z.string().trim().regex(/^\+?[1-9][0-9]{7,14}$/),
});
const notificationPreferencesSchema = z.object({
    salaryNotifications: z.boolean(),
    transferNotifications: z.boolean(),
});
let UsersController = class UsersController {
    users;
    constructor(users) {
        this.users = users;
    }
    profile(user) {
        return this.users.getProfile(user.id);
    }
    updateProfile(user, body) {
        return this.users.updateProfile(user.id, body);
    }
    notificationPreferences(user) {
        return this.users.getNotificationPreferences(user.id);
    }
    updateNotificationPreferences(user, body) {
        return this.users.updateNotificationPreferences(user.id, body);
    }
};
__decorate([
    Get('profile'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "profile", null);
__decorate([
    Patch('profile'),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(profileSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateProfile", null);
__decorate([
    Get('notification-preferences'),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "notificationPreferences", null);
__decorate([
    Patch('notification-preferences'),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(notificationPreferencesSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateNotificationPreferences", null);
UsersController = __decorate([
    ApiTags('Users'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('users/me'),
    __metadata("design:paramtypes", [UsersService])
], UsersController);
export { UsersController };
//# sourceMappingURL=users.controller.js.map