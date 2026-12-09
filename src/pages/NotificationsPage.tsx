import { useState, useEffect } from 'react';
import type { Notification } from '../types';
import { 
  getNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead, 
  deleteNotification 
} from '../data/notifications';
import OrderIcon from '../components/icons/OrderIcon';
import OfferIcon from '../components/icons/OfferIcon';
import ChefIcon from '../components/icons/ChefIcon';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'طلبات' | 'عروض' | 'شيفات'>('all');

  useEffect(() => {
    setNotifications(getNotifications());
  }, []);

  const filteredNotifications = notifications.filter(notification => 
    filter === 'all' || notification.type === filter
  );

  // الترتيب حسب غير المقروء أولاً، ثم حسب الوقت
  const sortedNotifications = [...filteredNotifications].sort((a, b) => {
    if (a.read !== b.read) {
      return a.read ? 1 : -1;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleMarkAsRead = (id: string) => {
    markNotificationAsRead(id);
    setNotifications(getNotifications());
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    setNotifications(getNotifications());
  };

  const handleDeleteNotification = (id: string) => {
    deleteNotification(id);
    setNotifications(getNotifications());
  };

  const getNotificationIcon = (type: 'طلبات' | 'عروض' | 'شيفات') => {
    switch (type) {
      case 'طلبات':
        return <OrderIcon className="w-5 h-5" style={{ color: '#ff5722' }} />;
      case 'عروض':
        return <OfferIcon className="w-5 h-5" style={{ color: '#ff7043' }} />;
      case 'شيفات':
        return <ChefIcon className="w-5 h-5" style={{ color: '#ff8a65' }} />;
      default:
        return <OrderIcon className="w-5 h-5" style={{ color: '#ff5722' }} />;
    }
  };

  const getNotificationTypeText = (type: 'طلبات' | 'عروض' | 'شيفات') => {
    switch (type) {
      case 'طلبات':
        return 'طلبات';
      case 'عروض':
        return 'عروض';
      case 'شيفات':
        return 'شيفات';
      default:
        return 'طلبات';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        {/* Header */}
        <div className="notifications-header">
          <h1>الإشعارات</h1>
          {unreadCount > 0 && (
            <button 
              onClick={handleMarkAllAsRead}
              className="mark-all-read-btn"
            >
              تحديد الكل كمقروء
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="notifications-filters">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            الكل
          </button>
          <button
            onClick={() => setFilter('طلبات')}
            className={`filter-btn ${filter === 'طلبات' ? 'active' : ''}`}
          >
            طلبات
          </button>
          <button
            onClick={() => setFilter('عروض')}
            className={`filter-btn ${filter === 'عروض' ? 'active' : ''}`}
          >
            عروض
          </button>
          <button
            onClick={() => setFilter('شيفات')}
            className={`filter-btn ${filter === 'شيفات' ? 'active' : ''}`}
          >
            شيفات
          </button>
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {sortedNotifications.length > 0 ? (
            sortedNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`notification-card ${notification.read ? 'read' : 'unread'}`}
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="notification-icon">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="notification-content">
                  <div className="notification-header">
                    <h3 className="notification-title">{notification.title}</h3>
                    {!notification.read && (
                      <span className="unread-dot"></span>
                    )}
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-meta">
                    <span className="notification-type">{getNotificationTypeText(notification.type)}</span>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                </div>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteNotification(notification.id);
                  }}
                  className="delete-notification-btn"
                >
                  حذف
                </button>
              </div>
            ))
          ) : (
            <div className="empty-notifications">
              <p>لا توجد إشعارات</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;