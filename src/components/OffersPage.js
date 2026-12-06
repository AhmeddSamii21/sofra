import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const offers = [
    {
        id: 'SOFRA10',
        title: 'خصم 10% على أول طلب',
        description: 'خصم 10% على المجموع الفرعي لطلبك الأول عند استخدام الكود الخاص',
        code: 'SOFRA10',
        cta: 'تطبيق الكود',
    },
    {
        id: 'FREEDEL',
        title: 'توصيل مجاني فوق 300 جنيه',
        description: 'عندما يصل مجموع طلبك إلى 300 جنيه أو أكثر يتم تعيين رسوم التوصيل إلى صفر',
        code: 'FREEDEL',
        cta: 'احصل على التوصيل المجاني',
    },
    {
        id: 'عزوم',
        title: 'عرض العزومات',
        description: 'عرض خاص على العزومات العائلية الكبيرة لعشاء العائلات',
        code: null,
        cta: 'اكتشف العرض',
    },
];
const OffersPage = ({ onApplyPromo }) => {
    const handleApply = (code) => {
        onApplyPromo(code);
    };
    return (_jsxs("section", { className: "offers-page", children: [_jsx("h1", { className: "offers-title", children: "\u0627\u0644\u0639\u0631\u0648\u0636" }), _jsx("p", { className: "offers-subtitle", children: "\u0639\u0631\u0648\u0636 \u062D\u0635\u0631\u064A\u0629 \u0639\u0644\u0649 \u0645\u0646\u0635\u062A\u0646\u0627 \u0644\u062A\u062C\u0631\u0628\u0629 \u0637\u0639\u0627\u0645 \u0623\u0635\u064A\u0644\u0629" }), _jsx("div", { className: "offers-grid", children: offers.map((offer) => (_jsxs("div", { className: "offer-card", children: [_jsx("h2", { className: "offer-title", children: offer.title }), _jsx("p", { className: "offer-description", children: offer.description }), _jsx("div", { className: "offer-footer", children: offer.code ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "offer-code", children: offer.code }), _jsx("button", { type: "button", className: "offer-cta", onClick: () => offer.code && handleApply(offer.code), children: offer.cta })] })) : (_jsx("span", { className: "offer-code", children: "\u0639\u0631\u0636 \u062E\u0627\u0635" })) })] }, offer.id))) })] }));
};
export default OffersPage;
