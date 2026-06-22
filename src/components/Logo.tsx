import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer bold industrial ring with gear segments */}
      <circle 
        cx="50" 
        cy="50" 
        r="42" 
        stroke="#111827" 
        strokeWidth="6" 
        strokeDasharray="16 12" 
        className="origin-center animate-[spin_60s_linear_infinite]"
      />
      
      {/* Active circular sweep line in Breaker Orange representing recovery/circulation */}
      <path
        d="M 50 8 A 42 42 0 0 1 92 50"
        stroke="#D95D22"
        strokeWidth="6"
        strokeLinecap="round"
      />
      
      {/* Main emblem core */}
      <circle cx="50" cy="50" r="28" fill="#111827" />
      <circle cx="50" cy="50" r="24" stroke="#D95D22" strokeWidth="2" strokeDasharray="4 4" className="opacity-80" />

      {/* Styled mechanical automobile silhouette + tool combination */}
      <path
        d="M 36 52 C 36 44 42 44 50 44 C 58 44 64 44 64 52 L 64 58 C 64 60 62 62 60 62 L 40 62 C 38 62 36 60 36 58 Z"
        fill="#D95D22"
      />
      
      {/* Windshield */}
      <path
        d="M 40 51 L 43 47 C 44 46 45 46 47 46 L 53 46 C 55 46 56 46 57 47 L 60 51 Z"
        fill="#111827"
      />

      {/* Headlights */}
      <circle cx="41" cy="57" r="2" fill="#FFFFFF" />
      <circle cx="59" cy="57" r="2" fill="#FFFFFF" />
      
      {/* Grille lines */}
      <line x1="46" y1="57" x2="54" y2="57" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="47" y1="59" x2="53" y2="59" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Crossing wrenches/gear backdrop behind core (subtle inside) */}
      <circle cx="50" cy="50" r="10" stroke="#FFFFFF" strokeWidth="2" className="opacity-20" />
    </svg>
  );
}
