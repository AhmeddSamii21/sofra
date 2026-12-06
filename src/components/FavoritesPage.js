import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { chefs, getChefAverageRating } from '../data/chefs';
import { chefImages, chefImageFallback } from '../data/chefImages';
import { HeartIcon } from './icons/index';
import RatingStars from './RatingStars';
const FavoritesPage = ({ favorites, onRemoveChef, onRemoveDish, onChefClick, }) => {
    const handleImageError = (e) => {
        const img = e.currentTarget;
        if (img.dataset.fallbackApplied === 'true')
            return;
        img.dataset.fallbackApplied = 'true';
        img.src = chefImageFallback;
    };
    const favoriteChefs = favorites.chefIds
        .map((id) => chefs.find((chef) => chef.id === id))
        .filter((chef) => Boolean(chef));
    const favoriteDishes = favorites.dishes
        .map((favorite) => {
        const chef = chefs.find((candidate) => candidate.id === favorite.chefId);
        const dish = chef?.dishes.find((candidate) => candidate.name === favorite.dishName);
        return chef && dish ? { chef, dish } : null;
    })
        .filter((entry) => Boolean(entry));
    const isEmpty = favoriteChefs.length === 0 && favoriteDishes.length === 0;
    return (_jsxs("section", { className: "favorites-page", children: [_jsx("h1", { className: "favorites-title", children: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629" }), isEmpty ? (_jsx("p", { className: "favorites-empty", children: "\u0644\u0645 \u0646\u062C\u062F \u0634\u064A\u0626\u0627\u064B \u0641\u064A \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0628\u0639\u062F" })) : (_jsxs(_Fragment, { children: [favoriteChefs.length > 0 && (_jsxs("div", { className: "favorites-section", children: [_jsx("h2", { className: "favorites-section-title", children: "\u0627\u0644\u0634\u064A\u0641\u0627\u062A \u0627\u0644\u0645\u0641\u0636\u0644\u0629" }), _jsx("div", { className: "favorites-list", children: favoriteChefs.map((chef) => (_jsxs("div", { className: "favorite-item", style: { cursor: onChefClick ? 'pointer' : 'default' }, onClick: () => onChefClick?.(chef.id), children: [_jsx("img", { className: "favorite-item-photo", src: chefImages[chef.id] ?? chefImageFallback, alt: chef.name, loading: "lazy", onError: handleImageError }), _jsxs("div", { className: "favorite-item-info", children: [_jsx("p", { className: "favorite-item-name", children: chef.name }), _jsx("p", { className: "favorite-item-meta", children: chef.area }), _jsx("div", { className: "favorite-item-rating", children: _jsx(RatingStars, { rating: getChefAverageRating(chef) }) })] }), _jsxs("button", { type: "button", className: "favorite-remove", onClick: (event) => {
                                                event.stopPropagation();
                                                onRemoveChef(chef.id);
                                            }, children: [_jsx(HeartIcon, { filled: true }), "\u0625\u0632\u0627\u0644\u0629"] })] }, `chef-${chef.id}`))) })] })), favoriteDishes.length > 0 && (_jsxs("div", { className: "favorites-section", children: [_jsx("h2", { className: "favorites-section-title", children: "\u0627\u0644\u0623\u0637\u0628\u0627\u0642 \u0627\u0644\u0645\u0641\u0636\u0644\u0629" }), _jsx("div", { className: "favorites-list", children: favoriteDishes.map(({ chef, dish }) => (_jsxs("div", { className: "favorite-item", children: [_jsx("img", { className: "favorite-item-photo", src: dish.photo, alt: dish.name, loading: "lazy", onError: handleImageError }), _jsxs("div", { className: "favorite-item-info", children: [_jsx("p", { className: "favorite-item-name", children: dish.name }), _jsx("p", { className: "favorite-item-meta", children: chef.name }), _jsxs("p", { className: "favorite-item-dish", children: [dish.price, " \u062C\u0646\u064A\u0647"] })] }), _jsxs("button", { type: "button", className: "favorite-remove", onClick: () => onRemoveDish(chef.id, dish.name), children: [_jsx(HeartIcon, { filled: true }), "\u0625\u0632\u0627\u0644\u0629"] })] }, `dish-${chef.id}-${dish.name}`))) })] }))] }))] }));
};
export default FavoritesPage;
