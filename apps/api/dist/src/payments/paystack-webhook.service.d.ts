import { PrismaService } from '../prisma/prisma.service.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
import { PaystackClient } from './paystack.client.js';
import { SplitExecutionService } from './split-execution.service.js';
import { NotificationsService } from '../notifications/notifications.service.js';
export declare class PaystackWebhookService {
    private readonly prisma;
    private readonly paystack;
    private readonly collectionAccounts;
    private readonly execution;
    private readonly notifications;
    constructor(prisma: PrismaService, paystack: PaystackClient, collectionAccounts: CollectionAccountsService, execution: SplitExecutionService, notifications: NotificationsService);
    handle(rawBody: Buffer, signature: {
        modern?: string;
        legacy?: string;
    }): Promise<{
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
    private verifySalary;
    private recordIgnored;
    private eventId;
    private stringFrom;
    private providerId;
}
