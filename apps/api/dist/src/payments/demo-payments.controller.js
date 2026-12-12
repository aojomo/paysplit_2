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
import { Body, Controller, Get, Headers, Param, Post, UseGuards, UnprocessableEntityException, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { DemoPaymentsService } from './demo-payments.service.js';
const salarySchema = z.object({ amountMinor: z.string().regex(/^[1-9]\d{0,11}$/) });
const outcomeSchema = z.object({ status: z.enum(['success', 'failed']) });
let DemoPaymentsController = class DemoPaymentsController {
    demo;
    constructor(demo) {
        this.demo = demo;
    }
    status() {
        return this.demo.status();
    }
    createSalaryPayment(user, requestKey, body) {
        if (!requestKey || !/^[A-Za-z0-9._:-]{8,100}$/.test(requestKey))
            throw new UnprocessableEntityException('A valid Idempotency-Key header is required');
        return this.demo.createSalaryPayment(user.id, BigInt(body.amountMinor), requestKey);
    }
    simulateTransferOutcome(user, transferId, body) {
        return this.demo.simulateTransferOutcome(user.id, transferId, body.status);
    }
};
__decorate([
    Get('status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DemoPaymentsController.prototype, "status", null);
__decorate([
    Post('salary-payments'),
    __param(0, CurrentUser()),
    __param(1, Headers('idempotency-key')),
    __param(2, Body(new ZodValidationPipe(salarySchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], DemoPaymentsController.prototype, "createSalaryPayment", null);
__decorate([
    Post('transfers/:transferId/outcome'),
    __param(0, CurrentUser()),
    __param(1, Param('transferId')),
    __param(2, Body(new ZodValidationPipe(outcomeSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], DemoPaymentsController.prototype, "simulateTransferOutcome", null);
DemoPaymentsController = __decorate([
    ApiTags('Demo payments'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('demo'),
    __metadata("design:paramtypes", [DemoPaymentsService])
], DemoPaymentsController);
export { DemoPaymentsController };
//# sourceMappingURL=demo-payments.controller.js.map