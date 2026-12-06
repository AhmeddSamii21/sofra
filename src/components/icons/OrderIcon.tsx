import type { CSSProperties } from 'react';

interface OrderIconProps {
  className?: string;
  style?: CSSProperties;
}

const OrderIcon = ({ className = "w-5 h-5", style }: OrderIconProps) => {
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
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
      />
    </svg>
  );
};

export default OrderIcon;