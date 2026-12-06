import type { CSSProperties } from 'react';

interface ChefIconProps {
  className?: string;
  style?: CSSProperties;
}

const ChefIcon = ({ className = "w-5 h-5", style }: ChefIconProps) => {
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
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
      />
    </svg>
  );
};

export default ChefIcon;