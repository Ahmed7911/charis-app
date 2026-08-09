import React from 'react';

// Updated type definitions to include your new 'plain' color variants
type NormalCardVariant = 'plain' | 'plain-dark' | 'plain-border';

interface NormalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: NormalCardVariant;
  interactive?: boolean;
}

export const NormalCard: React.FC<NormalCardProps> = ({
  children,
  variant = 'plain',
  interactive = true,
  className = '',
  ...props
}) => {
  // Base subtle card styling
  const baseStyles =
    'relative overflow-hidden rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-sm';

  // Soft hover animation tailored for clean/neutral cards
  const hoverStyles = interactive
    ? 'hover:-translate-y-1 hover:shadow-lg hover:shadow-charis-wine/5 cursor-pointer'
    : '';

  // Variant aesthetic styling using your new CSS variables
  const variantStyles: Record<NormalCardVariant, string> = {
    // Pure clean white base with subtle border
    plain: 'bg-charis-plain border border-charis-plain-dark text-charis-wine-light',

    // Slightly darker off-white background
    'plain-dark': 'bg-charis-plain-dark border border-charis-plain-light text-charis-wine-dark',

    // Clean white card with a subtle gold accent outline matching the luxury theme
    'plain-border': 'bg-charis-plain border border-charis-gold/20 hover:border-charis-gold/50 text-charis-wine-dark',
  };

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {/* Decorative top gold hairline for luxury polish */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-charis-gold/30 to-transparent" />
        
      {children}
    </div>
  );
};