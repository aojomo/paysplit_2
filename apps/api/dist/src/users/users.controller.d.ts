import { z } from 'zod';
import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { UsersService } from './users.service.js';
declare const profileSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    phone: z.ZodString;
}, z.core.$strip>;
declare const notificationPreferencesSchema: z.ZodObject<{
    salaryNotifications: z.ZodBoolean;
    transferNotifications: z.ZodBoolean;
}, z.core.$strip>;
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
    profile(user: AuthenticatedUser): Promise<{
        email: string;
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        country: string;
    }>;
    updateProfile(user: AuthenticatedUser, body: z.infer<typeof profileSchema>): Promise<{
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        country: string;
    }>;
    notificationPreferences(user: AuthenticatedUser): Promise<{
        salaryNotifications: boolean;
        transferNotifications: boolean;
    }>;
    updateNotificationPreferences(user: AuthenticatedUser, body: z.infer<typeof notificationPreferencesSchema>): Promise<{
        salaryNotifications: boolean;
        transferNotifications: boolean;
    }>;
}
export {};
