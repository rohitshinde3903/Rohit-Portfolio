'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolioData';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';

interface ExperiencePanelProps {
  onAdvance: () => void;
  isActive: boolean;
  onSkip?: () => void;
}

export default function ExperiencePanel({
  onAdvance,
  isActive,
  onSkip,
}: ExperiencePanelProps) {
  const { experience } = portfolioData;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const expCount = String(experience.length).padStart(2, '0');

  // Keep jump pill telemetry synced with scroll position
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root || !isActive) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.nodeIdx);
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });
        if (bestIdx >= 0) {
          setActiveNodeIndex(bestIdx);
        }
      },
      {
        root,
        threshold: [0.2, 0.45, 0.7],
        rootMargin: '-15% 0px -35% 0px',
      }
    );

    nodeRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isActive]);

  const scrollToNode = (idx: number) => {
    setActiveNodeIndex(idx);
    nodeRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <div
      ref={scrollContainerRef}
      data-section-scroll="true"
      className="relative w-full h-full flex-1 flex flex-col justify-between px-3.5 sm:px-8 md:px-16 pt-4 sm:pt-7 pb-16 overflow-y-auto overflow-x-hidden overscroll-y-contain bg-obsidian text-white border-t border-zinc-800/80 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent"
    >
      {/* Subtle ambient grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full space-y-5 sm:space-y-8 relative z-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-3.5 sm:pb-5 border-b border-zinc-800 gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-cyan-400 uppercase">
              <span className="w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_10px_#00F0FF] inline-block shrink-0" />
              <span>/EXPERIENCE — CONNECTED STORYLINE ({expCount})</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mt-1.5">
              CAREER TRAJECTORY &amp; IMPACT
            </h2>
            <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-1 max-w-xl">
              Current roles and recent milestones across production GenAI, AI research, and full-stack architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onSkip || onAdvance}
              data-cursor-label="SKIP"
              className="px-3 sm:px-3.5 py-1.5 border border-cyan-400/60 bg-cyan-500/10 hover:bg-cyan-400 hover:text-black font-mono text-[11px] font-bold text-cyan-300 uppercase tracking-wider rounded transition-all shadow-sm cursor-pointer"
            >
              Skip to Contact →
            </button>
          </div>
        </div>

        {/* Telemetry Bar & Quick Jumps */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 p-2.5 sm:p-3.5 rounded-lg bg-zinc-950/80 border border-zinc-800/80 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11px] sm:text-xs">
              CONNECTED STORYLINE // {experience.length} MILESTONES
            </span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-zinc-400 hidden md:inline">
              Scroll to explore or click pills to jump &darr;
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 self-start sm:self-auto">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest hidden sm:inline mr-1">
              JUMP:
            </span>
            {experience.map((node, idx) => (
              <button
                key={node.id}
                type="button"
                onClick={() => scrollToNode(idx)}
                data-cursor-label={`NODE ${node.number}`}
                aria-current={activeNodeIndex === idx ? 'true' : undefined}
                className={`px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono font-bold transition-all duration-200 cursor-pointer ${
                  activeNodeIndex === idx
                    ? 'bg-cyan-400 text-black shadow-[0_0_10px_#00F0FF]'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
                }`}
                title={node.title}
              >
                {node.number}
              </button>
            ))}
          </div>
        </div>

        {/* Connected Thread */}
        <div className="relative py-4">
          {/* Central Spine (Desktop) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] hidden lg:block pointer-events-none">
            <div className="absolute inset-0 w-[2px] bg-gradient-to-b from-cyan-400/20 via-cyan-400 to-cyan-400/20 shadow-[0_0_12px_#00F0FF]" />
            <div className="absolute inset-0 w-[2px] border-r-2 border-dashed border-cyan-400/70" />
          </div>

          {/* Left Spine (Mobile/Tablet) */}
          <div className="absolute left-3.5 sm:left-6 top-4 bottom-4 w-[2px] block lg:hidden pointer-events-none">
            <div className="absolute inset-0 w-[2px] bg-gradient-to-b from-cyan-400/20 via-cyan-400 to-cyan-400/20 shadow-[0_0_10px_#00F0FF]" />
            <div className="absolute inset-0 w-[2px] border-r-2 border-dashed border-cyan-400/70" />
          </div>

          <div className="space-y-8 sm:space-y-12">
            {experience.map((node, idx) => {
              const isEven = idx % 2 === 0;
              const isHighlighted = activeNodeIndex === idx;

              return (
                <div
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  data-node-idx={idx}
                  key={node.id}
                  className="relative flex flex-col lg:flex-row items-center"
                >
                  {/* Desktop Node Connector */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-8 hidden lg:flex items-center justify-center z-20 pointer-events-none">
                    <div className="relative flex items-center justify-center">
                      <div
                        className={`w-9 h-9 rounded-full bg-obsidian border-2 flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                          isHighlighted
                            ? 'border-cyan-300 text-black bg-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.85)]'
                            : 'border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                        }`}
                      >
                        {node.number}
                      </div>
                      {isHighlighted && (
                        <span className="absolute -inset-1 rounded-full border border-cyan-400 animate-ping motion-reduce:animate-none opacity-40" />
                      )}
                    </div>
                  </div>

                  {/* Mobile Node Connector */}
                  <div className="absolute left-3.5 sm:left-6 -translate-x-1/2 top-7 sm:top-8 flex lg:hidden items-center justify-center z-20 pointer-events-none">
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center font-mono text-[10px] sm:text-[11px] font-bold transition-all duration-300 ${
                        isHighlighted
                          ? 'bg-cyan-400 border-cyan-300 text-black shadow-[0_0_14px_#00F0FF]'
                          : 'bg-obsidian border-cyan-400 text-cyan-300 shadow-[0_0_10px_#00F0FF]'
                      }`}
                    >
                      {node.number}
                    </div>
                  </div>

                  {/* Horizontal Branch Connector (bright at spine, fading toward card) */}
                  <div
                    className={`hidden lg:block absolute top-[2.85rem] h-[2px] shadow-[0_0_8px_#00F0FF] pointer-events-none ${
                      isEven
                        ? 'right-[50%] w-[3.5%] bg-gradient-to-l from-cyan-400 to-cyan-400/20'
                        : 'left-[50%] w-[3.5%] bg-gradient-to-r from-cyan-400 to-cyan-400/20'
                    }`}
                  />

                  {/* Card Container */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full pl-8 sm:pl-14 lg:pl-0 lg:w-[46.5%] ${
                      isEven ? 'lg:mr-auto' : 'lg:ml-auto'
                    }`}
                  >
                    <div
                      className={`group bg-zinc-950/90 hover:bg-zinc-900/90 p-3.5 sm:p-6 md:p-7 rounded-xl border transition-all duration-300 relative overflow-hidden shadow-2xl hover:shadow-[0_0_35px_rgba(0,240,255,0.18)] ${
                        isHighlighted ? 'border-cyan-400/50' : 'border-zinc-800/90 hover:border-cyan-400/60'
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all pointer-events-none" />

                      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pb-2.5 sm:pb-3.5 border-b border-zinc-800">
                        <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-xs text-cyan-400 font-bold">
                          <span>NODE [{node.number}]</span>
                          <span>·</span>
                          <span className="text-white font-semibold">{node.title}</span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px]">
                          <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-bold">
                            {node.period}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <h3 className="font-display text-lg sm:text-xl md:text-2xl font-black text-white group-hover:text-cyan-300 transition-colors leading-snug">
                          {node.role}
                        </h3>

                        <div className="flex items-center gap-3 font-mono text-[11px] sm:text-xs text-zinc-400 mt-1">
                          <span className="flex items-center gap-1 text-zinc-300">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            {node.location}
                          </span>
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans font-light">
                        {node.summary}
                      </p>

                      <div className="mt-3.5 space-y-2">
                        {node.highlights.map((point, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-[11px] sm:text-xs md:text-[13px] text-zinc-300">
                            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{point}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 pt-3 border-t border-zinc-800/80 flex flex-wrap gap-1.5 font-mono text-[10px] sm:text-[11px]">
                        {node.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-cyan-400/50 hover:text-white transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="max-w-6xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 sm:pt-5 border-t border-zinc-800 relative z-10 shrink-0 mt-8">
        <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
          04 // CONNECTED STORYLINE ({expCount} MILESTONES)
        </span>
        <button
          type="button"
          onClick={onAdvance}
          data-cursor-label="CONTACT"
          className="group inline-flex items-center gap-2 font-mono text-xs text-cyan-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
        >
          <span>Ready to Build (Contact)</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
