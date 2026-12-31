'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolioData';

interface AboutPanelProps {
  onAdvance: () => void;
  isActive: boolean;
}

export default function AboutPanel({ onAdvance, isActive }: AboutPanelProps) {
  const { about, projects } = portfolioData;
  const projectCount = String(projects.length).padStart(2, '0');

  return (
    <div
      data-section-scroll="true"
      className="relative w-full h-full flex-1 flex flex-col justify-between px-4 sm:px-10 md:px-16 pt-5 sm:pt-7 pb-12 overflow-y-auto overflow-x-hidden overscroll-y-contain bg-obsidian text-slate-100 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full space-y-6 sm:space-y-7">
        {/* Top HUD Telemetry Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 sm:pb-4 border-b border-zinc-800/80 gap-3">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-cyan-400 uppercase">
            <span className="w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_10px_#00F0FF] inline-block shrink-0" />
            <span>
              {about.tag} — {about.since}
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none shrink-0" />
            <span>{about.directive}</span>
          </div>
        </div>

        {/* Hero Identity Headline */}
        <div className="space-y-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-xs sm:text-sm text-cyan-400 uppercase tracking-[0.25em] font-semibold">
              // OPERATING IDENTITY
            </span>
            <h2 className="font-display font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight uppercase leading-[1.08] mt-1">
              {about.headline}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                {about.headlineAccent}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs sm:text-sm text-zinc-300 uppercase tracking-widest flex flex-wrap items-center gap-2"
          >
            <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded border border-white/15">
              AI GEEK
            </span>
            <span className="text-cyan-400 font-bold bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">
              VIBE CODER
            </span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-400">WITH SECURITY &amp; SCALABILITY NUANCES</span>
          </motion.p>
        </div>

        {/* Centerpiece Manifesto Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="p-4 sm:p-6 rounded-xl bg-gradient-to-br from-zinc-900/90 via-zinc-950/95 to-black border border-white/10 relative overflow-hidden backdrop-blur-md shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-3 border-b border-white/10 font-mono text-[11px] text-zinc-400 uppercase gap-2">
            <span className="flex items-center gap-2 text-zinc-300">
              <span className="inline-block w-2 h-2 bg-cyan-400 shadow-[0_0_8px_#00F0FF]" />
              THE CORE PHILOSOPHY
            </span>
            <span className="text-emerald-400 font-semibold tracking-widest">
              ZERO ABANDONED PROTOTYPES // 100% COMPLETION
            </span>
          </div>

          <p className="text-sm sm:text-lg lg:text-xl text-zinc-100 font-light leading-relaxed mt-3">
            {about.personaStatement}
          </p>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2 font-sans">
            {about.geekManifesto}
          </p>
        </motion.div>

        {/* 4 Core Pillars Header */}
        <div className="flex items-center gap-2 text-xs font-mono pt-1">
          <span className="text-cyan-400 font-bold uppercase tracking-wider">// CORE DIRECTIVES</span>
          <span className="text-zinc-600">•</span>
          <span className="text-white font-semibold">
            {String(about.traits.length).padStart(2, '0')} OPERATING PILLARS
          </span>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 font-mono">
          {about.traits.map((trait, idx) => (
            <motion.div
              key={trait.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-lg border bg-zinc-950/80 border-zinc-800 hover:border-cyan-400/60 hover:bg-zinc-900/90 transition-all duration-300 relative overflow-hidden shadow-xl group"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-cyan-400">[{trait.number}]</span>
                <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border font-bold text-zinc-400 bg-zinc-900 border-zinc-800 group-hover:border-cyan-400/40 group-hover:text-cyan-300 transition-colors">
                  {trait.tag}
                </span>
              </div>

              <div className="text-sm sm:text-base font-bold uppercase tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {trait.title}
              </div>

              <div className="text-xs text-zinc-400 mt-2 leading-relaxed font-sans font-light">
                {trait.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Telemetry & Verified Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-2">
          <div className="lg:col-span-5 grid grid-cols-3 gap-1.5 sm:gap-2.5 font-mono text-center">
            {about.highlights.map((item, idx) => (
              <div key={item.label} className="bg-zinc-950/80 p-2 sm:p-3 rounded border border-zinc-800">
                <div
                  className={`text-base sm:text-xl font-black ${
                    idx === 0 ? 'text-cyan-400' : idx === 1 ? 'text-white' : 'text-emerald-400'
                  }`}
                >
                  {item.value}
                </div>
                <div className="text-[8px] sm:text-[9px] text-zinc-400 uppercase tracking-wider mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mr-1">
              ARSENAL:
            </span>
            {about.arsenal.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10px] sm:text-[11px] font-mono bg-zinc-900/90 text-zinc-300 border border-zinc-800 rounded hover:border-cyan-400/60 hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Nav / Advance Button */}
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 mt-6 border-t border-zinc-800/80 shrink-0">
        <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
          02 // OPERATING DIRECTIVE
        </span>
        <button
          type="button"
          onClick={onAdvance}
          data-cursor-label="PROJECTS"
          className="group inline-flex items-center gap-2 font-mono text-xs text-cyan-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
        >
          <span>View Engineered Projects ({projectCount})</span>
          <span className="transform group-hover:translate-y-0.5 transition-transform">&darr;</span>
        </button>
      </div>
    </div>
  );
}
