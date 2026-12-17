<script setup lang="ts">
import { ElfLineChart } from '@xouyi/elfui'

const data = [
  { week: 'Week 1', points: 42, rank: 18 },
  { week: 'Week 2', points: 55, rank: 14 },
  { week: 'Week 3', points: 48, rank: 15 },
  { week: 'Week 4', points: 67, rank: 9 },
  { week: 'Week 5', points: 74, rank: 6 },
]
const config = {
  points: { label: 'Article views', color: 'chart-1' },
  rank: { label: 'Rank', color: 'chart-2' },
}
</script>

<template>
  <ElfLineChart
    class="w-full max-w-2xl"
    :data="data"
    index="week"
    :categories="['points', 'rank']"
    :config="config"
    title="Article views and search rank by week"
    description="Views rise from 42 to 74 while the search rank improves from 18th to 6th."
  />
</template>
