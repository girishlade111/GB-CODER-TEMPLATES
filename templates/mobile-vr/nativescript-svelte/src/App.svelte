<script lang="ts">
  import { navigate } from '@nativescript-community/svelte-native';
  import Details from './pages/Details.svelte';
  import { tapCount } from './stores/appState';

  function openDetails() {
    navigate({ page: Details });
  }
</script>

<frame>
  <page>
    <actionBar title="NativeScript Svelte" />
    <stackLayout padding="16">
      <label text="NativeScript + Svelte" class="h2" />
      <label text={"Store count: " + $tapCount} />
      <button text="Increment Store" on:tap={() => ($tapCount += 1)} class="btn-primary" />
      <button text="Open Details" on:tap={openDetails} />
    </stackLayout>
  </page>
</frame>
