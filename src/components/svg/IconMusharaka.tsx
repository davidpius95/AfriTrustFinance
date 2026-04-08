'use client';

import React from 'react';

interface IconMusharakaProps {
  className?: string;
  size?: number;
}

export function IconMusharaka({ className, size = 48 }: IconMusharakaProps) {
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
      {/* Growth chart / arrow behind handshake */}
      {/* Chart grid lines */}
      <line
        x1="6"
        y1="38"
        x2="42"
        y2="38"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />
      <line
        x1="6"
        y1="32"
        x2="42"
        y2="32"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.15"
      />
      <line
        x1="6"
        y1="26"
        x2="42"
        y2="26"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.15"
      />
      {/* Growth line / upward arrow */}
      <path
        d="M8 36L16 30L24 32L32 22L40 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.35"
      />
      {/* Arrow head at top of growth line */}
      <path
        d="M37 10L40 12L38 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.35"
      />
      {/* Left hand */}
      <path
        d="M8 24C8 24 10 22 13 22C14 22 15 22.5 16 23L20 26"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left wrist / forearm */}
      <path
        d="M6 28L8 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Right hand */}
      <path
        d="M40 24C40 24 38 22 35 22C34 22 33 22.5 32 23L28 26"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right wrist / forearm */}
      <path
        d="M42 28L40 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Handshake grip area - interlocked */}
      <path
        d="M20 26C21 27 22 27.5 24 27.5C26 27.5 27 27 28 26"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Finger details */}
      <path
        d="M18 25L22 28.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M30 25L26 28.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Partnership equal sign / shared profit symbol */}
      <circle
        cx="24"
        cy="22"
        r="2"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <line
        x1="23"
        y1="21.5"
        x2="25"
        y2="21.5"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <line
        x1="23"
        y1="22.5"
        x2="25"
        y2="22.5"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.5"
      />
    </svg>
  );
}
