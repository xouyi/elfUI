<script setup lang="ts">
import { ElfAnnotatedImage, ElfButton } from '@xouyi/elfui'
import { ref } from 'vue'

// A mock-up of a scouting screen. The notes explain the controls the way a lesson would.
const annotations = [
  { x: 50, y: 14, title: 'Match header', body: 'Shows which match and alliance station you are scouting.' },
  { x: 50, y: 52, title: 'Score buttons', body: 'One tap records one scoring action; undo is always next to them.' },
  { x: 50, y: 84, title: 'Submit', body: 'Saves the match on this device and syncs when there is a connection.' },
]
const active = ref<number | null>(1)
</script>

<template>
  <div class="grid w-[38rem] max-w-full gap-3">
    <ElfAnnotatedImage v-model:active="active" :annotations="annotations" :ratio="2" label="Scouting screen parts">
      <svg viewBox="0 0 200 100" role="img" aria-label="Mock-up of a scouting screen with a header bar, a row of score buttons and a submit button" class="size-full">
        <rect x="0" y="0" width="200" height="100" class="fill-card" />
        <rect x="10" y="8" width="180" height="12" class="fill-secondary" />
        <rect x="30" y="40" width="40" height="24" class="fill-muted stroke-muted-foreground" />
        <rect x="80" y="40" width="40" height="24" class="fill-muted stroke-muted-foreground" />
        <rect x="130" y="40" width="40" height="24" class="fill-muted stroke-muted-foreground" />
        <rect x="60" y="78" width="80" height="12" class="fill-primary" />
      </svg>
    </ElfAnnotatedImage>
    <div class="flex flex-wrap items-center gap-2 text-sm">
      <span class="text-muted-foreground" aria-live="polite">{{ active === null ? 'No note open' : `Note ${active + 1} is active` }}</span>
      <ElfButton variant="outline" size="sm" :disabled="active === null" @click="active = null">
        Clear
      </ElfButton>
    </div>
  </div>
</template>
