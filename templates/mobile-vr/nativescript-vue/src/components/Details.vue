<script lang="ts" setup>
import { $navigateBack } from 'nativescript-vue';
import { useAppState } from '../composables/useAppState';

const { count } = useAppState();
</script>

<template>
  <Page>
    <ActionBar title="Details" />
    <StackLayout padding="16">
      <Label :text="'Shared Vue state: ' + count" />
      <Button text="Back" @tap="$navigateBack()" class="btn-primary" />
    </StackLayout>
  </Page>
</template>
