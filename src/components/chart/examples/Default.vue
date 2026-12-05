<script setup lang="ts">
import { ElfLineChart } from '@xouyi/elfui'

const data = [
  { event: 'Week 1', points: 42, rank: 18 },
  { event: 'Week 2', points: 55, rank: 14 },
  { event: 'Week 3', points: 48, rank: 15 },
  { event: 'Week 4', points: 67, rank: 9 },
  { event: 'Regional', points: 74, rank: 6 },
]
const config = {
  points: { label: 'Match points', color: 'chart-1' },
  rank: { label: 'Rank', color: 'chart-2' },
}
</script>

<template>
  <ElfLineChart
    class="w-full max-w-2xl"
    :data="data"
    index="event"
    :categories="['points', 'rank']"
    :config="config"
    title="Match points and rank by event"
    description="Points rise from 42 to 74 while the rank improves from 18th to 6th."
  />
</template>
