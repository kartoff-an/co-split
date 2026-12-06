import { useNavigate } from 'react-router-dom';

import { BellIcon, CheckIcon, CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';

import { useNotifications } from '@/hooks/useNotifications';
import type { Notification } from '@/api/types';
import { formatRelativeDate } from '@/lib/utils';

interface NotificationBellProps {
  userId: string;
}

function NotificationItem({
  notification,
  onSelect,
  onMarkAsRead,
  markingAsRead,
}: {
  notification: Notification;
  onSelect: (notification: Notification) => void;
  onMarkAsRead: (id: string) => void;
  markingAsRead: boolean;
}) {
  const isUnread = !notification.read_at;

  return (
    <div
      className={[
        'group flex items-center gap-2 rounded-md px-2 py-2 transition-colors',
        isUnread ? 'bg-primary/5 hover:bg-primary/10' : 'hover:bg-muted/60',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={() => onSelect(notification)}
        className="focus-visible:ring-ring flex min-w-0 flex-1 items-center gap-2.5 text-left outline-none focus-visible:ring-2"
        aria-label={`Open notification: ${notification.title}`}
      >
        <div className="bg-muted relative flex size-7 shrink-0 items-center justify-center rounded-full">
          <BellIcon
            size={14}
            weight={isUnread ? 'fill' : 'regular'}
            className={isUnread ? 'text-primary' : 'text-muted-foreground'}
          />
          {isUnread && (
            <span className="bg-primary ring-background absolute -top-0.5 -right-0.5 size-1.5 rounded-full ring-2" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={['truncate text-xs', isUnread ? 'text-foreground font-semibold' : 'text-foreground/80'].join(
              ' '
            )}
          >
            {notification.title}
          </p>
          <p className="text-muted-foreground mt-0.5 line-clamp-1 text-[11px]">{notification.message}</p>
          <p className="text-muted-foreground/70 mt-1 text-[10px]">{formatRelativeDate(notification.created_at)}</p>
        </div>

        <ArrowRightIcon
          size={13}
          className="text-muted-foreground shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
        />
      </button>

      {isUnread && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className="text-muted-foreground hover:text-primary shrink-0"
          onClick={() => onMarkAsRead(notification.id)}
          disabled={markingAsRead}
          aria-label={`Mark ${notification.title} as read`}
          title="Mark as read"
        >
          <CheckIcon size={14} />
        </Button>
      )}
    </div>
  );
}

export function NotificationBell({ userId }: NotificationBellProps) {
  const navigate = useNavigate();

  const {
    notifications,
    unreadCount,
    loading,
    loadingUnreadCount,
    error,
    markAsRead,
    markingAsRead,
    markAllAsRead,
    markingAllAsRead,
    refetch,
  } = useNotifications(userId);

  const handleSelectNotification = async (notification: Notification) => {
    if (!notification.read_at) {
      try {
        await markAsRead(notification.id);
      } catch {
        // Navigation should remain available if marking as read fails.
      }
    }

    if (notification.workspace_id) {
      navigate(`/workspace/${notification.workspace_id}`);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await markAsRead(id);
    } catch {
      // Mutation failure is handled by the query state.
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch {
      // Keep the panel open if the request fails.
    }
  };

  const hasUnreadNotifications = unreadCount > 0;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-lg"
            className="relative size-9 shrink-0"
            aria-label={hasUnreadNotifications ? `Notifications, ${unreadCount} unread` : 'Notifications'}
          />
        }
      >
        <BellIcon size={18} />

        {hasUnreadNotifications && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-background">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}

        {!hasUnreadNotifications && loadingUnreadCount && (
          <span className="absolute bg-red-500 top-0.5 right-0.5 size-1.5 rounded-full" />
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={8}
        className="w-[min(21rem,calc(100vw-1rem))] gap-0 overflow-hidden p-0"
      >
        <PopoverHeader className="flex flex-row items-center justify-between gap-2 border-b px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <PopoverTitle className="text-sm">Notifications</PopoverTitle>
            {hasUnreadNotifications && (
              <span className="bg-primary/10 text-primary rounded-full px-1.5 py-0.5 text-[10px] font-medium">
                {unreadCount}
              </span>
            )}
          </div>

          {hasUnreadNotifications && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              className="h-7 shrink-0 gap-1 px-2 text-[11px]"
              onClick={handleMarkAllAsRead}
              disabled={markingAllAsRead}
            >
              <CheckCircleIcon size={13} />
              {markingAllAsRead ? 'Marking...' : 'Mark all read'}
            </Button>
          )}
        </PopoverHeader>

        <div className="max-h-[min(25rem,60vh)] overflow-y-auto overscroll-contain p-1.5">
          {loading ? (
            <div className="space-y-1.5 p-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex animate-pulse gap-2.5 py-2">
                  <div className="bg-muted size-7 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="bg-muted h-2.5 w-3/4 rounded" />
                    <div className="bg-muted h-2.5 w-full rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-2 px-3 py-7 text-center">
              <BellIcon size={20} className="text-muted-foreground" />
              <p className="text-muted-foreground text-xs">Could not load notifications</p>
              <Button type="button" variant="outline" size="xs" onClick={() => void refetch()}>
                Retry
              </Button>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center gap-1.5 px-3 py-8 text-center">
              <BellIcon size={22} className="text-muted-foreground" />
              <p className="text-xs font-medium">All caught up</p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onSelect={handleSelectNotification}
                  onMarkAsRead={handleMarkAsRead}
                  markingAsRead={markingAsRead}
                />
              ))}
            </div>
          )}
        </div>

        {notifications.length > 0 && (
          <div className="border-t px-3 py-1.5">
            <p className="text-muted-foreground text-center text-[10px]">{notifications.length} recent notifications</p>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
