import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { z } from 'zod';
import { AuthGuard, type AuthenticatedUser } from '../auth/auth.guard.js';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import { KycService } from './kyc.service.js';

const submissionSchema = z.object({
  consent: z.literal(true),
  identityType: z.enum(['NIN', 'BVN', 'PASSPORT', 'DRIVERS_LICENSE']),
});
const profileBasicsSchema = z.object({
  country: z.literal('NG'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9][0-9]{7,14}$/),
});

@ApiTags('KYC')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('kyc')
export class KycController {
  constructor(private readonly service: KycService) {}
  @Get('status') status(@CurrentUser() user: AuthenticatedUser) {
    return this.service.status(user.id);
  }
  @Get('profile') profile(@CurrentUser() user: AuthenticatedUser) {
    return this.service.profileBasics(user.id);
  }
  @Patch('profile') saveProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(profileBasicsSchema))
    body: z.infer<typeof profileBasicsSchema>,
  ) {
    return this.service.saveProfileBasics(user.id, body);
  }
  @Post('submissions') submit(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(submissionSchema))
    body: z.infer<typeof submissionSchema>,
  ) {
    return this.service.submit(user.id, body.identityType);
  }
  @Post('submissions/:id/refresh') refresh(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
  ) {
    return this.service.refresh(user.id, id);
  }
}
