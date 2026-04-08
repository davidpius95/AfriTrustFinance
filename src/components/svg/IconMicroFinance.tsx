'use client';

import React from 'react';

interface IconMicroFinanceProps {
  className?: string;
  size?: number;
}

export function IconMicroFinance({ className, size = 48 }: IconMicroFinanceProps) {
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
      {/* Mobile phone body */}
      <rect
        x="14"
        y="6"
        width="20"
        height="36"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Screen area */}
      <rect
        x="16"
        y="10"
        width="16"
        height="24"
        rx="1"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      {/* Home indicator */}
      <line
        x1="21"
        y1="38"
        x2="27"
        y2="38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Coins flowing in from left */}
      {/* Coin 1 - incoming */}
      <circle
        cx="7"
        cy="18"
        r="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <line
        x1="6"
        y1="18"
        x2="8"
        y2="18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Arrow from coin to phone */}
      <path
        d="M10 18L14 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
        opacity="0.6"
      />
      {/* Coin 2 - incoming lower */}
      <circle
        cx="6"
        cy="26"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M9 26L14 25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
        opacity="0.6"
      />
      {/* Money / coins flowing out to right */}
      {/* Coin 3 - outgoing */}
      <circle
        cx="41"
        cy="16"
        r="3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <line
        x1="40"
        y1="16"
        x2="42"
        y2="16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Arrow from phone to coin */}
      <path
        d="M34 18L38 16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
        opacity="0.6"
      />
      {/* Coin 4 - outgoing lower */}
      <circle
        cx="42"
        cy="24"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M34 24L39 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
        opacity="0.6"
      />
      {/* Credit symbol on phone screen */}
      <path
        d="M21 16H27"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M21 20H25"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Small up arrow on screen (credit growth) */}
      <path
        d="M24 28L24 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22 24L24 22L26 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bar chart on screen */}
      <line
        x1="19"
        y1="32"
        x2="19"
        y2="29"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <line
        x1="22"
        y1="32"
        x2="22"
        y2="28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <line
        x1="25"
        y1="32"
        x2="25"
        y2="30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <line
        x1="28"
        y1="32"
        x2="28"
        y2="27"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
