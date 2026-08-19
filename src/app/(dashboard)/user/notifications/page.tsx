'use client';

import { useState, useEffect } from 'react';
import { notificationApi } from '@/lib/api/endpoints';
import { 
  Bell, 
  Heart, 
  MessageCircle, 
  UserPlus, 
  Share2, 
  CheckCircle,
  Clock,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Notification {
  id: string;
  type: 'LIKE' | 'COMMENT' | 'FOLLOW' | 'FOLLOW_REQUEST' | 'SHARE' | 'MESSAGE' | 'SYSTEM';
  message: string;
  isRead: boolean;
  createdAt: string;
  actor: {
    id: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
  };
  entityId?: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async (pageNum = 1) => {
    try {
      const response = await notificationApi.getNotifications(pageNum, 20);
      if (pageNum === 1) {
        setNotifications(response.data || []);
      } else {
        setNotifications(prev => [...prev, ...(response.data || [])]);
      }
      setUnreadCount(response.meta?.unreadCount || 0);
      setHasMore((response.data || []).length === 20);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load notifications');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await notificationApi.markAsRead(id);
      setNotifications(prev =>
        prev.map(n => n.id === id ? { ...n, isRead: true } : n)
      );
      setUnreadCount(prev => prev - 1);
    } catch (error: any) {
      toast.error(error.message || 'Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationApi.markAllAsRead();
      setNotifications(prev =>
        prev.map(n => ({ ...n, isRead: true }))
      );
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch (error: any) {
      toast.error(error.message || 'Failed to mark all as read');
    }
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'LIKE':
        return <Heart className="w-5 h-5 text-red-500" />;
      case 'COMMENT':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'FOLLOW':
      case 'FOLLOW_REQUEST':
        return <UserPlus className="w-5 h-5 text-green-500" />;
      case 'SHARE':
        return <Share2 className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 md:pb-4 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-primary">Notifications</h1>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-xs bg-purple-500 text-white rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-sm text-purple-500 hover:text-purple-600 transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">No notifications</h3>
          <p className="text-secondary mt-2">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-card rounded-xl border border-color p-4 transition-all ${
                !notification.isRead ? 'border-purple-500/30 bg-purple-500/5' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  {notification.actor.avatarUrl ? (
                    <img
                      src={notification.actor.avatarUrl}
                      alt={notification.actor.fullName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                      {notification.actor.fullName?.charAt(0) || 'U'}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/user/profile/${notification.actor.username}`}
                        className="font-semibold text-primary hover:text-purple-500 transition-colors"
                      >
                        {notification.actor.fullName}
                      </Link>
                      <span className="text-secondary"> {notification.message}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-secondary flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(notification.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                      {!notification.isRead && (
                        <button
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="text-purple-500 hover:text-purple-600 transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {hasMore && (
            <button
              onClick={() => {
                const nextPage = page + 1;
                setPage(nextPage);
                loadNotifications(nextPage);
              }}
              className="w-full py-3 bg-secondary text-secondary hover:text-primary hover:bg-card transition-colors rounded-xl border border-color"
            >
              Load More
            </button>
          )}
        </div>
      )}
    </div>
  );
}
