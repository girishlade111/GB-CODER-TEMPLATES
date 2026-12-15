<template>
  <q-page class="q-pa-lg flex flex-center">
    <q-card class="q-pa-lg" style="max-width: 520px; width: 100%;">
      <q-card-section>
        <div class="text-h5 text-weight-bold">Quasar Framework v2</div>
        <div class="text-subtitle2 text-grey-7 q-mt-xs">
          Vue 3 + TypeScript + @quasar/app-vite running inside GB Coder
        </div>
      </q-card-section>

      <q-card-section>
        <p>Counter state: <strong>{{ count }}</strong></p>
        <q-btn color="primary" label="Increment" @click="count++" />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
</script>
