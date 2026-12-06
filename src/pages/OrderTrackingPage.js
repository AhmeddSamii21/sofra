import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './OrderTracking.css';
const OrderTrackingPage = () => {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [timelineSteps, setTimelineSteps] = useState([]);
    // Timeline steps configuration
    const stepsConfig = [
        { id: 'received', name: 'استلمنا الطلب', description: 'تم استلام طلبك بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
        { id: 'preparing', name: 'قيد التحضير', description: 'نحن نحضر طلبك بعناية', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
        { id: 'ready', name: 'جاهز', description: 'طلبك جاهز للتسليم', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
        { id: 'delivery', name: 'في الطريق', description: 'السائق في طريقه لك', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
        { id: 'delivered', name: 'اتسلم', description: 'تم التسليم بنجاح', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
    ];
    // Load orders from localStorage
    useEffect(() => {
        const savedOrders = localStorage.getItem('طلباتي');
        if (savedOrders) {
            const parsedOrders = JSON.parse(savedOrders);
            setOrders(parsedOrders);
        }
        else {
            // Show demo order if no saved orders
            const demoOrder = {
                id: 'demo-order-1',
                number: 'SF-1001',
                items: [],
                customerName: 'عميل تجريبي',
                phone: '01123456789',
                address: 'عنوان تجريبي',
                area: 'المعادي',
                deliverySlot: '12:00 - 1:00',
                status: 'قيد التحضير',
                createdAt: new Date().toISOString(),
                total: 0
            };
            setOrders([demoOrder]);
        }
    }, []);
    // Update timeline when selected order changes
    useEffect(() => {
        if (selectedOrder) {
            const steps = stepsConfig.map(step => {
                const stepIndex = stepsConfig.findIndex(s => s.id === step.id);
                const currentStepIndex = stepsConfig.findIndex(s => s.id === getStatusStep(selectedOrder.status));
                return {
                    ...step,
                    completed: stepIndex < currentStepIndex,
                    current: stepIndex === currentStepIndex,
                    time: stepIndex < currentStepIndex ? getDemoTime(step.id) : undefined
                };
            });
            setTimelineSteps(steps);
        }
    }, [selectedOrder]);
    // Determine which step corresponds to the order status
    const getStatusStep = (status) => {
        const statusMap = {
            'استلمنا الطلب': 'received',
            'قيد التحضير': 'preparing',
            'جاهز': 'ready',
            'في الطريق': 'delivery',
            'اتسلم': 'delivered'
        };
        return statusMap[status] || 'preparing';
    };
    // Get demo time for completed steps
    const getDemoTime = (stepId) => {
        const timeMap = {
            'received': '10:30 ص',
            'preparing': '11:00 ص',
            'ready': '12:15 م',
            'delivery': '12:45 م'
        };
        return timeMap[stepId] || '';
    };
    // Handle order selection
    const handleOrderSelect = (order) => {
        setSelectedOrder(order);
    };
    // Handle back to orders list
    const handleBackToOrders = () => {
        setSelectedOrder(null);
    };
    // Format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ar-EG', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };
    // Calculate order total
    const calculateOrderTotal = (order) => {
        return order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };
    return (_jsx("div", { className: "order-tracking-page", children: _jsx("div", { className: "container", children: !selectedOrder ? (_jsxs(_Fragment, { children: [_jsx("h1", { children: "\u0637\u0644\u0628\u0627\u062A\u064A" }), orders.length > 0 ? (_jsx("div", { className: "orders-list", children: orders.map((order) => (_jsxs("div", { className: "order-card", onClick: () => handleOrderSelect(order), children: [_jsxs("div", { className: "order-header", children: [_jsxs("span", { className: "order-number", children: ["\u0637\u0644\u0628 #", order.number] }), _jsx("span", { className: `order-status ${getStatusStep(order.status)}`, children: order.status })] }), _jsxs("div", { className: "order-details", children: [_jsx("p", { className: "order-date", children: formatDate(order.createdAt) }), _jsxs("p", { className: "order-total", children: [calculateOrderTotal(order), " \u062C\u0646\u064A\u0647"] })] })] }, order.id))) })) : (_jsxs("div", { className: "empty-state", children: [_jsx("p", { children: "\u0644\u0645 \u062A\u0642\u0645 \u0628\u0637\u0644\u0628 \u0623\u064A \u0634\u064A\u0621 \u0628\u0639\u062F" }), _jsx("button", { onClick: () => window.location.hash = '#/', className: "home-button", children: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629" })] }))] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "order-header order-detail-header", children: [_jsx("button", { onClick: handleBackToOrders, className: "back-button", children: "\u2190" }), _jsxs("h1", { children: ["\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0637\u0644\u0628 #", selectedOrder.number] })] }), _jsxs("div", { className: "order-info", children: [_jsxs("div", { className: "info-row", children: [_jsx("span", { className: "label", children: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E:" }), _jsx("span", { className: "value", children: formatDate(selectedOrder.createdAt) })] }), _jsxs("div", { className: "info-row", children: [_jsx("span", { className: "label", children: "\u0627\u0644\u062D\u0627\u0644\u0629:" }), _jsx("span", { className: `value ${getStatusStep(selectedOrder.status)}`, children: selectedOrder.status })] }), _jsxs("div", { className: "info-row", children: [_jsx("span", { className: "label", children: "\u0627\u0644\u0645\u0628\u0644\u063A \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A:" }), _jsxs("span", { className: "value", children: [calculateOrderTotal(selectedOrder), " \u062C\u0646\u064A\u0647"] })] })] }), _jsx("div", { className: "timeline", children: _jsx("div", { className: "timeline-steps", children: timelineSteps.map((step) => (_jsxs("div", { className: `timeline-step ${step.completed ? 'completed' : ''} ${step.current ? 'current' : ''}`, children: [_jsx("div", { className: "step-icon", children: _jsx("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: step.icon }) }) }), _jsxs("div", { className: "step-content", children: [_jsx("div", { className: "step-name", children: step.name }), _jsx("div", { className: "step-description", children: step.description }), step.time && (_jsx("div", { className: "step-time", children: step.time }))] })] }, step.id))) }) })] })) }) }));
};
export default OrderTrackingPage;
