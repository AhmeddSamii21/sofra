import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './ChefDashboard.css';
const ChefDashboardPage = () => {
    // Demo chef data
    const chefName = 'أمينة المشويات';
    const chefDishes = [
        { id: '1', name: 'مشويات اللحم', price: 120, available: true },
        { id: '2', name: 'مشويات الدجاج', price: 80, available: true },
        { id: '3', name: 'مشويات السمك', price: 100, available: false },
        { id: '4', name: 'مشويات الخضروات', price: 60, available: true },
        { id: '5', name: 'مشويات المشاوي المختلطة', price: 150, available: true },
    ];
    // Demo orders data
    const initialOrders = [
        { id: '1', number: 'ORD-001', customerName: 'أحمد محمد', dishes: ['مشويات اللحم', 'مشويات الخضروات'], total: 180, status: 'قيد التحضير' },
        { id: '2', number: 'ORD-002', customerName: 'فاطمة علي', dishes: ['مشويات الدجاج'], total: 80, status: 'جاهز' },
        { id: '3', number: 'ORD-003', customerName: 'محمد سعيد', dishes: ['مشويات السمك', 'مشويات المشاوي المختلطة'], total: 250, status: 'قيد التحضير' },
        { id: '4', number: 'ORD-004', customerName: 'سارة أحمد', dishes: ['مشويات اللحم', 'مشويات الدجاج', 'مشويات الخضروات'], total: 260, status: 'اتسلم' },
    ];
    // Demo reviews data
    const reviews = [
        { id: '1', name: 'أحمد محمد', rating: 5, comment: 'أطيب مشاوي أكلتها في حياتي، أمينة أميرة المطبخ!', date: '2024-01-15' },
        { id: '2', name: 'فاطمة علي', rating: 4, comment: 'الطعم رائع والجودة ممتازة، سأعود مجدداً', date: '2024-01-14' },
        { id: '3', name: 'محمد سعيد', rating: 5, comment: 'توصيل سريع والطعم لا يوصف، شكراً أمينة', date: '2024-01-13' },
    ];
    // State management
    const [orders, setOrders] = useState(initialOrders);
    const [dishes, setDishes] = useState(chefDishes);
    const [stats] = useState({
        ordersToday: 12,
        revenueToday: 2450,
        averageRating: 4.9,
        dishesCount: 5
    });
    // Load data from localStorage on component mount
    useEffect(() => {
        const savedOrders = localStorage.getItem('طلبات_الشيف');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
        const savedDishes = localStorage.getItem('أطباق_الشيف');
        if (savedDishes) {
            setDishes(JSON.parse(savedDishes));
        }
    }, []);
    // Save orders to localStorage when they change
    const saveOrders = (updatedOrders) => {
        setOrders(updatedOrders);
        localStorage.setItem('طلبات_الشيف', JSON.stringify(updatedOrders));
    };
    // Save dishes to localStorage when they change
    const saveDishes = (updatedDishes) => {
        setDishes(updatedDishes);
        localStorage.setItem('أطباق_الشيف', JSON.stringify(updatedDishes));
    };
    // Update order status
    const updateOrderStatus = (orderId, newStatus) => {
        const updatedOrders = orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order);
        saveOrders(updatedOrders);
    };
    // Toggle dish availability
    const toggleDishAvailability = (dishId) => {
        const updatedDishes = dishes.map(dish => dish.id === dishId ? { ...dish, available: !dish.available } : dish);
        saveDishes(updatedDishes);
    };
    // Calculate available dishes count
    const availableDishesCount = dishes.filter(dish => dish.available).length;
    return (_jsx("div", { className: "chef-dashboard", children: _jsxs("div", { className: "dashboard-container", children: [_jsxs("div", { className: "chef-header", children: [_jsx("h1", { children: chefName }), _jsxs("div", { className: "chef-stats", children: [_jsxs("div", { className: "stat-item", children: [_jsx("span", { className: "stat-value", children: stats.ordersToday }), _jsx("span", { className: "stat-label", children: "\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u064A\u0648\u0645" })] }), _jsxs("div", { className: "stat-item", children: [_jsxs("span", { className: "stat-value", children: [stats.revenueToday, " \u062C\u0646\u064A\u0647"] }), _jsx("span", { className: "stat-label", children: "\u0625\u064A\u0631\u0627\u062F \u0627\u0644\u064A\u0648\u0645" })] }), _jsxs("div", { className: "stat-item", children: [_jsx("span", { className: "stat-value", children: stats.averageRating }), _jsx("span", { className: "stat-label", children: "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0642\u064A\u064A\u0645" })] }), _jsxs("div", { className: "stat-item", children: [_jsxs("span", { className: "stat-value", children: [availableDishesCount, "/", stats.dishesCount] }), _jsx("span", { className: "stat-label", children: "\u0639\u062F\u062F \u0627\u0644\u0623\u0637\u0628\u0627\u0642" })] })] })] }), _jsxs("section", { className: "orders-section", children: [_jsx("h2", { children: "\u0627\u0644\u0637\u0644\u0628\u0627\u062A" }), _jsx("div", { className: "orders-list", children: orders.map((order) => (_jsxs("div", { className: "order-card", children: [_jsxs("div", { className: "order-header", children: [_jsxs("div", { className: "order-info", children: [_jsxs("span", { className: "order-number", children: ["\u0637\u0644\u0628 #", order.number] }), _jsx("span", { className: "order-customer", children: order.customerName })] }), _jsx("div", { className: "order-dishes", children: order.dishes.map((dish, index) => (_jsx("span", { className: "dish-name", children: dish }, index))) })] }), _jsxs("div", { className: "order-footer", children: [_jsxs("div", { className: "order-total", children: [_jsx("span", { className: "total-label", children: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639:" }), _jsxs("span", { className: "total-value", children: [order.total, " \u062C\u0646\u064A\u0647"] })] }), _jsxs("div", { className: "order-actions", children: [_jsx("button", { onClick: () => updateOrderStatus(order.id, 'قيد التحضير'), className: `status-btn ${order.status === 'قيد التحضير' ? 'active' : ''}`, children: "\u0642\u064A\u062F \u0627\u0644\u062A\u062D\u0636\u064A\u0631" }), _jsx("button", { onClick: () => updateOrderStatus(order.id, 'جاهز'), className: `status-btn ${order.status === 'جاهز' ? 'active' : ''}`, children: "\u062C\u0627\u0647\u0632" }), _jsx("button", { onClick: () => updateOrderStatus(order.id, 'اتسلم'), className: `status-btn ${order.status === 'اتسلم' ? 'active' : ''}`, children: "\u0627\u062A\u0633\u0644\u0645" })] })] })] }, order.id))) })] }), _jsxs("section", { className: "dishes-section", children: [_jsx("h2", { children: "\u0627\u0644\u0623\u0637\u0628\u0627\u0642" }), _jsx("div", { className: "dishes-list", children: dishes.map((dish) => (_jsxs("div", { className: "dish-card", children: [_jsxs("div", { className: "dish-info", children: [_jsx("h3", { className: "dish-name", children: dish.name }), _jsxs("div", { className: "dish-price", children: [dish.price, " \u062C\u0646\u064A\u0647"] })] }), _jsx("button", { onClick: () => toggleDishAvailability(dish.id), className: `availability-btn ${dish.available ? 'available' : 'unavailable'}`, children: dish.available ? 'متاح' : 'غير متاح' })] }, dish.id))) })] }), _jsxs("section", { className: "reviews-section", children: [_jsx("h2", { children: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A" }), _jsxs("div", { className: "reviews-summary", children: [_jsxs("div", { className: "rating-display", children: [_jsx("span", { className: "rating-value", children: stats.averageRating }), _jsx("div", { className: "rating-stars", children: [...Array(5)].map((_, i) => (_jsx("svg", { className: "star", viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("path", { d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" }) }, i))) })] }), _jsx("div", { className: "reviews-count", children: _jsxs("span", { children: [reviews.length, " \u062A\u0642\u064A\u064A\u0645"] }) })] }), _jsx("div", { className: "reviews-list", children: reviews.map((review) => (_jsxs("div", { className: "review-card", children: [_jsxs("div", { className: "review-header", children: [_jsx("div", { className: "reviewer-name", children: review.name }), _jsx("div", { className: "review-rating", children: [...Array(5)].map((_, i) => (_jsx("svg", { className: `star ${i < review.rating ? 'filled' : ''}`, viewBox: "0 0 24 24", fill: "currentColor", children: _jsx("path", { d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" }) }, i))) })] }), _jsx("div", { className: "review-comment", children: review.comment }), _jsx("div", { className: "review-date", children: review.date })] }, review.id))) })] })] }) }));
};
export default ChefDashboardPage;
