<script setup lang="ts">
import { ElfLineChart } from '@xouyi/elfui'

const data = [
  { event: 'Q1', auto: 18, teleop: 32, endgame: 12 },
  { event: 'Q2', auto: 22, teleop: 35, endgame: 15 },
  { event: 'Q3', auto: 20, teleop: 41, endgame: 18 },
  { event: 'Q4', auto: 26, teleop: 44, endgame: 21 },
  { event: 'Q5', auto: 30, teleop: 47, endgame: 24 },
  { event: 'Final', auto: 33, teleop: 52, endgame: 27 },
]
const config = {
  auto: { label: 'Autonomous' },
  teleop: { label: 'Teleop' },
  endgame: { label: 'Endgame' },
}
</script>

<template>
  <ElfLineChart
    class="w-full max-w-2xl"
    :data="data"
    index="event"
    :categories="['auto', 'teleop', 'endgame']"
    :config="config"
    show-markers
    curve="linear"
    title="Average points per match phase"
    description="Teleop scores the most points at every event."
  />
</template>
