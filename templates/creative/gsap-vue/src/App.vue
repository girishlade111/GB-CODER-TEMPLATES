<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stages = [
  { id: 'timeline', title: 'Timeline Sequencing', detail: 'Choreographed Vue hero entrance with overlapping timing.' },
  { id: 'stagger', title: 'Grid Stagger', detail: 'Wave timing across responsive cards via gsap.matchMedia().' },
  { id: 'scroll', title: 'ScrollTrigger Scrub', detail: 'Viewport-linked progress indicator and reveal panels.' },
  { id: 'cleanup', title: 'Safe Disposal', detail: 'Reverts gsap.context() on onUnmounted and Vite HMR.' },
];

const rootRef = ref<HTMLElement | null>(null);
const timelineState = ref<'playing' | 'reversed' | 'reduced'>('playing');
const activeStage = ref(stages[0].id);

let ctx: gsap.Context | null = null;
let mm: gsap.MatchMedia | null = null;
let timeline: gsap.core.Timeline | null = null;

function disposeMotion(): void {
  mm?.revert();
  mm = null;
  ctx?.revert();
  ctx = null;
  timeline = null;
}

onMounted(() => {
  if (!rootRef.value) return;

  ctx = gsap.context(() => {
    mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) {
          timelineState.value = 'reduced';
          gsap.set(['.hero-item', '.stagger-card', '.scroll-panel'], {
            opacity: 1,
            y: 0,
            scale: 1,
          });
          return;
        }

        timeline = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.65 },
          onStart: () => {
            timelineState.value = 'playing';
          },
        });

        timeline
          .from('.hero-item', {
            y: isDesktop ? 28 : 16,
            opacity: 0,
            stagger: 0.08,
          })
          .from(
            '.stagger-card',
            {
              y: isDesktop ? 24 : 14,
              scale: 0.96,
              opacity: 0,
              stagger: { amount: 0.32, from: 'start' },
            },
            '-=0.3',
          );

        gsap.to('.scroll-progress-fill', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.value,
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
  }, rootRef.value);
});

onUnmounted(() => {
  disposeMotion();
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeMotion();
  });
}

function replayTimeline(): void {
  if (!timeline) return;
  timelineState.value = 'playing';
  timeline.restart();
}

function reverseTimeline(): void {
  if (!timeline) return;
  timelineState.value = 'reversed';
  timeline.reverse();
}

function selectStage(id: string): void {
  activeStage.value = id;
  ctx?.add(() => {
    gsap.fromTo(
      `.stagger-card[data-stage="${id}"]`,
      { scale: 0.97 },
      { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' },
    );
  });
}
</script>

<template>
  <div ref="rootRef" class="gsap-shell">
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-fill" />
    </div>

    <header class="hero-card">
      <p class="eyebrow hero-item">GSAP 3.15 + Vue 3 + TypeScript</p>
      <h1 class="hero-item">Motion Choreography Starter</h1>
      <p class="subtitle hero-item">
        Vue 3 Composition API timelines, staggers, ScrollTrigger, and matchMedia cleanup.
      </p>

      <div class="toolbar hero-item">
        <button type="button" class="btn btn-primary" @click="replayTimeline">Replay Timeline</button>
        <button type="button" class="btn" @click="reverseTimeline">Reverse</button>
        <span class="status-pill">State: {{ timelineState }}</span>
      </div>
    </header>

    <section class="card-grid" aria-label="GSAP Stagger Showcase">
      <button
        v-for="(stage, idx) in stages"
        :key="stage.id"
        type="button"
        :data-stage="stage.id"
        class="stagger-card"
        :class="{ active: activeStage === stage.id }"
        @click="selectStage(stage.id)"
      >
        <span class="card-index">0{{ idx + 1 }}</span>
        <h2>{{ stage.title }}</h2>
        <p>{{ stage.detail }}</p>
      </button>
    </section>

    <section class="scroll-section" aria-label="ScrollTrigger Showcase">
      <div class="scroll-panel">
        <h3>ScrollTrigger Viewport Panel</h3>
        <p>
          Scroll this page to drive the top progress bar and reveal anchored panels with automatic
          context cleanup on unmount.
        </p>
      </div>
      <div class="scroll-panel">
        <h3>prefers-reduced-motion</h3>
        <p>
          gsap.matchMedia() switches directly to static placement whenever reduced motion is active.
        </p>
      </div>
    </section>
  </div>
</template>
