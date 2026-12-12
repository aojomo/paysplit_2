import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { UsersModule } from '../users/users.module.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { KycController } from './kyc.controller.js';
import { DojahWebhookController } from './dojah-webhook.controller.js';
import { DojahKycProvider } from './dojah-kyc.provider.js';
import { KYC_PROVIDER } from './kyc-provider.js';
import { KycService } from './kyc.service.js';

@Module({
  imports: [AuthModule, UsersModule],
  controllers: [KycController, DojahWebhookController],
  providers: [
    KycService,
    DojahKycProvider,
    AuthGuard,
    { provide: KYC_PROVIDER, useExisting: DojahKycProvider },
  ],
  exports: [KycService],
})
export class KycModule {}
