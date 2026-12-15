<script lang="ts" setup>
import { $navigateTo } from 'nativescript-vue';
import Details from './Details.vue';
import { useAppState } from '../composables/useAppState';

const { count, increment } = useAppState();

function openDetails() {
  $navigateTo(Details);
}
</script>

<template>
  <Frame>
    <Page>
      <ActionBar title="NativeScript Vue 3" />
      <StackLayout padding="16">
        <Label text="NativeScript + Vue 3" class="h2" />
        <Label :text="'Reactive count: ' + count" />
        <Button text="Increment State" @tap="increment" class="btn-primary" />
        <Button text="Navigate to Details" @tap="openDetails" />
      </StackLayout>
    </Page>
  </Frame>
</template>
