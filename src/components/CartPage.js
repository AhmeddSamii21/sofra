import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { chefs } from '../data/chefs';
import { chefImageFallback } from '../data/chefImages';
import { calculatePricing } from '../utils/pricing';
const CartPage = ({ items, onUpdateQuantity, onRemove, onCheckout, promoCode, onApplyPromo, onClearPromo, }) => {
    const [promoInput, setPromoInput] = useState('');
    const [promoError, setPromoError] = useState('');
    if (items.length === 0) {
        return (_jsxs("section", { className: "cart-page", children: [_jsx("h2", { className: "cart-title", children: "\u0633\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u0642" }), _jsx("div", { className: "cart-empty", children: "\u0633\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u0642 \u0641\u0627\u0631\u063A\u0629" })] }));
    }
    const subtotal = items.reduce((sum, item) => {
        const chef = chefs.find((c) => c.id === item.chefId);
        const dish = chef?.dishes.find((d) => d.name === item.dishName);
        return sum + (dish?.price ?? 0) * item.quantity;
    }, 0);
    const pricing = calculatePricing(subtotal, promoCode);
    const handleApplyPromo = (e) => {
        e.preventDefault();
        const error = onApplyPromo(promoInput);
        if (error) {
            setPromoError(error);
            return;
        }
        setPromoError('');
        setPromoInput('');
    };
    const handleImageError = (e) => {
        const img = e.currentTarget;
        if (img.dataset.fallbackApplied === 'true')
            return;
        img.dataset.fallbackApplied = 'true';
        img.src = chefImageFallback;
    };
    return (_jsxs("section", { className: "cart-page", children: [_jsx("h2", { className: "cart-title", children: "\u0633\u0644\u0629 \u0627\u0644\u062A\u0633\u0648\u0642" }), _jsxs("form", { className: "promo-box", onSubmit: handleApplyPromo, children: [_jsx("input", { type: "text", className: "promo-input", value: promoInput, onChange: (e) => setPromoInput(e.target.value), placeholder: "\u0623\u062F\u062E\u0644 \u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645", "aria-label": "\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645" }), _jsx("button", { type: "submit", className: "promo-btn", children: "\u062A\u0637\u0628\u064A\u0642" })] }), promoError && _jsx("p", { className: "promo-error", children: promoError }), promoCode && (_jsxs("p", { className: "promo-applied", children: ["\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0643\u0648\u062F ", promoCode, ' ', _jsx("button", { type: "button", className: "promo-clear", onClick: onClearPromo, children: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0643\u0648\u062F" })] })), _jsx("div", { className: "cart-items", children: items.map((item) => {
                    const chef = chefs.find((c) => c.id === item.chefId);
                    const dish = chef?.dishes.find((d) => d.name === item.dishName);
                    const price = dish?.price ?? 0;
                    const lineTotal = price * item.quantity;
                    return (_jsxs("div", { className: "cart-item", children: [_jsx("img", { className: "cart-item-photo", src: dish?.photo ?? chefImageFallback, alt: item.dishName, onError: handleImageError }), _jsxs("div", { className: "cart-item-info", children: [_jsx("p", { className: "cart-item-name", children: item.dishName }), _jsx("p", { className: "cart-item-chef", children: chef?.name ?? '' }), _jsxs("p", { className: "cart-item-price", children: [price, " \u062C\u0646\u064A\u0647"] })] }), _jsxs("div", { className: "cart-item-qty", children: [_jsx("button", { type: "button", className: "qty-btn", onClick: () => onUpdateQuantity(item.chefId, item.dishName, Math.max(1, item.quantity - 1)), "aria-label": "\u062A\u0642\u0644\u064A\u0644", children: _jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: _jsx("path", { d: "M5 12h14" }) }) }), _jsx("span", { className: "qty-value", children: item.quantity }), _jsx("button", { type: "button", className: "qty-btn", onClick: () => onUpdateQuantity(item.chefId, item.dishName, item.quantity + 1), "aria-label": "\u0632\u064A\u0627\u062F\u0629", children: _jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: _jsx("path", { d: "M12 5v14M5 12h14" }) }) })] }), _jsxs("p", { className: "cart-item-line", children: [lineTotal, " \u062C\u0646\u064A\u0647"] }), _jsx("button", { type: "button", className: "cart-item-remove", onClick: () => onRemove(item.chefId, item.dishName), children: "\u0625\u0632\u0627\u0644\u0629" })] }, `${item.chefId}-${item.dishName}`));
                }) }), _jsxs("aside", { className: "cart-summary", children: [_jsxs("p", { className: "cart-subtotal", children: ["\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A: ", pricing.subtotal, " \u062C\u0646\u064A\u0647"] }), pricing.discount > 0 && (_jsxs("p", { className: "cart-discount", children: ["\u062E\u0635\u0645 \u0627\u0644\u0643\u0648\u062F ", promoCode, ": -", pricing.discount, " \u062C\u0646\u064A\u0647"] })), _jsxs("p", { className: "cart-fee", children: ["\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644: ", pricing.deliveryFee, " \u062C\u0646\u064A\u0647"] }), _jsxs("p", { className: "cart-total", children: ["\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: ", pricing.total, " \u062C\u0646\u064A\u0647"] }), _jsx("button", { type: "button", className: "cart-actions", onClick: onCheckout, children: "\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0634\u0631\u0627\u0621" })] })] }));
};
export default CartPage;
