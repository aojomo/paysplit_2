import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { createBeneficiarySchema, type CreateBeneficiaryInput } from './beneficiary.schemas.js';
import { BeneficiariesService } from './beneficiaries.service.js';
@ApiTags('Beneficiaries')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly service: BeneficiariesService) {}
  @Get() list(@CurrentUser() user: AuthenticatedUser) {
    return this.service.list(user.id);
  }
  @Post()
  @ApiOperation({
    summary:
      'Save an external recipient; payout details are encrypted and responses mask the account number',
  })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(createBeneficiarySchema))
    body: CreateBeneficiaryInput,
  ) {
    return this.service.create(user.id, body);
  }
  @Delete(':id') archive(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.service.archive(user.id, id);
  }
}
