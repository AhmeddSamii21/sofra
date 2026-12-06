import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { subscriptionPlans } from '../data/plans';
export default function SubscriptionsPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        area: '',
        plan: subscriptionPlans[0].id,
        startDay: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'الرجاء إدخال الاسم';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'الرجاء إدخال رقم الهاتف';
        }
        else if (!/^01[0-9]{9}$/.test(formData.phone)) {
            newErrors.phone = 'رقم الهاتف يجب أن يتكون من 11 رقمًا ويبدأ بـ 01';
        }
        if (!formData.area.trim()) {
            newErrors.area = 'الرجاء إدخال المنطقة';
        }
        if (!formData.plan) {
            newErrors.plan = 'الرجاء اختيار خطة الاشتراك';
        }
        if (!formData.startDay.trim()) {
            newErrors.startDay = 'الرجاء اختيار يوم البدء';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const selectedPlanData = subscriptionPlans.find(plan => plan.id === formData.plan);
            const subscription = {
                id: Date.now(),
                ...formData,
                name: selectedPlanData?.name ?? 'خطة اشتراك',
                price: selectedPlanData?.price ?? 0,
                status: 'active',
                startDate: new Date().toISOString(),
                nextBillingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                createdAt: new Date().toISOString()
            };
            const existingSubscriptions = JSON.parse(localStorage.getItem('اشتراكاتي') || '[]');
            existingSubscriptions.push(subscription);
            localStorage.setItem('اشتراكاتي', JSON.stringify(existingSubscriptions));
            setIsSubmitted(true);
            setFormData({
                name: '',
                phone: '',
                area: '',
                plan: subscriptionPlans[0].id,
                startDay: ''
            });
        }
    };
    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        const key = String(field);
        if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: '' }));
        }
    };
    if (isSubmitted) {
        return (_jsx("div", { className: "subscriptions-page", children: _jsxs("div", { className: "confirmation-message", children: [_jsxs("svg", { className: "success-icon", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [_jsx("path", { d: "M9 12L11 14L15 10", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z", stroke: "currentColor", strokeWidth: "2" })] }), _jsx("h1", { children: "\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0628\u0646\u062C\u0627\u062D" }), _jsx("p", { children: "\u0634\u0643\u0631\u064B\u0627 \u0644\u0643\u060C \u0644\u0642\u062F \u062A\u0645 \u062D\u0641\u0638 \u0627\u0634\u062A\u0631\u0627\u0643\u0643 \u0628\u0646\u062C\u0627\u062D. \u0633\u064A\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0641\u0631\u064A\u0642\u0646\u0627 \u0642\u0631\u064A\u0628\u064B\u0627 \u0644\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644." }), _jsx("button", { onClick: () => setIsSubmitted(false), className: "back-button", children: "\u0625\u0636\u0627\u0641\u0629 \u0627\u0634\u062A\u0631\u0627\u0643 \u062C\u062F\u064A\u062F" })] }) }));
    }
    const selectedPlan = subscriptionPlans.find(plan => plan.id === formData.plan);
    return (_jsxs("div", { className: "subscriptions-page", children: [_jsxs("div", { className: "page-header", children: [_jsx("h1", { children: "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u064A\u0629" }), _jsx("p", { children: "\u0627\u062E\u062A\u0631 \u062E\u0637\u0629 \u0627\u0644\u0648\u062C\u0628\u0627\u062A \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0643 \u0648\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0648\u062C\u0628\u0627\u062A \u0635\u062D\u064A\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629" })] }), _jsx("div", { className: "plans-container", children: subscriptionPlans.map(plan => (_jsxs("div", { className: `plan-card ${formData.plan === plan.id ? 'selected' : ''}`, onClick: () => handleInputChange('plan', plan.id), children: [_jsxs("div", { className: "plan-header", children: [_jsx("h3", { children: plan.name }), _jsxs("div", { className: "price", children: [plan.price, " \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u0623\u0633\u0628\u0648\u0639"] })] }), _jsx("p", { className: "plan-description", children: plan.description }), _jsx("ul", { className: "plan-features", children: plan.features.map((feature, index) => (_jsx("li", { children: feature }, index))) })] }, plan.id))) }), _jsxs("form", { onSubmit: handleSubmit, className: "subscription-form", children: [_jsx("h2", { children: "\u0627\u0643\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0644\u0644\u0627\u0634\u062A\u0631\u0627\u0643" }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "name", children: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644" }), _jsx("input", { type: "text", id: "name", value: formData.name, onChange: (e) => handleInputChange('name', e.target.value), className: errors.name ? 'error' : '' }), errors.name && _jsx("span", { className: "error-message", children: errors.name })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "phone", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { type: "tel", id: "phone", value: formData.phone, onChange: (e) => handleInputChange('phone', e.target.value), className: errors.phone ? 'error' : '', placeholder: "01xxxxxxxxx" }), errors.phone && _jsx("span", { className: "error-message", children: errors.phone })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "area", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsx("input", { type: "text", id: "area", value: formData.area, onChange: (e) => handleInputChange('area', e.target.value), className: errors.area ? 'error' : '' }), errors.area && _jsx("span", { className: "error-message", children: errors.area })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "startDay", children: "\u064A\u0648\u0645 \u0627\u0644\u0628\u062F\u0621" }), _jsxs("select", { id: "startDay", value: formData.startDay, onChange: (e) => handleInputChange('startDay', e.target.value), className: errors.startDay ? 'error' : '', children: [_jsx("option", { value: "", children: "\u0627\u062E\u062A\u0631 \u064A\u0648\u0645 \u0627\u0644\u0628\u062F\u0621" }), _jsx("option", { value: "\u0627\u0644\u0633\u0628\u062A", children: "\u0627\u0644\u0633\u0628\u062A" }), _jsx("option", { value: "\u0627\u0644\u0623\u062D\u062F", children: "\u0627\u0644\u0623\u062D\u062F" }), _jsx("option", { value: "\u0627\u0644\u0625\u062B\u0646\u064A\u0646", children: "\u0627\u0644\u0625\u062B\u0646\u064A\u0646" }), _jsx("option", { value: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621", children: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }), _jsx("option", { value: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621", children: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }), _jsx("option", { value: "\u0627\u0644\u062E\u0645\u064A\u0633", children: "\u0627\u0644\u062E\u0645\u064A\u0633" }), _jsx("option", { value: "\u0627\u0644\u062C\u0645\u0639\u0629", children: "\u0627\u0644\u062C\u0645\u0639\u0629" })] }), errors.startDay && _jsx("span", { className: "error-message", children: errors.startDay })] }), selectedPlan && (_jsxs("div", { className: "selected-plan-summary", children: [_jsx("h3", { children: "\u0627\u0644\u062E\u0637\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629:" }), _jsx("p", { children: selectedPlan.name }), _jsxs("p", { children: ["\u0627\u0644\u0633\u0639\u0631: ", selectedPlan.price, " \u062C\u0646\u064A\u0647 \u0641\u064A \u0627\u0644\u0623\u0633\u0628\u0648\u0639"] })] })), _jsx("button", { type: "submit", className: "submit-button", children: "\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0622\u0646" })] })] }));
}
