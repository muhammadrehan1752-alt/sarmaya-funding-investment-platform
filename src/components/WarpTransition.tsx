import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface WarpTransitionProps {
  children: React.ReactNode;
}

export const WarpTransition: React.FC<WarpTransitionProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end start", "end end"]
  });

  // As the section leaves the viewport (end of section hits start of viewport),
  // we want to slightly scale it down and reduce opacity.
  // Actually, offset ["end start", "end end"] means:
  // "end of target hits start of viewport" (0) to "end of target hits end of viewport" (1).
  // This tracks the section leaving the screen from the top.
  
  // Let's use offset ["start end", "end start"] to track full lifecycle
  const { scrollYProgress: globalProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Map progress: 
  // 0.0 -> enters from bottom (scale 0.95 -> 1.0)
  // 0.2 to 0.8 -> fully on screen (scale 1.0)
  // 0.8 to 1.0 -> leaves from top (scale 1.0 -> 0.9)
  
  const scale = useTransform(globalProgress, [0, 0.2, 0.8, 1], [0.98, 1, 1, 0.95]);
  const opacity = useTransform(globalProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className="will-change-[transform,opacity]"
    >
      {children}
    </motion.div>
  );
};
