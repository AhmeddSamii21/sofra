import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './FaqPage.css';
const FaqPage = () => {
    const [faqs] = useState([
        {
            id: '1',
            question: 'كيف أطلب من سفرة؟',
            answer: 'للطلب من سفرة، اختر الأطباق التي تريدها من صفحة الشيفات، ثم اضغط على زر "إضافة إلى السلة" بجانب كل طبق. عندما تنتهي من الاختيار، اضغط على "السلة" في رأس الصفحة واتبع الخطوات لاستكمال الطلب.',
            category: 'طلب_وتوصيل'
        },
        {
            id: '2',
            question: 'كم مدة التوصيل؟',
            answer: 'مدة التوصيل عادة ما تتراوح بين 30-45 دقيقة حسب موقعك ومتجر الطاهي. يتم توصيل الطلبات مقابل 20 جنيه كرسوم توصيل ثابتة.',
            category: 'طلب_وتوصيل'
        },
        {
            id: '3',
            question: 'ما هي طرق الدفع المتاحة؟',
            answer: 'في الوقت الحالي، نقبل الدفع عند الاستلام (Cash on Delivery) فقط. يمكنك الدفع نقدًا أو من خلال بطاقات الائتمان عند وصول الطلب.',
            category: 'دفع_وخصومات'
        },
        {
            id: '4',
            question: 'كيف يمكنني استخدام كوبونات الخصم؟',
            answer: 'يمكنك إدخال كود الخصم في الصندوق المخصص له في صفحة السلة قبل إتمام الطلب. على سبيل المثال، كود "SOFRA10" يمنحك خصم 10% على طلبك، وكود "FREEDEL" يمنحك توصيلاً مجانياً.',
            category: 'دفع_وخصومات'
        },
        {
            id: '5',
            question: 'ما هي الاشتراكات المتاحة؟',
            answer: 'نقدم ثلاث خطط اشتراك أسبوعية تناسب الأفراد والعائلات، وتشمل توصيلاً مجانياً وتغيير الطلب قبل 24 ساعة. يمكنك اختيار الخطة المناسبة من صفحة الاشتراكات.',
            category: 'اشتراكات'
        },
        {
            id: '6',
            question: 'كيف أضيف طبقاً إلى المفضلة؟',
            answer: 'يمكنك إضافة أي طبق إلى مفضلتك بالنقر على زر "مفضلة" بجانب اسم الطبق. سيتم حفظ الطبق في قسم المفضلات الخاص بك للوصول السريع لاحقاً.',
            category: 'طلب_وتوصيل'
        },
        {
            id: '7',
            question: 'كيف أكتب تقييمي للطاهي؟',
            answer: 'بعد استلام طلبك، ستجد زر "تقييم" بجانب اسم الطاهي في صفحة طلباتك. يمكنك منحه تقييماً من 1 إلى 5 نجوم وكتابة تعليقك.',
            category: 'دفع_وخصومات'
        },
        {
            id: '8',
            question: 'كيف أصبح طاهياً في سفرة؟',
            answer: 'للتسجيل كشيف في سفرة، املأ نموذج التسجيل المتاح في صفحة "انضم كشيف". ستحتاج إلى تقديم وثائق تثبت خبراتك في الطهي ومعلومات عن مطبخك.',
            category: 'شيفات'
        },
        {
            id: '9',
            question: 'كيف أتابع طلبي؟',
            answer: 'يمكنك متابعة طلبك من صفحة "طلباتي" في حسابك. ستجد معلومات عن حالة طلبك وموقعه الحالي. يمكنك أيضاً متابعته مباشرة من صفحة التتبع.',
            category: 'طلب_وتوصيل'
        },
        {
            id: '10',
            question: 'كيف يمكنني إلغاء طلبي؟',
            answer: 'يمكنك إلغاء طلبك خلال 15 دقيقة من تقديمه من صفحة "طلباتي". بعد هذا الوقت، لا يمكن إلغاء الطلب إلا بالتواصل مع خدمة العملاء.',
            category: 'طلب_وتوصيل'
        }
    ]);
    const [filteredFaqs, setFilteredFaqs] = useState(faqs);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('الكل');
    const [expandedId, setExpandedId] = useState(null);
    // Categories for filtering
    const categories = [
        { id: 'الكل', name: 'الكل' },
        { id: 'طلب_وتوصيل', name: 'الطلب والتوصيل' },
        { id: 'دفع_وخصومات', name: 'الدفع والخصومات' },
        { id: 'اشتراكات', name: 'الاشتراكات' },
        { id: 'شيفات', name: 'الشيفات' }
    ];
    // Filter FAQs based on search term and category
    useEffect(() => {
        let result = faqs;
        // Filter by search term
        if (searchTerm) {
            result = result.filter(faq => faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                faq.answer.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        // Filter by category
        if (selectedCategory !== 'الكل') {
            result = result.filter(faq => faq.category === selectedCategory);
        }
        setFilteredFaqs(result);
    }, [searchTerm, selectedCategory, faqs]);
    const toggleAccordion = (id) => {
        if (expandedId === id) {
            setExpandedId(null);
        }
        else {
            setExpandedId(id);
        }
    };
    const handleBackToHome = () => {
        window.location.hash = '#/';
    };
    return (_jsx("div", { className: "faq-page", children: _jsxs("div", { className: "faq-container", children: [_jsxs("div", { className: "faq-header", children: [_jsx("h1", { children: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629" }), _jsx("p", { children: "\u0625\u062C\u0627\u0628\u0627\u062A \u0644\u0623\u0647\u0645 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u062D\u0648\u0644 \u0633\u0641\u0631\u0629" })] }), _jsx("div", { className: "search-box", children: _jsxs("div", { className: "search-input-wrapper", children: [_jsx("svg", { className: "search-icon", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" }) }), _jsx("input", { type: "text", className: "search-input", placeholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0633\u0624\u0627\u0644...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value) })] }) }), _jsx("div", { className: "category-filter", children: _jsx("div", { className: "category-buttons", children: categories.map((category) => (_jsx("button", { className: `category-btn ${selectedCategory === category.id ? 'active' : ''}`, onClick: () => setSelectedCategory(category.id), children: category.name }, category.id))) }) }), _jsx("div", { className: "faq-accordion", children: filteredFaqs.length > 0 ? (filteredFaqs.map((faq) => (_jsxs("div", { className: "faq-item", children: [_jsxs("button", { className: `faq-question ${expandedId === faq.id ? 'expanded' : ''}`, onClick: () => toggleAccordion(faq.id), children: [_jsx("span", { className: "question-text", children: faq.question }), _jsx("svg", { className: `chevron ${expandedId === faq.id ? 'rotated' : ''}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })] }), expandedId === faq.id && (_jsx("div", { className: "faq-answer show", children: _jsx("p", { children: faq.answer }) }))] }, faq.id)))) : (_jsx("div", { className: "no-results", children: _jsx("p", { children: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0628\u062D\u062B\u0643" }) })) }), _jsxs("div", { className: "help-section", children: [_jsx("p", { children: "\u0644\u0633\u0647 \u0639\u0646\u062F\u0643 \u0633\u0624\u0627\u0644\u061F" }), _jsx("button", { className: "help-button", onClick: handleBackToHome, children: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629" })] })] }) }));
};
export default FaqPage;
