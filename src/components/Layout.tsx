import React from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  onSignInClick?: () => void;
  showFooter?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  onSignInClick,
  showFooter = true,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-charis-cream text-charis-wine relative overflow-x-hidden selection:bg-charis-gold/30 selection:text-charis-wine">
      {/* Ambient background glow matching the luxury aesthetic */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-charis-gold/10 via-transparent to-transparent opacity-50 z-0" />

      {/* Global Navigation Header */}
      <Header onSignInClick={onSignInClick} />

      {/* Main Dynamic View Content */}
      <main className="flex-grow relative z-10">
        {children}
      </main>

      {/* Luxury Footer */}
      {showFooter && (
        <footer className="relative z-10 border-t border-charis-gold/15 bg-charis-wine-dark text-charis-cream/80 py-8 px-6 text-center text-xs font-sans tracking-widest uppercase">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-serif text-charis-gold tracking-widest text-sm lowercase font-medium">
              CHARIS &copy; {new Date().getFullYear()} — Bespoke AI Concierge
            </span>
            <div className="flex space-x-6">
              <a href="#privacy" className="hover:text-charis-gold transition-colors">Privacy</a>
              <a href="#terms" className="hover:text-charis-gold transition-colors">Terms</a>
              <a href="#concierge" className="hover:text-charis-gold transition-colors">Concierge</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};