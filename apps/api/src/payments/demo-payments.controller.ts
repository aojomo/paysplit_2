import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  UseGuards,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { DemoPaymentsService } from './demo-payments.service.js';

const salarySchema = z.object({ amountMinor: z.string().regex(/^[1-9]\d{0,11}$/) });
const outcomeSchema = z.object({ status: z.enum(['success', 'failed']) });

@ApiTags('Demo payments')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('demo')
export class DemoPaymentsController {
  constructor(private readonly demo: DemoPaymentsService) {}

  @Get('status') status() {
    return this.demo.status();
  }

  @Post('salary-payments') createSalaryPayment(
    @CurrentUser() user: AuthenticatedUser,
    @Headers('idempotency-key') requestKey: string | undefined,
    @Body(new ZodValidationPipe(salarySchema)) body: z.infer<typeof salarySchema>,
  ) {
    if (!requestKey || !/^[A-Za-z0-9._:-]{8,100}$/.test(requestKey))
      throw new UnprocessableEntityException('A valid Idempotency-Key header is required');
    return this.demo.createSalaryPayment(user.id, BigInt(body.amountMinor), requestKey);
  }

  @Post('transfers/:transferId/outcome') simulateTransferOutcome(
    @CurrentUser() user: AuthenticatedUser,
    @Param('transferId') transferId: string,
    @Body(new ZodValidationPipe(outcomeSchema)) body: z.infer<typeof outcomeSchema>,
  ) {
    return this.demo.simulateTransferOutcome(user.id, transferId, body.status);
  }
}
