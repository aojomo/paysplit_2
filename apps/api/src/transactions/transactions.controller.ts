import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { SplitExecutionService } from '../payments/split-execution.service.js';
import { TransactionsService } from './transactions.service.js';
import type { TransactionFilters } from './transactions.service.js';

@ApiTags('Transactions')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(
    private readonly transactions: TransactionsService,
    private readonly executions: SplitExecutionService,
  ) {}

  @Get() list(
    @CurrentUser() user: AuthenticatedUser,
    @Query('page', new ParseIntPipe({ optional: true })) page = 1,
    @Query('limit', new ParseIntPipe({ optional: true })) limit = 20,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('search') search?: string,
  ) {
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
      type: type as TransactionFilters['type'],
      status,
      search: search?.slice(0, 100),
    });
  }

  @Get(':id') get(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.transactions.get(user.id, id);
  }
  @Post(':receiptId/run-now') runNow(
    @CurrentUser() user: AuthenticatedUser,
    @Param('receiptId') receiptId: string,
  ) {
    return this.executions.runNow(user.id, receiptId);
  }
  @Post(':transferId/reconcile') reconcile(
    @CurrentUser() user: AuthenticatedUser,
    @Param('transferId') transferId: string,
  ) {
    return this.executions.reconcileTransfer(user.id, transferId);
  }
}
