import React from 'react';

interface BalloonSVGProps {
  color: string;
  size: number;
}

export const BalloonSVG: React.FC<BalloonSVGProps> = ({ color, size }) => {
  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 40 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        {/* Clean radial gradient for a semi-3D lighting effect */}
        <radialGradient id={`grad-${color.replace('#', '')}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="40%" stopColor={color} stopOpacity="0.9" />
          <stop offset="100%" stopColor={darkenColor(color)} />
        </radialGradient>
        
        {/* Soft drop shadow for additional depth */}
        <filter id="balloon-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.15" />
        </filter>
      </defs>

      <g filter="url(#balloon-shadow)">
        {/* Balloon Main Body */}
        <path
          d="M20 50C31 50 38 40 38 26C38 12 30 2 20 2C10 2 2 12 2 26C2 40 9 50 20 50Z"
          fill={`url(#grad-${color.replace('#', '')})`}
        />

        {/* 3D Glossy Reflection Highlight Arc */}
        <path
          d="M10 10C7.5 13.5 7 18.5 8.5 22.5"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Small Reflection dot */}
        <circle cx="13" cy="8" r="1.5" fill="white" opacity="0.6" />

        {/* Tied knot at base */}
        <path
          d="M20 50L17 53.5H23L20 50Z"
          fill={darkenColor(color)}
        />

        {/* Elegant curved string */}
        <path
          d="M20 53.5C21.5 56 18.5 57.5 20 60C21.5 62.5 19.5 64 20 66"
          stroke="#475569"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeDasharray="1 1"
          opacity="0.8"
        />
      </g>
    </svg>
  );
};

// Helper utility to generate a slightly darker shade for the 3D gradient/knot shadow
function darkenColor(hex: string): string {
  // Simple darkening logic for hex colors
  let color = hex.replace('#', '');
  if (color.length === 3) {
    color = color.split('').map(c => c + c).join('');
  }
  
  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);
  
  const factor = 0.65; // darken by 35%
  const dr = Math.floor(r * factor);
  const dg = Math.floor(g * factor);
  const db = Math.floor(b * factor);
  
  return `#${dr.toString(16).padStart(2, '0')}${dg.toString(16).padStart(2, '0')}${db.toString(16).padStart(2, '0')}`;
}
