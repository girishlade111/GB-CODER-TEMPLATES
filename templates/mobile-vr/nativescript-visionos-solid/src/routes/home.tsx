import { createSignal } from 'solid-js';

export const Home = () => {
  const [depth, setDepth] = createSignal(1);

  return (
    <>
      <actionbar title="visionOS SolidJS" />
      <stacklayout class="spatial-panel">
        <label text="visionOS + SolidJS" class="h2" />
        <label text={`Fine-grained signal depth: ${depth()}x`} />
        <button
          class="btn-spatial"
          text="Increase Signal Depth"
          on:tap={() => setDepth((d) => (d % 4) + 1)}
        />
      </stacklayout>
    </>
  );
};
