import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { packagesData } from '../data/packages';
import './packages-page.css';
import './packages-page.css';
const PackagesPage = () => {
    const [selectedPackages, setSelectedPackages] = useState(new Set());
    useEffect(() => {
        const savedPackages = localStorage.getItem('باقاتي');
        if (savedPackages) {
            try {
                const parsed = JSON.parse(savedPackages);
                if (Array.isArray(parsed)) {
                    setSelectedPackages(new Set(parsed));
                }
            }
            catch (error) {
                console.error('Error parsing saved packages:', error);
            }
        }
    }, []);
    const handlePackageSelect = (packageId) => {
        const newSelected = new Set(selectedPackages);
        if (newSelected.has(packageId)) {
            newSelected.delete(packageId);
        }
        else {
            newSelected.add(packageId);
        }
        setSelectedPackages(newSelected);
        localStorage.setItem('باقاتي', JSON.stringify(Array.from(newSelected)));
    };
    const isPackageSelected = (packageId) => {
        return selectedPackages.has(packageId);
    };
    return (_jsxs("div", { className: "packages-container", children: [_jsx("h1", { className: "packages-title", children: "\u0627\u0644\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u062C\u0627\u0647\u0632\u0629" }), _jsx("div", { className: "packages-grid", children: packagesData.map((pkg) => (_jsxs("div", { className: "package-card", children: [_jsxs("div", { className: "package-header", children: [_jsx("h3", { className: "package-name", children: pkg.name }), _jsxs("div", { className: "package-info", children: [_jsxs("span", { className: "package-people", children: [pkg.people, " \u0641\u0631\u062F"] }), _jsxs("span", { className: "package-price", children: [pkg.price, " \u062C\u0646\u064A\u0647"] })] })] }), _jsxs("div", { className: "package-content", children: [_jsxs("div", { className: "package-dishes", children: [_jsx("h4", { className: "dishes-title", children: "\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u0636\u0645\u0646\u0629:" }), _jsx("ul", { className: "dishes-list", children: pkg.dishes.map((dish, index) => (_jsx("li", { className: "dish-item", children: dish }, index))) })] }), _jsxs("div", { className: "package-chef", children: [_jsx("span", { className: "chef-label", children: "\u0627\u0644\u0634\u064A\u0641:" }), _jsx("span", { className: "chef-name", children: pkg.chef })] })] }), _jsx("button", { className: `package-button ${isPackageSelected(pkg.id) ? 'selected' : ''}`, onClick: () => handlePackageSelect(pkg.id), children: isPackageSelected(pkg.id) ? 'تم اختيار الباقة ✓' : 'اطلب الباقة' })] }, pkg.id))) })] }));
};
export default PackagesPage;
