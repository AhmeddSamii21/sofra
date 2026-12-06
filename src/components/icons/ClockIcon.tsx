import type { CSSProperties } from 'react';

interface ClockIconProps {
  className?: string;
  style?: CSSProperties;
}

const ClockIcon = ({ className = "w-5 h-5", style }: ClockIconProps) => {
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
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
      />
    </svg>
  );
};

export default ClockIcon;
