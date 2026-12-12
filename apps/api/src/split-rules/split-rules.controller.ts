import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { createSplitRuleSchema, type CreateSplitRuleInput } from './split-rule.schemas.js';
import { SplitRulesService } from './split-rules.service.js';
@ApiTags('Split rules')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('split-rules')
export class SplitRulesController {
  constructor(private readonly rules: SplitRulesService) {}
  @Get()
  @ApiOperation({ summary: 'List rules in deterministic execution order' })
  list(@CurrentUser() user: AuthenticatedUser) {
    return this.rules.list(user.id);
  }
  @Post() create(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(createSplitRuleSchema))
    body: CreateSplitRuleInput,
  ) {
    return this.rules.create(user.id, body);
  }
  @Patch(':id') update(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body(new ZodValidationPipe(createSplitRuleSchema)) body: CreateSplitRuleInput,
  ) {
    return this.rules.update(user.id, id, body);
  }
  @Patch(':id/pause') pause(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.rules.pause(user.id, id);
  }
  @Patch(':id/resume') resume(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.rules.resume(user.id, id);
  }
  @Delete(':id') remove(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.rules.remove(user.id, id);
  }
}
