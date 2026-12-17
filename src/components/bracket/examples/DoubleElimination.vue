<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBracket } from '@xouyi/elfui'

const squad = (id: string, name: string, seed: number) => ({ id, name, seed })
const [ember, tide, vault, pixel] = [
  squad('ember', 'Ember Five', 1),
  squad('tide', 'Tidebreakers', 2),
  squad('vault', 'Vault Seven', 3),
  squad('pixel', 'Pixel Pirates', 4),
]

const winners: BracketRound[] = [
  { matches: [
    { participants: [ember, pixel], scores: [2, 0] },
    { participants: [tide, vault], scores: [1, 2] },
  ] },
  { title: 'Winners final', matches: [{ participants: [ember, vault], scores: [2, 1] }] },
]
const losers: BracketRound[] = [
  { matches: [{ participants: [pixel, tide], scores: [0, 2] }] },
  { title: 'Losers final', matches: [{ participants: [tide, vault] }] },
]
const grandFinal: BracketRound = { matches: [{ participants: [ember, null] }] }
</script>

<template>
  <ElfBracket type="double" :rounds="winners" :losers="losers" :final="grandFinal" label="Autumn league playoffs" />
</template>
