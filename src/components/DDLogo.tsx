import React from 'react';

interface DDLogoProps {
  className?: string;
  size?: number | string;
}

export default function DDLogo({ className = 'w-10 h-10', size = '100%' }: DDLogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id="dd-study-hub-logo"
    >
      {/* Pitch-black background circle/container */}
      <rect width="200" height="200" rx="44" fill="#000000" />

      {/* Decorative inner subtle dark glow/border ring */}
      <rect x="2" y="2" width="196" height="196" rx="42" stroke="url(#borderGrad)" strokeWidth="1.5" opacity="0.6" />

      {/* Main assembly with mask & composition */}
      <g mask="url(#logoMask)">
        {/* The main bold D shape with punchout */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 58,45 L 122,45 C 162,45 186,68 186,100 C 186,132 162,155 122,155 L 58,155 Z M 92,72 L 92,128 L 122,128 C 138,128 150,118 150,100 C 150,82 138,72 122,72 Z"
          fill="url(#redGrad)"
        />
      </g>

      {/* The dynamic sharp slash shards that cross the black gap */}
      <path
        d="M 52,132 L 144,98 L 88,148 Z"
        fill="url(#redGrad)"
      />

      {/* Gradient & Mask definitions */}
      <defs>
        {/* Dynamic diagonal slash mask */}
        <mask id="logoMask">
          {/* Default visible white area */}
          <rect width="200" height="200" fill="#FFFFFF" />
          {/* Black diagonal cutting line representing the knife slash */}
          <rect
            x="-40"
            y="98"
            width="280"
            height="18"
            fill="#000000"
            transform="rotate(-21, 100, 100)"
          />
        </mask>

        {/* Rich vibrant red-to-dark-red metallic gradient */}
        <linearGradient id="redGrad" x1="58" y1="45" x2="186" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff1e1e" />
          <stop offset="30%" stopColor="#e30013" />
          <stop offset="70%" stopColor="#ab000d" />
          <stop offset="100%" stopColor="#630004" />
        </linearGradient>

        {/* Soft elegant neon stroke gradient */}
        <linearGradient id="borderGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff3b3b" />
          <stop offset="50%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
    </svg>
  );
}
