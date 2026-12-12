import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { KycService } from './kyc.service.js';
export declare class DojahWebhookController {
    private readonly service;
    constructor(service: KycService);
    handle(request: RawBodyRequest<Request>): Promise<{
        accepted: boolean;
        ignored: boolean;
        duplicate?: undefined;
    } | {
        accepted: boolean;
        duplicate: boolean;
        ignored?: undefined;
    }>;
}
