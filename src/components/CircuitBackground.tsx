import React from 'react';

export default function CircuitBackground() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0 bg-[#04010a]">
      {/* Complex Circuit Board Motherboard SVG Layer */}
      <svg
        className="w-full h-full opacity-35"
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        id="cyber-circuit-background"
      >
        <defs>
          {/* Neon cyan glow effect */}
          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Deep blue pulse glow effect */}
          <filter id="blueGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core metallic plate gradient */}
          <linearGradient id="cpuGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Subtle Grid repeating pattern */}
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2e1065" strokeWidth="0.5" opacity="0.3" />
            <circle cx="40" cy="40" r="1" fill="#4d1d95" opacity="0.4" />
          </pattern>
        </defs>

        {/* Tech Grid Backdrop */}
        <rect width="1000" height="1000" fill="url(#gridPattern)" />

        {/* Ambient background accent glows */}
        <circle cx="500" cy="500" r="180" fill="#06b6d4" opacity="0.08" filter="url(#blueGlow)" />
        <circle cx="150" cy="200" r="120" fill="#3b82f6" opacity="0.05" filter="url(#blueGlow)" />
        <circle cx="850" cy="800" r="150" fill="#0891b2" opacity="0.06" filter="url(#cyanGlow)" />

        {/* ----------------- CIRCUIT PATHS & LEADS ----------------- */}
        <g stroke="url(#cyanBlueGrad)" strokeLinecap="round" opacity="0.9">
          
          {/* Top-Left Cluster */}
          <path d="M 500,420 L 500,320 L 400,220 L 150,220 L 100,270" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 480,430 L 420,370 L 420,290 L 320,190 L 50,190" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.8" />
          <path d="M 460,440 L 360,440 L 260,340 L 260,100" fill="none" stroke="#00d2ff" strokeWidth="1.2" />

          {/* Top-Right Cluster */}
          <path d="M 500,420 L 500,320 L 600,220 L 850,220 L 900,270" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 520,430 L 580,370 L 580,290 L 680,190 L 950,190" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.8" />
          <path d="M 540,440 L 640,440 L 740,340 L 740,100" fill="none" stroke="#00d2ff" strokeWidth="1.2" />

          {/* Bottom-Left Cluster */}
          <path d="M 500,580 L 500,680 L 400,780 L 150,780 L 100,730" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 480,570 L 420,630 L 420,710 L 320,810 L 50,810" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.8" />
          <path d="M 460,560 L 360,560 L 260,660 L 260,900" fill="none" stroke="#00d2ff" strokeWidth="1.2" />

          {/* Bottom-Right Cluster */}
          <path d="M 500,580 L 500,680 L 600,780 L 850,780 L 900,730" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 520,570 L 580,630 L 580,710 L 680,810 L 950,810" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.8" />
          <path d="M 540,560 L 640,560 L 740,660 L 740,900" fill="none" stroke="#00d2ff" strokeWidth="1.2" />

          {/* Center Lateral Branches */}
          <path d="M 420,500 L 250,500 L 200,450 L 50,450" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 420,480 L 290,480 L 240,430 L 240,320 M 240,430 L 100,430" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.70" />
          
          <path d="M 580,500 L 750,500 L 800,450 L 950,450" fill="none" stroke="#00d2ff" strokeWidth="1.5" filter="url(#cyanGlow)" />
          <path d="M 580,520 L 710,520 L 760,570 L 760,680 M 760,570 L 900,570" fill="none" stroke="#0099ff" strokeWidth="1" opacity="0.70" />
        </g>

        {/* ----------------- ELECTRON FLOW ANIMATION EFFECTS ----------------- */}
        {/* Animated glowing dots representing pulsing current flowing across buses */}
        <g fill="#00ffff" filter="url(#cyanGlow)">
          {/* Top-Left Electron */}
          <circle cx="0" cy="0" r="3.5">
            <animateMotion
              path="M 500,320 L 400,220 L 150,220 L 100,270"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Top-Right Electron */}
          <circle cx="0" cy="0" r="3">
            <animateMotion
              path="M 500,320 L 600,220 L 850,220 L 900,270"
              dur="8s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Bottom-Left Electron */}
          <circle cx="0" cy="0" r="3">
            <animateMotion
              path="M 500,680 L 400,780 L 150,780 L 100,730"
              dur="7s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Bottom-Right Electron */}
          <circle cx="0" cy="0" r="3.5">
            <animateMotion
              path="M 500,680 L 600,780 L 850,780 L 900,730"
              dur="9s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Center Left Branch Electron */}
          <circle cx="0" cy="0" r="3.2">
            <animateMotion
              path="M 420,500 L 250,500 L 200,450 L 50,450"
              dur="5s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Center Right Branch Electron */}
          <circle cx="0" cy="0" r="3.2">
            <animateMotion
              path="M 580,500 L 750,500 L 800,450 L 950,450"
              dur="5.5s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* ----------------- HARDWARE COMPONENTS (MEMORIES / TRANSISTORS) ----------------- */}
        {/* Memory slots and chip containers styled like motherboard logic gates */}
        <g fill="#0e0f24" stroke="#1e204a" strokeWidth="1.5">
          {/* Left-side controllers */}
          <rect x="80" y="300" width="40" height="90" rx="3" />
          <rect x="84" y="305" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="84" y="322" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="84" y="339" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="84" y="356" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="84" y="373" width="32" height="12" rx="1" fill="#1e1e3f" />

          {/* Right-side controllers */}
          <rect x="880" y="300" width="40" height="90" rx="3" />
          <rect x="884" y="305" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="884" y="322" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="884" y="339" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="884" y="356" width="32" height="12" rx="1" fill="#1e1e3f" />
          <rect x="884" y="373" width="32" height="12" rx="1" fill="#1e1e3f" />

          {/* Solid Capacitors / Resistor Matrices */}
          <circle cx="200" cy="150" r="8" fill="#1e1b4b" stroke="#3730a3" />
          <circle cx="220" cy="150" r="8" fill="#1e1b4b" stroke="#3730a3" />
          <circle cx="240" cy="150" r="8" fill="#1e1b4b" stroke="#3730a3" />

          <circle cx="760" cy="850" r="8" fill="#1e1b4b" stroke="#3730a3" />
          <circle cx="780" cy="850" r="8" fill="#1e1b4b" stroke="#3730a3" />
          <circle cx="800" cy="850" r="8" fill="#1e1b4b" stroke="#3730a3" />
        </g>

        {/* ----------------- REGION FOR JOINT NODES & PINS ----------------- */}
        <g fill="#00f0ff" stroke="#020617" strokeWidth="1">
          {/* Nodes where paths segment */}
          <circle cx="500" cy="320" r="3" />
          <circle cx="400" cy="220" r="3" />
          <circle cx="150" cy="220" r="3" />
          <circle cx="100" cy="270" r="3.5" />

          <circle cx="600" cy="220" r="3" />
          <circle cx="850" cy="220" r="3" />
          <circle cx="900" cy="270" r="3.5" />

          <circle cx="500" cy="680" r="3" />
          <circle cx="400" cy="780" r="3" />
          <circle cx="150" cy="780" r="3" />
          <circle cx="100" cy="730" r="3.5" />

          <circle cx="600" cy="780" r="3" />
          <circle cx="850" cy="780" r="3" />
          <circle cx="900" cy="730" r="3.5" />

          <circle cx="250" cy="500" r="3.5" />
          <circle cx="200" cy="450" r="3.5" />
          <circle cx="750" cy="500" r="3.5" />
          <circle cx="800" cy="450" r="3.5" />
        </g>

        {/* ----------------- CENTRAL CPU PROCESSOR BLOCK ----------------- */}
        {/* The CPU is the aesthetic centerpiece with detailed pin arrays */}
        <g transform="translate(500, 500)">
          {/* Outer heat sink socket with gold pin connections */}
          <rect x="-85" y="-85" width="170" height="170" rx="10" fill="#080711" stroke="#00f0ff" strokeWidth="1.5" opacity="0.6" filter="url(#cyanGlow)" />
          
          {/* Gold pins layout */}
          <g fill="#06b6d4" opacity="0.8">
            {/* Top row pins */}
            <circle cx="-70" cy="-78" r="1.5" />
            <circle cx="-50" cy="-78" r="1.5" />
            <circle cx="-30" cy="-78" r="1.5" />
            <circle cx="-10" cy="-78" r="1.5" />
            <circle cx="10" cy="-78" r="1.5" />
            <circle cx="30" cy="-78" r="1.5" />
            <circle cx="50" cy="-78" r="1.5" />
            <circle cx="70" cy="-78" r="1.5" />

            {/* Bottom row pins */}
            <circle cx="-70" cy="78" r="1.5" />
            <circle cx="-50" cy="78" r="1.5" />
            <circle cx="-30" cy="78" r="1.5" />
            <circle cx="-10" cy="78" r="1.5" />
            <circle cx="10" cy="78" r="1.5" />
            <circle cx="30" cy="78" r="1.5" />
            <circle cx="50" cy="78" r="1.5" />
            <circle cx="70" cy="78" r="1.5" />

            {/* Left row pins */}
            <circle cx="-78" cy="-50" r="1.5" />
            <circle cx="-78" cy="-30" r="1.5" />
            <circle cx="-78" cy="-10" r="1.5" />
            <circle cx="-78" cy="10" r="1.5" />
            <circle cx="-78" cy="30" r="1.5" />
            <circle cx="-78" cy="50" r="1.5" />

            {/* Right row pins */}
            <circle cx="78" cy="-50" r="1.5" />
            <circle cx="78" cy="-30" r="1.5" />
            <circle cx="78" cy="-10" r="1.5" />
            <circle cx="78" cy="10" r="1.5" />
            <circle cx="78" cy="30" r="1.5" />
            <circle cx="78" cy="50" r="1.5" />
          </g>

          {/* Main silicon dye plate */}
          <rect x="-65" y="-65" width="130" height="130" rx="8" fill="url(#cpuGrad)" stroke="#1e293b" strokeWidth="2" />

          {/* Glowing motherboard core plate */}
          <rect x="-45" y="-45" width="90" height="90" rx="4" fill="#030008" stroke="#00f0ff" strokeWidth="1" />
          
          {/* Center core logic pathways */}
          <rect x="-25" y="-25" width="50" height="50" fill="none" stroke="#3b82f6" strokeWidth="0.5" opacity="0.5" />
          <path d="M -25,0 L 25,0 M 0,-25 L 0,25" stroke="#3900a3" strokeWidth="1" opacity="0.4" />
          <rect x="-12" y="-12" width="24" height="24" rx="2" fill="#d97706" opacity="0.10" stroke="#f59e0b" strokeWidth="1" />

          {/* Tech hardware labelling */}
          <text
            x="0"
            y="-30"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="2"
            fontWeight="bold"
            opacity="0.8"
          >
            FUTURE READY
          </text>

          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill="#a6e22e"
            fontSize="6"
            fontFamily="monospace"
            letterSpacing="1"
            opacity="0.7"
          >
            DD-STUDY-CORE v3
          </text>
        </g>
      </svg>
    </div>
  );
}
