'use client';

import React from 'react';

interface AfriTrustLogoProps {
  variant?: 'full' | 'mark';
  className?: string;
}

export function AfriTrustLogo({
  variant = 'mark',
  className,
}: AfriTrustLogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <defs>
          <linearGradient
            id="afritrust-logo-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FF4E5E" />
            <stop offset="100%" stopColor="#FFB600" />
          </linearGradient>
        </defs>
        {/* Shield / hexagon shape */}
        <path
          d="M32 4L56 16V36C56 48 45.6 57.6 32 60C18.4 57.6 8 48 8 36V16L32 4Z"
          fill="url(#afritrust-logo-gradient)"
        />
        {/* Stylized "A" with upward growth arrow */}
        <path
          d="M32 18L22 44H27L29 38H35L37 44H42L32 18Z M30.5 34L32 29L33.5 34H30.5Z"
          fill="white"
          fillRule="evenodd"
        />
        {/* Upward arrow integrated into the A */}
        <path
          d="M32 14L38 22H34V26H30V22H26L32 14Z"
          fill="white"
          opacity="0.9"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="afritrust-logo-full-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FF4E5E" />
          <stop offset="100%" stopColor="#FFB600" />
        </linearGradient>
      </defs>
      {/* Shield / hexagon shape */}
      <path
        d="M32 4L56 16V36C56 48 45.6 57.6 32 60C18.4 57.6 8 48 8 36V16L32 4Z"
        fill="url(#afritrust-logo-full-gradient)"
      />
      {/* Stylized "A" with upward growth arrow */}
      <path
        d="M32 18L22 44H27L29 38H35L37 44H42L32 18Z M30.5 34L32 29L33.5 34H30.5Z"
        fill="white"
        fillRule="evenodd"
      />
      {/* Upward arrow integrated into the A */}
      <path
        d="M32 14L38 22H34V26H30V22H26L32 14Z"
        fill="white"
        opacity="0.9"
      />
      {/* "AfriTrust" text */}
      <text
        x="68"
        y="32"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill="currentColor"
      >
        AfriTrust
      </text>
      {/* "Finance" text */}
      <text
        x="68"
        y="50"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="400"
        fontSize="14"
        fill="currentColor"
        opacity="0.7"
      >
        Finance
      </text>
    </svg>
  );
}
