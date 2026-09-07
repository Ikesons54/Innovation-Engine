import React from 'react';

interface InnovationEngineLogoProps {
  className?: string;
  size?: number;
}

export const InnovationEngineLogo: React.FC<InnovationEngineLogoProps> = ({
  className = '',
  size = 32
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-md shadow-amber-500/20 text-stone-950 ${className}`}
      style={{ width: size, height: size }}
      aria-label="Innovation Engine Logo"
    >
      <svg
        width={size * 0.65}
        height={size * 0.65}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-stone-950 transform transition-transform hover:rotate-45 duration-500"
      >
        {/* Outer geometric precision diamond */}
        <path
          d="M12 2L21 12L12 22L3 12L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner engine turbine nodes */}
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
        <path d="M12 6V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 15V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
};
