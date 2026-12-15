<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  const stages = [
    { id: 'timeline', title: 'Timeline Sequencing', detail: 'Choreographed Svelte 5 hero entrance with overlap.' },
    { id: 'stagger', title: 'Grid Stagger', detail: 'Wave timing across responsive cards via gsap.matchMedia().' },
    { id: 'scroll', title: 'ScrollTrigger Scrub', detail: 'Viewport-linked progress indicator and reveal panels.' },
    { id: 'cleanup', title: 'Safe Disposal', detail: 'Reverts gsap.context() automatically when onMount tears down.' },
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
    <p class="eyebrow hero-item">GSAP 3.15 + Svelte 5 + TypeScript</p>
    <h1 class="hero-item">Motion Choreography Starter</h1>
    <p class="subtitle hero-item">
      Svelte 5 runes with GSAP timelines, staggers, ScrollTrigger, and matchMedia cleanup.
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
        Scroll this page to drive the top progress bar and reveal anchored panels with automatic
        teardown when the component unmounts.
      </p>
    </div>
    <div class="scroll-panel">
      <h3>prefers-reduced-motion</h3>
      <p>
        gsap.matchMedia() bypasses transform motion automatically when reduced motion is enabled.
      </p>
    </div>
  </section>
</div>
