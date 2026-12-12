import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { UsersController } from '../users/users.controller.js';
import { AuthGuard } from './auth.guard.js';
import { SupabaseAuthService } from './supabase-auth.service.js';

@Module({
  imports: [UsersModule],
  controllers: [AuthController, UsersController],
  providers: [SupabaseAuthService, AuthGuard],
  exports: [SupabaseAuthService, AuthGuard],
})
export class AuthModule {}
