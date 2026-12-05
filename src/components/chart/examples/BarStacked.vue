<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'

const data = [
  { shelf: 'A', motors: 12, sensors: 20, cables: 35 },
  { shelf: 'B', motors: 8, sensors: 14, cables: 22 },
  { shelf: 'C', motors: 15, sensors: 9, cables: 18 },
  { shelf: 'D', motors: 6, sensors: 25, cables: 30 },
]
const config = {
  motors: { label: 'Motors' },
  sensors: { label: 'Sensors' },
  cables: { label: 'Cables' },
}
</script>

<template>
  <ElfBarChart
    class="w-full max-w-2xl"
    type="stacked"
    :data="data"
    index="shelf"
    :categories="['motors', 'sensors', 'cables']"
    :config="config"
    index-label="Shelf"
    title="Parts in stock by shelf"
    description="Cables make up the largest share on shelves A, B and D."
  />
</template>
