import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    return (
      <motion.button
        whileHover={{ 
          y: -2, 
          boxShadow: variant === 'primary' ? '0 8px 20px -8px rgba(197, 163, 88, 0.5)' : '0 8px 20px -8px rgba(255, 255, 255, 0.1)' 
        }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-bold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505] disabled:opacity-50 disabled:pointer-events-none',
          {
            'bg-[#C5A358] text-black hover:bg-[#d6b469] focus:ring-[#C5A358]': variant === 'primary',
            'bg-white/10 text-white hover:bg-white/20 focus:ring-gray-500': variant === 'secondary',
            'border border-white/20 bg-transparent text-white hover:bg-white/5 hover:border-white/40 focus:ring-white/50': variant === 'outline',
            'bg-transparent text-gray-400 hover:bg-white/5 hover:text-white focus:ring-gray-500': variant === 'ghost',
            'bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-400 focus:ring-red-500': variant === 'danger',
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-4 py-2 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',
            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
