import { Controller, HttpCode, Post, Req, ServiceUnavailableException } from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import type { Request } from 'express';
import { KycService } from './kyc.service.js';

@Controller('webhooks/dojah')
export class DojahWebhookController {
  constructor(private readonly service: KycService) {}

  @Post()
  @HttpCode(200)
  @ApiExcludeEndpoint()
  handle(@Req() request: RawBodyRequest<Request>) {
    if (!request.rawBody)
      throw new ServiceUnavailableException(
        'Raw request body is required for Dojah webhook verification',
      );
    const header = request.headers['x-dojah-signature'];
    return this.service.handleWebhook(
      request.rawBody,
      typeof header === 'string' ? header : undefined,
    );
  }
}
