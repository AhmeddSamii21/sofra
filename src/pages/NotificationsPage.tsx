import { useState, useEffect } from 'react';
import type { Notification, Order } from '../types';
import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from '../data/notifications';
import OrderIcon from '../components/icons/OrderIcon';
import OfferIcon from '../components/icons/OfferIcon';
import ChefIcon from '../components/icons/ChefIcon';
import { chefs } from '../data/chefs';

const loadRealOrders = (): Order[] => {
  try {
    const saved = localStorage.getItem('طلباتي');
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
};

// كل طلب يظهر مرة واحدة فقط: نستبعد التكرار بالمعرّف وبالرقم معاً (نحتفظ بالأول)
const uniqueOrders = (orders: Order[]): Order[] => {
  const seenIds = new Set<string>();
  const seenNumbers = new Set<string>();
  return orders.filter((order) => {
    if (!order) return false;
    if (order.id && seenIds.has(order.id)) return false;
    if (order.number && seenNumbers.has(order.number)) return false;
    if (order.id) seenIds.add(order.id);
    if (order.number) seenNumbers.add(order.number);
    return true;
  });
};

const getStatusMessage = (status: string): string => {
  if (status === 'في الطريق') return 'طلبك في الطريق إليك الآن';
  if (status === 'جاهز') return 'طلبك جاهز للاستلام';
  if (status === 'تم الاستلام' || status === 'اتسلم') return 'تم استلام طلبك بنجاح';
  return 'طلبك قيد التحضير';
};

// أسماء الشيفات الحقيقية من بيانات الشيفات المشتركة حسب معرّف الشيف في الطلب
const getOrderChefNames = (order: Order): string => {
  const items = Array.isArray(order.items) ? order.items : [];
  const names: string[] = [];
  items.forEach((item) => {
    const chef = chefs.find((entry) => entry.id === item?.chefId);
    if (chef && !names.includes(chef.name)) {
      names.push(chef.name);
    }
  });
  return names.join(' و ');
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'طلبات' | 'عروض' | 'شيفات'>('all');

  useEffect(() => {
    // إشعارات الطلبات تُبنى حصرياً من الطلبات الحقيقية، لا تُدمج مع المحفوظ
    const realOrders = uniqueOrders(loadRealOrders());
    const source = getNotifications().filter((notification) => notification.type !== 'طلبات');

    const orderNotifications: Notification[] = realOrders.map((order) => {
      const chefNames = getOrderChefNames(order);
      const fromPart = chefNames ? ` من ${chefNames}` : '';
      return {
        id: `order-${order.id}`,
        title: `طلبك ${order.number}`,
        message: `${fromPart ? `${fromPart.trim()} — ` : ''}${getStatusMessage(order.status)}`,
        type: 'طلبات',
        time: new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date(order.createdAt)),
        read: order.status === 'تم الاستلام' || order.status === 'اتسلم',
        createdAt: order.createdAt,
      };
    });

    const merged = [...orderNotifications, ...source].filter(
      (notification, index, list) => list.findIndex((item) => item.id === notification.id) === index,
    );
    setNotifications(merged);
  }, []);

  const filteredNotifications = notifications.filter(
    (notification) => filter === 'all' || notification.type === filter,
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
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    setNotifications((current) => current.map((notification) => ({ ...notification, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    deleteNotification(id);
    setNotifications((current) => current.filter((notification) => notification.id !== id));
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

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        <div className="notifications-header">
          <h1>الإشعارات</h1>
          {unreadCount > 0 && (
            <button onClick={handleMarkAllAsRead} className="mark-all-read-btn">
              تحديد الكل كمقروء
            </button>
          )}
        </div>

        <div className="notifications-filters">
          <button onClick={() => setFilter('all')} className={`filter-btn ${filter === 'all' ? 'active' : ''}`}>
            الكل
          </button>
          <button onClick={() => setFilter('طلبات')} className={`filter-btn ${filter === 'طلبات' ? 'active' : ''}`}>
            طلبات
          </button>
          <button onClick={() => setFilter('عروض')} className={`filter-btn ${filter === 'عروض' ? 'active' : ''}`}>
            عروض
          </button>
          <button onClick={() => setFilter('شيفات')} className={`filter-btn ${filter === 'شيفات' ? 'active' : ''}`}>
            شيفات
          </button>
        </div>

        <div className="notifications-list sf-stagger">
          {sortedNotifications.length > 0 ? (
            sortedNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-card ${notification.read ? 'read' : 'unread'}`}
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="notification-icon">{getNotificationIcon(notification.type)}</div>

                <div className="notification-content">
                  <div className="notification-header">
                    <h3 className="notification-title">{notification.title}</h3>
                    {!notification.read && <span className="unread-dot"></span>}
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
