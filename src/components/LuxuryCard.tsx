import React from 'react';

interface LuxuryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'wine' | 'gold' | 'glass';
  interactive?: boolean;
}

export const LuxuryCard: React.FC<LuxuryCardProps> = ({
  children,
  variant = 'wine',
  interactive = true,
  className = '',
  ...props
}) => {
  // Base luxury styling with subtle backdrop blur and smooth transitions
  const baseStyles =
    'relative overflow-hidden rounded-2xl p-6 sm:p-8 transition-all duration-500 backdrop-blur-md';

  // Hover animation effects
  const hoverStyles = interactive
    ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-charis-wine/10'
    : '';

  // Variant aesthetic styling
  const variantStyles = {
    wine: 'bg-gradient-to-br from-charis-cream-card via-charis-cream to-charis-cream-dark/60 border border-charis-wine/15 hover:border-charis-wine/30',
    gold: 'bg-gradient-to-br from-charis-cream-card via-[#FAF4E8] to-charis-cream border border-charis-gold/30 hover:border-charis-gold hover:shadow-charis-gold/10',
    glass: 'bg-charis-wine/5 border border-charis-gold/20 backdrop-blur-lg text-charis-wine',
  };

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {/* Decorative subtle gold accent glow on top edge */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-charis-gold/40 to-transparent" />

      {children}
    </div>
  );
};