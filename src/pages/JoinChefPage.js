import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export default function JoinChefPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        area: '',
        specialty: '',
        signatureDish: '',
        priceRange: '',
        bio: ''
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
        if (!formData.specialty.trim()) {
            newErrors.specialty = 'الرجاء إدخال التخصص';
        }
        if (!formData.signatureDish.trim()) {
            newErrors.signatureDish = 'الرجاء إدخال الطبق المميز';
        }
        if (!formData.priceRange.trim()) {
            newErrors.priceRange = 'الرجاء إدخال نط السعر';
        }
        if (!formData.bio.trim()) {
            newErrors.bio = 'الرجاء إدخال السيرة الذاتية القصيرة';
        }
        else if (formData.bio.length < 20) {
            newErrors.bio = 'السيرة الذاتية يجب أن تحتوي على 20 حرف على الأقل';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const application = {
                id: Date.now(),
                ...formData,
                createdAt: new Date().toISOString()
            };
            const existingApplications = JSON.parse(localStorage.getItem('طلبات_انضمام') || '[]');
            existingApplications.push(application);
            localStorage.setItem('طلبات_انضمام', JSON.stringify(existingApplications));
            setIsSubmitted(true);
            setFormData({
                name: '',
                phone: '',
                area: '',
                specialty: '',
                signatureDish: '',
                priceRange: '',
                bio: ''
            });
        }
    };
    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };
    if (isSubmitted) {
        return (_jsx("div", { className: "join-chef-page", children: _jsxs("div", { className: "confirmation-message", children: [_jsxs("svg", { className: "success-icon", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [_jsx("path", { d: "M9 12L11 14L15 10", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z", stroke: "currentColor", strokeWidth: "2" })] }), _jsx("h1", { children: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628 \u0628\u0646\u062C\u0627\u062D" }), _jsx("p", { children: "\u0647\u0646\u0643\u0644\u0645\u0643 \u062E\u0644\u0627\u0644 48 \u0633\u0627\u0639\u0629" }), _jsx("button", { onClick: () => setIsSubmitted(false), className: "back-button", children: "\u062A\u0642\u062F\u064A\u0645 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F" })] }) }));
    }
    return (_jsxs("div", { className: "join-chef-page", children: [_jsxs("div", { className: "page-header", children: [_jsx("h1", { children: "\u0627\u0646\u0636\u0645 \u0643\u0634\u064A\u0641" }), _jsx("p", { children: "\u0646\u0628\u062D\u062B \u0639\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0637\u0647\u0627\u0629 \u0644\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0625\u0644\u0649 \u0645\u0646\u0635\u062A\u0646\u0627. \u0627\u0645\u0644\u0623 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0648\u0633\u0646\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0642\u0631\u064A\u0628\u0627\u064B" })] }), _jsxs("form", { onSubmit: handleSubmit, className: "chef-application-form", children: [_jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "name", children: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644" }), _jsx("input", { type: "text", id: "name", value: formData.name, onChange: (e) => handleInputChange('name', e.target.value), className: errors.name ? 'error' : '' }), errors.name && _jsx("span", { className: "error-message", children: errors.name })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "phone", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { type: "tel", id: "phone", value: formData.phone, onChange: (e) => handleInputChange('phone', e.target.value), className: errors.phone ? 'error' : '', placeholder: "01xxxxxxxxx" }), errors.phone && _jsx("span", { className: "error-message", children: errors.phone })] })] }), _jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "area", children: "\u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsx("input", { type: "text", id: "area", value: formData.area, onChange: (e) => handleInputChange('area', e.target.value), className: errors.area ? 'error' : '' }), errors.area && _jsx("span", { className: "error-message", children: errors.area })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "specialty", children: "\u0627\u0644\u062A\u062E\u0635\u0635" }), _jsx("input", { type: "text", id: "specialty", value: formData.specialty, onChange: (e) => handleInputChange('specialty', e.target.value), className: errors.specialty ? 'error' : '', placeholder: "\u0645\u062B\u0627\u0644: \u0645\u0634\u0648\u064A\u0627\u062A\u060C \u062D\u0644\u0648\u064A\u0627\u062A\u060C \u0641\u0637\u0627\u0631\u060C \u0623\u0643\u0644 \u0635\u062D\u064A" }), errors.specialty && _jsx("span", { className: "error-message", children: errors.specialty })] })] }), _jsxs("div", { className: "form-row", children: [_jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "signatureDish", children: "\u0627\u0644\u0637\u0628\u0642 \u0627\u0644\u0645\u0645\u064A\u0632" }), _jsx("input", { type: "text", id: "signatureDish", value: formData.signatureDish, onChange: (e) => handleInputChange('signatureDish', e.target.value), className: errors.signatureDish ? 'error' : '', placeholder: "\u0623\u0634\u0647\u0631 \u0637\u0628\u0642 \u062A\u0642\u062F\u064A\u0645\u0647" }), errors.signatureDish && _jsx("span", { className: "error-message", children: errors.signatureDish })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "priceRange", children: "\u0646\u0637\u0627\u0642 \u0627\u0644\u0633\u0639\u0631 \u0644\u0644\u0648\u062C\u0628\u0629" }), _jsx("input", { type: "text", id: "priceRange", value: formData.priceRange, onChange: (e) => handleInputChange('priceRange', e.target.value), className: errors.priceRange ? 'error' : '', placeholder: "\u0645\u062B\u0627\u0644: 100-200 \u062C\u0646\u064A\u0647" }), errors.priceRange && _jsx("span", { className: "error-message", children: errors.priceRange })] })] }), _jsxs("div", { className: "form-group", children: [_jsx("label", { htmlFor: "bio", children: "\u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 \u0627\u0644\u0642\u0635\u064A\u0631\u0629" }), _jsx("textarea", { id: "bio", value: formData.bio, onChange: (e) => handleInputChange('bio', e.target.value), className: errors.bio ? 'error' : '', rows: 4, placeholder: "\u0627\u062E\u0628\u0631\u0646\u0627 \u0639\u0646 \u062E\u0628\u0631\u0627\u062A\u0643 \u0641\u064A \u0627\u0644\u0637\u0647\u064A\u060C \u0648\u0633\u0628\u0628 \u0631\u063A\u0628\u062A\u0643 \u0641\u064A \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u0645\u0646\u0635\u062A\u0646\u0627" }), errors.bio && _jsx("span", { className: "error-message", children: errors.bio })] }), _jsx("button", { type: "submit", className: "submit-button", children: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628" })] })] }));
}
