<script>
  let count = $state(0);
</script>

<main class="shell">
  <div class="card">
    <span class="pill">Svelte 5 Runes</span>
    <h1>Compiled Reactivity</h1>
    <p>Edit <code>src/App.svelte</code> to see instant HMR updates.</p>
    <button type="button" onclick={() => count++}>
      Clicks: {count}
    </button>
  </div>
</main>
