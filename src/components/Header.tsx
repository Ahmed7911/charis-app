import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onSignInClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSignInClick }) => {
  const navigate = useNavigate();

  const handleSignInClick = () => {
    if (onSignInClick) {
      onSignInClick();
    }
    navigate('/sign-up');
  };
  return (
    <header className="sticky top-0 z-50 bg-charis-wine-dark border-b border-charis-gold/15 px-6 py-4 md:px-12 width-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Brand Logo & Title */}
        <a href="/" className="flex items-center space-x-3 group">
          {/* Elegant Geometric Diamond/Flower Icon matching the design */}
          <div className="text-charis-gold">
            <svg
              className="w-7 h-7 transition-transform duration-300 group-hover:scale-105"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2L2 12l10 10 10-10L12 2z" />
              <path d="M12 6l6 6-6 6-6-6 6-6z" />
            </svg>
          </div>
          <span className="font-serif text-2xl tracking-widest text-charis-gold font-medium">
            CHARIS
          </span>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-sans tracking-wide">
          <a
            href="#how-it-works"
            className="text-charis-cream/90 hover:text-charis-gold transition-colors duration-200"
          >
            How it Works
          </a>
          <a
            href="#curations"
            className="text-charis-cream/90 hover:text-charis-gold transition-colors duration-200"
          >
            Curations
          </a>
          <a
            href="#about"
            className="text-charis-cream/90 hover:text-charis-gold transition-colors duration-200"
          >
            About
          </a>
        </nav>

        {/* Right: Outlined Sign In Button */}
        <div>
          <button
            type="button"
            onClick={handleSignInClick}
            className="px-6 py-2 rounded-lg border border-charis-gold/40 text-charis-cream text-sm font-sans tracking-wide hover:border-charis-gold hover:bg-charis-gold/10 transition-all duration-300 cursor-pointer"
          >
            Sign In
          </button>
        </div>

      </div>
    </header>
  );
};