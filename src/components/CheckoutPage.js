import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { chefs } from '../data/chefs';
import { calculatePricing } from '../utils/pricing';
const PHONE_REGEX = /^01\d{9}$/;
const CheckoutPage = ({ items, nextOrderNumber, onPlaceOrder, onBack, promoCode, }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [area, setArea] = useState('');
    const [deliveryDay, setDeliveryDay] = useState('اليوم');
    const [deliveryTime, setDeliveryTime] = useState('12:00');
    const [error, setError] = useState('');
    const [placedOrder, setPlacedOrder] = useState(null);
    const deliverySlot = `${deliveryDay} - ${deliveryTime}`;
    const subtotal = items.reduce((sum, item) => {
        const chef = chefs.find((c) => c.id === item.chefId);
        const dish = chef?.dishes.find((d) => d.name === item.dishName);
        return sum + (dish?.price ?? 0) * item.quantity;
    }, 0);
    const pricing = calculatePricing(subtotal, promoCode);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!PHONE_REGEX.test(phone)) {
            setError('رقم الهاتف غير صحيح');
            return;
        }
        const order = {
            id: `order-${Date.now()}`,
            number: `SF-${nextOrderNumber}`,
            items: items.map((item) => {
                const chef = chefs.find((c) => c.id === item.chefId);
                const dish = chef?.dishes.find((d) => d.name === item.dishName);
                const orderItem = {
                    chefId: item.chefId,
                    dishName: item.dishName,
                    price: dish?.price ?? 0,
                    quantity: item.quantity,
                };
                return orderItem;
            }),
            customerName: name,
            phone,
            address,
            area,
            deliverySlot,
            status: 'قيد التحضير',
            createdAt: new Date().toISOString(),
            total: pricing.total,
            discount: pricing.discount,
        };
        onPlaceOrder(order);
        setPlacedOrder(order);
    };
    if (placedOrder) {
        return (_jsx("section", { className: "checkout-page", children: _jsxs("div", { className: "order-confirm", children: [_jsx("h2", { children: "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0637\u0644\u0628\u0643" }), _jsxs("p", { children: ["\u0631\u0642\u0645 \u0637\u0644\u0628\u0643 \u0647\u0648 ", placedOrder.number] })] }) }));
    }
    return (_jsxs("section", { className: "checkout-page", children: [_jsx("h2", { className: "checkout-title", children: "\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0634\u0631\u0627\u0621" }), _jsxs("aside", { className: "cart-summary checkout-summary", children: [_jsx("h3", { className: "checkout-summary-title", children: "\u0645\u0644\u062E\u0635 \u0627\u0644\u0637\u0644\u0628" }), _jsx("ul", { className: "checkout-summary-items", children: items.map((item) => {
                            const chef = chefs.find((c) => c.id === item.chefId);
                            const dish = chef?.dishes.find((d) => d.name === item.dishName);
                            const lineTotal = (dish?.price ?? 0) * item.quantity;
                            return (_jsxs("li", { className: "checkout-summary-item", children: [_jsxs("span", { className: "checkout-summary-name", children: [item.dishName, " \u00D7 ", item.quantity] }), _jsxs("span", { className: "checkout-summary-price", children: [lineTotal, " \u062C\u0646\u064A\u0647"] })] }, `${item.chefId}-${item.dishName}`));
                        }) }), _jsxs("p", { className: "cart-subtotal", children: ["\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A: ", pricing.subtotal, " \u062C\u0646\u064A\u0647"] }), pricing.discount > 0 && (_jsxs("p", { className: "cart-discount", children: ["\u062E\u0635\u0645 \u0627\u0644\u0643\u0648\u062F ", promoCode, ": -", pricing.discount, " \u062C\u0646\u064A\u0647"] })), _jsxs("p", { className: "cart-fee", children: ["\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644: ", pricing.deliveryFee, " \u062C\u0646\u064A\u0647"] }), _jsxs("p", { className: "cart-total", children: ["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: ", pricing.total, " \u062C\u0646\u064A\u0647"] })] }), _jsxs("form", { className: "checkout-form", onSubmit: handleSubmit, children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "customerName", children: "\u0627\u0644\u0627\u0633\u0645" }), _jsx("input", { id: "customerName", className: "form-input", value: name, onChange: (e) => setName(e.target.value) })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "customerPhone", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { id: "customerPhone", className: "form-input", type: "tel", value: phone, onChange: (e) => {
                                    setPhone(e.target.value);
                                    setError('');
                                } }), error && _jsx("p", { className: "form-error", children: error })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "customerAddress", children: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646" }), _jsx("input", { id: "customerAddress", className: "form-input", value: address, onChange: (e) => setAddress(e.target.value) })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "customerArea", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsx("input", { id: "customerArea", className: "form-input", value: area, onChange: (e) => setArea(e.target.value) })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "deliveryDay", children: "\u064A\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644" }), _jsxs("select", { id: "deliveryDay", className: "form-input", value: deliveryDay, onChange: (e) => setDeliveryDay(e.target.value), children: [_jsx("option", { value: "\u0627\u0644\u064A\u0648\u0645", children: "\u0627\u0644\u064A\u0648\u0645" }), _jsx("option", { value: "\u0628\u0643\u0631\u0629", children: "\u0628\u0643\u0631\u0629" })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "deliveryTime", children: "\u0648\u0642\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644" }), _jsx("input", { id: "deliveryTime", className: "form-input", type: "time", value: deliveryTime, onChange: (e) => setDeliveryTime(e.target.value) })] }), _jsx("button", { type: "submit", className: "cart-actions", children: "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628" })] }), _jsx("button", { type: "button", className: "checkout-back", onClick: onBack, children: "\u0631\u062C\u0648\u0639" })] }));
};
export default CheckoutPage;
