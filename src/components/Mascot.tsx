import React from "react";

interface MascotProps {
  state: "happy" | "thinking" | "sad" | "teacher";
  size?: number;
  className?: string;
}

export default function Mascot({ state, size = 120, className = "" }: MascotProps) {
  // SVG paths and colors change dynamically based on the state
  const renderEyes = () => {
    switch (state) {
      case "happy":
        return (
          <>
            {/* Happy laughing/smiling eyes ^ ^ */}
            <path d="M 32 45 Q 40 33 48 45" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 62 45 Q 70 33 78 45" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        );
      case "sad":
        return (
          <>
            {/* Sad/disappointed downturned eyes \ / */}
            <path d="M 36 38 L 48 45" stroke="#93C5FD" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 74 38 L 62 45" stroke="#93C5FD" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 32 48 Q 40 54 48 48" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 62 48 Q 70 54 78 48" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case "thinking":
        return (
          <>
            {/* One raised eyebrow, one squinting eye */}
            <path d="M 32 35 Q 40 32 46 38" stroke="#FFD859" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="39" cy="45" r="5" fill="#FFFFFF" />
            <path d="M 62 45 Q 70 45 78 45" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        );
      case "teacher":
        return (
          <>
            {/* Intelligent shining eyes with cute retro glasses */}
            <circle cx="39" cy="45" r="5.5" fill="#3B82F6" />
            <circle cx="71" cy="45" r="5.5" fill="#3B82F6" />
            {/* Glint */}
            <circle cx="41" cy="43" r="1.5" fill="#FFFFFF" />
            <circle cx="73" cy="43" r="1.5" fill="#FFFFFF" />
            
            {/* Spectacles frame */}
            <rect x="28" y="36" width="22" height="18" rx="4" stroke="#FFD859" strokeWidth="3" fill="none" />
            <rect x="60" y="36" width="22" height="18" rx="4" stroke="#FFD859" strokeWidth="3" fill="none" />
            <line x1="50" y1="45" x2="60" y2="45" stroke="#FFD859" strokeWidth="3" />
          </>
        );
    }
  };

  const renderMouth = () => {
    switch (state) {
      case "happy":
        return <path d="M 44 60 Q 55 72 66 60" stroke="#FFFFFF" strokeWidth="4.5" fill="none" strokeLinecap="round" />;
      case "sad":
        return <path d="M 46 64 Q 55 52 64 64" stroke="#93C5FD" strokeWidth="4" fill="none" strokeLinecap="round" />;
      case "thinking":
        return <line x1="47" y1="60" x2="63" y2="60" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />;
      case "teacher":
        return (
          <path d="M 47 58 Q 55 64 63 58" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        );
    }
  };

  const getAntennaColor = () => {
    switch (state) {
      case "happy":
        return "#10B981"; // Vibrant Emerald green
      case "sad":
        return "#3B82F6"; // Dark blue
      case "thinking":
        return "#F59E0B"; // Amber glowing
      case "teacher":
        return "#EC4899"; // Hot pink intelligence
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-300 transform hover:scale-105"
      >
        {/* Antenna wire */}
        <line x1="55" y1="26" x2="55" y2="8" stroke="#6B7280" strokeWidth="4.5" />
        {/* Glowing bulb */}
        <circle cx="55" cy="8" r="8" fill={getAntennaColor()} className={state === "thinking" ? "animate-pulse" : ""} />

        {/* Ear bolts */}
        <rect x="8" y="44" width="6" height="18" rx="2" fill="#4B5563" />
        <rect x="96" y="44" width="6" height="18" rx="2" fill="#4B5563" />

        {/* Neck connector */}
        <rect x="46" y="80" width="18" height="10" rx="2" fill="#9CA3AF" />

        {/* Head/Screen main casing */}
        <rect x="14" y="22" width="82" height="64" rx="14" fill="#374151" stroke="#1F2937" strokeWidth="4.5" />

        {/* Inner screen glass face */}
        <rect
          x="20" y="28" width="70" height="52" rx="9"
          fill={state === "sad" ? "#1E293B" : "#111827"}
          stroke={state === "happy" ? "#10B981" : "#4B5563"}
          strokeWidth="2.5"
        />

        {/* Dynamic elements */}
        {renderEyes()}
        {renderMouth()}

        {/* Cute blush cheeks (smiling robots blush!) */}
        {state === "happy" && (
          <>
            <circle cx="28" cy="62" r="4" fill="#EF4444" fillOpacity="0.4" />
            <circle cx="82" cy="62" r="4" fill="#EF4444" fillOpacity="0.4" />
          </>
        )}

        {/* Thinking floating question mark above antenna */}
        {state === "thinking" && (
          <text x="75" y="15" fill="#F59E0B" fontSize="16" fontWeight="bold" fontFamily="sans-serif">
            ?
          </text>
        )}
      </svg>
    </div>
  );
}
