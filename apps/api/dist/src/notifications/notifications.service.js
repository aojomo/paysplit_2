var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
import { Injectable, Logger } from '@nestjs/common';
import { NotificationStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    logger = new Logger(NotificationsService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async record(userId, type, title, body) {
        try {
            const preference = type === 'SALARY_RECEIVED'
                ? 'salaryNotifications'
                : type.startsWith('TRANSFER_')
                    ? 'transferNotifications'
                    : null;
            if (preference) {
                const settings = await this.prisma.userProfile.findUnique({
                    where: { userId },
                    select: { salaryNotifications: true, transferNotifications: true },
                });
                if (settings && settings[preference] === false)
                    return null;
            }
            return await this.prisma.notification.create({
                data: {
                    userId,
                    type,
                    title,
                    body,
                    status: NotificationStatus.SENT,
                    sentAt: new Date(),
                },
            });
        }
        catch (error) {
            this.logger.error(`Could not persist in-app notification (${type})`, error instanceof Error ? error.stack : undefined);
            return null;
        }
    }
    list(userId) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 50,
            select: {
                id: true,
                type: true,
                title: true,
                body: true,
                status: true,
                sentAt: true,
                createdAt: true,
            },
        });
    }
};
NotificationsService = NotificationsService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], NotificationsService);
export { NotificationsService };
//# sourceMappingURL=notifications.service.js.map