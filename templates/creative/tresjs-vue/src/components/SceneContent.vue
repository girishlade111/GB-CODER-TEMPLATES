<script setup lang="ts">
import { shallowRef, onBeforeUnmount } from 'vue';
import { useLoop } from '@tresjs/core';
import { OrbitControls } from '@tresjs/cientos';
import type { Group, Mesh } from 'three';

const props = defineProps<{
  shape: 'torusKnot' | 'icosahedron' | 'octahedron';
  wireframe: boolean;
  accentColor: string;
  playing: boolean;
  reducedMotion: boolean;
}>();

const emit = defineEmits<{
  (e: 'frameTick', payload: { angleDeg: number }): void;
}>();

const heroMeshRef = shallowRef<Mesh | null>(null);
const orbitGroupRef = shallowRef<Group | null>(null);

let accumulated = 0;
let lastEmit = 0;

const { onBeforeRender } = useLoop();

const stopLoop = onBeforeRender(({ delta, elapsed }) => {
  if (!props.playing || props.reducedMotion) return;

  const dt = Math.min(delta, 0.05);
  accumulated += dt;

  if (heroMeshRef.value) {
    heroMeshRef.value.rotation.x += dt * 0.55;
    heroMeshRef.value.rotation.y += dt * 0.85;
    heroMeshRef.value.position.y = Math.sin(elapsed * 1.4) * 0.16;
  }

  if (orbitGroupRef.value) {
    orbitGroupRef.value.rotation.y -= dt * 0.45;
    orbitGroupRef.value.rotation.z = Math.sin(elapsed * 0.7) * 0.15;
  }

  if (elapsed - lastEmit > 0.1) {
    lastEmit = elapsed;
    const deg = Math.round(((accumulated * 48) % 360));
    emit('frameTick', { angleDeg: deg });
  }
});

onBeforeUnmount(() => {
  if (typeof stopLoop?.off === 'function') {
    stopLoop.off();
  }
});
</script>

<template>
  <TresPerspectiveCamera :position="[4.2, 2.8, 5.2]" :look-at="[0, 0, 0]" />
  <OrbitControls :enable-damping="true" :damping-factor="0.06" :enable-pan="false" />

  <TresAmbientLight :intensity="0.7" />
  <TresDirectionalLight :position="[5, 7, 5]" :intensity="2.1" color="#ffffff" />
  <TresPointLight :position="[-4, 2, -3]" :intensity="1.6" :color="accentColor" />

  <TresMesh ref="heroMeshRef" :position="[0, 0.1, 0]">
    <TresTorusKnotGeometry v-if="shape === 'torusKnot'" :args="[1.05, 0.34, 128, 24]" />
    <TresIcosahedronGeometry v-else-if="shape === 'icosahedron'" :args="[1.35, 1]" />
    <TresOctahedronGeometry v-else :args="[1.4, 0]" />
    <TresMeshStandardMaterial
      :color="accentColor"
      :roughness="0.24"
      :metalness="0.68"
      :wireframe="wireframe"
    />
  </TresMesh>

  <TresGroup ref="orbitGroupRef">
    <TresMesh :position="[2.45, 0.3, 0]">
      <TresSphereGeometry :args="[0.22, 24, 24]" />
      <TresMeshStandardMaterial color="#f8fafc" :roughness="0.2" :metalness="0.4" />
    </TresMesh>
    <TresMesh :position="[-2.45, -0.25, 0.6]">
      <TresSphereGeometry :args="[0.16, 20, 20]" />
      <TresMeshStandardMaterial color="#38bdf8" :roughness="0.3" :metalness="0.5" />
    </TresMesh>
  </TresGroup>

  <TresGridHelper :args="[10, 12, '#334155', '#1e293b']" :position="[0, -1.65, 0]" />
</template>
