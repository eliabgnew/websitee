import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'white';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  isLoading = false,
  disabled,
  ...props
}) => {
  const baseClasses = 'font-semibold transition-all duration-1000 ease-in-out focus:outline-none focus:ring-2 focus:ring-creed-gold focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-creed-silver to-creed-silverDark text-creed-black hover:from-creed-silverDark hover:to-creed-silver hover:shadow-2xl hover:shadow-creed-silver/30 hover:border-2 hover:border-creed-gold/50 rounded-lg',
    secondary: 'bg-gradient-to-r from-creed-gray to-creed-dark-gray text-creed-white hover:from-creed-dark-gray hover:to-creed-gray hover:shadow-2xl hover:shadow-creed-silver/25 hover:border-2 hover:border-creed-gold/50 rounded-lg',
    accent: 'bg-gradient-to-r from-creed-gold to-creed-goldDark text-white hover:from-creed-goldDark hover:to-creed-gold hover:shadow-2xl hover:shadow-creed-gold/60 hover:border-2 hover:border-creed-gold/70 rounded-lg transition-all duration-500 ease-in-out',
    white: 'bg-gradient-to-r from-creed-white to-creed-silver text-creed-black hover:from-creed-silver hover:to-creed-white hover:shadow-2xl hover:shadow-creed-gold/25 hover:border-2 hover:border-creed-gold/50 rounded-lg border border-creed-silver/30',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          Loading...
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;