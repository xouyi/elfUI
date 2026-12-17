<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBracket } from '@xouyi/elfui'

const team = (id: string, name: string, seed: number) => ({ id, name, seed })
const [north, east, harbour, hill, lake, mill] = [
  team('north', 'North Primary', 1),
  team('east', 'East Academy', 2),
  team('harbour', 'Harbour School', 3),
  team('hill', 'Hill High', 4),
  team('lake', 'Lakeside', 5),
  team('mill', 'Mill Road', 6),
]

// Six teams in an eight-slot draw: the two top seeds get a bye in round 1.
const rounds: BracketRound[] = [
  { title: 'Round of 8', matches: [
    { participants: [north, null], bye: true },
    { participants: [hill, mill], scores: [2, 1] },
    { participants: [harbour, lake], scores: [0, 0], winner: 'lake' },
    { participants: [east, null], bye: true },
  ] },
  { matches: [
    { participants: [north, hill], scores: [3, 0] },
    { participants: [lake, east] },
  ] },
  { matches: [{ participants: [north, null] }] },
]
</script>

<template>
  <ElfBracket :rounds="rounds" label="School football cup" />
</template>
