'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolioData';

interface HeroPanelProps {
  onAdvance: () => void;
  isActive: boolean;
}

export default function HeroPanel({ onAdvance, isActive }: HeroPanelProps) {
  const { hero, personal } = portfolioData;
  const { tickerItems } = hero;

  return (
    <div className="relative w-full h-full flex-1 flex flex-col justify-between items-center select-none overflow-hidden bg-obsidian text-slate-100 pb-2">
      <div
        aria-label="Hero showcase"
        className="relative w-full flex-1 max-w-7xl mx-auto flex items-center justify-center min-h-0 px-2 sm:px-6 overflow-hidden"
      >
        {/* Accessible single H1 for the hero composition */}
        <h1 className="sr-only">
          {hero.headlinePrefix} {hero.headlineSuffix} {hero.headlineMain} — {personal.name}, {hero.subtitle}
        </h1>

        {/* Subtle Background Glow behind portrait */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
          <div className="w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px]" />
        </div>

        {/* Upper Tier: "I" (Left Flank) */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: -40 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-2 xs:left-4 sm:left-8 md:left-14 lg:left-20 top-[4%] sm:top-[6%] md:top-[8%] font-display font-black text-[clamp(2.5rem,7vw,7rem)] leading-none tracking-tighter text-white pointer-events-none select-none z-10 drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)]"
        >
          {hero.headlinePrefix}
        </motion.span>

        {/* Upper Tier: "AM" (Right Flank) */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: 40 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-2 xs:right-4 sm:right-8 md:right-14 lg:right-20 top-[4%] sm:top-[6%] md:top-[8%] font-display font-black text-[clamp(2.5rem,7vw,7rem)] leading-none tracking-tighter text-white pointer-events-none select-none z-10 drop-shadow-[0_10px_25px_rgba(0,0,0,0.85)]"
        >
          {hero.headlineSuffix}
        </motion.span>

        {/* Middle Tier: Horizontal Travelling Headline Ticker passing behind portrait */}
        <div
          aria-hidden="true"
          className="absolute top-[48%] -translate-y-1/2 inset-x-0 w-full overflow-hidden border-y border-white/15 bg-zinc-950/85 backdrop-blur-sm py-2 sm:py-2.5 z-20 shadow-xl"
        >
          <div className="flex animate-ticker motion-reduce:animate-none text-[11px] sm:text-xs md:text-sm font-mono uppercase tracking-[0.3em] sm:tracking-[0.35em] text-white whitespace-nowrap">
            {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center mx-3 sm:mx-4">
                <span
                  className={
                    item.includes('◆') || item.includes('ARCHITECT') || item.includes('GAME CHANGER')
                      ? 'text-cyan-400 font-semibold'
                      : 'text-white font-medium'
                  }
                >
                  {item}
                </span>
                <span className="mx-3 sm:mx-4 text-zinc-500">&bull;</span>
              </span>
            ))}
          </div>
        </div>

        {/* Center: Full Portrait Cutout overlaying the marquee line */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
          animate={
            isActive
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : { opacity: 0, scale: 1.04, filter: 'blur(6px)' }
          }
          whileHover={{
            scale: 1.025,
            transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 flex flex-col items-center justify-end h-full max-h-[82vh] origin-bottom group cursor-pointer pointer-events-auto select-none"
          data-cursor-label="ROHIT"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cyan-500/25 via-blue-500/15 to-transparent blur-3xl rounded-full scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 pointer-events-none" />

          <img
            src={hero.portraitImage}
            alt="Rohit Shinde — Portrait"
            className="h-[46vh] xs:h-[50vh] sm:h-[58vh] md:h-[68vh] lg:h-[76vh] max-h-[820px] w-auto object-contain object-bottom pointer-events-auto drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] group-hover:drop-shadow-[0_35px_65px_rgba(0,240,255,0.3)] transition-all duration-500"
          />
        </motion.div>

        {/* Lower Tier: "DIFFERENT" Across Bottom */}
        <div className="absolute bottom-[5.5%] sm:bottom-[6%] md:bottom-[5.5%] inset-x-0 w-full text-center z-40 pointer-events-none select-none px-2">
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 30 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block font-display font-black text-[clamp(2rem,7vw,6.5rem)] tracking-tight sm:tracking-normal md:tracking-wide text-white uppercase leading-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)]"
          >
            {hero.headlineMain}
          </motion.span>
        </div>

        {/* Scroll / Continue Indicator */}
        <motion.button
          type="button"
          onClick={onAdvance}
          initial={{ opacity: 0, y: 10 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          data-cursor-label="ABOUT"
          className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap px-3 py-1"
        >
          <span>Scroll to Explore</span>
          <span className="animate-bounce motion-reduce:animate-none">&darr;</span>
        </motion.button>
      </div>
    </div>
  );
}
