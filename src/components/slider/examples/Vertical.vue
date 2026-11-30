<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
import { ref } from 'vue'

const levels = ref([30, 70, 50])
const labels = ['Bass', 'Mid', 'Treble']
</script>

<template>
  <div class="flex h-48 gap-8">
    <div v-for="(label, index) in labels" :key="label" class="flex flex-col items-center gap-3">
      <ElfSlider
        :model-value="[levels[index]!]"
        orientation="vertical"
        :aria-label="label"
        @update:model-value="levels[index] = $event?.[0] ?? 0"
      />
      <span class="text-xs text-muted-foreground">{{ label }}</span>
    </div>
  </div>
</template>
