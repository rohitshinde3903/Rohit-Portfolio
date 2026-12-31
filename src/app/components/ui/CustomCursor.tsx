'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.12, ease: 'power2.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.12, ease: 'power2.out' });

    let isFirst = true;

    const onMouseMove = (e: MouseEvent) => {
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

      if (isFirst) {
        isFirst = false;
        setIsVisible(true);
        gsap.set(ring, { x: e.clientX, y: e.clientY });
      } else {
        ringX(e.clientX);
        ringY(e.clientY);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const onMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cursor-label], [data-cursor], a, button');
      if (target) {
        setIsHovering(true);
        const customLabel = target.getAttribute('data-cursor-label');
        if (customLabel) {
          setLabel(customLabel);
        } else if (target.tagName.toLowerCase() === 'a' && target.getAttribute('target') === '_blank') {
          setLabel('OPEN');
        } else if (target.closest('#stage-projects')) {
          setLabel('VIEW');
        } else {
          setLabel('');
        }
      } else {
        setIsHovering(false);
        setLabel('');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[100001] rounded-full transition-opacity duration-150 mix-blend-difference ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'w-2 h-2 bg-electric' : 'w-1.5 h-1.5 bg-white'}`}
        style={{ willChange: 'transform' }}
      />

      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[100000] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color,opacity,transform] duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          isHovering && label
            ? 'w-16 h-16 bg-obsidian/90 border border-electric/80 text-white shadow-[0_0_20px_rgba(0,240,255,0.25)] flex items-center justify-center'
            : isHovering
            ? 'w-11 h-11 border-2 border-electric bg-electric/10'
            : 'w-8 h-8 border border-white/30'
        }`}
        style={{ willChange: 'transform' }}
      >
        {label && isHovering && (
          <span className="font-mono text-[8px] text-electric font-bold tracking-widest uppercase select-none">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
