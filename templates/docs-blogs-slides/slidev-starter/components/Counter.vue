<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  initial?: number;
}>();

const count = ref(props.initial ?? 0);
</script>

<template>
  <div class="inline-flex items-center gap-3 rounded-lg border border-stone-300 px-4 py-2">
    <span>Slide counter: <strong>{{ count }}</strong></span>
    <button
      type="button"
      class="rounded bg-teal-600 px-3 py-1 text-white hover:bg-teal-700"
      @click="count += 1"
    >
      +1
    </button>
  </div>
</template>
