'use client';

import React from 'react';

interface IconMurabahaProps {
  className?: string;
  size?: number;
}

export function IconMurabaha({ className, size = 48 }: IconMurabahaProps) {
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
      {/* Storefront / shop */}
      {/* Roof / awning */}
      <path
        d="M6 18L10 10H38L42 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
      {/* Awning scallops */}
      <path
        d="M6 18C6 20 8 21 10 21C12 21 14 20 14 18C14 20 16 21 18 21C20 21 22 20 22 18C22 20 24 21 26 21C28 21 30 20 30 18C30 20 32 21 34 21C36 21 38 20 38 18C38 20 40 21 42 18"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Shop walls */}
      <line
        x1="8"
        y1="21"
        x2="8"
        y2="40"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="40"
        y1="21"
        x2="40"
        y2="40"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Floor */}
      <line
        x1="6"
        y1="40"
        x2="42"
        y2="40"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Door */}
      <rect
        x="19"
        y="28"
        width="10"
        height="12"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Door handle */}
      <circle cx="27" cy="34" r="0.8" fill="currentColor" />
      {/* Price tag floating near top-right */}
      <rect
        x="32"
        y="25"
        width="8"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Tag string */}
      <path
        d="M36 25L36 23"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Tag hole */}
      <circle cx="36" cy="22.5" r="0.8" stroke="currentColor" strokeWidth="1" fill="none" />
      {/* Price lines on tag */}
      <line
        x1="34"
        y1="27"
        x2="38"
        y2="27"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <line
        x1="34.5"
        y1="29"
        x2="37.5"
        y2="29"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Window left */}
      <rect
        x="11"
        y="26"
        width="6"
        height="6"
        rx="0.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Window cross */}
      <line
        x1="14"
        y1="26"
        x2="14"
        y2="32"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <line
        x1="11"
        y1="29"
        x2="17"
        y2="29"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
    </svg>
  );
}
