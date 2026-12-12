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
import { BadRequestException, Controller, Get, Param, ParseIntPipe, Post, Query, UseGuards, } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { SplitExecutionService } from '../payments/split-execution.service.js';
import { TransactionsService } from './transactions.service.js';
let TransactionsController = class TransactionsController {
    transactions;
    executions;
    constructor(transactions, executions) {
        this.transactions = transactions;
        this.executions = executions;
    }
    list(user, page = 1, limit = 20, type, status, search) {
        if (page < 1 || limit < 1 || limit > 100)
            throw new BadRequestException('page must be positive and limit must be between 1 and 100');
        const allowed = ['SALARY_RECEIPT', 'WALLET_ALLOCATION', 'BENEFICIARY_TRANSFER'];
        if (type && !allowed.includes(type))
            throw new BadRequestException('Unsupported transaction type');
        const allowedStatuses = [
            'PENDING',
            'PROCESSING',
            'CONFIRMED',
            'COMPLETED',
            'PARTIALLY_COMPLETED',
            'FAILED',
            'REQUIRES_RECONCILIATION',
            'SUCCEEDED',
            'SKIPPED',
            'REVERSED',
            'CANCELLED',
        ];
        if (status && !allowedStatuses.includes(status))
            throw new BadRequestException('Unsupported transaction status');
        return this.transactions.list(user.id, {
            page,
            limit,
            type: type,
            status,
            search: search?.slice(0, 100),
        });
    }
    get(user, id) {
        return this.transactions.get(user.id, id);
    }
    runNow(user, receiptId) {
        return this.executions.runNow(user.id, receiptId);
    }
    reconcile(user, transferId) {
        return this.executions.reconcileTransfer(user.id, transferId);
    }
};
__decorate([
    Get(),
    __param(0, CurrentUser()),
    __param(1, Query('page', new ParseIntPipe({ optional: true }))),
    __param(2, Query('limit', new ParseIntPipe({ optional: true }))),
    __param(3, Query('type')),
    __param(4, Query('status')),
    __param(5, Query('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object, String, String, String]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "list", null);
__decorate([
    Get(':id'),
    __param(0, CurrentUser()),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "get", null);
__decorate([
    Post(':receiptId/run-now'),
    __param(0, CurrentUser()),
    __param(1, Param('receiptId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "runNow", null);
__decorate([
    Post(':transferId/reconcile'),
    __param(0, CurrentUser()),
    __param(1, Param('transferId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], TransactionsController.prototype, "reconcile", null);
TransactionsController = __decorate([
    ApiTags('Transactions'),
    ApiBearerAuth(),
    UseGuards(AuthGuard),
    Controller('transactions'),
    __metadata("design:paramtypes", [TransactionsService,
        SplitExecutionService])
], TransactionsController);
export { TransactionsController };
//# sourceMappingURL=transactions.controller.js.map