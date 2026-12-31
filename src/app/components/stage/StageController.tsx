'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import PanelWrapper from './PanelWrapper';
import LandingPanel from './LandingPanel';
import HeroPanel from './HeroPanel';
import AboutPanel from './AboutPanel';
import ProjectsPanel from './ProjectsPanel';
import ExperiencePanel from './ExperiencePanel';
import ContactPanel from './ContactPanel';
import StageNavbar from './StageNavbar';
import ProjectDetailModal from './ProjectDetailModal';
import { portfolioData } from '@/app/data/portfolioData';

const STAGE_IDS = [
  'stage-landing',
  'stage-hero',
  'stage-about',
  'stage-projects',
  'stage-experience',
  'stage-contact',
] as const;

const STAGE_HASHES = ['', '#hero', '#about', '#projects', '#experience', '#contact'] as const;
const NAV_STAGES = [
  { index: 1, name: 'HERO' },
  { index: 2, name: 'ABOUT' },
  { index: 3, name: 'PROJECTS' },
  { index: 4, name: 'EXPERIENCE' },
  { index: 5, name: 'CONTACT' },
];
const TOTAL_STAGES = STAGE_IDS.length;

function parseStageFromLocation(): number | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const stageParam = params.get('stage');
  if (stageParam !== null) {
    const s = parseInt(stageParam, 10);
    if (!Number.isNaN(s) && s >= 0 && s < TOTAL_STAGES) return s;
  }
  const hash = window.location.hash.toLowerCase();
  const hashIndex = STAGE_HASHES.indexOf(hash as (typeof STAGE_HASHES)[number]);
  return hashIndex > 0 ? hashIndex : null;
}

