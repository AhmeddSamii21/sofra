import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { HeartIcon } from './icons/index';
const DishModal = ({ chef, dish, onClose, onAddToCart, isFavorite = false, onToggleFavorite, }) => {
    const [quantity, setQuantity] = useState(1);
    const ingredients = dish.ingredients ?? [];
    const total = dish.price * quantity;
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(1, current - 1));
    };
    const increaseQuantity = () => {
        setQuantity((current) => current + 1);
    };
    const handleAddToCart = () => {
        onAddToCart(chef.id, dish.name, quantity);
    };
    return (_jsx("div", { className: "dish-modal-overlay", onClick: handleOverlayClick, children: _jsxs("div", { className: "dish-modal", onClick: (e) => e.stopPropagation(), children: [_jsx("button", { type: "button", className: "dish-modal-close", onClick: onClose, "aria-label": "\u0625\u063A\u0644\u0627\u0642", children: _jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: _jsx("path", { d: "M18 6L6 18M6 6l12 12" }) }) }), _jsxs("div", { className: "dish-modal-content", children: [_jsx("img", { className: "dish-photo", src: dish.photo, alt: dish.name }), _jsxs("div", { className: "dish-info", children: [_jsx("h3", { className: "dish-name", children: dish.name }), _jsxs("p", { className: "dish-price", children: [dish.price, " \u062C\u0646\u064A\u0647"] }), _jsx("p", { className: "dish-desc", children: dish.description }), _jsx("ul", { className: "dish-ingredients", children: ingredients.map((ingredient) => (_jsx("li", { children: ingredient }, ingredient))) }), _jsxs("div", { className: "dish-qty", children: [_jsx("button", { type: "button", className: "dish-qty-btn", onClick: decreaseQuantity, "aria-label": "\u062A\u0642\u0644\u064A\u0644", children: _jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: _jsx("path", { d: "M5 12h14" }) }) }), _jsx("span", { className: "dish-qty-value", children: quantity }), _jsx("button", { type: "button", className: "dish-qty-btn", onClick: increaseQuantity, "aria-label": "\u0632\u064A\u0627\u062F\u0629", children: _jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: _jsx("path", { d: "M12 5v14M5 12h14" }) }) })] }), _jsxs("p", { className: "dish-total", children: [total, " \u062C\u0646\u064A\u0647"] }), onToggleFavorite && (_jsxs("button", { type: "button", className: `dish-favorite-btn ${isFavorite ? 'active' : ''}`, onClick: () => onToggleFavorite(chef.id, dish.name), children: [_jsx(HeartIcon, { filled: isFavorite }), _jsx("span", { children: isFavorite ? 'إزالته من المفضلة' : 'إضافته للمفضلة' })] })), _jsx("button", { type: "button", className: "dish-actions", onClick: handleAddToCart, children: "\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629" })] })] })] }) }));
};
export default DishModal;
