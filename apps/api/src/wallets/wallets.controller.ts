import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import {
  createWalletSchema,
  type CreateWalletInput,
  type UpdateWalletInput,
  updateWalletSchema,
} from './wallet.schemas.js';
import { WalletsService } from './wallets.service.js';

@ApiTags('Wallets')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('wallets')
export class WalletsController {
  constructor(private readonly wallets: WalletsService) {}
  @Get()
  @ApiOperation({
    summary: 'List the signed-in user’s Wallets with ledger-derived balances',
  })
  list(@CurrentUser() user: AuthenticatedUser) {
    return this.wallets.list(user.id);
  }
  @Get(':id/activity') activity(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Query('page', new ParseIntPipe({ optional: true })) page = 1,
    @Query('limit', new ParseIntPipe({ optional: true })) limit = 25,
  ) {
    if (page < 1 || limit < 1 || limit > 100)
      throw new BadRequestException('page must be positive and limit must be between 1 and 100');
    return this.wallets.activity(user.id, id, page, limit);
  }
  @Post() @ApiOperation({ summary: 'Create a Wallet' }) create(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(createWalletSchema)) body: CreateWalletInput,
  ) {
    return this.wallets.create(user.id, body);
  }
  @Get(':id') get(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.wallets.get(user.id, id);
  }
  @Patch(':id') update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateWalletSchema)) body: UpdateWalletInput,
  ) {
    return this.wallets.update(user.id, id, body);
  }
  @Delete(':id') archive(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.wallets.archive(user.id, id);
  }
}
