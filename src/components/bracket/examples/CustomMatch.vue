<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBadge, ElfBracket } from '@xouyi/elfui'

const pair = (id: string, name: string) => ({ id, name })
const [oak, pine, birch, maple] = [pair('oak', 'Oak Lane'), pair('pine', 'Pine Court'), pair('birch', 'Birch Row'), pair('maple', 'Maple Yard')]

const rounds: BracketRound[] = [
  { matches: [
    { participants: [oak, pine], scores: [6, 3] },
    { participants: [birch, maple] },
  ] },
  { matches: [{ participants: [oak, null] }] },
]
</script>

<template>
  <ElfBracket :rounds="rounds" label="Street tennis doubles">
    <template #match="{ match, resolved, toggle }">
      <div class="grid gap-1 p-2.5">
        <button
          v-for="(p, i) in match.participants"
          :key="i"
          type="button"
          class="text-start"
          :class="resolved.winner === i ? 'font-semibold' : 'text-muted-foreground'"
          :disabled="!p"
          @click="p && toggle(p.id)"
        >
          {{ p ? p.name : 'Waiting' }}
          <span v-if="resolved.scores[i] !== null" class="tabular-nums">{{ resolved.scores[i] }}</span>
          <span v-if="resolved.winner === i" class="sr-only">Winner</span>
        </button>
        <ElfBadge v-if="resolved.state === 'unplayed' || resolved.state === 'pending'" variant="outline" class="w-fit">
          Not played
        </ElfBadge>
      </div>
    </template>
  </ElfBracket>
</template>
