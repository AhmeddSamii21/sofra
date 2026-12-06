import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './DishOfTheDayPage.css';
const weeklyDishes = [
    { id: 0, name: 'محشي مشكل فاخر', chef: 'الشيف فاطمة', price: 150, discountedPrice: 120, description: 'تشكيلة مميزة من المحاشي المصرية بخلطة الشيف السرية.' },
    { id: 1, name: 'مشويات كاملة', chef: 'الشيف محمود', price: 250, discountedPrice: 200, description: 'مشويات مشكلة من كباب وكفتة وطرب تقدم مع الطحينة.' },
    { id: 2, name: 'كشري مصري أصيل', chef: 'الشيف محمد', price: 80, discountedPrice: 64, description: 'كشري مصري بجميع إضافاته والدقة والشطة.' },
    { id: 3, name: 'فتة موزة ضاني', chef: 'الشيف أحمد', price: 300, discountedPrice: 240, description: 'فتة بالموزة الضاني المحمرة بالسمن البلدي.' },
    { id: 4, name: 'صينية سمك سنجاري', chef: 'الشيف سارة', price: 200, discountedPrice: 160, description: 'سمك طازج متبل بالخلطة السنجاري ومطهي في الفرن.' },
    { id: 5, name: 'ملوخية بالطشة ودجاج', chef: 'الشيف زينب', price: 120, discountedPrice: 96, description: 'ملوخية خضراء بالطشة المصرية ودجاج محمر.' },
    { id: 6, name: 'حمام محشي أرز', chef: 'الشيف علي', price: 180, discountedPrice: 144, description: 'حمام محشي خلطة أرز بالكبد والقوانص.' },
];
export default function DishOfTheDayPage() {
    const [todayDish] = useState(weeklyDishes[new Date().getDay()]);
    const [timeLeft, setTimeLeft] = useState('جاري حساب الوقت...');
    const [buttonText, setButtonText] = useState('اطلب طبق اليوم');
    useEffect(() => {
        const updateTimer = () => {
            const now = new Date();
            const endOfDay = new Date();
            endOfDay.setHours(23, 59, 59, 999);
            const diff = endOfDay.getTime() - now.getTime();
            if (diff <= 0) {
                setTimeLeft('انتهى العرض');
                return;
            }
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            // Format with leading zeros for better display
            const formattedHours = hours.toString().padStart(2, '0');
            const formattedMinutes = minutes.toString().padStart(2, '0');
            const formattedSeconds = seconds.toString().padStart(2, '0');
            setTimeLeft(`${formattedHours}:${formattedMinutes}:${formattedSeconds}`);
        };
        // Initial call
        updateTimer();
        // Update every second for smooth countdown
        const timer = setInterval(updateTimer, 1000);
        return () => clearInterval(timer);
    }, []);
    const handleOrder = () => {
        localStorage.setItem('طبق_اليوم', todayDish.name);
        setButtonText('تم اختيار طبق اليوم');
    };
    const todayIndex = new Date().getDay();
    const daysOfWeek = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const todayDate = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    return (_jsxs("div", { className: "dish-page-container", dir: "rtl", children: [_jsx("h1", { className: "main-title", children: "\u0637\u0628\u0642 \u0627\u0644\u064A\u0648\u0645" }), _jsx("p", { className: "today-date", children: todayDate }), _jsxs("div", { className: "today-dish-card", children: [_jsx("div", { className: "badge", children: "\u062E\u0635\u0645 20%" }), _jsx("h2", { children: todayDish.name }), _jsxs("p", { className: "chef-name", children: ["\u0627\u0644\u0634\u064A\u0641: ", todayDish.chef] }), _jsx("p", { className: "description", children: todayDish.description }), _jsxs("div", { className: "price-container", children: [_jsxs("span", { className: "old-price", children: [todayDish.price, " \u062C\u0646\u064A\u0647"] }), _jsxs("span", { className: "new-price", children: [todayDish.discountedPrice, " \u062C\u0646\u064A\u0647"] })] }), _jsx("p", { className: "timer", children: timeLeft === 'انتهى العرض' ? (_jsxs(_Fragment, { children: [_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", style: { verticalAlign: 'middle', marginRight: '0.5rem' }, children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("line", { x1: "12", y1: "8", x2: "12", y2: "12" }), _jsx("line", { x1: "12", y1: "16", x2: "12.01", y2: "16" })] }), timeLeft] })) : (_jsxs(_Fragment, { children: [_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", style: { verticalAlign: 'middle', marginRight: '0.5rem' }, children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("polyline", { points: "12 6 12 12 16 14" })] }), "\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A: ", timeLeft] })) }), _jsx("button", { className: `order-button ${timeLeft === 'انتهى العرض' ? 'disabled' : ''}`, onClick: handleOrder, disabled: timeLeft === 'انتهى العرض', children: buttonText })] }), _jsx("h2", { className: "section-title", children: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" }), _jsx("div", { className: "week-grid", children: weeklyDishes.map((dish, index) => (_jsxs("div", { className: `dish-card ${index === todayIndex ? 'today' : ''}`, children: [_jsx("h3", { children: daysOfWeek[index] }), _jsx("p", { children: dish.name }), _jsxs("p", { className: "card-price", children: [dish.discountedPrice, " \u062C\u0646\u064A\u0647"] })] }, index))) })] }));
}
