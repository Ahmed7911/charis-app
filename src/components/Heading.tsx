import React from 'react';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type HeadingVariant = 'wine' | 'gold' | 'gold-gradient' | 'cream' | 'subtle';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  level?: HeadingLevel;
  variant?: HeadingVariant;
}

export const Heading: React.FC<HeadingProps> = ({
  children,
  level = 'h2',
  variant = 'wine',
  className = '',
  ...props
}) => {
  // Base typography matching the luxury serif aesthetic in the drawn prototypes
  const baseStyles = 'font-serif font-normal tracking-tight leading-tight';

  // Size variations tied to heading level for a clean editorial visual hierarchy
  const sizeStyles: Record<HeadingLevel, string> = {
    h1: 'text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight',
    h2: 'text-3xl sm:text-4xl md:text-5xl',
    h3: 'text-2xl sm:text-3xl',
    h4: 'text-xl sm:text-2xl',
    h5: 'text-lg sm:text-xl font-sans uppercase tracking-widest text-xs',
    h6: 'text-base font-sans uppercase tracking-wider text-xs',
  };

  // Color variants directly matching CHARIS wireframe themes
  const variantStyles: Record<HeadingVariant, string> = {
    wine: 'text-charis-wine',
    gold: 'text-charis-gold',
    'gold-gradient': 'bg-gradient-to-r from-charis-gold-light via-charis-gold to-charis-gold-dark bg-clip-text text-transparent',
    cream: 'text-charis-cream',
    subtle: 'text-charis-wine/70',
  };

  const Component = level;

  return (
    <Component
      className={`${baseStyles} ${sizeStyles[level]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};