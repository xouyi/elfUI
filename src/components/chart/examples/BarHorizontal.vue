<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'

const data = [
  { subteam: 'Mechanical', hours: 320 },
  { subteam: 'Programming', hours: 280 },
  { subteam: 'Electrical', hours: 190 },
  { subteam: 'Design', hours: 150 },
  { subteam: 'Outreach', hours: 120 },
]
const config = { hours: { label: 'Build hours', color: 'chart-1' } }
</script>

<template>
  <ElfBarChart
    class="w-full max-w-2xl"
    orientation="horizontal"
    :data="data"
    index="subteam"
    :categories="['hours']"
    :config="config"
    :show-legend="false"
    index-label="Subteam"
    title="Build hours by subteam"
    description="Mechanical logged the most hours, outreach the fewest."
  />
</template>
