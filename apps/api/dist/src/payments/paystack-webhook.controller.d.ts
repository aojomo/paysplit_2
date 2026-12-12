import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { PaystackWebhookService } from './paystack-webhook.service.js';
export declare class PaystackWebhookController {
    private readonly service;
    constructor(service: PaystackWebhookService);
    handle(request: RawBodyRequest<Request>): Promise<{
        accepted: boolean;
        duplicate: boolean;
        ignored: boolean;
        reason: string;
    } | {
        accepted: boolean;
        duplicate: boolean;
        ignored?: undefined;
        reason?: undefined;
    }>;
}
