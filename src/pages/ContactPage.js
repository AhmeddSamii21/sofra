import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './ContactPage.css';
const ContactPage = () => {
    const [الاسم, setالاسم] = useState('');
    const [الهاتف, setالهاتف] = useState('');
    const [الرسالة, setالرسالة] = useState('');
    const [خطأ, setخطأ] = useState('');
    const [نجاح, setنجاح] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    useEffect(() => {
        // Check for dark mode preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
        }
        // Listen for theme changes
        const handleThemeChange = () => {
            setIsDarkMode(document.documentElement.getAttribute('data-theme') === 'dark');
        };
        window.addEventListener('storage', handleThemeChange);
        return () => window.removeEventListener('storage', handleThemeChange);
    }, []);
    const التحق_من_رقم_الهاتف = (رقم) => {
        // التحقق من أن الرقم 11 رقم ويبدأ بـ 01
        const regex = /^01[0-9]{9}$/;
        return regex.test(رقم);
    };
    const معالجة_الإرسال = (e) => {
        e.preventDefault();
        // التحقق من الحقول
        if (!الاسم.trim() || !الهاتف.trim() || !الرسالة.trim()) {
            setخطأ('يرجى ملء جميع الحقول');
            return;
        }
        // التحقق من رقم الهاتف
        if (!التحق_من_رقم_الهاتف(الهاتف)) {
            setخطأ('رقم الهاتف غير صحيح');
            return;
        }
        // حفظ الرسالة في localStorage
        const رسالة_جديدة = {
            الاسم,
            الهاتف,
            الرسالة,
            التاريخ: new Date().toISOString(),
        };
        // الحصول على الرسائل الحالية وإضافة الرسالة الجديدة
        const الرسائل_الحالية = JSON.parse(localStorage.getItem('رسائل_التواصل') || '[]');
        الرسائل_الحالية.push(رسالة_جديدة);
        localStorage.setItem('رسائل_التواصل', JSON.stringify(الرسائل_الحالية));
        // إظهار رسالة النجاح
        setنجاح(true);
        setخطأ('');
        // إعادة تعيين الحقول
        setالاسم('');
        setالهاتف('');
        setالرسالة('');
        // إخفاء رسالة النجاح بعد 5 ثوانٍ
        setTimeout(() => {
            setنجاح(false);
        }, 5000);
    };
    return (_jsxs("div", { className: `صفحة-التواصل ${isDarkMode ? 'dark-mode' : ''}`, children: [_jsxs("section", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("h1", { children: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627" }), _jsx("p", { children: "\u0646\u062D\u0646 \u0647\u0646\u0627 \u0644\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u064A \u0623\u064A \u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0623\u0648 \u0637\u0644\u0628" })] }), _jsxs("section", { className: "\u0634\u0628\u0643\u0629-\u0623\u0642\u0633\u0627\u0645", children: [_jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("h2", { children: "\u0623\u0631\u0633\u0644 \u0644\u0646\u0627 \u0631\u0633\u0627\u0644\u0629" }), _jsxs("form", { onSubmit: معالجة_الإرسال, className: "\u0646\u0645\u0648\u0630\u062C-\u0627\u062A\u0635\u0627\u0644", children: [_jsxs("div", { className: "\u0645\u062C\u0645\u0648\u0639\u0629-\u062D\u0642\u0644", children: [_jsx("label", { htmlFor: "\u0627\u0644\u0627\u0633\u0645", children: "\u0627\u0644\u0627\u0633\u0645" }), _jsx("input", { type: "text", id: "\u0627\u0644\u0627\u0633\u0645", value: الاسم, onChange: (e) => setالاسم(e.target.value), className: "\u0645\u062F\u062E\u0644-\u0646\u0645\u0648\u0630\u062C", placeholder: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644" })] }), _jsxs("div", { className: "\u0645\u062C\u0645\u0648\u0639\u0629-\u062D\u0642\u0644", children: [_jsx("label", { htmlFor: "\u0627\u0644\u0647\u0627\u062A\u0641", children: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641" }), _jsx("input", { type: "tel", id: "\u0627\u0644\u0647\u0627\u062A\u0641", value: الهاتف, onChange: (e) => setالهاتف(e.target.value), className: "\u0645\u062F\u062E\u0644-\u0646\u0645\u0648\u0630\u062C", placeholder: "01xxxxxxxxx", maxLength: 11 })] }), _jsxs("div", { className: "\u0645\u062C\u0645\u0648\u0639\u0629-\u062D\u0642\u0644", children: [_jsx("label", { htmlFor: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629", children: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629" }), _jsx("textarea", { id: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629", value: الرسالة, onChange: (e) => setالرسالة(e.target.value), className: "\u0645\u062F\u062E\u0644-\u0646\u0645\u0648\u0630\u062C", rows: 5, placeholder: "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643 \u0647\u0646\u0627..." })] }), خطأ && _jsx("p", { className: "\u0631\u0633\u0627\u0644\u0629-\u062E\u0637\u0623", children: خطأ }), نجاح && _jsx("p", { className: "\u0631\u0633\u0627\u0644\u0629-\u0646\u062C\u0627\u062D", children: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u062A\u0643\u060C \u0647\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629" }), _jsx("button", { type: "submit", className: "\u0632\u0631-\u0625\u0631\u0633\u0627\u0644", children: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629" })] })] }), _jsxs("div", { className: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A-\u0627\u062A\u0635\u0627\u0644", children: [_jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("svg", { className: "\u0623\u064A\u0642\u0648\u0646\u0629-\u0643\u0628\u064A\u0631\u0629", viewBox: "0 0 24 24", children: _jsx("path", { fill: "#ff6b81", d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" }) }), _jsx("h3", { children: "\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644" }), _jsx("p", { children: "\u064A\u0648\u0645\u064A\u0627 \u0645\u0646 10 \u0635\u0628\u0627\u062D\u0627 \u062D\u062A\u0649 10 \u0645\u0633\u0627\u0621" })] }), _jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("svg", { className: "\u0623\u064A\u0642\u0648\u0646\u0629-\u0643\u0628\u064A\u0631\u0629", viewBox: "0 0 24 24", children: _jsx("path", { fill: "#ff6b81", d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" }) }), _jsx("h3", { children: "\u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u062A\u0649 \u0646\u062E\u062F\u0645\u0647\u0627" }), _jsx("p", { children: "\u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0648\u0627\u0644\u062C\u064A\u0632\u0629 \u0648\u0623\u0643\u062A\u0648\u0628\u0631" })] }), _jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("svg", { className: "\u0623\u064A\u0642\u0648\u0646\u0629-\u0643\u0628\u064A\u0631\u0629", viewBox: "0 0 24 24", children: _jsx("path", { fill: "#ff6b81", d: "M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" }) }), _jsx("h3", { children: "\u0637\u0644\u0628\u0627\u062A \u0639\u0627\u062C\u0644\u0629" }), _jsx("p", { children: "\u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u0639\u0627\u062C\u0644\u0629 \u0627\u0633\u062A\u062E\u062F\u0645 \u0635\u0641\u062D\u0629 \u062A\u062A\u0628\u0639 \u0627\u0644\u0637\u0644\u0628" })] })] })] })] }));
};
export default ContactPage;
