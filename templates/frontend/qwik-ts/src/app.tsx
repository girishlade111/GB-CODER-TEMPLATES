import { component$, useSignal } from '@builder.io/qwik';

export const App = component$(() => {
  const count = useSignal<number>(0);

  return (
    <main class="shell">
      <div class="card">
        <span class="pill">Qwik + TypeScript</span>
        <h1>Typed Resumable Components</h1>
        <p>Edit <code>src/app.tsx</code> to inspect Qwik optimizer output.</p>
        <button type="button" onClick$={() => { count.value++; }}>
          Count: {count.value}
        </button>
      </div>
    </main>
  );
});
