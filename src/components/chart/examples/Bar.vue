<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'

const data = [
  { branch: 'Harbour', collect: 24, delivery: 41 },
  { branch: 'Mill Lane', collect: 31, delivery: 55 },
  { branch: 'Old Town', collect: 28, delivery: 52 },
  { branch: 'Hillcrest', collect: 22, delivery: 47 },
]
const config = {
  collect: { label: 'Collection' },
  delivery: { label: 'Delivery' },
}
</script>

<template>
  <ElfBarChart
    class="w-full max-w-2xl"
    :data="data"
    index="branch"
    :categories="['collect', 'delivery']"
    :config="config"
    index-label="Branch"
    title="Average weekly orders by branch"
    description="Delivery orders exceed collection orders at every branch."
  />
</template>
