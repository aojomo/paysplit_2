import { PrismaService } from '../prisma/prisma.service.js';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    provisionFromVerifiedIdentity(identity: {
        id: string;
        email: string;
        metadata?: Record<string, unknown>;
    }): Promise<{
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        id: string;
        email: string;
        role: import("../../generated/prisma/enums.js").UserRole;
        createdAt: Date;
    }>;
    getProfile(userId: string): Promise<{
        email: string;
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        country: string;
    }>;
    updateProfile(userId: string, input: {
        firstName: string;
        lastName: string;
        phone: string;
    }): Promise<{
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        country: string;
    }>;
    getNotificationPreferences(userId: string): Promise<{
        salaryNotifications: boolean;
        transferNotifications: boolean;
    }>;
    updateNotificationPreferences(userId: string, input: {
        salaryNotifications: boolean;
        transferNotifications: boolean;
    }): Promise<{
        salaryNotifications: boolean;
        transferNotifications: boolean;
    }>;
}
