'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/app/data/portfolioData';
import { FileDown, Check, Copy, Phone } from 'lucide-react';
import { RESUME_URL } from '@/lib/utils';

interface ContactPanelProps {
  onBackToTop: () => void;
  isActive: boolean;
}

export default function ContactPanel({ onBackToTop, isActive }: ContactPanelProps) {
  const { personal, contact } = portfolioData;
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopiedType(type);
    window.setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <footer
      id="contact"
      data-section-scroll="true"
      className="relative w-full h-full flex-1 flex flex-col justify-between px-3.5 sm:px-10 md:px-16 pt-5 sm:pt-8 pb-12 overflow-y-auto overflow-x-hidden overscroll-y-contain bg-zinc-950 text-slate-100 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-8 sm:pb-12 border-b border-zinc-800/80">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-cyan-400 uppercase">
              <span className="w-2 h-2 bg-cyan-400 shrink-0" />
              <span>{contact.eyebrow}</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight sm:leading-none uppercase"
            >
              {contact.headline}
            </motion.h2>

            <p className="text-zinc-400 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed font-sans">
              {contact.description}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={`mailto:${personal.email}`}
                data-cursor-label="TALK"
                className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-7 py-3 sm:py-4 bg-white text-black font-mono font-bold text-[11px] xs:text-xs sm:text-sm tracking-tight sm:tracking-wider uppercase rounded hover:bg-cyan-400 transition-colors shadow-lg max-w-full"
              >
                <span className="truncate">{personal.email}</span>
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="CV"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 border border-zinc-700 hover:border-zinc-400 font-mono text-xs text-zinc-300 uppercase tracking-wider sm:tracking-widest rounded transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={onBackToTop}
                data-cursor-label="HERO"
                className="px-4 sm:px-6 py-3 sm:py-4 border border-zinc-700 hover:border-zinc-400 font-mono text-xs text-zinc-300 uppercase tracking-wider sm:tracking-widest rounded transition-colors cursor-pointer"
              >
                Back to Top ↑
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col justify-between font-mono space-y-6 sm:space-y-8">
            <div>
              <div className="text-xs uppercase text-zinc-400 tracking-wider mb-3">
                Channels &amp; Profiles
              </div>
              <div className="flex flex-col space-y-2 text-xs sm:text-sm">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-cyan-400 transition-colors flex items-center justify-between py-1.5 border-b border-zinc-800"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-cyan-400 transition-colors flex items-center justify-between py-1.5 border-b border-zinc-800"
                >
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
                <div className="flex items-center justify-between gap-2 py-1.5 border-b border-zinc-800">
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-zinc-300 hover:text-cyan-400 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{personal.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personal.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] rounded border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedType === 'phone' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/60 p-3.5 sm:p-4 border border-zinc-800 rounded">
              <div className="text-xs text-zinc-400 uppercase tracking-wider">System Status</div>
              <div className="text-xs sm:text-sm text-emerald-400 font-bold mt-1 flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>{personal.statusLabel}</span>
              </div>
              <div className="text-[11px] sm:text-xs text-zinc-400 mt-2 font-mono">
                Timezone: {contact.timezone}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs font-mono text-zinc-400 gap-2 sm:gap-4 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Rohit Shinde · &ldquo;{personal.tagline}&rdquo; · All Rights Reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
