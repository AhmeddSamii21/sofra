import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import './ChefsMapPage.css';
import { chefs } from '../data/chefs';
const ChefsMapPage = () => {
    const [selectedArea, setSelectedArea] = useState('الكل');
    const [hoveredChef, setHoveredChef] = useState(null);
    const [chefMarkers, setChefMarkers] = useState([]);
    // Define positions for each area on the map
    const areaPositions = {
        'الكل': { x: 50, y: 50 },
        'القاهرة': { x: 40, y: 30 },
        'الجيزة': { x: 30, y: 50 },
        'أكتوبر': { x: 20, y: 40 },
        'مدينة نصر': { x: 50, y: 40 },
        'المعادي': { x: 45, y: 55 },
        'التجمع': { x: 70, y: 45 },
        'حلوان': { x: 40, y: 70 },
        'شبرا': { x: 60, y: 30 }
    };
    useEffect(() => {
        // Create chef markers with positions
        const markers = chefs.map(chef => {
            const areaPos = areaPositions[chef.area] || areaPositions['الكل'];
            // Add some randomness to prevent overlap
            const x = areaPos.x + (Math.random() - 0.5) * 15;
            const y = areaPos.y + (Math.random() - 0.5) * 15;
            return {
                id: chef.id,
                name: chef.name,
                area: chef.area,
                x: Math.max(10, Math.min(90, x)), // Keep within bounds
                y: Math.max(10, Math.min(90, y)), // Keep within bounds
                rating: chef.rating
            };
        });
        setChefMarkers(markers);
    }, []);
    const filteredChefs = selectedArea === 'الكل'
        ? chefs
        : chefs.filter(chef => chef.area === selectedArea);
    const getChefById = (id) => chefs.find(chef => chef.id === id);
    return (_jsxs("div", { className: "\u0635\u0641\u062D\u0629-\u0627\u0644\u062E\u0631\u064A\u0637\u0629", children: [_jsxs("section", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("h1", { children: "\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0634\u064A\u0641\u0627\u062A" }), _jsx("p", { children: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0634\u064A\u0641\u0627\u062A\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0641\u064A \u0645\u0646\u0627\u0637\u0642\u0643" })] }), _jsxs("section", { className: "\u0634\u0628\u0643\u0629-\u0623\u0642\u0633\u0627\u0645", children: [_jsx("div", { className: "\u0641\u0644\u062A\u0631-\u0645\u0646\u0627\u0637\u0642", children: _jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsx("h2", { children: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0646\u0637\u0642\u0629" }), _jsxs("div", { className: "\u0623\u0632\u0631\u0627\u0631-\u0627\u0644\u0645\u0646\u0627\u0637\u0642", children: [_jsx("button", { className: `زر-منطقة ${selectedArea === 'الكل' ? 'محدد' : ''}`, onClick: () => setSelectedArea('الكل'), children: "\u0627\u0644\u0643\u0644" }), Array.from(new Set(chefs.map(chef => chef.area))).map(area => (_jsx("button", { className: `زر-منطقة ${selectedArea === area ? 'محدد' : ''}`, onClick: () => setSelectedArea(area), children: area }, area)))] })] }) }), _jsx("div", { className: "\u062E\u0631\u064A\u0637\u0629-\u0627\u0644\u0634\u064A\u0641\u0627\u062A", children: _jsx("div", { className: "\u062E\u0631\u064A\u0637\u0629-\u062E\u0644\u0641\u064A\u0629", children: _jsxs("svg", { viewBox: "0 0 100 100", className: "\u062E\u0631\u064A\u0637\u0629-\u0633\u0641\u0631\u064A", children: [_jsx("rect", { x: "0", y: "0", width: "100", height: "100", className: "\u062E\u0631\u064A\u0637\u0629-\u062E\u0644\u0641\u064A\u0629-\u0631\u0633\u0645\u064A\u0629" }), Object.entries(areaPositions).map(([area, pos]) => {
                                        if (area === 'الكل')
                                            return null;
                                        const chefsInArea = chefs.filter(chef => chef.area === area);
                                        return (_jsxs("g", { children: [_jsx("circle", { cx: pos.x, cy: pos.y, r: "3", className: "\u062F\u0627\u0626\u0631\u0629-\u0645\u0646\u0637\u0642\u0629" }), _jsx("text", { x: pos.x, y: pos.y - 5, textAnchor: "middle", className: "\u0646\u0635-\u0645\u0646\u0637\u0642\u0629", children: area }), _jsxs("text", { x: pos.x, y: pos.y + 8, textAnchor: "middle", className: "\u0646\u0635-\u0639\u062F\u062F-\u0627\u0644\u0634\u064A\u0641\u0627\u062A", children: [chefsInArea.length, " \u0634\u064A\u0641"] })] }, area));
                                    }), chefMarkers.map(marker => {
                                        const chef = getChefById(marker.id);
                                        if (!chef)
                                            return null;
                                        if (selectedArea !== 'الكل' && chef.area !== selectedArea) {
                                            return null;
                                        }
                                        return (_jsxs("g", { className: "\u0645\u062C\u0645\u0648\u0639\u0629-\u0634\u064A\u0641", onMouseEnter: () => setHoveredChef(marker.id), onMouseLeave: () => setHoveredChef(null), children: [_jsx("circle", { cx: marker.x, cy: marker.y, r: hoveredChef === marker.id ? "2.5" : "2", className: `دائرة-شيف ${hoveredChef === marker.id ? 'محددة' : ''}` }), hoveredChef === marker.id && (_jsx("foreignObject", { x: marker.x - 15, y: marker.y - 25, width: "30", height: "20", children: _jsxs("div", { className: "\u0645\u0637\u0648\u064A\u0629-\u0645\u0639\u0644\u0648\u0645\u0627\u062A-\u0627\u0644\u0634\u064A\u0641", children: [_jsx("div", { className: "\u0627\u0633\u0645-\u0627\u0644\u0634\u064A\u0641", children: chef.name }), _jsxs("div", { className: "\u062A\u0642\u064A\u064A\u0645-\u0627\u0644\u0634\u064A\u0641", children: ["\u2B50 ", chef.rating] })] }) }))] }, marker.id));
                                    })] }) }) }), _jsx("div", { className: "\u0642\u0627\u0626\u0645\u0629-\u0627\u0644\u0634\u064A\u0641\u0627\u062A", children: _jsxs("div", { className: "\u0628\u0637\u0627\u0642\u0629-\u0632\u062C\u0627\u062C\u064A\u0629", children: [_jsxs("h2", { children: ["\u0627\u0644\u0634\u064A\u0641\u0627\u062A \u0641\u064A ", selectedArea === 'الكل' ? 'جميع المناطق' : selectedArea] }), _jsx("div", { className: "\u0634\u064A\u0641\u0627\u062A-\u0642\u0627\u0626\u0645\u0629", children: filteredChefs.map(chef => (_jsxs("div", { className: "\u0634\u064A\u0641-\u0628\u0637\u0627\u0642\u0629", children: [_jsxs("div", { className: "\u0634\u064A\u0641-\u0645\u0639\u0644\u0648\u0645\u0627\u062A", children: [_jsx("h3", { className: "\u0627\u0633\u0645-\u0634\u064A\u0641", children: chef.name }), _jsx("div", { className: "\u0645\u0646\u0637\u0642\u0629-\u0634\u064A\u0641", children: chef.area }), _jsxs("div", { className: "\u062A\u0642\u064A\u064A\u0645-\u0634\u064A\u0641", children: ["\u2B50 ", chef.rating] }), _jsxs("div", { className: "\u0637\u0628\u0642-\u0645\u0645\u064A\u0632", children: ["\u0637\u0628\u0642 \u0645\u0645\u064A\u0632: ", chef.signatureDish] })] }), _jsxs("div", { className: "\u0634\u064A\u0641-\u062A\u0641\u0627\u0635\u064A\u0644", children: [_jsxs("div", { className: "\u0633\u0639\u0631-\u0628\u062F\u0627\u064A\u0629", children: ["\u0645\u0646 ", chef.startingPrice, " \u062C\u0646\u064A\u0647"] }), _jsx("div", { className: "\u0648\u0642\u062A-\u062A\u0648\u0635\u064A\u0644", children: chef.deliveryTime })] })] }, chef.id))) })] }) })] })] }));
};
export default ChefsMapPage;
