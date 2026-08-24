import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const PinnedCinematicSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // FRAME 01: "Every idea starts somewhere." (0 - 0.2)
  const frame1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const frame1Scale = useTransform(scrollYProgress, [0, 0.2], [0.9, 1.1]);
  const frame1PointOpacity = useTransform(scrollYProgress, [0.05, 0.1, 0.2, 0.25], [0, 1, 1, 0]);

  // FRAME 02: "Then someone believes in it." (0.2 - 0.4)
  const frame2Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
  const frame2Scale = useTransform(scrollYProgress, [0.2, 0.4], [0.95, 1.05]);
  const frame2PointsOpacity = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);

  // FRAME 03: "People come together." (0.4 - 0.6)
  const frame3Opacity = useTransform(scrollYProgress, [0.35, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const frame3Spacing = useTransform(scrollYProgress, [0.4, 0.6], ['10px', '2px']);
  
  // FRAME 04: "Capital gives it momentum." (0.6 - 0.8)
  const frame4Opacity = useTransform(scrollYProgress, [0.55, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
  const frame4TranslateX = useTransform(scrollYProgress, [0.6, 0.8], [50, 0]);

  // FRAME 05: "Together, it becomes something bigger." (0.8 - 1.0)
  const frame5Opacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const frame5Scale = useTransform(scrollYProgress, [0.8, 1], [0.9, 1.2]);

  // Global particles dissolving from Frame 5 into the next section
  const particlesOpacity = useTransform(scrollYProgress, [0.9, 0.95, 1], [0, 1, 0]);
  const particlesY = useTransform(scrollYProgress, [0.9, 1], [0, -100]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#050505]">
      {/* Sticky container covering viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Subtle background glow that pulses with scroll */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,163,88,0.05)_0%,transparent_50%)]"
          style={{ 
            scale: useTransform(scrollYProgress, [0, 1], [0.8, 1.5]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0])
          }}
        />

        {/* FRAME 1 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-[opacity,transform]"
          style={{ opacity: frame1Opacity, scale: frame1Scale }}
        >
          <motion.div 
            className="w-2 h-2 rounded-full bg-[#C5A358] shadow-[0_0_20px_rgba(197,163,88,1)] mb-12 will-change-[opacity]"
            style={{ opacity: frame1PointOpacity }}
          />
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-wide">
            Every <span className="italic serif text-[#C5A358]">idea</span> starts somewhere.
          </h2>
        </motion.div>

        {/* FRAME 2 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-[opacity,transform]"
          style={{ opacity: frame2Opacity, scale: frame2Scale }}
        >
          <motion.div 
            className="flex gap-12 mb-12 will-change-[opacity]"
            style={{ opacity: frame2PointsOpacity }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            <div className="w-2 h-2 rounded-full bg-[#C5A358] shadow-[0_0_20px_rgba(197,163,88,1)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-wide">
            Then someone <span className="font-semibold text-white">believes</span> in it.
          </h2>
        </motion.div>

        {/* FRAME 3 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-[opacity]"
          style={{ opacity: frame3Opacity }}
        >
          <motion.div 
            className="flex mb-12 items-center justify-center will-change-[gap]"
            style={{ gap: frame3Spacing }}
          >
            <div className="w-1 h-1 rounded-full bg-white/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <div className="w-2 h-2 rounded-full bg-[#C5A358] shadow-[0_0_20px_rgba(197,163,88,1)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <div className="w-1 h-1 rounded-full bg-white/40" />
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-wide">
            People come <span className="italic serif text-[#C5A358]">together.</span>
          </h2>
        </motion.div>

        {/* FRAME 4 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-[opacity]"
          style={{ opacity: frame4Opacity }}
        >
          <motion.div 
            className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-[#C5A358] to-transparent mb-12 relative will-change-[transform]"
            style={{ x: frame4TranslateX }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-8 bg-[#C5A358]/10 blur-md rounded-full" />
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-wide">
            <span className="font-semibold text-white">Capital</span> gives it momentum.
          </h2>
        </motion.div>

        {/* FRAME 5 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none will-change-[opacity,transform]"
          style={{ opacity: frame5Opacity, scale: frame5Scale }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,163,88,0.1)_0%,transparent_60%)] mix-blend-screen" />
          <h2 className="text-4xl md:text-6xl font-light text-white tracking-tighter drop-shadow-2xl text-center">
            Together, it becomes <br/>
            <span className="italic serif text-[#C5A358] font-bold">something bigger.</span>
          </h2>
        </motion.div>

        {/* Ending Particle Dissolve */}
        <motion.div 
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
          style={{ opacity: particlesOpacity, y: particlesY }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div 
              key={i}
              className="absolute w-1 h-1 bg-[#C5A358] rounded-full"
              style={{
                left: `calc(50% + ${(Math.random() - 0.5) * 300}px)`,
                top: `calc(50% + ${(Math.random() - 0.5) * 200}px)`,
                opacity: Math.random() * 0.8 + 0.2,
                scale: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};
