import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroTextProps {
  children?: React.ReactNode;
}

export const HeroText: React.FC<HeroTextProps> = () => {
  const { scrollYProgress } = useScroll();

  // As we scroll down slightly, the letters compress, move down and fade out
  const y1 = useTransform(scrollYProgress, [0, 0.1], [0, 50]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const letterSpacing1 = useTransform(scrollYProgress, [0, 0.1], ['-0.02em', '0.1em']);

  const y2 = useTransform(scrollYProgress, [0, 0.15], [0, 60]);
  const opacity2 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const letterSpacing2 = useTransform(scrollYProgress, [0, 0.15], ['-0.02em', '0.1em']);

  const y3 = useTransform(scrollYProgress, [0, 0.2], [0, 70]);
  const opacity3 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const letterSpacing3 = useTransform(scrollYProgress, [0, 0.2], ['0em', '0.15em']);

  return (
    <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-6 drop-shadow-2xl">
      <motion.div style={{ y: y1, opacity: opacity1, letterSpacing: letterSpacing1 }} className="will-change-[opacity,transform,letter-spacing]">
        Fund Ideas.
      </motion.div>
      <motion.div style={{ y: y2, opacity: opacity2, letterSpacing: letterSpacing2 }} className="will-change-[opacity,transform,letter-spacing]">
        <span className="text-gray-400">Support People.</span>
      </motion.div>
      <motion.div style={{ y: y3, opacity: opacity3, letterSpacing: letterSpacing3 }} className="will-change-[opacity,transform,letter-spacing]">
        <span className="italic serif font-semibold text-[#C5A358]">Build the Future.</span>
      </motion.div>
    </h1>
  );
};
