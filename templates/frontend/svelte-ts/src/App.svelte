<script lang="ts">
  let count = $state<number>(0);
</script>

<main class="shell">
  <div class="card">
    <span class="pill">Svelte 5 + TypeScript</span>
    <h1>Typed Compiled Components</h1>
    <p>Edit <code>src/App.svelte</code> to experiment with runes.</p>
    <button type="button" onclick={() => count++}>
      Clicks: {count}
    </button>
  </div>
</main>
