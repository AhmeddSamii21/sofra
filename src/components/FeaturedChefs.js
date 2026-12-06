import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getChefAverageRating } from '../data/chefs';
import { chefImages, chefImageFallback } from '../data/chefImages';
import { ClockIcon, HeartIcon, PinIcon, StarIcon } from './icons/index';
import RatingStars from './RatingStars';
const FeaturedChefs = ({ chefs: chefList, favorites, onChefClick, onToggleFavoriteChef, }) => {
    const handleImageError = (e) => {
        const img = e.currentTarget;
        if (img.dataset.fallbackApplied === 'true')
            return;
        img.dataset.fallbackApplied = 'true';
        img.src = chefImageFallback;
    };
    const isFavoriteChef = (chefId) => favorites.chefIds.includes(chefId);
    const handleFavoriteClick = (event, chefId) => {
        event.stopPropagation();
        onToggleFavoriteChef?.(chefId);
    };
    return (_jsx("section", { className: "featured-chefs", id: "chefs", children: _jsxs("div", { className: "featured-container", children: [_jsx("h2", { children: "\u0623\u0634\u0647\u0631 \u0627\u0644\u0634\u064A\u0641\u0627\u062A" }), _jsx("div", { className: "chefs-grid", children: chefList.map((chef) => {
                        const isFavorite = isFavoriteChef(chef.id);
                        return (_jsxs("div", { className: "chef-card", style: { cursor: 'pointer' }, onClick: () => onChefClick?.(chef.id), children: [_jsx("button", { type: "button", className: `favorite-heart ${isFavorite ? 'active' : ''}`, onClick: (event) => handleFavoriteClick(event, chef.id), "aria-label": isFavorite ? 'إزالة الشيف من المفضلة' : 'إضافة الشيف للمفضلة', children: _jsx(HeartIcon, { filled: isFavorite }) }), _jsx("img", { className: "chef-image", src: chefImages[chef.id] ?? chefImageFallback, alt: chef.name, loading: "lazy", onError: handleImageError }), _jsxs("div", { className: "chef-info", children: [_jsx("h3", { className: "chef-name", children: chef.name }), _jsxs("p", { className: "chef-area", style: { display: 'flex', alignItems: 'center', gap: '6px' }, children: [_jsx(PinIcon, { style: { width: 16, height: 16, flexShrink: 0 } }), _jsx("span", { children: chef.area })] }), _jsx("div", { className: "chef-rating", style: { margin: '8px 0' }, children: _jsx(RatingStars, { rating: getChefAverageRating(chef) }) }), _jsxs("p", { className: "chef-delivery", style: { display: 'flex', alignItems: 'center', gap: '6px' }, children: [_jsx(ClockIcon, { style: { width: 16, height: 16, flexShrink: 0 } }), _jsx("span", { children: chef.deliveryTime })] }), _jsxs("p", { className: "chef-price", children: ["\u0645\u0646 ", chef.startingPrice, " \u062C\u0646\u064A\u0647"] }), _jsxs("p", { className: "chef-signature", style: { display: 'flex', alignItems: 'center', gap: '6px' }, children: [_jsx(StarIcon, { filled: true, style: { width: 16, height: 16, flexShrink: 0, color: '#f59e0b' } }), _jsxs("span", { children: ["\u0637\u0628\u0642 \u0645\u0645\u064A\u0632: ", chef.signatureDish] })] })] })] }, chef.id));
                    }) })] }) }));
};
export default FeaturedChefs;
