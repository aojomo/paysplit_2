import { Injectable, Logger } from '@nestjs/common';
import { NotificationStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  constructor(private readonly prisma: PrismaService) {}

  async record(userId: string, type: string, title: string, body: string) {
    try {
      const preference =
        type === 'SALARY_RECEIVED'
          ? 'salaryNotifications'
          : type.startsWith('TRANSFER_')
            ? 'transferNotifications'
            : null;
      if (preference) {
        const settings = await this.prisma.userProfile.findUnique({
          where: { userId },
          select: { salaryNotifications: true, transferNotifications: true },
        });
        if (settings && settings[preference] === false) return null;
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
    } catch (error) {
      this.logger.error(
        `Could not persist in-app notification (${type})`,
        error instanceof Error ? error.stack : undefined,
      );
      return null;
    }
  }

  list(userId: string) {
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
}
