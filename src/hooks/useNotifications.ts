import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/api/queryKeys';
import * as notificationService from '@/services/notificationService';

const NOTIFICATION_LIMIT = 20;
const NOTIFICATION_POLL_INTERVAL = 30_000;

export const useNotifications = (userId: string | undefined, enabled = true) => {
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: queryKeys.notifications.list(userId ?? ''),
    queryFn: () =>
      notificationService.getNotifications({
        limit: NOTIFICATION_LIMIT,
        offset: 0,
      }),
    enabled: !!userId && enabled,
    staleTime: NOTIFICATION_POLL_INTERVAL,
    refetchOnWindowFocus: true,
  });

  const unreadCountQuery = useQuery({
    queryKey: queryKeys.notifications.unreadCount(userId ?? ''),
    queryFn: notificationService.getUnreadNotificationCount,
    enabled: !!userId,
    refetchInterval: NOTIFICATION_POLL_INTERVAL,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });

  const invalidateNotifications = async () => {
    if (!userId) return;

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.list(userId),
      }),
      queryClient.invalidateQueries({
        queryKey: queryKeys.notifications.unreadCount(userId),
      }),
    ]);
  };

  const markReadMutation = useMutation({
    mutationFn: notificationService.markNotificationAsRead,
    onSuccess: invalidateNotifications,
  });

  const markAllReadMutation = useMutation({
    mutationFn: notificationService.markAllNotificationsAsRead,
    onSuccess: invalidateNotifications,
  });

  return {
    notifications: notificationsQuery.data ?? [],
    unreadCount: unreadCountQuery.data ?? 0,

    loading: notificationsQuery.isLoading,
    loadingUnreadCount: unreadCountQuery.isLoading,

    error: notificationsQuery.error,

    markAsRead: markReadMutation.mutateAsync,
    markingAsRead: markReadMutation.isPending,

    markAllAsRead: markAllReadMutation.mutateAsync,
    markingAllAsRead: markAllReadMutation.isPending,

    refetch: invalidateNotifications,
  };
};
