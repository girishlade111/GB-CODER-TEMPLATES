<script lang="ts">
  let { data } = $props();
  let count = $state(0);
  let apiOutput = $state<string | null>(null);

  async function testHealth() {
    apiOutput = 'Loading...';
    const res = await fetch('/api/health');
    apiOutput = JSON.stringify(await res.json(), null, 2);
  }
</script>

<main>
  <header class="header">
    <span class="badge">WebContainer SSR + HMR</span>
    <h1>SvelteKit Fullstack</h1>
    <p class="subtitle">SvelteKit 2 + Svelte 5 runes running in GB Coder WebContainer.</p>
  </header>

  <section class="card">
    <h2>Server Load Data (+page.server.ts)</h2>
    <pre>{JSON.stringify(data, null, 2)}</pre>
  </section>

  <section class="card">
    <h2>Client Interactivity &amp; +server.ts API</h2>
    <div class="actions">
      <button type="button" class="btn" onclick={() => (count += 1)}>
        Clicks: {count}
      </button>
      <button type="button" class="btn secondary" onclick={testHealth}>
        Test /api/health
      </button>
      <a href="/about">About Route</a>
    </div>
    {#if apiOutput}
      <pre id="api-output">{apiOutput}</pre>
    {/if}
  </section>
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: system-ui, -apple-system, sans-serif;
    background: #0f172a;
    color: #f8fafc;
  }
  main {
    max-width: 760px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem;
  }
  .header {
    margin-bottom: 1.5rem;
  }
  .badge {
    display: inline-block;
    background: rgba(249, 115, 22, 0.18);
    color: #fb923c;
    border: 1px solid rgba(249, 115, 22, 0.35);
    border-radius: 9999px;
    padding: 0.2rem 0.7rem;
    font-size: 0.8rem;
    font-weight: 600;
  }
  h1 {
    margin: 0.6rem 0 0.35rem;
    font-size: 2rem;
  }
  .subtitle {
    color: #94a3b8;
  }
  .card {
    background: #1e293b;
    border: 1px solid #334155;
    border-radius: 10px;
    padding: 1.25rem;
    margin-top: 1.25rem;
  }
  pre {
    background: #0b1120;
    color: #fdba74;
    padding: 0.75rem;
    border-radius: 6px;
    overflow-x: auto;
  }
  .actions {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 0.75rem;
  }
  .btn {
    background: #f97316;
    color: #0f172a;
    border: none;
    border-radius: 6px;
    padding: 0.5rem 1rem;
    font-weight: 600;
    cursor: pointer;
  }
  .btn.secondary {
    background: #38bdf8;
  }
  a {
    color: #38bdf8;
    font-weight: 600;
  }
</style>
