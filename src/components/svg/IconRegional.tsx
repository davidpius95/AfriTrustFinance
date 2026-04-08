'use client';

import React from 'react';

interface IconRegionalProps {
  className?: string;
  size?: number;
}

export function IconRegional({ className, size = 48 }: IconRegionalProps) {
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
      <defs>
        <linearGradient
          id="regional-gradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FF4E5E" />
          <stop offset="100%" stopColor="#FFB600" />
        </linearGradient>
      </defs>
      {/* Simplified Africa continent outline */}
      <path
        d="M22 4C20 4 18 5 17 6C16 7 15.5 8 15 9C14 10 13.5 10.5 13 11
           C12 12 11 12.5 11 13C10.5 14 10 15 10 16C10 17 10.5 18 11 19
           C11 20 11 21 11 22C11 23 11.5 24 12 25C12.5 26 13 27 13 28
           C13 29 12.5 30 12 31C11.5 32 11 33 11 34C11 35 11.5 36 12 37
           C12.5 38 13 38.5 14 39C15 40 16 41 17 42C18 43 19 43.5 20 43
           C21 42.5 21.5 42 22 41C22.5 40 23 39 24 39C25 39 25.5 39 26 39.5
           C27 40 27.5 41 28 41C28.5 41 29 40.5 29 40C29 39 29 38 30 37
           C31 36 32 35 32 34C32 33 31.5 32 31 31C30.5 30 30 29 30 28
           C30.5 27 31 26 32 25.5C33 25 34 24.5 35 24C36 23 36.5 22 37 21
           C37.5 20 38 19 38 18C38 17 37.5 16 37 15C36 14 35 13 34 12
           C33 11 32 10 31 9C30 8 29 7 28 6.5C27 6 26 5.5 25 5C24 4.5 23 4 22 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
        opacity="0.4"
      />
      {/* CEMAC region (central Africa) highlighted */}
      <path
        d="M20 18C19.5 18.5 19 19 19 20C19 21 19.5 22 20 23
           C20.5 24 21 25 21 26C21 27 20.5 27.5 20 28C20.5 28 21 28 22 28
           C23 28 24 27.5 25 27C26 26.5 26.5 26 27 25C27.5 24 27.5 23 27 22
           C26.5 21 26 20 25 19.5C24 19 23 18.5 22 18.5C21 18.5 20.5 18.5 20 18Z"
        fill="url(#regional-gradient)"
        opacity="0.85"
      />
      {/* Small dot markers for CEMAC capital cities */}
      <circle cx="22" cy="21" r="0.8" fill="white" />
      <circle cx="24" cy="23" r="0.8" fill="white" />
      <circle cx="21" cy="25" r="0.8" fill="white" />
      <circle cx="23" cy="20" r="0.8" fill="white" />
      <circle cx="25" cy="25" r="0.8" fill="white" />
      <circle cx="21.5" cy="23" r="0.8" fill="white" />
    </svg>
  );
}
