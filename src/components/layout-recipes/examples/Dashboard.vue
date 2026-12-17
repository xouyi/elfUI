<script setup lang="ts">
import { createDataTableColumnHelper, ElfAreaChart, ElfDataTable, ElfStatCard } from '@xouyi/elfui'

interface Order { id: string, branch: string, channel: string, total: number }

const data = [
  { month: 'Sep', points: 42 },
  { month: 'Oct', points: 55 },
  { month: 'Nov', points: 48 },
  { month: 'Dec', points: 67 },
  { month: 'Jan', points: 74 },
]
const config = { points: { label: 'Orders', color: 'chart-1' } }

const orders: Order[] = [
  { id: 'o1', branch: 'Harbour Street', channel: 'Counter', total: 74 },
  { id: 'o2', branch: 'Harbour Street', channel: 'Online', total: 68 },
  { id: 'o3', branch: 'Mill Lane', channel: 'Counter', total: 61 },
  { id: 'o4', branch: 'Mill Lane', channel: 'Online', total: 80 },
]
const col = createDataTableColumnHelper<Order>()
const columns = [
  col.accessor('branch', { header: 'Branch' }),
  col.accessor('channel', { header: 'Channel' }),
  col.accessor('total', { header: 'Total' }),
]
</script>

<template>
  <!-- Stat row (1, 2, then 3 columns), then the chart and the table stacked full width. -->
  <div class="flex w-full flex-col gap-4">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ElfStatCard label="Active members" value="48" trend="+6" trend-direction="up" trend-label="up 6 since last month" variant="success" hint="since last month" />
      <ElfStatCard label="Open issues" value="17" trend="-3" trend-direction="down" trend-label="down 3 since last week" hint="since last week" />
      <ElfStatCard label="Loaves baked" value="1,284" hint="this week" class="sm:col-span-2 lg:col-span-1" />
    </div>
    <ElfAreaChart
      class="w-full"
      :data="data"
      index="month"
      :categories="['points']"
      :config="config"
      title="Orders by month"
      description="Orders rise from 42 in September to 74 in January."
    />
    <ElfDataTable caption="Recent orders" :columns="columns" :data="orders" row-key="id" class="w-full" />
  </div>
</template>
