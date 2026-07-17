import React from 'react';

interface LogoProps {
  className?: string;
  lightText?: boolean;
  showText?: boolean;
}

export default function Logo({ className = '', lightText = false, showText = true }: LogoProps) {
  const textColor = lightText ? 'text-white' : 'text-primary';
  const subColor = lightText ? 'text-gold' : 'text-accent';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Icon Group */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE8A3" />
            <stop offset="50%" stopColor="#C7A351" />
            <stop offset="100%" stopColor="#8A6421" />
          </linearGradient>
          <linearGradient id="redGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF4D4D" />
            <stop offset="100%" stopColor="#A6141A" />
          </linearGradient>
        </defs>

        {/* Outer Circular Frame */}
        <circle cx="50" cy="50" r="46" stroke="url(#goldGrad)" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="42" stroke="url(#goldGrad)" strokeWidth="0.5" strokeDasharray="3 3" />

        {/* Center: Lord Venkateshwara Namam */}
        {/* Left and Right white path of Namam */}
        <path
          d="M 38 35 C 38 65, 45 68, 50 68 C 55 68, 62 65, 62 35 L 57 35 C 57 58, 53 61, 50 61 C 47 61, 43 58, 43 35 Z"
          fill="#FFFFFF"
          stroke="url(#goldGrad)"
          strokeWidth="0.75"
        />
        {/* Center Red Tilak / Kasturi */}
        <path
          d="M 50 32 C 47.5 32, 47 48, 47 55 C 47 59, 50 62, 50 62 C 50 62, 53 59, 53 55 C 53 48, 52.5 32, 50 32 Z"
          fill="url(#redGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="0.5"
        />
        {/* Bottom Lotus Base */}
        <path
          d="M 35 70 C 35 70, 42 76, 50 76 C 58 76, 65 70, 65 70 C 65 70, 58 73, 50 73 C 42 73, 35 70, 35 70 Z"
          fill="url(#goldGrad)"
        />
        <circle cx="50" cy="80" r="2" fill="url(#goldGrad)" />

        {/* Left Side: Sudarshana Chakra */}
        <g transform="translate(12, 38) scale(0.55)">
          <circle cx="20" cy="20" r="16" stroke="url(#goldGrad)" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="6" fill="url(#goldGrad)" />
          {/* Spokes */}
          <line x1="20" y1="4" x2="20" y2="36" stroke="url(#goldGrad)" strokeWidth="1.5" />
          <line x1="4" y1="20" x2="36" y2="20" stroke="url(#goldGrad)" strokeWidth="1.5" />
          <line x1="8.7" y1="8.7" x2="31.3" y2="31.3" stroke="url(#goldGrad)" strokeWidth="1" />
          <line x1="8.7" y1="31.3" x2="31.3" y2="8.7" stroke="url(#goldGrad)" strokeWidth="1" />
          {/* Outer flames */}
          <path d="M 20 0 L 17 5 L 23 5 Z" fill="url(#goldGrad)" />
          <path d="M 20 40 L 17 35 L 23 35 Z" fill="url(#goldGrad)" />
          <path d="M 0 20 L 5 17 L 5 23 Z" fill="url(#goldGrad)" />
          <path d="M 40 20 L 35 17 L 35 23 Z" fill="url(#goldGrad)" />
        </g>

        {/* Right Side: Panchajanya Conch */}
        <g transform="translate(68, 38) scale(0.55)">
          <path
            d="M 12 12 C 12 5, 22 5, 25 5 C 32 5, 38 10, 38 20 C 38 32, 30 36, 25 38 L 22 38 C 22 34, 12 28, 12 20 Z"
            fill="#FFFFFF"
            stroke="url(#goldGrad)"
            strokeWidth="2"
          />
          <path d="M 25 5 L 23 12 C 26 15, 30 18, 38 20" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none" />
          <path d="M 13 18 C 18 20, 22 20, 27 18" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none" />
          <path d="M 14 24 C 18 25, 22 25, 26 23" stroke="url(#goldGrad)" strokeWidth="1" fill="none" />
        </g>
      </svg>

      {/* Text Group */}
      {showText && (
        <div className="flex flex-col flex-shrink-0">
          <span className={`font-display text-xs md:text-sm font-bold tracking-wider leading-none ${textColor}`}>
            SRI VENKATESHWARA
          </span>
          <span className={`font-heading text-[8px] md:text-[9px] font-bold tracking-[0.25em] leading-tight mt-1.5 ${subColor}`}>
            REAL ESTATE
          </span>
        </div>
      )}
    </div>
  );
}
