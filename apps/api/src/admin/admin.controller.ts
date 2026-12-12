import { BadRequestException, Controller, Get, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { AdminGuard } from './admin.guard.js';
import { AdminService } from './admin.service.js';

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(AuthGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('session')
  session(@CurrentUser() user: AuthenticatedUser) {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName ?? null,
      lastName: user.lastName ?? null,
    };
  }

  @Get('overview')
  overview() {
    return this.admin.overview();
  }

  @Get('users')
  users(
    @Query('page', new ParseIntPipe({ optional: true })) page = 1,
    @Query('limit', new ParseIntPipe({ optional: true })) limit = 20,
    @Query('status') status?: string,
    @Query('search') search?: string,
  ) {
    if (page < 1 || limit < 1 || limit > 100) throw new BadRequestException('page must be positive and limit must be between 1 and 100');
    if (status && !['all', 'verified', 'unverified'].includes(status)) throw new BadRequestException('Unsupported user verification filter');
    return this.admin.users({ page: String(page), limit: String(limit), status, search });
  }

  @Get('users/:id')
  user(@Param('id') id: string) {
    return this.admin.user(id);
  }

  @Get('users/:id/activity')
  activity(
    @Param('id') id: string,
    @Query('page', new ParseIntPipe({ optional: true })) page = 1,
    @Query('limit', new ParseIntPipe({ optional: true })) limit = 20,
    @Query('tab') tab?: string,
  ) {
    if (page < 1 || limit < 1 || limit > 100) throw new BadRequestException('page must be positive and limit must be between 1 and 100');
    if (tab && !['transactions', 'split', 'wallets', 'beneficiaries', 'profile'].includes(tab)) throw new BadRequestException('Unsupported user activity view');
    return this.admin.activity(id, { page: String(page), limit: String(limit), tab });
  }
}
