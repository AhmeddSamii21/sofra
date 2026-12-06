import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification } from '../data/notifications';
import OrderIcon from '../components/icons/OrderIcon';
import OfferIcon from '../components/icons/OfferIcon';
import ChefIcon from '../components/icons/ChefIcon';
const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState('all');
    useEffect(() => {
        setNotifications(getNotifications());
    }, []);
    const filteredNotifications = notifications.filter(notification => filter === 'all' || notification.type === filter);
    // Sort by unread first, then by time
    const sortedNotifications = [...filteredNotifications].sort((a, b) => {
        if (a.read !== b.read) {
            return a.read ? 1 : -1;
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    const handleMarkAsRead = (id) => {
        markNotificationAsRead(id);
        setNotifications(getNotifications());
    };
    const handleMarkAllAsRead = () => {
        markAllNotificationsAsRead();
        setNotifications(getNotifications());
    };
    const handleDeleteNotification = (id) => {
        deleteNotification(id);
        setNotifications(getNotifications());
    };
    const getNotificationIcon = (type) => {
        switch (type) {
            case 'orders':
                return _jsx(OrderIcon, { className: "w-5 h-5", style: { color: '#ff6b35' } });
            case 'offers':
                return _jsx(OfferIcon, { className: "w-5 h-5", style: { color: '#f7931e' } });
            case 'chefs':
                return _jsx(ChefIcon, { className: "w-5 h-5", style: { color: '#4caf50' } });
            default:
                return _jsx(OrderIcon, { className: "w-5 h-5", style: { color: '#ff6b35' } });
        }
    };
    const getNotificationTypeText = (type) => {
        switch (type) {
            case 'orders':
                return 'طلبات';
            case 'offers':
                return 'عروض';
            case 'chefs':
                return 'شيفات';
            default:
                return 'طلبات';
        }
    };
    const unreadCount = notifications.filter(n => !n.read).length;
    return (_jsx("div", { className: "notifications-page", children: _jsxs("div", { className: "notifications-container", children: [_jsxs("div", { className: "notifications-header", children: [_jsx("h1", { children: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" }), unreadCount > 0 && (_jsx("button", { onClick: handleMarkAllAsRead, className: "mark-all-read-btn", children: "\u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0643\u0644 \u0643\u0645\u0642\u0631\u0648\u0621" }))] }), _jsxs("div", { className: "notifications-filters", children: [_jsx("button", { onClick: () => setFilter('all'), className: `filter-btn ${filter === 'all' ? 'active' : ''}`, children: "\u0627\u0644\u0643\u0644" }), _jsx("button", { onClick: () => setFilter('orders'), className: `filter-btn ${filter === 'orders' ? 'active' : ''}`, children: "\u0637\u0644\u0628\u0627\u062A" }), _jsx("button", { onClick: () => setFilter('offers'), className: `filter-btn ${filter === 'offers' ? 'active' : ''}`, children: "\u0639\u0631\u0648\u0636" }), _jsx("button", { onClick: () => setFilter('chefs'), className: `filter-btn ${filter === 'chefs' ? 'active' : ''}`, children: "\u0634\u064A\u0641\u0627\u062A" })] }), _jsx("div", { className: "notifications-list", children: sortedNotifications.length > 0 ? (sortedNotifications.map((notification) => (_jsxs("div", { className: `notification-card ${notification.read ? 'read' : 'unread'}`, onClick: () => handleMarkAsRead(notification.id), children: [_jsx("div", { className: "notification-icon", children: getNotificationIcon(notification.type) }), _jsxs("div", { className: "notification-content", children: [_jsxs("div", { className: "notification-header", children: [_jsx("h3", { className: "notification-title", children: notification.title }), !notification.read && (_jsx("span", { className: "unread-dot" }))] }), _jsx("p", { className: "notification-message", children: notification.message }), _jsxs("div", { className: "notification-meta", children: [_jsx("span", { className: "notification-type", children: getNotificationTypeText(notification.type) }), _jsx("span", { className: "notification-time", children: notification.time })] })] }), _jsx("button", { onClick: (e) => {
                                    e.stopPropagation();
                                    handleDeleteNotification(notification.id);
                                }, className: "delete-notification-btn", children: "\u062D\u0630\u0641" })] }, notification.id)))) : (_jsx("div", { className: "empty-notifications", children: _jsx("p", { children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u0634\u0639\u0627\u0631\u0627\u062A" }) })) })] }) }));
};
export default NotificationsPage;
