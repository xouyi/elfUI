<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'

const data = [
  { shelf: 'A', tyres: 12, tubes: 20, chains: 35 },
  { shelf: 'B', tyres: 8, tubes: 14, chains: 22 },
  { shelf: 'C', tyres: 15, tubes: 9, chains: 18 },
  { shelf: 'D', tyres: 6, tubes: 25, chains: 30 },
]
const config = {
  tyres: { label: 'Tyres' },
  tubes: { label: 'Tubes' },
  chains: { label: 'Chains' },
}
</script>

<template>
  <ElfBarChart
    class="w-full max-w-2xl"
    type="stacked"
    :data="data"
    index="shelf"
    :categories="['tyres', 'tubes', 'chains']"
    :config="config"
    index-label="Shelf"
    title="Parts in stock by shelf"
    description="Chains make up the largest share on every shelf."
  />
</template>
