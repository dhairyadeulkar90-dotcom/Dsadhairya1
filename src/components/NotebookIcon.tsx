import React from 'react';

interface NotebookIconProps {
  className?: string;
  size?: number | string;
}

export default function NotebookIcon({ className = 'w-4 h-4', size = '100%' }: NotebookIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id="notebook-spiral-icon-svg"
    >
      {/* Background soft shadow/wooden desk mimic tone */}
      <rect x="2" y="6" width="60" height="54" rx="6" fill="#1b122e" opacity="0.3" filter="blur(1px)" />

      {/* Main card/notepad background - stylized warm cream off-white page exactly like the notepad */}
      <rect x="8" y="12" width="48" height="46" rx="4" fill="#fafafa" stroke="#e4e4e7" strokeWidth="1" />
      
      {/* Inside margins of the notepad page */}
      <line x1="16" y1="20" x2="16" y2="52" stroke="#f43f5e" strokeWidth="1" opacity="0.35" />
      
      {/* Rules / Lines representing written text inside the notepad */}
      <line x1="22" y1="24" x2="48" y2="24" stroke="#e4e4e7" strokeWidth="1" />
      <line x1="22" y1="30" x2="44" y2="30" stroke="#e4e4e7" strokeWidth="1" />
      <line x1="22" y1="36" x2="48" y2="36" stroke="#e4e4e7" strokeWidth="1" />
      <line x1="22" y1="42" x2="42" y2="42" stroke="#e4e4e7" strokeWidth="1" />
      <line x1="22" y1="48" x2="46" y2="48" stroke="#e4e4e7" strokeWidth="1" />

      {/* Top Spiral Binding Loops (matching the exact notepad rings) */}
      {/* Loop 1 */}
      <rect x="13" y="10" width="3" height="4" rx="1.5" fill="#4b5563" />
      <path d="M 13,12 C 13,5 16,5 16,12" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="14" y="6" width="1" height="7" fill="#9ca3af" />

      {/* Loop 2 */}
      <rect x="21" y="10" width="3" height="4" rx="1.5" fill="#4b5563" />
      <path d="M 21,12 C 21,5 24,5 24,12" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="22" y="6" width="1" height="7" fill="#9ca3af" />

      {/* Loop 3 */}
      <rect x="29" y="10" width="3" height="4" rx="1.5" fill="#4b5563" />
      <path d="M 29,12 C 29,5 32,5 32,12" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="30" y="6" width="1" height="7" fill="#9ca3af" />

      {/* Loop 4 */}
      <rect x="37" y="10" width="3" height="4" rx="1.5" fill="#4b5563" />
      <path d="M 37,12 C 37,5 40,5 40,12" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="38" y="6" width="1" height="7" fill="#9ca3af" />

      {/* Loop 5 */}
      <rect x="45" y="10" width="3" height="4" rx="1.5" fill="#4b5563" />
      <path d="M 45,12 C 45,5 48,5 48,12" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="46" y="6" width="1" height="7" fill="#9ca3af" />
    </svg>
  );
}
