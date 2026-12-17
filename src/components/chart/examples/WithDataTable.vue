<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'
import { ref } from 'vue'

const visible = ref(true)
const data = [
  { week: 'Week 1', resolved: 3, reopened: 2 },
  { week: 'Week 2', resolved: 4, reopened: 1 },
  { week: 'Week 3', resolved: 2, reopened: 3 },
]
const config = { resolved: { label: 'Resolved' }, reopened: { label: 'Reopened' } }
</script>

<template>
  <ElfBarChart
    v-model:table-visible="visible"
    class="w-full max-w-2xl"
    :data="data"
    index="week"
    :categories="['resolved', 'reopened']"
    :config="config"
    :height="220"
    title="Resolved and reopened tickets by week"
    description="Week 2 had the most resolved tickets, with 4."
  />
</template>
