<script setup lang="ts">
import { ElfLineChart } from '@xouyi/elfui'

const data = [
  { month: 'Jul', lighting: 18, heating: 32, appliances: 12 },
  { month: 'Aug', lighting: 22, heating: 35, appliances: 15 },
  { month: 'Sep', lighting: 20, heating: 41, appliances: 18 },
  { month: 'Oct', lighting: 26, heating: 44, appliances: 21 },
  { month: 'Nov', lighting: 30, heating: 47, appliances: 24 },
  { month: 'Dec', lighting: 33, heating: 52, appliances: 27 },
]
const config = {
  lighting: { label: 'Lighting' },
  heating: { label: 'Heating' },
  appliances: { label: 'Appliances' },
}
</script>

<template>
  <ElfLineChart
    class="w-full max-w-2xl"
    :data="data"
    index="month"
    :categories="['lighting', 'heating', 'appliances']"
    :config="config"
    show-markers
    curve="linear"
    title="Home energy use by circuit, in kWh"
    description="Heating uses the most energy in every month."
  />
</template>
