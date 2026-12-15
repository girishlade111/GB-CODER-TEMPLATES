'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const STAGES = [
  { id: 'ssr', title: 'SSR-Safe Hydration', detail: 'GSAP plugins register only on the client inside browser execution.' },
  { id: 'timeline', title: 'Timeline Sequencing', detail: 'Choreographed hero entrance with staggered reveal timing.' },
  { id: 'scroll', title: 'ScrollTrigger Scrub', detail: 'Viewport-linked progress indicator and anchored panels.' },
  { id: 'cleanup', title: 'Route & HMR Cleanup', detail: 'useGSAP + gsap.matchMedia() revert all triggers cleanly on unmount.' },
];

export default function GsapShowcase({ renderedMode }: { renderedMode: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [timelineState, setTimelineState] = useState<'playing' | 'reversed' | 'reduced'>('playing');
  const [activeStage, setActiveStage] = useState(STAGES[0].id);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};

          if (reduceMotion) {
            setTimelineState('reduced');
            gsap.set(['.hero-item', '.stagger-card', '.scroll-panel'], {
              opacity: 1,
              y: 0,
              scale: 1,
            });
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: 'power3.out', duration: 0.65 },
            onStart: () => setTimelineState('playing'),
          });

          tl.from('.hero-item', {
            y: isDesktop ? 28 : 16,
            opacity: 0,
            stagger: 0.08,
          }).from(
            '.stagger-card',
            {
              y: isDesktop ? 24 : 14,
              scale: 0.96,
              opacity: 0,
              stagger: { amount: 0.32, from: 'start' },
            },
            '-=0.3',
          );

          timelineRef.current = tl;

          gsap.to('.scroll-progress-fill', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          });

          gsap.from('.scroll-panel', {
            y: 26,
            opacity: 0,
            stagger: 0.12,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.scroll-section',
              start: 'top 85%',
            },
          });
        },
      );

      return () => {
        timelineRef.current = null;
        mm.revert();
      };
    },
    { scope: containerRef },
  );

  const handleReplay = contextSafe(() => {
    if (!timelineRef.current) return;
    setTimelineState('playing');
    timelineRef.current.restart();
  });

  const handleReverse = contextSafe(() => {
    if (!timelineRef.current) return;
    setTimelineState('reversed');
    timelineRef.current.reverse();
  });

  const handleSelectStage = contextSafe((id: string) => {
    setActiveStage(id);
    gsap.fromTo(
      `.stagger-card[data-stage="${id}"]`,
      { scale: 0.97 },
      { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' },
    );
  });

  return (
    <div ref={containerRef} className="gsap-shell">
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" />
      </div>

      <header className="hero-card">
        <p className="eyebrow hero-item">{renderedMode}</p>
        <h1 className="hero-item">GSAP + Next.js Motion Studio</h1>
        <p className="subtitle hero-item">
          Server-rendered shell hydrated with client-only GSAP timelines, ScrollTrigger, and matchMedia.
        </p>

        <div className="toolbar hero-item">
          <button type="button" className="btn btn-primary" onClick={handleReplay}>
            Replay Timeline
          </button>
          <button type="button" className="btn" onClick={handleReverse}>
            Reverse
          </button>
          <span className="status-pill">State: {timelineState}</span>
        </div>
      </header>

      <section className="card-grid" aria-label="GSAP Stagger Showcase">
        {STAGES.map((stage, idx) => (
          <button
            key={stage.id}
            type="button"
            data-stage={stage.id}
            className={`stagger-card ${activeStage === stage.id ? 'active' : ''}`}
            onClick={() => handleSelectStage(stage.id)}
          >
            <span className="card-index">0{idx + 1}</span>
            <h2>{stage.title}</h2>
            <p>{stage.detail}</p>
          </button>
        ))}
      </section>

      <section className="scroll-section" aria-label="ScrollTrigger Showcase">
        <div className="scroll-panel">
          <h3>ScrollTrigger Viewport Panel</h3>
          <p>
            ScrollTrigger runs exclusively after client hydration so Next.js Server Components never
            reference window or document.
          </p>
        </div>
        <div className="scroll-panel">
          <h3>prefers-reduced-motion</h3>
          <p>
            gsap.matchMedia() applies immediate placement whenever reduced motion is requested.
          </p>
        </div>
      </section>
    </div>
  );
}
