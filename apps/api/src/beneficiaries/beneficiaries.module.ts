import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { BeneficiariesController } from './beneficiaries.controller.js';
import { BeneficiariesService } from './beneficiaries.service.js';
import { UsersModule } from '../users/users.module.js';
import { AuthGuard } from '../auth/auth.guard.js';
@Module({
  imports: [AuthModule, UsersModule],
  controllers: [BeneficiariesController],
  providers: [BeneficiariesService, AuthGuard],
})
export class BeneficiariesModule {}
