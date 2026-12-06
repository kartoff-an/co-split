import { api } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { requireApiData, requireApiSuccess } from '@/api/response';
import type { ApiResponse } from '@/api/types';
import type { Notification } from '@/api/types/notification';

export interface UnreadNotificationCount {
  count: number;
}

interface GetNotificationsParams {
  limit?: number;
  offset?: number;
  unread_only?: boolean;
}

export const getNotifications = async (params: GetNotificationsParams = {}): Promise<Notification[]> => {
  const response = await api.get<ApiResponse<Notification[]>>(API_ENDPOINTS.notifications.base, {
    params: {
      limit: params.limit ?? 20,
      offset: params.offset ?? 0,
      unread_only: params.unread_only ?? false,
    },
  });

  return requireApiData(response);
};

export const getUnreadNotificationCount = async (): Promise<number> => {
  const response = await api.get<ApiResponse<UnreadNotificationCount>>(API_ENDPOINTS.notifications.unreadCount);

  return requireApiData(response).count;
};

export const markNotificationAsRead = async (notificationId: string): Promise<Notification> => {
  const response = await api.patch<ApiResponse<Notification>>(API_ENDPOINTS.notifications.markRead(notificationId));

  return requireApiData(response);
};

export const markAllNotificationsAsRead = async (): Promise<void> => {
  const response = await api.patch<ApiResponse<Record<string, number>>>(API_ENDPOINTS.notifications.markAllRead);

  requireApiSuccess(response);
};
