import { apiRequest } from '@/lib/api/client';

export type SettingsProfile = { email: string; firstName: string | null; lastName: string | null; phone: string | null; country: string };
export type NotificationPreferences = { salaryNotifications: boolean; transferNotifications: boolean };

export const getSettingsProfile = () => apiRequest<SettingsProfile>('/users/me/profile');
export const updateSettingsProfile = (body: Pick<SettingsProfile, 'firstName' | 'lastName' | 'phone'>) =>
  apiRequest<SettingsProfile>('/users/me/profile', { method: 'PATCH', body: JSON.stringify(body) });
export const getNotificationPreferences = () => apiRequest<NotificationPreferences>('/users/me/notification-preferences');
export const updateNotificationPreferences = (body: NotificationPreferences) =>
  apiRequest<NotificationPreferences>('/users/me/notification-preferences', { method: 'PATCH', body: JSON.stringify(body) });
