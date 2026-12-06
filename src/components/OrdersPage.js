import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DELIVERY_FEE } from '../utils/pricing';
const OrdersPage = ({ orders }) => {
    const formatOrderDate = (createdAt) => {
        const date = new Date(createdAt);
        if (Number.isNaN(date.getTime()))
            return '';
        return new Intl.DateTimeFormat('ar-EG', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date);
    };
    const getOrderSubtotal = (order) => order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const getOrderTotal = (order) => typeof order.total === 'number' ? order.total : getOrderSubtotal(order) + DELIVERY_FEE;
    return (_jsxs("section", { className: "orders-page", children: [_jsx("h2", { className: "orders-title", children: "\u0637\u0644\u0628\u0627\u062A\u064A" }), orders.length === 0 ? (_jsx("p", { className: "orders-empty", children: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0628\u0639\u062F" })) : (_jsx("div", { className: "orders-list", children: orders.map((order) => (_jsxs("div", { className: "order-card", children: [_jsxs("div", { className: "order-card-header", children: [_jsx("span", { className: "order-number", children: order.number }), _jsx("span", { className: "order-status", children: order.status })] }), _jsx("ul", { className: "order-items", children: order.items.map((item) => (_jsxs("li", { children: [item.dishName, " \u00D7 ", item.quantity, " \u2014 ", item.price, " \u062C\u0646\u064A\u0647"] }, `${item.chefId}-${item.dishName}`))) }), _jsxs("p", { className: "order-date", children: ["\u0627\u0644\u062A\u0627\u0631\u064A\u062E: ", formatOrderDate(order.createdAt)] }), _jsxs("p", { className: "order-address", children: ["\u0627\u0644\u0639\u0646\u0648\u0627\u0646: ", order.address] }), _jsxs("p", { className: "order-total", children: ["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: ", getOrderTotal(order), " \u062C\u0646\u064A\u0647"] })] }, order.id))) }))] }));
};
export default OrdersPage;
