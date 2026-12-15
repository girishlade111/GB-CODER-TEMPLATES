<script lang="ts" setup>
import { $navigateBack } from 'nativescript-vue';
</script>

<template>
  <Page>
    <ActionBar title="Spatial Details" />
    <StackLayout class="spatial-panel">
      <Label text="Secondary visionOS Vue 3 view" />
      <Button text="Back" @tap="$navigateBack()" class="btn-spatial" />
    </StackLayout>
  </Page>
</template>
