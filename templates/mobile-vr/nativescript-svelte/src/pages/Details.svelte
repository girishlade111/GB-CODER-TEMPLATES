<script lang="ts">
  import { goBack } from '@nativescript-community/svelte-native';
  import { tapCount } from '../stores/appState';
</script>

<page>
  <actionBar title="Detail View" />
  <stackLayout padding="16">
    <label text={"Shared Svelte store count: " + $tapCount} />
    <button text="Go Back" on:tap={() => goBack()} class="btn-primary" />
  </stackLayout>
</page>
