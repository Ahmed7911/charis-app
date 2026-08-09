export const CharisDiamondLogo2 = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Avatar Background */}
    <rect width="32" height="32" rx="8" fill="#6b6668" />
    
    {/* Outer Diamond */}
    <path
      d="M16 5L25 16L16 27L7 16L16 5Z"
      stroke="#d47637"
      strokeWidth="1.5"
    />
    
    {/* Inner AI Sparkle */}
    <path
      d="M16 10L17.5 14.5L22 16L17.5 17.5L16 22L14.5 17.5L10 16L14.5 14.5L16 10Z"
      fill="#5437d4"
    />
  </svg>
);