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
import { BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { createWalletSchema, updateWalletSchema, } from './wallet.schemas.js';
import { WalletsService } from './wallets.service.js';
let WalletsController = class WalletsController {
    wallets;
    constructor(wallets) {
        this.wallets = wallets;
    }
    list(user) {
        return this.wallets.list(user.id);
    }
    activity(user, id, page = 1, limit = 25) {
        if (page < 1 || limit < 1 || limit > 100)
            throw new BadRequestException('page must be positive and limit must be between 1 and 100');
        return this.wallets.activity(user.id, id, page, limit);
    }
    create(user, body) {
        return this.wallets.create(user.id, body);
    }
    get(user, id) {
        return this.wallets.get(user.id, id);
    }
    update(user, id, body) {
        return this.wallets.update(user.id, id, body);
    }
    archive(user, id) {
        return this.wallets.archive(user.id, id);
    }
};
__decorate([
    Get(),
    ApiOperation({
        summary: 'List the signed-in user’s Wallets with ledger-derived balances',
    }),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "list", null);
__decorate([
    Get(':id/activity'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __param(2, Query('page', new ParseIntPipe({ optional: true }))),
    __param(3, Query('limit', new ParseIntPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "activity", null);
__decorate([
    Post(),
    ApiOperation({ summary: 'Create a Wallet' }),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(createWalletSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "create", null);
__decorate([
    Get(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "get", null);
__decorate([
    Patch(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __param(2, Body(new ZodValidationPipe(updateWalletSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], WalletsController.prototype, "archive", null);
WalletsController = __decorate([
    ApiTags('Wallets'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('wallets'),
    __metadata("design:paramtypes", [WalletsService])
], WalletsController);
export { WalletsController };
//# sourceMappingURL=wallets.controller.js.map