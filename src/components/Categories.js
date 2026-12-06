import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const categories = [
    'الكل',
    'مشويات',
    'محاشي',
    'حلويات',
    'فطار',
    'أكل صحي',
    'عزومات'
];
const Categories = ({ selectedCategory, onSelectCategory }) => {
    const handleCategoryClick = (category) => {
        if (category === 'الكل') {
            onSelectCategory('الكل');
            return;
        }
        if (selectedCategory === category) {
            onSelectCategory('الكل');
            return;
        }
        onSelectCategory(category);
    };
    return (_jsx("section", { className: "categories", id: "categories", children: _jsxs("div", { className: "categories-container", children: [_jsx("h2", { children: "\u062A\u0635\u0641\u062D \u062D\u0633\u0628 \u0627\u0644\u0641\u0626\u0627\u062A" }), _jsx("div", { className: "categories-grid", children: categories.map((category) => (_jsx("button", { type: "button", className: `category-btn ${selectedCategory === category ? 'active' : ''}`, onClick: () => handleCategoryClick(category), children: category }, category))) })] }) }));
};
export default Categories;
