import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const EcosystemBackground = () => {
  const { scrollYProgress } = useScroll();

  // The central "Idea" point expanding
  const ideaScale = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6], [0, 1, 1.5, 2]);
  const ideaOpacity = useTransform(scrollYProgress, [0, 0.05, 0.2, 0.4, 0.6], [0, 1, 1, 0.5, 0]);

  // "Money flow" line - golden stream traveling
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const pathOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  // Flying particles that move diagonally
  const particle1Y = useTransform(scrollYProgress, [0, 1], ['100%', '-20%']);
  const particle1X = useTransform(scrollYProgress, [0, 1], ['-10%', '110%']);
  
  const particle2Y = useTransform(scrollYProgress, [0, 1], ['-10%', '110%']);
  const particle2X = useTransform(scrollYProgress, [0, 1], ['110%', '-10%']);

  // Network points appearing gradually
  const nodesOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.8], [0, 0.3, 0.6]);
  const nodesScale = useTransform(scrollYProgress, [0.3, 0.5, 1], [0.8, 1, 1.2]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Central Idea Glowing Point */}
      <motion.div 
        className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[radial-gradient(circle,rgba(197,163,88,0.15)_0%,transparent_70%)] rounded-full blur-xl mix-blend-screen"
        style={{ scale: ideaScale, opacity: ideaOpacity }}
      />
      <motion.div 
        className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#C5A358] rounded-full shadow-[0_0_15px_rgba(197,163,88,0.8)]"
        style={{ scale: ideaScale, opacity: ideaOpacity }}
      />

      {/* Background Flow Network SVG */}
      <motion.svg 
        className="absolute inset-0 w-full h-full will-change-[opacity,transform]"
        style={{ opacity: nodesOpacity, scale: nodesScale }}
        preserveAspectRatio="none"
      >
        {/* Static faint network lines */}
        <g stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none">
          <circle cx="20%" cy="30%" r="40" />
          <circle cx="80%" cy="50%" r="60" />
          <circle cx="40%" cy="70%" r="30" />
          <line x1="20%" y1="30%" x2="80%" y2="50%" />
          <line x1="80%" y1="50%" x2="40%" y2="70%" />
          <line x1="20%" y1="30%" x2="40%" y2="70%" />
          <line x1="50%" y1="10%" x2="20%" y2="30%" />
          <line x1="50%" y1="10%" x2="80%" y2="50%" />
        </g>
        
        {/* Nodes */}
        <g fill="rgba(197,163,88,0.2)">
          <circle cx="20%" cy="30%" r="2" />
          <circle cx="80%" cy="50%" r="3" />
          <circle cx="40%" cy="70%" r="2" />
          <circle cx="50%" cy="10%" r="1" />
        </g>
      </motion.svg>

      {/* Flowing Golden Stream */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <motion.path
          d="M 10 100 C 300 200, 200 600, 800 800 C 1200 900, 1000 1200, 500 1500 C 200 1800, 600 2200, 900 2500"
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="2"
          style={{ pathLength, opacity: pathOpacity }}
          className="will-change-[stroke-dasharray,stroke-dashoffset,opacity]"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#C5A358" stopOpacity="0.8" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      {/* Flying Elements (Rare) */}
      <motion.div 
        className="absolute w-1 h-1 bg-white rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,transparent_100%)] will-change-[top,left]"
        style={{ left: particle1X, top: particle1Y }}
      />
      <motion.div 
        className="absolute w-1.5 h-1.5 bg-[#C5A358] rounded-full bg-[radial-gradient(circle,rgba(197,163,88,1)_0%,transparent_100%)] will-change-[top,left]"
        style={{ left: particle2X, top: particle2Y }}
      />
    </div>
  );
};
