<script setup lang="ts">
import { ElfImageCompare } from '@xouyi/elfui'
import { ref } from 'vue'

const position = ref(40)
</script>

<template>
  <!-- Sample drawings: a field map before and after the scouting team marked the scoring paths. -->
  <div class="grid w-80 max-w-full gap-2">
    <ElfImageCompare
      v-model="position"
      orientation="vertical"
      :ratio="4 / 3"
      before-label="Empty map"
      after-label="With paths"
      label="Field map comparison"
    >
      <template #before>
        <svg viewBox="0 0 240 180" role="img" aria-label="Empty field map with two goals">
          <rect width="240" height="180" class="fill-muted" />
          <rect x="10" y="70" width="20" height="40" class="fill-muted-foreground" />
          <rect x="210" y="70" width="20" height="40" class="fill-muted-foreground" />
          <line x1="120" y1="10" x2="120" y2="170" class="stroke-border" stroke-width="2" />
        </svg>
      </template>
      <template #after>
        <svg viewBox="0 0 240 180" role="img" aria-label="Field map with the three most used scoring paths drawn">
          <rect width="240" height="180" class="fill-muted" />
          <rect x="10" y="70" width="20" height="40" class="fill-muted-foreground" />
          <rect x="210" y="70" width="20" height="40" class="fill-muted-foreground" />
          <line x1="120" y1="10" x2="120" y2="170" class="stroke-border" stroke-width="2" />
          <g class="fill-none stroke-primary" stroke-width="3" stroke-linecap="round">
            <path d="M60 30 C110 40 160 60 205 85" />
            <path d="M50 150 C100 140 150 120 205 95" />
            <path d="M80 90 H205" />
          </g>
        </svg>
      </template>
    </ElfImageCompare>
    <p class="text-sm text-muted-foreground">
      Divider at {{ Math.round(position) }}%
    </p>
  </div>
</template>
