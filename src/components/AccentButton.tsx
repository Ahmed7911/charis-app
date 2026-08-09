import React from 'react';

interface AccentButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'wine' | 'gold' ;
}

export const AccentButton: React.FC<AccentButtonProps> = ({
  children,
  onClick,
  variant = 'wine',
  className = '',
  type = 'button',
  ...props
}) => {
    const baseStyles =
      'px-6 py-3 rounded-full font-serif font-medium tracking-wide transition-all duration-300 shadow-luxury hover:shadow-luxury-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';

    const variantStyles = {
      wine: 'bg-charis-wine text-charis-wine-dark hover:bg-charis-wine-light',
      gold: 'bg-charis-gold text-charis-gold-dark hover:bg-charis-gold-light',
    };

    return (
      <button
        type={type}
        className={`${baseStyles} ${variantStyles[variant]} ${className} cursor-pointer`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };