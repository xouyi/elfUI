<script setup lang="ts">
import { ElfLabel, ElfSlider } from '@xouyi/elfui'
import { ref } from 'vue'

const speed = ref([1])
</script>

<template>
  <div class="grid w-80 max-w-full gap-3">
    <div class="flex items-center justify-between">
      <ElfLabel id="speed-label">
        Playback speed
      </ElfLabel>
      <output class="text-sm text-muted-foreground tabular-nums">{{ speed[0] }}x</output>
    </div>
    <ElfSlider v-model="speed" :min="0.5" :max="2" :step="0.25" aria-labelledby="speed-label" />
  </div>
</template>
