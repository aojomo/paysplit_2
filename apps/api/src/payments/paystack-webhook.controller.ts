import { Controller, HttpCode, Post, Req, UnauthorizedException } from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import { PaystackWebhookService } from './paystack-webhook.service.js';

@Controller('webhooks/paystack')
export class PaystackWebhookController {
  constructor(private readonly service: PaystackWebhookService) {}

  @Post()
  @HttpCode(200)
  @ApiExcludeEndpoint()
  handle(@Req() request: RawBodyRequest<Request>) {
    if (!request.rawBody)
      throw new UnauthorizedException(
        'Raw request body is required for Paystack signature verification',
      );
    return this.service.handle(request.rawBody, {
      modern: request.headers['paystack-signature'],
      legacy: request.headers['x-paystack-signature'],
    } as { modern?: string; legacy?: string });
  }
}
