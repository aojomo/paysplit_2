import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { SplitRulesController } from './split-rules.controller.js';
import { SplitRulesService } from './split-rules.service.js';
import { UsersModule } from '../users/users.module.js';
import { AuthGuard } from '../auth/auth.guard.js';
@Module({
  imports: [AuthModule, UsersModule],
  controllers: [SplitRulesController],
  providers: [SplitRulesService, AuthGuard],
})
export class SplitRulesModule {}
