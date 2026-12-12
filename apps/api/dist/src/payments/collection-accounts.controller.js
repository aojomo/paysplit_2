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
import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
const provisionSchema = z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    phone: z
        .string()
        .trim()
        .regex(/^\+?[0-9]{8,15}$/),
});
let CollectionAccountsController = class CollectionAccountsController {
    service;
    constructor(service) {
        this.service = service;
    }
    get(user) {
        return this.service.get(user.id);
    }
    provision(user, body) {
        return this.service.provision(user.id, body);
    }
};
__decorate([
    Get(),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CollectionAccountsController.prototype, "get", null);
__decorate([
    Post(),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(provisionSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], CollectionAccountsController.prototype, "provision", null);
CollectionAccountsController = __decorate([
    ApiTags('Collection account'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('collection-account'),
    __metadata("design:paramtypes", [CollectionAccountsService])
], CollectionAccountsController);
export { CollectionAccountsController };
//# sourceMappingURL=collection-accounts.controller.js.map