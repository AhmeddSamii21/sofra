import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState, useEffect } from 'react';
const Header = ({ cartCount, favoritesCount }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const menuRef = useRef(null);
    useEffect(() => {
        const closeMenu = () => {
            if (menuRef.current)
                menuRef.current.open = false;
        };
        window.addEventListener('hashchange', closeMenu);
        return () => window.removeEventListener('hashchange', closeMenu);
    }, []);
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);
    const toggleTheme = () => {
        const newTheme = !isDarkMode;
        setIsDarkMode(newTheme);
        if (newTheme) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    };
    return (_jsx("header", { className: "header", children: _jsxs("div", { className: "header-content", children: [_jsxs("div", { className: "logo", children: [_jsx("img", { src: import.meta.env.BASE_URL + 'logo.svg', alt: "\u0633\u0641\u0631\u0629", className: "logo-image" }), _jsx("span", { className: "logo-text", children: "\u0633\u0641\u0631\u0629" })] }), _jsx("nav", { children: _jsxs("ul", { className: "nav", children: [_jsx("li", { children: _jsx("a", { href: "#home", children: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" }) }), _jsx("li", { children: _jsx("a", { href: "#chefs", children: "\u0627\u0644\u0634\u064A\u0641\u0627\u062A" }) }), _jsx("li", { children: _jsx("a", { href: "#dishes", children: "\u0627\u0644\u0623\u0637\u0628\u0627\u0642" }) }), _jsx("li", { children: _jsx("a", { href: "#/contact", children: "\u062A\u0648\u0627\u0635\u0644" }) }), _jsx("li", { children: _jsx("a", { href: "#/map", children: "\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0634\u064A\u0641\u0627\u062A" }) }), _jsx("li", { children: _jsx("a", { href: "#/offers", children: "\u0639\u0631\u0648\u0636" }) }), _jsx("li", { children: _jsxs("a", { href: "#/favorites", className: "favorites-link", children: [_jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }), "\u0627\u0644\u0645\u0641\u0636\u0644\u0629", (favoritesCount ?? 0) > 0 && _jsx("span", { className: "favorites-badge", children: favoritesCount })] }) }), _jsx("li", { children: _jsxs("a", { href: "#/cart", className: "cart-link", children: [_jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l1.65 2.67a2 2 0 0 0 2.65 1.33H17a2 2 0 0 0 2-1.61l1.74-8.16A2 2 0 0 0 20.4 5H6.4a2 2 0 0 0-1.94 1.74z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }), (cartCount ?? 0) > 0 && _jsx("span", { className: "cart-badge", children: cartCount })] }) }), _jsx("li", { className: "nav-more", children: _jsxs("details", { ref: menuRef, children: [_jsx("summary", { children: "\u0627\u0644\u0645\u0632\u064A\u062F" }), _jsxs("ul", { className: "nav-menu", children: [_jsx("li", { children: _jsx("a", { href: "#/profile", children: "\u062D\u0633\u0627\u0628\u064A" }) }), _jsx("li", { children: _jsx("a", { href: "#/tracking", children: "\u062A\u062A\u0628\u0639 \u0627\u0644\u0637\u0644\u0628" }) }), _jsx("li", { children: _jsx("a", { href: "#/notifications", children: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" }) }), _jsx("li", { children: _jsx("a", { href: "#/subscriptions", children: "\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A" }) }), _jsx("li", { children: _jsx("a", { href: "#/join-chef", children: "\u0627\u0646\u0636\u0645 \u0643\u0634\u064A\u0641" }) }), _jsx("li", { children: _jsx("a", { href: "#/chef-dashboard", children: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0634\u064A\u0641" }) }), _jsx("li", { children: _jsx("a", { href: "#/faq", children: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629" }) }), _jsx("li", { children: _jsx("a", { href: "#/packages", children: "\u0627\u0644\u0628\u0627\u0642\u0627\u062A" }) }), _jsx("li", { children: _jsx("a", { href: "#/points", children: "\u0646\u0642\u0627\u0637\u064A" }) }), _jsx("li", { children: _jsx("a", { href: "#/dish-of-the-day", children: "\u0637\u0628\u0642 \u0627\u0644\u064A\u0648\u0645" }) }), _jsx("li", { children: _jsx("a", { href: "#/about", children: "\u0645\u0646 \u0646\u062D\u0646" }) }), _jsx("li", { children: _jsx("a", { href: "#/terms", children: "\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0623\u062D\u0643\u0627\u0645" }) })] })] }) })] }) }), _jsx("button", { className: "theme-toggle", onClick: toggleTheme, children: isDarkMode ? (_jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { d: "M12 3V5M12 19V21M5 12H3M21 12H19M5.64 5.64L4.22 4.22M19.78 19.78L18.36 18.36M18.36 5.64L19.78 4.22M4.22 19.78L5.64 18.36M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7Z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) })) : (_jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: _jsx("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) })) })] }) }));
};
export default Header;
