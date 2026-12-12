import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { NotificationsService } from './notifications.service.js';
export declare class NotificationsController {
    private readonly service;
    constructor(service: NotificationsService);
    list(user: AuthenticatedUser): import("../../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        createdAt: Date;
        status: import("../../generated/prisma/enums.js").NotificationStatus;
        type: string;
        title: string;
        body: string;
        sentAt: Date | null;
    }[]>;
}
