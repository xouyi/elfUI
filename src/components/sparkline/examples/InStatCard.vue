<script setup lang="ts">
import { ElfSparkline, ElfStatCard } from '@xouyi/elfui'

// Sample data: items in stock at the end of each week, oldest first.
const weekly = [128, 131, 126, 119, 122, 117, 112]
</script>

<template>
  <ElfStatCard class="w-full max-w-xs" label="Bolts in stock" value="112">
    <template #hint>
      <span class="flex items-center gap-2">
        <ElfSparkline :data="weekly" :show="['last']" class="text-foreground" />
        <span>Week-end counts, last 7 weeks. Sample data.</span>
      </span>
    </template>
  </ElfStatCard>
</template>
