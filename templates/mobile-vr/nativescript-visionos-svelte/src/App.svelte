<script lang="ts">
  let spatialLayer = 1;
</script>

<frame>
  <page>
    <actionBar title="visionOS Svelte" />
    <stackLayout class="spatial-panel">
      <label text="visionOS + Svelte Native" class="h2" />
      <label text={"Spatial window layer: " + spatialLayer} />
      <button text="Elevate Layer" on:tap={() => (spatialLayer = (spatialLayer % 3) + 1)} class="btn-spatial" />
    </stackLayout>
  </page>
</frame>
