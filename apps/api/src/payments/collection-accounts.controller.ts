import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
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
@ApiTags('Collection account')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('collection-account')
export class CollectionAccountsController {
  constructor(private readonly service: CollectionAccountsService) {}
  @Get() get(@CurrentUser() user: AuthenticatedUser) {
    return this.service.get(user.id);
  }
  @Post() provision(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(provisionSchema))
    body: z.infer<typeof provisionSchema>,
  ) {
    return this.service.provision(user.id, body);
  }
}
