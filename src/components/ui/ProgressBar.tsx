import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  className?: string;
  indicatorClassName?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, className, indicatorClassName }) => {
  const safeProgress = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className={cn("w-full bg-white/5 rounded-full h-1 overflow-hidden", className)}>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${safeProgress}%` }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // smooth ease out
        className={cn("bg-[#C5A358] h-full rounded-full", indicatorClassName)} 
      />
    </div>
  );
};
