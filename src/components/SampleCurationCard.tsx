import React from 'react';

interface SampleCurationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'plain' | 'glass';
  className?: string;
}

export const SampleCurationCard: React.FC<SampleCurationCardProps> = ({
  children,
  variant = 'plain',
  className = '',
  ...props
}) => {
  const baseStyles =
    'relative rounded-2xl p-3 transition-all duration-300 border';

  const variantStyles = {
    plain: 'bg-charis-plain border-charis-gold/15 hover:border-charis-gold/40 hover:shadow-md',
    glass: 'bg-charis-cream/60 backdrop-blur-sm border-charis-gold/20 hover:border-charis-gold',
  };

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};