<script setup lang="ts">
import { ref } from 'vue';

const count = ref<number>(0);
</script>

<template>
  <main class="shell">
    <section class="panel">
      <span class="tag">Vue 3 + TypeScript</span>
      <h1>Composition API Starter</h1>
      <p>Edit <code>src/App.vue</code> to test hot module replacement.</p>
      <button type="button" @click="count++">Increment: {{ count }}</button>
    </section>
  </main>
</template>