export default function StageController() {
  const [activeStage, setActiveStage] = useState(0);
  const [triggerLandingExit, setTriggerLandingExit] = useState(false);
  const [projectModalIndex, setProjectModalIndex] = useState<number | null>(null);

  const isThrottled = useRef(false);
  const throttleTimer = useRef<number | null>(null);
  const touchStartY = useRef(0);
  const touchStartAtEdge = useRef<'top' | 'bottom' | 'both' | 'none'>('both');
  const lastInnerWheelAt = useRef(0);

  const totalProjects = portfolioData.projects.length;

  const setThrottle = useCallback((ms: number) => {
    isThrottled.current = true;
    if (throttleTimer.current) window.clearTimeout(throttleTimer.current);
    throttleTimer.current = window.setTimeout(() => {
      isThrottled.current = false;
    }, ms);
  }, []);

  useEffect(() => {
    return () => {
      if (throttleTimer.current) window.clearTimeout(throttleTimer.current);
    };
  }, []);

  // Sync stage from URL on mount and browser back/forward
  useEffect(() => {
    const initial = parseStageFromLocation();
    if (initial !== null) {
      setActiveStage(initial);
    }

    const onHashChange = () => {
      const next = parseStageFromLocation();
      if (next !== null) {
        setProjectModalIndex(null);
        setActiveStage(next);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const getActiveScrollContainer = useCallback((): HTMLElement | null => {
    if (activeStage <= 1) return null;
    const panelEl = document.getElementById(STAGE_IDS[activeStage]);
    if (!panelEl) return null;
    const scrollEl = panelEl.querySelector('[data-section-scroll="true"]');
    return scrollEl instanceof HTMLElement ? scrollEl : null;
  }, [activeStage]);

  const goToStage = useCallback(
    (targetIndex: number, updateHash = true) => {
      if (targetIndex < 0 || targetIndex >= TOTAL_STAGES) return;
      if (targetIndex !== 3) {
        setProjectModalIndex(null);
      }
      setTriggerLandingExit(false);
      setActiveStage(targetIndex);
      setThrottle(650);

      if (updateHash && typeof window !== 'undefined') {
        const nextHash = STAGE_HASHES[targetIndex];
        if (nextHash && window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }

      const targetPanelId = STAGE_IDS[targetIndex];
      window.setTimeout(() => {
        const panelEl = document.getElementById(targetPanelId);
        const scrollEl = panelEl?.querySelector('[data-section-scroll="true"]');
        if (scrollEl instanceof HTMLElement) {
          scrollEl.scrollTop = 0;
        }
      }, 40);
    },
    [setThrottle]
  );

  const handleSkipProjects = useCallback(() => {
    setProjectModalIndex(null);
    goToStage(4);
  }, [goToStage]);

  const handleSkipExperience = useCallback(() => {
    goToStage(5);
  }, [goToStage]);

  const nextStage = useCallback(() => {
    if (isThrottled.current) return;

    if (activeStage === 0) {
      setThrottle(2000);
      setTriggerLandingExit(true);
    } else if (activeStage < TOTAL_STAGES - 1) {
      goToStage(activeStage + 1);
    }
  }, [activeStage, goToStage, setThrottle]);

  const prevStage = useCallback(() => {
    if (isThrottled.current) return;

    // Stop at Hero (stage 1) so scrolling up doesn't trap users in the intro splash
    if (activeStage > 1) {
      goToStage(activeStage - 1);
    }
  }, [activeStage, goToStage]);

  const handleLandingAdvance = useCallback(() => {
    setActiveStage(1);
    setTriggerLandingExit(false);
    setThrottle(500);
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.history.replaceState(null, '', '#hero');
    }
  }, [setThrottle]);

  const handleLandingStartExit = useCallback(() => {
    setThrottle(2000);
  }, [setThrottle]);

  // Wheel navigation with momentum protection
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 15) return;
      if (projectModalIndex !== null) return;

      const scrollContainer = getActiveScrollContainer();
      if (scrollContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
        const maxScroll = scrollHeight - clientHeight;

        if (maxScroll > 15) {
          const isAtBottom = scrollTop >= maxScroll - 20;
          const isAtTop = scrollTop <= 20;

          if ((e.deltaY > 0 && !isAtBottom) || (e.deltaY < 0 && !isAtTop)) {
            lastInnerWheelAt.current = Date.now();
            return;
          }

          // Require a brief pause after hitting the edge so trackpad inertia doesn't jump stages
          if (Date.now() - lastInnerWheelAt.current < 380) {
            return;
          }
        }
      }

      if (isThrottled.current) return;

      if (e.deltaY > 0) {
        nextStage();
      } else {
        prevStage();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [nextStage, prevStage, getActiveScrollContainer, projectModalIndex]);

  // Touch navigation: only advance if the swipe STARTED at the scroll boundary
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      const scrollContainer = getActiveScrollContainer();
      if (!scrollContainer) {
        touchStartAtEdge.current = 'both';
        return;
      }
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 15) {
        touchStartAtEdge.current = 'both';
      } else if (scrollTop >= maxScroll - 25) {
        touchStartAtEdge.current = 'bottom';
      } else if (scrollTop <= 25) {
        touchStartAtEdge.current = 'top';
      } else {
        touchStartAtEdge.current = 'none';
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isThrottled.current) return;
      if (projectModalIndex !== null) return;

      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 60) return;

      const edge = touchStartAtEdge.current;
      if (deltaY > 0 && (edge === 'bottom' || edge === 'both')) {
        nextStage();
      } else if (deltaY < 0 && (edge === 'top' || edge === 'both')) {
        prevStage();
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [nextStage, prevStage, getActiveScrollContainer, projectModalIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (projectModalIndex !== null) {
        if (e.key === 'Escape') {
          setProjectModalIndex(null);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (projectModalIndex < totalProjects - 1) {
            setProjectModalIndex(projectModalIndex + 1);
          } else {
            setProjectModalIndex(null);
            goToStage(4);
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (projectModalIndex > 0) {
            setProjectModalIndex(projectModalIndex - 1);
          } else {
            setProjectModalIndex(null);
          }
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      const isInteractiveTarget =
        target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName);

      if (activeStage === 0 && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        nextStage();
        return;
      }

      if (isInteractiveTarget && (e.key === ' ' || e.key === 'Enter')) return;
      if (isThrottled.current) return;

      const scrollContainer = getActiveScrollContainer();
      if (scrollContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
        const maxScroll = scrollHeight - clientHeight;

        if (maxScroll > 15) {
          if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
            if (scrollTop < maxScroll - 25) return;
          } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            if (scrollTop > 25) return;
          }
        }
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextStage();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevStage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStage, nextStage, prevStage, getActiveScrollContainer, projectModalIndex, totalProjects, goToStage]);

  const isLightMode = activeStage === 3;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full h-[100dvh] overflow-hidden bg-obsidian">
        <StageNavbar activeStage={activeStage} onSelectStage={goToStage} />

        {/* Right-side Stage Indicator (items-end prevents horizontal shift on label hover) */}
        {activeStage > 0 && (
          <div className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-[8900] hidden sm:flex flex-col items-end gap-2.5 select-none pointer-events-auto transition-opacity duration-500">
            {NAV_STAGES.map(({ index, name }) => {
              const isCurrent = index === activeStage;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => goToStage(index)}
                  data-cursor-label={name}
                  className="group flex items-center gap-2 p-1 focus:outline-none cursor-pointer"
                  aria-label={`Jump to ${name}`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <span
                    className={`font-mono text-[9px] tracking-wider uppercase opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 ${
                      isLightMode ? 'text-black font-bold' : 'text-slate-100'
                    }`}
                  >
                    {name}
                  </span>
                  <span
                    className={`transition-all duration-300 rounded-full shrink-0 ${
                      isCurrent
                        ? isLightMode
                          ? 'w-2 h-6 bg-zinc-950'
                          : 'w-2 h-6 bg-cyan-400 shadow-[0_0_8px_#00F0FF]'
                        : isLightMode
                        ? 'w-1.5 h-1.5 bg-black/25 hover:bg-black/60'
                        : 'w-1.5 h-1.5 bg-white/25 hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        <PanelWrapper stageIndex={0} activeStage={activeStage} id="stage-landing">
          <LandingPanel
            onAdvance={handleLandingAdvance}
            onStartExit={handleLandingStartExit}
            isActive={activeStage === 0}
            triggerExit={triggerLandingExit}
          />
        </PanelWrapper>

        <PanelWrapper stageIndex={1} activeStage={activeStage} id="stage-hero">
          <HeroPanel onAdvance={() => goToStage(2)} isActive={activeStage === 1} />
        </PanelWrapper>

        <PanelWrapper stageIndex={2} activeStage={activeStage} id="stage-about">
          <AboutPanel onAdvance={() => goToStage(3)} isActive={activeStage === 2} />
        </PanelWrapper>

        <PanelWrapper stageIndex={3} activeStage={activeStage} id="stage-projects" isLight={true}>
          <ProjectsPanel
            onAdvance={() => goToStage(4)}
            isActive={activeStage === 3}
            onSetModalIndex={setProjectModalIndex}
            onSkip={handleSkipProjects}
          />
        </PanelWrapper>

        <PanelWrapper stageIndex={4} activeStage={activeStage} id="stage-experience">
          <ExperiencePanel
            onAdvance={() => goToStage(5)}
            isActive={activeStage === 4}
            onSkip={handleSkipExperience}
          />
        </PanelWrapper>

        <PanelWrapper stageIndex={5} activeStage={activeStage} id="stage-contact">
          <ContactPanel onBackToTop={() => goToStage(1)} isActive={activeStage === 5} />
        </PanelWrapper>

        <ProjectDetailModal
          project={
            projectModalIndex !== null && projectModalIndex >= 0 && projectModalIndex < totalProjects
              ? portfolioData.projects[projectModalIndex]
              : null
          }
          modalIndex={projectModalIndex}
          totalProjects={totalProjects}
          onNext={() => {
            if (projectModalIndex !== null) {
              if (projectModalIndex < totalProjects - 1) {
                setProjectModalIndex(projectModalIndex + 1);
              } else {
                setProjectModalIndex(null);
                goToStage(4);
              }
            }
          }}
          onPrev={() => {
            if (projectModalIndex !== null) {
              if (projectModalIndex > 0) {
                setProjectModalIndex(projectModalIndex - 1);
              } else {
                setProjectModalIndex(null);
              }
            }
          }}
          onClose={() => setProjectModalIndex(null)}
          onSkip={handleSkipProjects}
        />
      </div>
    </MotionConfig>
  );
}
