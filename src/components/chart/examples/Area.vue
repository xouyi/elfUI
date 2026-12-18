<script setup lang="ts">
import { ElfAreaChart } from '@xouyi/elfui'

const data = [
  { month: 'Sep', sourdough: 120, rye: 80 },
  { month: 'Oct', sourdough: 150, rye: 95 },
  { month: 'Nov', sourdough: 135, rye: 110 },
  { month: 'Dec', sourdough: 180, rye: 120 },
  { month: 'Jan', sourdough: 210, rye: 160 },
]
const config = {
  sourdough: { label: 'Sourdough' },
  rye: { label: 'Rye' },
}
</script>

<template>
  <ElfAreaChart
    class="w-full max-w-2xl"
    :data="data"
    index="month"
    :categories="['sourdough', 'rye']"
    :config="config"
    stacked
    title="Loaves baked by month"
    description="Sourdough and rye output rises from 200 in September to 370 in January, stacked."
  />
</template>
