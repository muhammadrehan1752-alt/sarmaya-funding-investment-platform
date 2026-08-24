import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface CardEscapeWrapperProps {
  children: React.ReactNode;
}

export const CardEscapeWrapper: React.FC<CardEscapeWrapperProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // 0.0 -> 0.4: Entry
  // 0.4 -> 0.6: The "Escape" peak
  // 0.6 -> 1.0: Return to normal

  const y = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, -40, 0]);
  const rotateX = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 10, 0]);
  const rotateY = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, -5, 0]);
  const scale = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [1, 1.05, 1]);
  const zIndex = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [1, 50, 50, 1]);

  // Financial numbers emerging around it
  const numberOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);
  const number1Y = useTransform(scrollYProgress, [0.4, 0.6], [20, -20]);
  const number2Y = useTransform(scrollYProgress, [0.4, 0.6], [-20, 20]);
  
  return (
    <div ref={ref} className="relative perspective-[1000px]">
      <motion.div
        style={{
          y,
          rotateX,
          rotateY,
          scale,
          zIndex,
          transformStyle: "preserve-3d"
        }}
        className="relative shadow-2xl transition-shadow duration-300 will-change-[transform,z-index]"
      >
        {children}
        
        {/* Emerging Financial Numbers */}
        <motion.div 
          className="absolute -right-8 -top-8 text-[#C5A358] font-mono text-sm font-bold bg-black/80 px-3 py-1 rounded border border-[#C5A358]/30 pointer-events-none will-change-[opacity,transform]"
          style={{ opacity: numberOpacity, y: number1Y, translateZ: 50 }}
        >
          +450% ROI
        </motion.div>
        
        <motion.div 
          className="absolute -left-12 bottom-12 text-emerald-400 font-mono text-xs font-bold bg-black/80 px-3 py-1 rounded border border-emerald-400/30 pointer-events-none will-change-[opacity,transform]"
          style={{ opacity: numberOpacity, y: number2Y, translateZ: 80 }}
        >
          FULLY FUNDED
        </motion.div>
      </motion.div>
    </div>
  );
};
