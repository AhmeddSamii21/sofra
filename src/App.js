import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react'; // Logo update deployment trigger
import { chefs, getChefAverageRating, getUserReviews, } from './data/chefs';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedChefs from './components/FeaturedChefs';
import ChefPage from './components/ChefPage';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import OrdersPage from './components/OrdersPage';
import FavoritesPage from './components/FavoritesPage';
import OffersPage from './components/OffersPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import JoinChefPage from './pages/JoinChefPage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import ChefDashboardPage from './pages/ChefDashboardPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import FaqPage from './pages/FaqPage';
import PackagesPage from './packages/packages-page';
import PointsPage from './pages/PointsPage';
import DishOfTheDayPage from './pages/DishOfTheDayPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ChefsMapPage from './pages/ChefsMapPage';
import TermsPage from './pages/TermsPage';
import { applyPromoCode } from './utils/pricing';
import { navigate, useHashRoute } from './router';
import './App.css';
const normalizeArabic = (value) => {
    return value
        .trim()
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/\u0640/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/\s+/g, ' ');
};
const categoryKeywords = {
    'الكل': [],
    'مشويات': ['مشويات'],
    'محاشي': ['محشي'],
    'حلويات': ['حلويات'],
    'فطار': ['فطار'],
    'أكل صحي': ['صحي', 'صحيه'],
    'عزومات': ['عزوم']
};
const matchesCategory = (signatureDish, selectedCategory) => {
    if (selectedCategory === 'الكل')
        return true;
    const keywords = categoryKeywords[selectedCategory] ?? [selectedCategory];
    const normalizedDish = normalizeArabic(signatureDish);
    return keywords.some((keyword) => normalizedDish.includes(normalizeArabic(keyword)));
};
const getDeliveryMinutes = (deliveryTime) => {
    const numbers = deliveryTime.match(/\d+/g)?.map((number) => Number(number)) ?? [];
    return numbers.length > 0 ? numbers[0] : 0;
};
const loadFavorites = () => {
    try {
        const saved = localStorage.getItem('favorites');
        const parsed = saved ? JSON.parse(saved) : null;
        if (parsed &&
            typeof parsed === 'object' &&
            !Array.isArray(parsed) &&
            Array.isArray(parsed.chefIds) &&
            Array.isArray(parsed.dishes)) {
            const state = parsed;
            return {
                chefIds: state.chefIds.filter((id) => typeof id === 'number'),
                dishes: state.dishes.filter((dish) => typeof dish?.chefId === 'number' && typeof dish?.dishName === 'string'),
            };
        }
    }
    catch {
        // ignore corrupted storage
    }
    return { chefIds: [], dishes: [] };
};
function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('الكل');
    const [areaFilter, setAreaFilter] = useState('الكل');
    const [sortBy, setSortBy] = useState('none');
    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem('cart');
            const parsed = saved ? JSON.parse(saved) : [];
            return Array.isArray(parsed) ? parsed : [];
        }
        catch {
            return [];
        }
    });
    const [orders, setOrders] = useState(() => {
        try {
            const saved = localStorage.getItem('طلباتي');
            const parsed = saved ? JSON.parse(saved) : [];
            return Array.isArray(parsed) ? parsed : [];
        }
        catch {
            return [];
        }
    });
    const [favorites, setFavorites] = useState(loadFavorites);
    const [promoCode, setPromoCode] = useState(() => {
        try {
            return localStorage.getItem('promoCode');
        }
        catch {
            return null;
        }
    });
    const [reviewsVersion, setReviewsVersion] = useState(0);
    const route = useHashRoute();
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);
    useEffect(() => {
        localStorage.setItem('طلباتي', JSON.stringify(orders));
    }, [orders]);
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);
    useEffect(() => {
        if (promoCode) {
            localStorage.setItem('promoCode', promoCode);
        }
        else {
            localStorage.removeItem('promoCode');
        }
    }, [promoCode]);
    const addToCart = (chefId, dishName, quantity) => {
        setCart((current) => {
            const existingItem = current.find((item) => item.chefId === chefId && item.dishName === dishName);
            if (existingItem) {
                return current.map((item) => item.chefId === chefId && item.dishName === dishName
                    ? { ...item, quantity: item.quantity + quantity }
                    : item);
            }
            return [...current, { chefId, dishName, quantity }];
        });
    };
    const updateQuantity = (chefId, dishName, quantity) => {
        setCart((current) => current.map((item) => item.chefId === chefId && item.dishName === dishName ? { ...item, quantity } : item));
    };
    const removeItem = (chefId, dishName) => {
        setCart((current) => current.filter((item) => !(item.chefId === chefId && item.dishName === dishName)));
    };
    const placeOrder = (order) => {
        setOrders((current) => [...current, order]);
        setCart([]);
        setPromoCode(null);
    };
    const addUserReview = (chefId, author, rating, comment) => {
        const allReviews = getUserReviews();
        const key = String(chefId);
        const review = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            author,
            rating,
            comment,
            createdAt: new Date().toISOString(),
        };
        const next = { ...allReviews, [key]: [...(allReviews[key] ?? []), review] };
        try {
            localStorage.setItem('reviews', JSON.stringify(next));
        }
        catch {
            // ignore storage failures
        }
        setReviewsVersion((version) => version + 1);
    };
    const handleApplyPromo = (code) => {
        const applied = applyPromoCode(code);
        if (!applied)
            return 'الكود غير صحيح';
        setPromoCode(applied);
        return null;
    };
    const toggleFavoriteChef = (chefId) => {
        setFavorites((current) => {
            const exists = current.chefIds.includes(chefId);
            return {
                chefIds: exists
                    ? current.chefIds.filter((id) => id !== chefId)
                    : [...current.chefIds, chefId],
                dishes: current.dishes,
            };
        });
    };
    const toggleFavoriteDish = (chefId, dishName) => {
        setFavorites((current) => {
            const exists = current.dishes.some((dish) => dish.chefId === chefId && dish.dishName === dishName);
            const dishes = exists
                ? current.dishes.filter((dish) => !(dish.chefId === chefId && dish.dishName === dishName))
                : [...current.dishes, { chefId, dishName }];
            return { chefIds: current.chefIds, dishes };
        });
    };
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const favoritesCount = favorites.chefIds.length + favorites.dishes.length;
    const nextOrderNumber = 1000 + orders.length + 1;
    const normalizedQuery = normalizeArabic(searchQuery);
    const filteredChefs = chefs
        .filter((chef) => {
        const matchesSearch = normalizedQuery.length === 0 ||
            normalizeArabic(chef.name).includes(normalizedQuery) ||
            normalizeArabic(chef.signatureDish).includes(normalizedQuery) ||
            chef.dishes.some((dish) => normalizeArabic(dish.name).includes(normalizedQuery));
        const matchesSelectedCategory = matchesCategory(chef.signatureDish, selectedCategory);
        const matchesSelectedArea = areaFilter === 'الكل' || chef.area === areaFilter;
        return matchesSearch && matchesSelectedCategory && matchesSelectedArea;
    })
        .sort((a, b) => {
        if (sortBy === 'rating') {
            return getChefAverageRating(b) - getChefAverageRating(a);
        }
        if (sortBy === 'price') {
            return a.startingPrice - b.startingPrice;
        }
        if (sortBy === 'delivery') {
            return getDeliveryMinutes(a.deliveryTime) - getDeliveryMinutes(b.deliveryTime);
        }
        return 0;
    });
    const areas = Array.from(new Set(chefs.map((chef) => chef.area)));
    const chefMatch = /^\/chef\/(\d+)$/.exec(route);
    const chef = chefMatch
        ? chefs.find((candidate) => candidate.id === Number(chefMatch[1]))
        : undefined;
    const renderPage = () => {
        if (route === '/favorites') {
            return (_jsx(FavoritesPage, { favorites: favorites, onRemoveChef: toggleFavoriteChef, onRemoveDish: toggleFavoriteDish, onChefClick: (id) => navigate(`/chef/${id}`) }));
        }
        if (route === '/offers') {
            return _jsx(OffersPage, { onApplyPromo: handleApplyPromo });
        }
        if (route === '/cart') {
            return (_jsx(CartPage, { items: cart, onUpdateQuantity: updateQuantity, onRemove: removeItem, onCheckout: () => navigate('/checkout'), promoCode: promoCode, onApplyPromo: handleApplyPromo, onClearPromo: () => setPromoCode(null) }));
        }
        if (route === '/orders') {
            return _jsx(OrdersPage, { orders: orders });
        }
        if (route === '/tracking') {
            return _jsx(OrderTrackingPage, {});
        }
        if (route === '/subscriptions') {
            return _jsx(SubscriptionsPage, {});
        }
        if (route === '/join-chef') {
            return _jsx(JoinChefPage, {});
        }
        if (route === '/profile') {
            return _jsx(ProfilePage, {});
        }
        if (route === '/notifications') {
            return _jsx(NotificationsPage, {});
        }
        if (route === '/chef-dashboard') {
            return _jsx(ChefDashboardPage, {});
        }
        if (route === '/faq') {
            return _jsx(FaqPage, {});
        }
        if (route === '/packages') {
            return _jsx(PackagesPage, {});
        }
        if (route === '/points') {
            return _jsx(PointsPage, {});
        }
        if (route === '/dish-of-the-day') {
            return _jsx(DishOfTheDayPage, {});
        }
        if (route === '/about') {
            return _jsx(AboutPage, {});
        }
        if (route === '/contact') {
            return _jsx(ContactPage, {});
        }
        if (route === '/map') {
            return _jsx(ChefsMapPage, {});
        }
        if (route === '/terms') {
            return _jsx(TermsPage, {});
        }
        if (route === '/checkout') {
            return (_jsx(CheckoutPage, { items: cart, nextOrderNumber: nextOrderNumber, onPlaceOrder: placeOrder, onBack: () => navigate('/cart'), promoCode: promoCode }));
        }
        if (chef) {
            return (_jsx(ChefPage, { chef: chef, onAddToCart: addToCart, favorites: favorites, onToggleFavoriteChef: toggleFavoriteChef, onToggleFavoriteDish: toggleFavoriteDish, onAddUserReview: addUserReview }, `chef-${chef.id}-${reviewsVersion}`));
        }
        return (_jsxs(_Fragment, { children: [_jsx(Hero, { searchValue: searchQuery, onSearch: setSearchQuery }), _jsx(Categories, { selectedCategory: selectedCategory, onSelectCategory: setSelectedCategory }), _jsxs("div", { className: "home-filters", children: [_jsxs("label", { className: "filter-field", children: [_jsx("span", { className: "filter-label", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsxs("select", { className: "filter-select", value: areaFilter, onChange: (event) => setAreaFilter(event.target.value), "aria-label": "\u0627\u0644\u0645\u0646\u0637\u0642\u0629", children: [_jsx("option", { value: "\u0627\u0644\u0643\u0644", children: "\u0643\u0644 \u0627\u0644\u0645\u0646\u0627\u0637\u0642" }), areas.map((area) => (_jsx("option", { value: area, children: area }, area)))] })] }), _jsxs("label", { className: "filter-field", children: [_jsx("span", { className: "filter-label", children: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628" }), _jsxs("select", { className: "filter-select", value: sortBy, onChange: (event) => setSortBy(event.target.value), "aria-label": "\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0646\u062A\u0627\u0626\u062C", children: [_jsx("option", { value: "none", children: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A" }), _jsx("option", { value: "rating", children: "\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u0627\u064B" }), _jsx("option", { value: "price", children: "\u0627\u0644\u0623\u0642\u0644 \u0633\u0639\u0631\u0627\u064B" }), _jsx("option", { value: "delivery", children: "\u0627\u0644\u0623\u0633\u0631\u0639 \u062A\u0648\u0635\u064A\u0644\u0627\u064B" })] })] })] }), filteredChefs.length > 0 ? (_jsx(FeaturedChefs, { chefs: filteredChefs, favorites: favorites, onChefClick: (id) => navigate(`/chef/${id}`), onToggleFavoriteChef: toggleFavoriteChef, onToggleFavoriteDish: toggleFavoriteDish })) : (_jsx("section", { className: "empty-state", children: _jsx("p", { children: "\u0644\u0645 \u0646\u062C\u062F \u0634\u064A\u0641\u0627\u064B \u0623\u0648 \u0637\u0628\u0642\u0627\u064B \u0645\u0637\u0627\u0628\u0642\u0627\u064B \u0644\u0628\u062D\u062B\u0643" }) }))] }));
    };
    return (_jsxs("div", { className: "app", children: [_jsx(Header, { cartCount: cartCount, favoritesCount: favoritesCount }), _jsx("main", { children: renderPage() }), _jsx(Footer, {})] }));
}
export default App;
