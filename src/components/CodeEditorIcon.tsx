import React from 'react';

interface CodeEditorIconProps {
  className?: string;
  size?: number | string;
}

export default function CodeEditorIcon({ className = 'w-4 h-4', size = '100%' }: CodeEditorIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id="code-editor-icon-svg"
    >
      {/* Glowing border glow overlay */}
      <rect x="0.5" y="0.5" width="63" height="63" rx="12" fill="#030008" stroke="#1e1b4b" strokeWidth="1" />
      
      {/* Subtle outer neon halo mimic */}
      <rect x="1.5" y="1.5" width="61" height="61" rx="11" stroke="#0ea5e9" strokeWidth="1" opacity="0.3" />

      {/* IDE Top Window Accent Controls (3 dots: red, orange, green) */}
      <circle cx="12" cy="12" r="2" fill="#f43f5e" />
      <circle cx="18" cy="12" r="2" fill="#f59e0b" />
      <circle cx="24" cy="12" r="2" fill="#10b981" />

      {/* Editor Line Numbers or Left Sidebar Separator */}
      <line x1="30" y1="20" x2="30" y2="54" stroke="#1e133c" strokeWidth="1" />
      
      {/* Fake minuscule Line Numbers */}
      <rect x="8" y="21" width="4" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="26" width="3" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="31" width="4" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="36" width="2" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="41" width="4" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="46" width="3" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />
      <rect x="8" y="51" width="4" height="1.5" rx="0.5" fill="#4338ca" opacity="0.4" />

      {/* Simulated detailed multicolored code syntax lines inspired by the user uploaded IDE screenshot */}
      
      {/* Line 1 - Blue & Cyan */}
      <rect x="36" y="21" width="8" height="2" rx="0.75" fill="#0ea5e9" />
      <rect x="46" y="21" width="10" height="2" rx="0.75" fill="#3b82f6" />

      {/* Line 2 - Yellow/Orange (const action) */}
      <rect x="36" y="26" width="12" height="2" rx="0.75" fill="#f59e0b" />
      <rect x="50" y="26" width="6" height="2" rx="0.75" fill="#0ea5e9" />

      {/* Line 3 - Red/Coral Function */}
      <rect x="36" y="31" width="18" height="2" rx="0.75" fill="#f43f5e" />

      {/* Line 4 - Indented Green parameter block */}
      <rect x="42" y="36" width="14" height="2" rx="0.75" fill="#10b981" fillOpacity="0.9" />

      {/* Line 5 - Indigo content string */}
      <rect x="42" y="41" width="10" height="2" rx="0.75" fill="#818cf8" />

      {/* Line 6 - Cyan return token */}
      <rect x="42" y="46" width="8" height="2" rx="0.75" fill="#06b6d4" />

      {/* Line 7 - Closing scope */}
      <rect x="36" y="51" width="6" height="2" rx="0.75" fill="#f59e0b" />
    </svg>
  );
}
