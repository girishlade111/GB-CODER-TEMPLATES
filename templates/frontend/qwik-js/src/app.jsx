import { component$, useSignal } from '@builder.io/qwik';

export const App = component$(() => {
  const count = useSignal(0);

  return (
    <main class="shell">
      <div class="card">
        <span class="pill">Qwik + JavaScript</span>
        <h1>Resumable Components</h1>
        <p>Edit <code>src/app.jsx</code> to update Qwik signals.</p>
        <button type="button" onClick$={() => { count.value++; }}>
          Count: {count.value}
        </button>
      </div>
    </main>
  );
});
