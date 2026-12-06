<script setup lang="ts">
import { createDataTableColumnHelper, ElfAreaChart, ElfDataTable, ElfStatCard } from '@xouyi/elfui'

interface Match { id: string, event: string, alliance: string, score: number }

const data = [
  { month: 'Sep', points: 42 },
  { month: 'Oct', points: 55 },
  { month: 'Nov', points: 48 },
  { month: 'Dec', points: 67 },
  { month: 'Jan', points: 74 },
]
const config = { points: { label: 'Match points', color: 'chart-1' } }

const matches: Match[] = [
  { id: 'm1', event: 'Istanbul Regional', alliance: 'Red', score: 74 },
  { id: 'm2', event: 'Istanbul Regional', alliance: 'Blue', score: 68 },
  { id: 'm3', event: 'Izmir District', alliance: 'Red', score: 61 },
  { id: 'm4', event: 'Izmir District', alliance: 'Blue', score: 80 },
]
const col = createDataTableColumnHelper<Match>()
const columns = [
  col.accessor('event', { header: 'Event' }),
  col.accessor('alliance', { header: 'Alliance' }),
  col.accessor('score', { header: 'Score' }),
]
</script>

<template>
  <!-- Stat row (1, 2, then 3 columns), then the chart and the table stacked full width. -->
  <div class="flex w-full flex-col gap-4">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ElfStatCard label="Active members" value="48" trend="+6" trend-direction="up" trend-label="up 6 since last month" variant="success" hint="since last month" />
      <ElfStatCard label="Open issues" value="17" trend="-3" trend-direction="down" trend-label="down 3 since last week" hint="since last week" />
      <ElfStatCard label="Parts in stock" value="1,284" hint="across 6 shelves" class="sm:col-span-2 lg:col-span-1" />
    </div>
    <ElfAreaChart
      class="w-full"
      :data="data"
      index="month"
      :categories="['points']"
      :config="config"
      title="Match points by month"
      description="Match points rise from 42 in September to 74 in January."
    />
    <ElfDataTable caption="Recent matches" :columns="columns" :data="matches" row-key="id" class="w-full" />
  </div>
</template>
