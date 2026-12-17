<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBracket } from '@xouyi/elfui'

const club = (id: string, name: string, seed: number) => ({ id, name, seed })
const c = ['Rowers', 'Climbers', 'Runners', 'Divers', 'Archers', 'Fencers', 'Skaters', 'Cyclists'].map((name, i) => club(name.toLowerCase(), `${name} Club`, i + 1))

const rounds: BracketRound[] = [
  { matches: [
    { participants: [c[0]!, c[7]!], scores: [4, 2] },
    { participants: [c[3]!, c[4]!], scores: [1, 3] },
    { participants: [c[1]!, c[6]!], scores: [2, 2], winner: 'skaters' },
    { participants: [c[2]!, c[5]!], scores: [0, 1] },
  ] },
  { matches: [
    { participants: [c[0]!, c[4]!] },
    { participants: [c[6]!, c[5]!] },
  ] },
  { matches: [{ participants: [null, null] }] },
]
</script>

<template>
  <!-- A narrow container: the bracket keeps its size and scrolls sideways inside its own region. -->
  <div class="w-full max-w-xs">
    <ElfBracket :rounds="rounds" label="Inter-club sports day" />
  </div>
</template>
