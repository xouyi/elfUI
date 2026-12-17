<script setup lang="ts">
import type { BracketRound } from '@xouyi/elfui'
import { ElfBracket } from '@xouyi/elfui'

const player = (id: string, name: string, seed: number) => ({ id, name, seed })
const ines = player('ines', 'Ines Varga', 1)
const lena = player('lena', 'Lena Roth', 2)
const ola = player('ola', 'Ola Nilsen', 3)
const theo = player('theo', 'Theo Marsh', 4)
const mira = player('mira', 'Mira Costa', 5)
const jonas = player('jonas', 'Jonas Beck', 6)
const paul = player('paul', 'Paul Weiss', 7)
const sven = player('sven', 'Sven Holm', 8)

// Round 1 is finished, the semi-finals are set, the final waits for them.
const rounds: BracketRound[] = [
  { matches: [
    { participants: [ines, sven], scores: [1, 0] },
    { participants: [theo, mira], scores: [0.5, 0.5], winner: 'mira' },
    { participants: [lena, paul], scores: [1, 0] },
    { participants: [ola, jonas], scores: [0, 1] },
  ] },
  { matches: [
    { participants: [ines, mira] },
    { participants: [lena, jonas] },
  ] },
  { matches: [{ participants: [null, null] }] },
]
</script>

<template>
  <ElfBracket :rounds="rounds" label="Chess club knockout" />
</template>
