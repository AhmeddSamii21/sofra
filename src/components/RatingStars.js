import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { StarIcon } from './icons/index';
const STAR_SIZE = 16;
const STAR_GAP = 2;
const STAR_ROW_WIDTH = STAR_SIZE * 5 + STAR_GAP * 4;
const RatingStars = ({ rating }) => {
    const fillPercent = Math.max(0, Math.min(100, (rating / 5) * 100));
    const starStyle = { width: STAR_SIZE, height: STAR_SIZE, flexShrink: 0 };
    return (_jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' }, "aria-label": `التقييم ${rating} من 5`, role: "img", children: [_jsxs("span", { style: {
                    position: 'relative',
                    display: 'inline-block',
                    width: STAR_ROW_WIDTH,
                    height: STAR_SIZE,
                    direction: 'ltr',
                    verticalAlign: 'middle',
                }, children: [_jsx("span", { style: { display: 'flex', gap: STAR_GAP, color: '#d1d5db' }, children: Array.from({ length: 5 }, (_, i) => (_jsx(StarIcon, { filled: false, style: starStyle }, `empty-${i}`))) }), _jsx("span", { style: {
                            display: 'flex',
                            gap: STAR_GAP,
                            color: '#f59e0b',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            overflow: 'hidden',
                            width: `${fillPercent}%`,
                            whiteSpace: 'nowrap',
                            pointerEvents: 'none',
                        }, children: Array.from({ length: 5 }, (_, i) => (_jsx(StarIcon, { filled: true, style: starStyle }, `filled-${i}`))) })] }), _jsx("span", { style: { fontSize: '14px', fontWeight: 600, color: '#374151', lineHeight: 1 }, children: rating.toFixed(1) })] }));
};
export default RatingStars;
