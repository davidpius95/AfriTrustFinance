'use client';

import React from 'react';

interface IconFintechProps {
  className?: string;
  size?: number;
}

export function IconFintech({ className, size = 48 }: IconFintechProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Smartphone body */}
      <rect
        x="13"
        y="6"
        width="22"
        height="36"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Screen area */}
      <rect
        x="15"
        y="10"
        width="18"
        height="24"
        rx="1"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      {/* Home button / notch */}
      <line
        x1="21"
        y1="38"
        x2="27"
        y2="38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Coin / currency symbol on screen */}
      <circle
        cx="24"
        cy="20"
        r="4"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* CFA franc symbol (F) inside coin */}
      <text
        x="24"
        y="22.5"
        textAnchor="middle"
        fontSize="6"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        fill="currentColor"
      >
        F
      </text>
      {/* Signal waves - right side */}
      <path
        d="M37 12C39 13 40 15 40 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M37 8C41 10 43 14 43 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Signal waves - left side */}
      <path
        d="M11 12C9 13 8 15 8 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M11 8C7 10 5 14 5 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Digital data dots on screen */}
      <circle cx="19" cy="28" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="24" cy="26" r="1" fill="currentColor" opacity="0.5" />
      <circle cx="29" cy="29" r="1" fill="currentColor" opacity="0.5" />
      {/* Connection lines between dots */}
      <path
        d="M19 28L24 26L29 29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
    </svg>
  );
}
