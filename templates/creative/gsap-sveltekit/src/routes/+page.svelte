<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  const stages = [
    { id: 'ssr', title: 'SSR-Safe Browser Gate', detail: 'Guards ScrollTrigger registration behind $app/environment browser.' },
    { id: 'timeline', title: 'Timeline Sequencing', detail: 'Choreographed SvelteKit entrance with stagger offsets.' },
    { id: 'scroll', title: 'ScrollTrigger Scrub', detail: 'Viewport-linked progress bar and reveal panels.' },
    { id: 'cleanup', title: 'Route & HMR Cleanup', detail: 'Reverts gsap.context() and matchMedia() on unmount.' },
  ];

  let rootEl: HTMLElement;
  let timelineState = $state<'playing' | 'reversed' | 'reduced'>('playing');
  let activeStage = $state(stages[0].id);

  let ctx: gsap.Context | null = null;
  let mm: gsap.MatchMedia | null = null;
  let timeline: gsap.core.Timeline | null = null;

  function disposeMotion() {
    mm?.revert();
    mm = null;
    ctx?.revert();
    ctx = null;
    timeline = null;
  }

  onMount(() => {
    if (!browser) return;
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
            timelineState = 'reduced';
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
              timelineState = 'playing';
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
              trigger: rootEl,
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
    }, rootEl);

    return () => {
      disposeMotion();
    };
  });

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      disposeMotion();
    });
  }

  function replayTimeline() {
    if (!timeline) return;
    timelineState = 'playing';
    timeline.restart();
  }

  function reverseTimeline() {
    if (!timeline) return;
    timelineState = 'reversed';
    timeline.reverse();
  }

  function selectStage(id: string) {
    activeStage = id;
    ctx?.add(() => {
      gsap.fromTo(
        `.stagger-card[data-stage="${id}"]`,
        { scale: 0.97 },
        { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' },
      );
    });
  }
</script>

<div bind:this={rootEl} class="gsap-shell">
  <div class="scroll-progress-track" aria-hidden="true">
    <div class="scroll-progress-fill"></div>
  </div>

  <header class="hero-card">
    <p class="eyebrow hero-item">GSAP 3.15 + SvelteKit 2 + Svelte 5</p>
    <h1 class="hero-item">Motion Choreography Starter</h1>
    <p class="subtitle hero-item">
      SvelteKit SSR route hydrated with client-only GSAP timelines, ScrollTrigger, and matchMedia.
    </p>

    <div class="toolbar hero-item">
      <button type="button" class="btn btn-primary" onclick={replayTimeline}>Replay Timeline</button>
      <button type="button" class="btn" onclick={reverseTimeline}>Reverse</button>
      <span class="status-pill">State: {timelineState}</span>
    </div>
  </header>

  <section class="card-grid" aria-label="GSAP Stagger Showcase">
    {#each stages as stage, idx (stage.id)}
      <button
        type="button"
        data-stage={stage.id}
        class="stagger-card"
        class:active={activeStage === stage.id}
        onclick={() => selectStage(stage.id)}
      >
        <span class="card-index">0{idx + 1}</span>
        <h2>{stage.title}</h2>
        <p>{stage.detail}</p>
      </button>
    {/each}
  </section>

  <section class="scroll-section" aria-label="ScrollTrigger Showcase">
    <div class="scroll-panel">
      <h3>ScrollTrigger Viewport Panel</h3>
      <p>
        ScrollTrigger runs only when $app/environment browser is true, avoiding SSR DOM access.
      </p>
    </div>
    <div class="scroll-panel">
      <h3>prefers-reduced-motion</h3>
      <p>
        gsap.matchMedia() keeps elements static and readable whenever reduced motion is active.
      </p>
    </div>
  </section>
</div>

<style>
  :global(:root) {
    color-scheme: dark;
    --bg: #080d16;
    --surface: #111827;
    --border: #1f2937;
    --text: #f9fafb;
    --muted: #9ca3af;
    --accent: #f43f5e;
  }

  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, system-ui, -apple-system, sans-serif;
  }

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
    background: #e11d48;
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
