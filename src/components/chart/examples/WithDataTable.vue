<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'
import { ref } from 'vue'

const visible = ref(true)
const data = [
  { event: 'Week 1', wins: 3, losses: 2 },
  { event: 'Week 2', wins: 4, losses: 1 },
  { event: 'Week 3', wins: 2, losses: 3 },
]
const config = { wins: { label: 'Wins' }, losses: { label: 'Losses' } }
</script>

<template>
  <ElfBarChart
    v-model:table-visible="visible"
    class="w-full max-w-2xl"
    :data="data"
    index="event"
    :categories="['wins', 'losses']"
    :config="config"
    :height="220"
    title="Wins and losses by event"
    description="Week 2 was the best event with 4 wins."
  />
</template>
