<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { TresCanvas } from '@tresjs/core';
import SceneContent from './components/SceneContent.vue';

type GeometryShape = 'torusKnot' | 'icosahedron' | 'octahedron';

const shape = ref<GeometryShape>('torusKnot');
const wireframe = ref(false);
const accentColor = ref('#6366f1');
const playing = ref(true);
const reducedMotion = ref(false);
const angleDeg = ref(0);

const webglAvailable = ref(true);
const webglErrorReason = ref('');
const contextLost = ref(false);

const accents = [
  { label: 'Indigo', value: '#6366f1' },
  { label: 'Cyan', value: '#06b6d4' },
  { label: 'Amber', value: '#f59e0b' },
  { label: 'Emerald', value: '#10b981' },
];

const shapes: Array<{ id: GeometryShape; label: string }> = [
  { id: 'torusKnot', label: 'Torus Knot' },
  { id: 'icosahedron', label: 'Icosahedron' },
  { id: 'octahedron', label: 'Octahedron' },
];

function detectWebGLSupport(): { supported: boolean; reason: string } {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, reason: 'Browser canvas context is unavailable.' };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return {
        supported: false,
        reason: 'WebGL is disabled or unavailable in this browser environment.',
      };
    }
    return { supported: true, reason: '' };
  } catch (err) {
    return {
      supported: false,
      reason: err instanceof Error ? err.message : 'Failed to initialize WebGL context.',
    };
  }
}

let mediaQuery: MediaQueryList | null = null;
let onMediaChange: ((e: MediaQueryListEvent) => void) | null = null;

function handleContextLost(event: Event): void {
  event.preventDefault();
  contextLost.value = true;
}

function handleContextRestored(): void {
  contextLost.value = false;
}

onMounted(() => {
  const probe = detectWebGLSupport();
  webglAvailable.value = probe.supported;
  webglErrorReason.value = probe.reason;

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion.value = mediaQuery.matches;
    onMediaChange = (e: MediaQueryListEvent) => {
      reducedMotion.value = e.matches;
    };
    mediaQuery.addEventListener('change', onMediaChange);
  }

  window.addEventListener('webglcontextlost', handleContextLost, false);
  window.addEventListener('webglcontextrestored', handleContextRestored, false);
});

onUnmounted(() => {
  if (mediaQuery && onMediaChange) {
    mediaQuery.removeEventListener('change', onMediaChange);
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('webglcontextlost', handleContextLost, false);
    window.removeEventListener('webglcontextrestored', handleContextRestored, false);
  }
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    if (mediaQuery && onMediaChange) {
      mediaQuery.removeEventListener('change', onMediaChange);
    }
  });
}
</script>

<template>
  <main class="studio-shell">
    <header class="hud-bar">
      <div>
        <p class="eyebrow">TresJS v5 + Vue 3 + Three.js</p>
        <h1>Interactive 3D Scene Studio</h1>
      </div>
      <div class="status-group">
        <span class="pill" data-testid="tresjs-angle">Orbit {{ angleDeg }} deg</span>
        <span v-if="reducedMotion" class="pill pill-warn" data-testid="tresjs-reduced-motion">
          Reduced Motion Active
        </span>
      </div>
    </header>

    <section class="viewport-frame" aria-label="3D Viewport">
      <div
        v-if="!webglAvailable || contextLost"
        class="webgl-fallback"
        data-testid="webgl-fallback"
        role="status"
      >
        <h2>WebGL Preview Unavailable</h2>
        <p>
          {{
            contextLost
              ? 'The WebGL graphics context was interrupted. Reload the preview or hardware acceleration settings to restore 3D rendering.'
              : webglErrorReason
          }}
        </p>
      </div>

      <TresCanvas
        v-else
        clear-color="#0b1120"
        :antialias="true"
        class="tres-canvas"
      >
        <SceneContent
          :shape="shape"
          :wireframe="wireframe"
          :accent-color="accentColor"
          :playing="playing"
          :reduced-motion="reducedMotion"
          @frame-tick="(payload) => (angleDeg = payload.angleDeg)"
        />
      </TresCanvas>
    </section>

    <section class="controls-bar" aria-label="Scene Controls">
      <div class="control-group">
        <span class="control-label">Geometry</span>
        <div class="button-row">
          <button
            v-for="item in shapes"
            :key="item.id"
            type="button"
            class="btn"
            :class="{ active: shape === item.id }"
            :data-testid="`shape-${item.id}`"
            @click="shape = item.id"
          >
            {{ item.label }}
          </button>
        </div>
      </div>

      <div class="control-group">
        <span class="control-label">Material</span>
        <div class="button-row">
          <button
            type="button"
            class="btn"
            :class="{ active: wireframe }"
            data-testid="toggle-wireframe"
            @click="wireframe = !wireframe"
          >
            {{ wireframe ? 'Wireframe: On' : 'Wireframe: Off' }}
          </button>
          <button
            type="button"
            class="btn"
            :class="{ active: !playing }"
            data-testid="toggle-play"
            @click="playing = !playing"
          >
            {{ playing ? 'Pause Motion' : 'Resume Motion' }}
          </button>
        </div>
      </div>

      <div class="control-group">
        <span class="control-label">Accent Light</span>
        <div class="button-row">
          <button
            v-for="c in accents"
            :key="c.value"
            type="button"
            class="btn"
            :class="{ active: accentColor === c.value }"
            @click="accentColor = c.value"
          >
            {{ c.label }}
          </button>
        </div>
      </div>
    </section>
  </main>
</template>
