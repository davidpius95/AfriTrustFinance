'use client';

import React from 'react';

interface IconIjaraProps {
  className?: string;
  size?: number;
}

export function IconIjara({ className, size = 48 }: IconIjaraProps) {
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
      {/* Key head (ring) */}
      <circle
        cx="14"
        cy="16"
        r="6"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Inner key hole */}
      <circle
        cx="14"
        cy="16"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Key shaft */}
      <line
        x1="20"
        y1="16"
        x2="32"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Key teeth */}
      <path
        d="M28 16V20H30V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M32 16V19H34V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Vehicle silhouette below */}
      {/* Car body */}
      <path
        d="M10 34C10 34 12 30 16 30H32C36 30 38 34 38 34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Car roof / cabin */}
      <path
        d="M16 30C16 30 18 26 22 26H26C30 26 32 30 32 30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Car undercarriage */}
      <line
        x1="8"
        y1="34"
        x2="40"
        y2="34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Front wheel */}
      <circle
        cx="15"
        cy="36"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="15" cy="36" r="0.8" fill="currentColor" />
      {/* Rear wheel */}
      <circle
        cx="33"
        cy="36"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="33" cy="36" r="0.8" fill="currentColor" />
      {/* Arrow from key to vehicle suggesting transfer/leasing */}
      <path
        d="M24 20V24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
        opacity="0.5"
      />
      <path
        d="M22 22L24 25L26 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}
