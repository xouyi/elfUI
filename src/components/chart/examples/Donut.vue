<script setup lang="ts">
import { ElfDonutChart } from '@xouyi/elfui'

const data = [
  { subteam: 'Mechanical', members: 14 },
  { subteam: 'Programming', members: 9 },
  { subteam: 'Electrical', members: 6 },
  { subteam: 'Design', members: 5 },
  { subteam: 'Outreach', members: 4 },
]
</script>

<template>
  <ElfDonutChart
    class="w-full max-w-md"
    :data="data"
    index="subteam"
    :categories="['members']"
    index-label="Subteam"
    center-label="38"
    center-sub-label="members"
    title="Members per subteam"
    description="Mechanical is the largest subteam with 14 of 38 members."
  />
</template>
