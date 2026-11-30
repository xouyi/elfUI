<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
import { ref } from 'vue'

const brightness = ref([60])
</script>

<template>
  <div class="grid w-80 max-w-full gap-3">
    <ElfSlider v-model="brightness" aria-label="Brightness" />
    <output class="text-sm text-muted-foreground tabular-nums">Brightness: {{ brightness[0] }}%</output>
  </div>
</template>
