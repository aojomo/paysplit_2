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
import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { createBeneficiarySchema } from './beneficiary.schemas.js';
import { BeneficiariesService } from './beneficiaries.service.js';
let BeneficiariesController = class BeneficiariesController {
    service;
    constructor(service) {
        this.service = service;
    }
    list(user) {
        return this.service.list(user.id);
    }
    create(user, body) {
        return this.service.create(user.id, body);
    }
    archive(user, id) {
        return this.service.archive(user.id, id);
    }
};
__decorate([
    Get(),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BeneficiariesController.prototype, "list", null);
__decorate([
    Post(),
    ApiOperation({
        summary: 'Save an external recipient; payout details are encrypted and responses mask the account number',
    }),
    __param(0, CurrentUser()),
    __param(1, Body(new ZodValidationPipe(createBeneficiarySchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], BeneficiariesController.prototype, "create", null);
__decorate([
    Delete(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], BeneficiariesController.prototype, "archive", null);
BeneficiariesController = __decorate([
    ApiTags('Beneficiaries'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('beneficiaries'),
    __metadata("design:paramtypes", [BeneficiariesService])
], BeneficiariesController);
export { BeneficiariesController };
//# sourceMappingURL=beneficiaries.controller.js.map