import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { getChefAverageRating, getChefReviews, } from '../data/chefs';
import { chefImages, chefImageFallback } from '../data/chefImages';
import { HeartIcon, StarIcon } from './icons/index';
import RatingStars from './RatingStars';
import DishModal from './DishModal';
const ChefPage = ({ chef, onAddToCart, favorites, onToggleFavoriteDish, onAddUserReview, }) => {
    const [selectedDish, setSelectedDish] = useState(null);
    const [reviewAuthor, setReviewAuthor] = useState('');
    const [reviewRating, setReviewRating] = useState(0);
    const [reviewComment, setReviewComment] = useState('');
    const [reviewError, setReviewError] = useState('');
    const reviews = getChefReviews(chef);
    const averageRating = getChefAverageRating(chef);
    const isFavoriteDish = (dishName) => favorites.dishes.some((dish) => dish.chefId === chef.id && dish.dishName === dishName);
    const handleImageError = (e) => {
        const img = e.currentTarget;
        if (img.dataset.fallbackApplied === 'true')
            return;
        img.dataset.fallbackApplied = 'true';
        img.src = chefImageFallback;
    };
    const handleDishClick = (dish) => {
        setSelectedDish(dish);
    };
    const handleDishFavoriteClick = (event, dishName) => {
        event.stopPropagation();
        onToggleFavoriteDish?.(chef.id, dishName);
    };
    const resetReviewForm = () => {
        setReviewAuthor('');
        setReviewRating(0);
        setReviewComment('');
        setReviewError('');
    };
    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (reviewAuthor.trim().length < 2) {
            setReviewError('الرجاء إدخال اسم صحيح');
            return;
        }
        if (reviewRating < 1) {
            setReviewError('يرجى اختيار تقييم من 1 إلى 5');
            return;
        }
        if (reviewComment.trim().length < 2) {
            setReviewError('الرجاء كتابة تعليق');
            return;
        }
        onAddUserReview?.(chef.id, reviewAuthor.trim(), reviewRating, reviewComment.trim());
        resetReviewForm();
    };
    const renderReviewStarsInput = () => (_jsx("div", { className: "star-input", role: "radiogroup", "aria-label": "\u0627\u0644\u062A\u0642\u064A\u064A\u0645", children: [1, 2, 3, 4, 5].map((star) => (_jsx("button", { type: "button", className: `star-input-btn ${reviewRating >= star ? 'active' : ''}`, onClick: () => setReviewRating(star), "aria-label": `تقييم ${star}`, children: _jsx(StarIcon, { filled: reviewRating >= star }) }, star))) }));
    const renderReviewDate = (createdAt) => {
        const date = new Date(createdAt);
        if (Number.isNaN(date.getTime()))
            return '';
        return new Intl.DateTimeFormat('ar-EG', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date);
    };
    return (_jsxs("section", { className: "chef-page", children: [_jsxs("div", { className: "chef-hero", children: [_jsx("img", { className: "chef-avatar", src: chefImages[chef.id] ?? chefImageFallback, alt: chef.name, loading: "lazy", onError: handleImageError }), _jsxs("div", { className: "chef-info", children: [_jsx("h1", { className: "chef-name", children: chef.name }), _jsxs("div", { className: "chef-meta", children: [_jsx("span", { children: chef.area }), _jsxs("span", { children: ["\u0627\u0644\u062A\u0642\u064A\u064A\u0645 ", averageRating.toFixed(1)] }), _jsx("span", { children: chef.deliveryTime }), _jsxs("span", { children: ["\u0627\u0628\u062A\u062F\u0623 \u0645\u0646 ", chef.startingPrice, " \u062C\u0646\u064A\u0647"] })] }), _jsxs("p", { className: "chef-signature", children: ["\u0623\u0634\u0647\u0631 \u0623\u0637\u0628\u0627\u0642\u0647: ", chef.signatureDish] }), _jsx("p", { className: "chef-bio", children: chef.bio })] })] }), _jsxs("div", { className: "chef-dishes", children: [_jsx("h2", { children: "\u0627\u0644\u0623\u0637\u0628\u0627\u0642" }), chef.dishes.map((dish) => {
                        const favorite = isFavoriteDish(dish.name);
                        return (_jsxs("div", { className: "chef-dish-card", onClick: () => handleDishClick(dish), children: [_jsx("button", { type: "button", className: `favorite-heart small dish-favorite-heart ${favorite ? 'active' : ''}`, onClick: (event) => handleDishFavoriteClick(event, dish.name), "aria-label": favorite ? 'إزالة الطبق من المفضلة' : 'إضافة الطبق للمفضلة', children: _jsx(HeartIcon, { filled: favorite }) }), _jsx("img", { className: "dish-photo", src: dish.photo, alt: dish.name, onError: handleImageError }), _jsxs("div", { className: "dish-info", children: [_jsx("h3", { className: "dish-name", children: dish.name }), _jsxs("p", { className: "dish-price", children: [dish.price, " \u062C\u0646\u064A\u0647"] }), _jsx("p", { className: "dish-desc", children: dish.description })] })] }, dish.name));
                    })] }), _jsxs("section", { className: "reviews-section", children: [_jsx("h2", { children: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642\u0627\u062A" }), _jsxs("div", { className: "reviews-summary", children: [_jsx("span", { className: "reviews-average", children: averageRating.toFixed(1) }), _jsx(RatingStars, { rating: averageRating }), _jsxs("span", { className: "reviews-count", children: [reviews.length, " \u062A\u0639\u0644\u064A\u0642"] })] }), _jsx("div", { className: "reviews-list", children: reviews.map((review) => (_jsxs("div", { className: "review-card", children: [_jsxs("div", { className: "review-card-header", children: [_jsx("span", { className: "review-author", children: review.author }), _jsx(RatingStars, { rating: review.rating })] }), _jsx("p", { className: "review-comment", children: review.comment }), _jsx("span", { className: "review-date", children: renderReviewDate(review.createdAt) })] }, review.id))) }), _jsxs("form", { className: "review-form", onSubmit: handleReviewSubmit, children: [_jsx("h3", { children: "\u0623\u0636\u0641 \u062A\u0639\u0644\u064A\u0642\u0643" }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "reviewName", children: "\u0627\u0644\u0627\u0633\u0645" }), _jsx("input", { id: "reviewName", className: "form-input", value: reviewAuthor, onChange: (e) => setReviewAuthor(e.target.value), placeholder: "\u0627\u0633\u0645\u0643" })] }), _jsxs("div", { className: "form-group", children: [_jsx("span", { className: "form-label", children: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645" }), renderReviewStarsInput()] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { className: "form-label", htmlFor: "reviewComment", children: "\u0627\u0644\u062A\u0639\u0644\u064A\u0642" }), _jsx("textarea", { id: "reviewComment", className: "form-input", rows: 3, value: reviewComment, onChange: (e) => setReviewComment(e.target.value), placeholder: "\u0627\u0643\u062A\u0628 \u062A\u0639\u0644\u064A\u0642\u0643" })] }), reviewError && _jsx("p", { className: "form-error", children: reviewError }), _jsx("button", { type: "submit", className: "dish-actions", children: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0639\u0644\u064A\u0642" })] })] }), selectedDish && (_jsx(DishModal, { chef: chef, dish: selectedDish, onClose: () => setSelectedDish(null), onAddToCart: onAddToCart, isFavorite: isFavoriteDish(selectedDish.name), onToggleFavorite: () => onToggleFavoriteDish?.(chef.id, selectedDish.name) }))] }));
};
export default ChefPage;
