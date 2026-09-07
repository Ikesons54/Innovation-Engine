import React from 'react';

interface FrameworksXPlusLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  theme?: 'dark' | 'light';
}

/**
 * Official Frameworks x+ (FWXplus) vector logo component
 * Modeled with high precision after the brand identity:
 * - 3D isometric wireframe cube structure ("F" face on the left, grid armature inside)
 * - Luminous cyan-teal front isometric diamond face with bold stylized "X" and elevated "+" exponent
 * - Vibrant neon cyan glow effect
 */
export const FrameworksXPlusLogo: React.FC<FrameworksXPlusLogoProps> = ({
  className = '',
  size = 40,
  showText = false,
  theme = 'dark',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Precision SVG Emblem */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
        aria-label="Frameworks x+ Logo"
      >
        <defs>
          {/* Cyan glow filter */}
          <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Neon cyan gradient */}
          <linearGradient id="cyan-face-grad" x1="55" y1="35" x2="145" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>

          {/* Subtle translucent face fill */}
          <linearGradient id="face-translucent" x1="60" y1="40" x2="140" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* --- LEFT & TOP ISOMETRIC CUBE WIREFRAME (Slate/Gunmetal) --- */}
        {/* Top isometric plane grid */}
        <path
          d="M 60 40 L 95 20 L 130 40 L 95 60 Z"
          stroke="#475569"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeDasharray="none"
          opacity="0.75"
        />
        <path d="M 77.5 30 L 112.5 50" stroke="#475569" strokeWidth="1.5" opacity="0.6" />
        <path d="M 112.5 30 L 77.5 50" stroke="#475569" strokeWidth="1.5" opacity="0.6" />

        {/* Left isometric plane (The "F" face & scaffolding) */}
        <path
          d="M 25 60 L 60 40 L 60 100 L 25 120 Z"
          stroke="#475569"
          strokeWidth="2"
          strokeLinejoin="round"
          opacity="0.85"
        />
        {/* Internal scaffolding ribs on left */}
        <path d="M 42.5 50 L 42.5 110" stroke="#334155" strokeWidth="1.5" />
        <path d="M 25 90 L 60 70" stroke="#334155" strokeWidth="1.5" />

        {/* The prominent "F" glyph on the left face */}
        <path
          d="M 33 112 L 33 68 L 53 57 M 33 87 L 48 78"
          stroke="#94a3b8"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Internal 3D cube center axis lines */}
        <path d="M 60 40 L 95 60 L 95 120" stroke="#334155" strokeWidth="1.5" opacity="0.6" />

        {/* --- RIGHT FRONT LUMINOUS CYAN ISOMETRIC FACE ("X+") --- */}
        {/* Diamond Face Border & Glow */}
        <polygon
          points="60,60 95,40 130,60 95,120"
          fill="url(#face-translucent)"
        />
        <polygon
          points="60,60 95,40 130,60 95,120"
          stroke="#22d3ee"
          strokeWidth="3.5"
          strokeLinejoin="round"
          filter="url(#cyan-glow)"
        />

        {/* Internal facets of the luminous diamond (faceted crystalline cuts) */}
        <path
          d="M 60 60 L 130 60"
          stroke="#06b6d4"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        <path
          d="M 95 40 L 95 120"
          stroke="#06b6d4"
          strokeWidth="1.5"
          strokeOpacity="0.7"
        />
        <path
          d="M 60 60 L 112.5 90"
          stroke="#0891b2"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path
          d="M 130 60 L 77.5 90"
          stroke="#0891b2"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />

        {/* The Bold Stylized "X" over the cyan face */}
        <g filter="url(#cyan-glow)">
          {/* Stroke 1: Top-Left to Bottom-Right */}
          <path
            d="M 72 56 L 118 104"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Stroke 2: Top-Right to Bottom-Left */}
          <path
            d="M 118 56 L 72 104"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Cyan core highlight */}
          <path
            d="M 72 56 L 118 104"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 118 56 L 72 104"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* The Glowing "+" Exponent Symbol (Top Right of the X) */}
        <g filter="url(#cyan-glow)">
          {/* Vertical bar of the + */}
          <path
            d="M 124 24 L 124 46"
            stroke="#22d3ee"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 124 24 L 124 46"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Horizontal bar of the + */}
          <path
            d="M 113 35 L 135 35"
            stroke="#22d3ee"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 113 35 L 135 35"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Optional Brand Typography Pair */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span
              className={`font-sans font-black tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-stone-900'
              } text-base sm:text-lg`}
            >
              Frameworks
            </span>
            <span className="font-sans font-black text-cyan-400 text-base sm:text-lg drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
              x+
            </span>
          </div>
          <span className="text-[11px] font-medium tracking-wide text-stone-400 mt-1">
            Analyze. Structure. Execute.
          </span>
        </div>
      )}
    </div>
  );
};
