import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const Hero = ({ searchValue, onSearch }) => {
    const handleSearch = (e) => {
        e.preventDefault();
    };
    return (_jsxs("section", { className: "hero", id: "home", children: [_jsx("h1", { children: "\u0623\u0641\u0636\u0644 \u0648\u062C\u0628\u0627\u062A \u0645\u0646\u0632\u0644\u064A\u0629 \u0637\u0627\u0632\u062C\u0629" }), _jsx("p", { children: "\u0627\u0637\u0644\u0628 \u0645\u0646 \u0623\u0634\u0647\u0631 \u0627\u0644\u0634\u064A\u0641\u0627\u062A \u0641\u064A \u0645\u0646\u0637\u0642\u062A\u0643 \u0648\u0627\u0633\u062A\u0645\u062A\u0639 \u0628\u0623\u0634\u0647\u0649 \u0627\u0644\u0623\u0637\u0628\u0627\u0642" }), _jsxs("form", { onSubmit: handleSearch, className: "search-box", children: [_jsx("svg", { className: "search-icon", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: _jsx("path", { d: "M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }), _jsx("input", { type: "text", className: "search-input", placeholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0637\u0628\u0642 \u0623\u0648 \u0634\u064A\u0641...", value: searchValue, onChange: (e) => {
                            onSearch(e.target.value);
                        }, "aria-label": "\u0627\u0628\u062D\u062B \u0639\u0646 \u0634\u064A\u0641 \u0623\u0648 \u0637\u0628\u0642" })] })] }));
};
export default Hero;
