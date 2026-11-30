<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
import { ref } from 'vue'

const marks = [0, 25, 50, 75, 100]
const power = ref([50])
</script>

<template>
  <div class="grid w-80 max-w-full gap-2">
    <div class="flex items-center justify-between text-sm">
      <span id="power-label" class="font-medium">Shooter power</span>
      <output class="text-muted-foreground tabular-nums">{{ power[0] }}%</output>
    </div>
    <ElfSlider v-model="power" :step="25" aria-labelledby="power-label" />
    <div class="flex justify-between text-xs text-muted-foreground tabular-nums" aria-hidden="true">
      <span v-for="mark in marks" :key="mark">{{ mark }}</span>
    </div>
  </div>
</template>
