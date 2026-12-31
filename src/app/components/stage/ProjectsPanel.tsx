'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolioData';
import { ChevronRight, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

interface ProjectsPanelProps {
  onAdvance: () => void;
  isActive: boolean;
  onSetModalIndex?: (idx: number | null) => void;
  onSkip?: () => void;
}

export default function ProjectsPanel({
  onAdvance,
  isActive,
  onSetModalIndex,
  onSkip,
}: ProjectsPanelProps) {
  const { projects } = portfolioData;
  const projectCount = String(projects.length).padStart(2, '0');

  const indexedProjects = projects.map((project, index) => ({ project, index }));
  const featuredProjects = indexedProjects.filter(({ project }) => project.featured);
  const otherProjects = indexedProjects.filter(({ project }) => !project.featured);

  return (
    <div
      data-section-scroll="true"
      className="relative w-full h-full flex-1 flex flex-col justify-between px-3.5 sm:px-10 md:px-16 pt-4 sm:pt-7 pb-12 sm:pb-16 overflow-y-auto overflow-x-hidden overscroll-y-contain bg-canvasLight text-zinc-950 transition-colors duration-500 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-track]:bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-4 sm:pb-5 border-b-2 border-zinc-950 gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-zinc-600 uppercase">
              <span className="w-2.5 h-2.5 bg-black inline-block shrink-0" />
              <span>/PROJECTS — SHIPPED SYSTEMS ({projectCount})</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-zinc-950 mt-1.5">
              ENGINEERED ARTIFACTS
            </h2>
            <p className="text-xs sm:text-sm font-mono text-zinc-600 mt-1 max-w-xl">
              Featured live platforms, AI systems, edge SLMs, and cryptographic EdTech built by Rohit Shinde.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onSkip || onAdvance}
              data-cursor-label="SKIP"
              className="group inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 border-2 border-zinc-950 bg-white hover:bg-zinc-950 hover:text-white font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer"
            >
              <span>SKIP TO EXPERIENCE</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Featured / Highlighted Projects Showcase */}
        {featuredProjects.length > 0 && (
          <section aria-label="Highlighted projects" className="space-y-4">
            <div className="flex items-center justify-between font-mono text-[11px] border-b border-zinc-300 pb-2">
              <span className="inline-flex items-center gap-2 font-black text-blue-600 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>HIGHLIGHTED // LIVE SPOTLIGHT ({String(featuredProjects.length).padStart(2, '0')})</span>
              </span>
              <span className="hidden sm:inline text-zinc-500 uppercase">
                FLAGSHIP PRODUCTION LAUNCHES
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {featuredProjects.map(({ project, index }, featIdx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, delay: featIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSetModalIndex?.(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSetModalIndex?.(index);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect highlighted project ${project.title}`}
                  data-cursor-label="FEATURED"
                  className="group border-2 border-zinc-950 bg-zinc-950 text-white overflow-hidden flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all duration-300 cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b-2 border-zinc-800 bg-obsidian">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-cyan-400 text-black shadow-md">
                          <Sparkles className="w-3 h-3" />
                          <span>Featured</span>
                        </span>
                        <span className="px-2 py-1 bg-black/80 text-white border border-white/20 backdrop-blur-sm">
                          [{project.number}] · {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-6">
                      <h3 className="font-display text-xl sm:text-2xl font-black text-white group-hover:text-cyan-400 transition-colors leading-snug">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                        {project.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5 font-mono text-[10px] sm:text-[11px]">
                        {project.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="px-2 py-0.5 bg-cyan-400/10 border border-cyan-400/35 text-cyan-300 font-semibold"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-6 py-3.5 border-t border-zinc-800 bg-black/40 flex flex-wrap items-center justify-between gap-3">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor-label="LIVE"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-cyan-400 text-black font-mono text-[11px] font-black uppercase tracking-wider transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-zinc-400 uppercase">
                        {project.role}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase font-bold text-cyan-400 group-hover:text-white transition-colors shrink-0">
                      <span>Inspect Dossier</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        {/* Remaining Shipped Projects Grid */}
        <section aria-label="More shipped projects" className="space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-600 border-b border-zinc-300 pb-2">
            <span className="flex items-center gap-2 font-bold text-zinc-950 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse motion-reduce:animate-none" />
              MORE SHIPPED SYSTEMS ({String(otherProjects.length).padStart(2, '0')})
            </span>
            <span className="hidden sm:inline text-zinc-500 uppercase">
              CLICK ANY CARD TO INSPECT FULL DOSSIER
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {otherProjects.map(({ project, index }, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.55, delay: 0.1 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSetModalIndex?.(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSetModalIndex?.(index);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title}`}
                data-cursor-label="INSPECT"
                className="group border-2 border-zinc-950 bg-white overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-all duration-300 cursor-pointer"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden border-b-2 border-zinc-950 bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs border-b border-zinc-200 pb-2">
                      <span className="font-bold text-zinc-950">[{project.number}]</span>
                      <span className="px-2 py-0.5 bg-zinc-100 rounded text-zinc-700 text-[10px] uppercase font-bold border border-zinc-200">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-black mt-3 text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 bg-zinc-100 border border-zinc-300 text-zinc-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3 border-t border-zinc-200 flex items-center justify-between gap-2 bg-zinc-50/70">
                  <span className="text-[10px] font-mono text-zinc-600 font-medium truncate">
                    {project.metrics[0] || project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase font-bold text-black group-hover:text-blue-600 transition-colors shrink-0">
                    <span>Inspect</span>
                    <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Nav Bar */}
      <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2 pt-4 border-t-2 border-zinc-950 shrink-0 mt-6">
        <span className="font-mono text-xs text-zinc-600 uppercase tracking-wider">
          03 // CLICK ANY CARD TO INSPECT DOSSIER
        </span>
        <button
          type="button"
          onClick={onSkip || onAdvance}
          data-cursor-label="JOURNEY"
          className="group inline-flex items-center gap-2 font-mono text-xs text-zinc-950 font-bold uppercase tracking-widest hover:text-blue-600 transition-colors cursor-pointer"
        >
          <span>Connected Storyline (Experience)</span>
          <span className="transform group-hover:translate-y-0.5 transition-transform">&darr;</span>
        </button>
      </div>
    </div>
  );
}
