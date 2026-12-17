<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBracket } from '@xouyi/elfui'
import { ref } from 'vue'

const baker = (id: string, name: string) => ({ id, name })
const [rosa, kenji, amara, luca] = [baker('rosa', 'Rosa'), baker('kenji', 'Kenji'), baker('amara', 'Amara'), baker('luca', 'Luca')]

// Judges' points out of 30.
const rounds: BracketRound[] = [
  { matches: [
    { participants: [rosa, kenji], scores: [24, 27] },
    { participants: [amara, luca], scores: [28, 22] },
  ] },
  { matches: [{ participants: [kenji, amara], scores: [25, 25], winner: 'amara' }] },
]

const highlight = ref<string | number | null>('kenji')
</script>

<template>
  <div class="grid gap-3">
    <p class="text-sm text-muted-foreground">
      Click a baker to follow their path, click again to clear it.
    </p>
    <ElfBracket v-model:highlight="highlight" :rounds="rounds" label="Village bake-off" />
  </div>
</template>
