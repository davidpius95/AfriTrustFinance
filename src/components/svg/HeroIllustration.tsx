'use client';

import React from 'react';

interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="hero-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FF4E5E" />
          <stop offset="100%" stopColor="#FFB600" />
        </linearGradient>
        <linearGradient
          id="hero-gradient-reverse"
          x1="100%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFB600" />
          <stop offset="100%" stopColor="#FF4E5E" />
        </linearGradient>
      </defs>

      {/* Large hexagon - gradient filled */}
      <polygon
        points="250,40 310,75 310,145 250,180 190,145 190,75"
        fill="url(#hero-gradient)"
        opacity="0.15"
      />
      <polygon
        points="250,40 310,75 310,145 250,180 190,145 190,75"
        stroke="url(#hero-gradient)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />

      {/* Medium hexagon offset right */}
      <polygon
        points="370,120 410,145 410,195 370,220 330,195 330,145"
        fill="url(#hero-gradient-reverse)"
        opacity="0.1"
      />
      <polygon
        points="370,120 410,145 410,195 370,220 330,195 330,145"
        stroke="url(#hero-gradient-reverse)"
        strokeWidth="1"
        fill="none"
        opacity="0.35"
      />

      {/* Small hexagon bottom-left */}
      <polygon
        points="110,230 135,245 135,275 110,290 85,275 85,245"
        fill="url(#hero-gradient)"
        opacity="0.12"
      />
      <polygon
        points="110,230 135,245 135,275 110,290 85,275 85,245"
        stroke="url(#hero-gradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />

      {/* Large circle - semi-transparent white */}
      <circle
        cx="160"
        cy="160"
        r="60"
        stroke="white"
        strokeWidth="1"
        fill="white"
        fillOpacity="0.05"
        opacity="0.3"
      />

      {/* Medium circle - gradient stroke */}
      <circle
        cx="380"
        cy="280"
        r="45"
        stroke="url(#hero-gradient)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
      />

      {/* Small accent circle - gradient filled */}
      <circle
        cx="420"
        cy="90"
        r="15"
        fill="url(#hero-gradient)"
        opacity="0.2"
      />

      {/* Tiny circle cluster */}
      <circle cx="80" cy="120" r="8" fill="white" fillOpacity="0.1" />
      <circle cx="95" cy="105" r="5" fill="url(#hero-gradient)" opacity="0.25" />
      <circle cx="70" cy="100" r="3" fill="white" fillOpacity="0.15" />

      {/* Growth line / upward path */}
      <path
        d="M60 350 L140 290 L200 310 L280 230 L340 250 L420 170"
        stroke="url(#hero-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.4"
      />
      {/* Arrow head on growth line */}
      <path
        d="M412 180 L420 170 L426 182"
        stroke="url(#hero-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.4"
      />

      {/* Connecting lines between shapes */}
      <line
        x1="250"
        y1="180"
        x2="330"
        y2="145"
        stroke="white"
        strokeWidth="0.5"
        opacity="0.2"
        strokeDasharray="4 4"
      />
      <line
        x1="190"
        y1="145"
        x2="135"
        y2="245"
        stroke="white"
        strokeWidth="0.5"
        opacity="0.2"
        strokeDasharray="4 4"
      />
      <line
        x1="370"
        y1="220"
        x2="380"
        y2="280"
        stroke="white"
        strokeWidth="0.5"
        opacity="0.2"
        strokeDasharray="4 4"
      />

      {/* Dot grid pattern - top right */}
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle
            key={`dot-tr-${row}-${col}`}
            cx={430 + col * 14}
            cy={30 + row * 14}
            r="1.5"
            fill="white"
            fillOpacity="0.15"
          />
        ))
      )}

      {/* Dot grid pattern - bottom left */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle
            key={`dot-bl-${row}-${col}`}
            cx={30 + col * 14}
            cy={310 + row * 14}
            r="1.5"
            fill="white"
            fillOpacity="0.12"
          />
        ))
      )}

      {/* Abstract connection nodes */}
      {/* Node 1 */}
      <circle
        cx="250"
        cy="110"
        r="4"
        fill="url(#hero-gradient)"
        opacity="0.6"
      />
      {/* Node 2 */}
      <circle
        cx="370"
        cy="170"
        r="3"
        fill="url(#hero-gradient)"
        opacity="0.5"
      />
      {/* Node 3 */}
      <circle
        cx="110"
        cy="260"
        r="3.5"
        fill="url(#hero-gradient)"
        opacity="0.5"
      />
      {/* Node 4 */}
      <circle
        cx="300"
        cy="300"
        r="3"
        fill="url(#hero-gradient-reverse)"
        opacity="0.4"
      />

      {/* Floating ring shapes */}
      <circle
        cx="450"
        cy="350"
        r="20"
        stroke="white"
        strokeWidth="1"
        fill="none"
        opacity="0.15"
      />
      <circle
        cx="40"
        cy="200"
        r="12"
        stroke="url(#hero-gradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.25"
      />

      {/* Subtle cross / plus shapes */}
      <g opacity="0.2">
        <line
          x1="460"
          y1="240"
          x2="460"
          y2="252"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="454"
          y1="246"
          x2="466"
          y2="246"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <g opacity="0.15">
        <line
          x1="170"
          y1="340"
          x2="170"
          y2="350"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          x1="165"
          y1="345"
          x2="175"
          y2="345"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Diamond shapes */}
      <rect
        x="310"
        y="320"
        width="12"
        height="12"
        rx="1"
        transform="rotate(45 316 326)"
        stroke="url(#hero-gradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
      <rect
        x="60"
        y="155"
        width="8"
        height="8"
        rx="0.5"
        transform="rotate(45 64 159)"
        stroke="white"
        strokeWidth="0.8"
        fill="white"
        fillOpacity="0.08"
        opacity="0.3"
      />
    </svg>
  );
}
