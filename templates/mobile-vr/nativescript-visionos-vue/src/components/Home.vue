<script lang="ts" setup>
import { ref } from 'vue';
import { $navigateTo } from 'nativescript-vue';
import Details from './Details.vue';

const spatialTier = ref(1);
</script>

<template>
  <Frame>
    <Page>
      <ActionBar title="visionOS Vue 3" />
      <StackLayout class="spatial-panel">
        <Label text="visionOS + Vue 3" class="h2" />
        <Label :text="'Spatial window tier: ' + spatialTier" />
        <Button text="Cycle Spatial Tier" @tap="spatialTier = (spatialTier % 3) + 1" class="btn-spatial" />
        <Button text="Open Spatial Details" @tap="$navigateTo(Details)" />
      </StackLayout>
    </Page>
  </Frame>
</template>
