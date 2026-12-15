<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stages = [
  { id: 'ssr', title: 'SSR-Safe Client Hook', detail: 'ScrollTrigger registers only inside import.meta.client onMounted.' },
  { id: 'timeline', title: 'Timeline Sequencing', detail: 'Choreographed Nuxt 3 entrance with stagger offsets.' },
  { id: 'scroll', title: 'ScrollTrigger Scrub', detail: 'Viewport-linked progress bar and anchored reveal panels.' },
  { id: 'cleanup', title: 'Safe Disposal', detail: 'Reverts gsap.context() and matchMedia() on route unmount.' },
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
  if (!import.meta.client || !rootRef.value) return;
  gsap.registerPlugin(ScrollTrigger);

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
      <p class="eyebrow hero-item">GSAP 3.15 + Nuxt 3 + Vue 3</p>
      <h1 class="hero-item">Motion Choreography Starter</h1>
      <p class="subtitle hero-item">
        Nuxt 3 SSR shell hydrated with client-only GSAP timelines, ScrollTrigger, and matchMedia.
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
          Client-only plugin registration ensures Nitro SSR renders cleanly without touching
          window or document on the server.
        </p>
      </div>
      <div class="scroll-panel">
        <h3>prefers-reduced-motion</h3>
        <p>
          gsap.matchMedia() automatically switches to static layout when reduced motion is enabled.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gsap-shell {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px 64px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.scroll-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255, 255, 255, 0.06);
  z-index: 20;
}

.scroll-progress-fill {
  height: 100%;
  background: var(--accent);
  transform-origin: left center;
  transform: scaleX(0);
}

.hero-card {
  padding: 24px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.eyebrow {
  margin: 0 0 6px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
}

h1 {
  margin: 0 0 8px;
  font-size: 26px;
}

.subtitle {
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 14px;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.btn {
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: #1f2937;
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}

.btn-primary {
  background: #059669;
  border-color: var(--accent);
  color: #ffffff;
}

.btn:focus-visible,
.stagger-card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.status-pill {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.stagger-card {
  text-align: left;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
}

.stagger-card.active {
  border-color: var(--accent);
}

.card-index {
  font-size: 11px;
  color: var(--accent);
  font-weight: 700;
}

.stagger-card h2 {
  margin: 6px 0;
  font-size: 15px;
}

.stagger-card p {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.scroll-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  min-height: 46vh;
}

.scroll-panel {
  padding: 20px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
}

.scroll-panel h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.scroll-panel p {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}
</style>
