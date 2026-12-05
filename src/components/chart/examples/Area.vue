<script setup lang="ts">
import { ElfAreaChart } from '@xouyi/elfui'

const data = [
  { month: 'Sep', cubes: 120, cones: 80 },
  { month: 'Oct', cubes: 150, cones: 95 },
  { month: 'Nov', cubes: 135, cones: 110 },
  { month: 'Dec', cubes: 180, cones: 120 },
  { month: 'Jan', cubes: 210, cones: 160 },
]
const config = {
  cubes: { label: 'Cubes' },
  cones: { label: 'Cones' },
}
</script>

<template>
  <ElfAreaChart
    class="w-full max-w-2xl"
    :data="data"
    index="month"
    :categories="['cubes', 'cones']"
    :config="config"
    stacked
    title="Game piece stock by month"
    description="Cube and cone stock grows every month, stacked."
  />
</template>
