import React, { useId } from "react";

interface UagLogoProps {
  size?: number;
  className?: string;
}

export const UagShieldLogo: React.FC<UagLogoProps> = ({ size = 40, className = "" }) => {
  const gradId = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`uag-shield-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <path
        d="M50 8 L86 22 V49 C86 71 70 86 50 93 C30 86 14 71 14 49 V22 Z"
        fill="rgba(34, 211, 238, 0.08)"
        stroke={`url(#uag-shield-${gradId})`}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M50 20 L74 30 V49 C74 64 63 75 50 81 C37 75 26 64 26 49 V30 Z"
        stroke="#22D3EE"
        strokeOpacity={0.35}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M38 49 L46 57 L63 40"
        stroke="#10B981"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
