import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { WalletsController } from './wallets.controller.js';
import { WalletsService } from './wallets.service.js';
import { UsersModule } from '../users/users.module.js';
import { AuthGuard } from '../auth/auth.guard.js';
@Module({
  imports: [AuthModule, UsersModule],
  controllers: [WalletsController],
  providers: [WalletsService, AuthGuard],
})
export class WalletsModule {}
