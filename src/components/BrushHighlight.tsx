import React from 'react';

interface BrushHighlightProps {
  children: React.ReactNode;
  color?: string; // Hex or Tailwind color class
  className?: string;
  variant?: 'swipe' | 'marker' | 'underline';
}

export const BrushHighlight: React.FC<BrushHighlightProps> = ({
  children,
  color = '#ffd700',
  className = '',
  variant = 'swipe',
}) => {
  return (
    <span className={`relative inline-block z-10 px-1.5 ${className}`}>
      <span className="relative z-10">{children}</span>
      
      {variant === 'swipe' && (
        <svg
          className="absolute -inset-x-2 bottom-0.5 top-1 w-[calc(100%+16px)] h-[calc(100%+2px)] -z-10 pointer-events-none opacity-85"
          viewBox="0 0 280 40"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 22C42 16 112 11 182 12C218 12.5 254 15 273 18C279 19 278 27 271 28C222 35 128 36 62 35C35 34.5 12 31 6 27C3 25 3 22.3 5 22Z"
            fill={color}
          />
          <path
            d="M12 28C55 22 135 19 205 20C235 20.5 265 23 275 25C278 25.5 277 29.5 271 30C225 34 135 35 72 34C48 33.5 22 31 13 29.5C11 29 11 28.2 12 28Z"
            fill={color}
            opacity="0.75"
          />
        </svg>
      )}

      {variant === 'marker' && (
        <svg
          className="absolute -inset-x-2 -bottom-1 -top-1 w-[calc(100%+16px)] h-[calc(100%+8px)] -z-10 pointer-events-none opacity-90"
          viewBox="0 0 300 50"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 32C45 20 120 12 195 15C235 16.5 275 22 292 26C298 27.5 296 36 288 38C232 49 125 50 52 48C28 47.3 10 43 5 38C3 36 3.8 32.7 6 32Z"
            fill={color}
          />
        </svg>
      )}

      {variant === 'underline' && (
        <svg
          className="absolute -inset-x-1 -bottom-2 w-[calc(100%+8px)] h-4 -z-10 pointer-events-none opacity-90"
          viewBox="0 0 200 20"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 14C50 6 120 4 195 10C199 10.3 198 15 192 15.5C130 20 50 19 5 16.5C1 16.3 1 14.3 3 14Z"
            fill={color}
          />
        </svg>
      )}
    </span>
  );
};
