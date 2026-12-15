<script setup lang="ts">
const { data, refresh } = await useFetch('/api/health');
</script>

<template>
  <main>
    <h1>Nuxt 3 Fullstack</h1>
    <p>Vue 3 SSR and Nitro server API routes running in WebContainer.</p>

    <section class="card">
      <h2>Nitro API Response (/api/health)</h2>
      <pre>{{ data }}</pre>
      <button type="button" class="btn" @click="refresh()">Refresh API</button>
    </section>
  </main>
</template>

<style scoped>
.card {
  margin-top: 1.25rem;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 1.25rem;
}
pre {
  background: #0b1120;
  color: #6ee7b7;
  padding: 0.75rem;
  border-radius: 6px;
  overflow-x: auto;
}
.btn {
  margin-top: 0.75rem;
  background: #10b981;
  color: #0f172a;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
