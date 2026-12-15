<template>
  <div class="shell">
    <nav class="nav">
      <NuxtLink to="/">Home</NuxtLink>
      <NuxtLink to="/about">About</NuxtLink>
    </nav>
    <NuxtPage />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0f172a;
  color: #f8fafc;
}
.shell {
  max-width: 760px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}
.nav {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.nav a {
  color: #34d399;
  text-decoration: none;
  font-weight: 600;
}
</style>
