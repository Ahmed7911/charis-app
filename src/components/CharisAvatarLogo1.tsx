export const CharisAvatarLogo1 = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Avatar Background Circle */}
    <rect width="32" height="32" rx="16" fill="#2B0913" />
    
    {/* Elegant Monogram C */}
    <path
      d="M19 10.5C17.8 9.5 16.2 9 14.5 9C10.9 9 8 12.1 8 16C8 19.9 10.9 23 14.5 23C16.2 23 17.8 22.5 19 21.5"
      stroke="#D4AF37"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    
    {/* AI Concierge Sparkle */}
    <path
      d="M21 8L21.8 10.2L24 11L21.8 11.8L21 14L20.2 11.8L18 11L20.2 10.2L21 8Z"
      fill="#D4AF37"
    />
  </svg>
);