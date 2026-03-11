import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md',
  isLoading = false,
  ...props 
}) => {
  const variants = {
    primary: 'bg-white text-black hover:bg-gray-200 border border-transparent shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]',
    secondary: 'bg-surfaceHighlight text-white border border-border hover:border-gray-500 hover:bg-surfaceHighlight/80',
    outline: 'bg-transparent text-white border border-gray-700 hover:border-white hover:bg-white/5',
    ghost: 'bg-transparent text-secondary hover:text-white hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-4 text-base font-medium',
  };

  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center rounded-full transition-all duration-300 ease-out font-medium tracking-wide disabled:opacity-50 disabled:pointer-events-none group overflow-hidden',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {/* Light sheen effect on hover for primary buttons */}
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-10" />
      )}
      
      {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
      <span className="relative z-0 flex items-center gap-2">{children}</span>
    </button>
  );
};