import type { CSSProperties } from 'react';

interface OfferIconProps {
  className?: string;
  style?: CSSProperties;
}

const OfferIcon = ({ className = "w-5 h-5", style }: OfferIconProps) => {
  return (
    <svg 
      className={className} 
      style={style}
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
      />
    </svg>
  );
};

export default OfferIcon;