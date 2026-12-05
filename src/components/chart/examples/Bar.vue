<script setup lang="ts">
import { ElfBarChart } from '@xouyi/elfui'

const data = [
  { team: '10202', auto: 24, teleop: 41 },
  { team: '254', auto: 31, teleop: 55 },
  { team: '1678', auto: 28, teleop: 52 },
  { team: '118', auto: 22, teleop: 47 },
]
const config = {
  auto: { label: 'Autonomous' },
  teleop: { label: 'Teleop' },
}
</script>

<template>
  <ElfBarChart
    class="w-full max-w-2xl"
    :data="data"
    index="team"
    :categories="['auto', 'teleop']"
    :config="config"
    index-label="Team"
    title="Average points by team"
    description="Teleop points exceed autonomous points for every team."
  />
</template>
