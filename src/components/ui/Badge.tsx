import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className, ...props }) => {
  return (
    <span 
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest whitespace-nowrap",
        {
          'bg-white/5 text-gray-400 border border-white/10': variant === 'default',
          'bg-emerald-500/10 text-emerald-400': variant === 'success',
          'bg-yellow-500/10 text-yellow-400': variant === 'warning',
          'bg-red-500/10 text-red-400': variant === 'danger',
          'bg-blue-500/10 text-blue-400': variant === 'info',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
