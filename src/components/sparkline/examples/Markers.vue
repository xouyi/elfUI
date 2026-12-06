<script setup lang="ts">
import { ElfSparkline } from '@xouyi/elfui'

// Sample data: daily battery cycles, oldest first.
const cycles = [14, 22, 9, 18, 31, 27, 16]
const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
</script>

<template>
  <div class="grid gap-3 text-sm">
    <ElfSparkline :data="cycles" :labels="labels" :show="['min', 'max', 'last']" :height="40" :width="160" />
    <ElfSparkline :data="cycles" :labels="labels" :show="['min', 'max', 'last']" variant="bar" :height="40" :width="160" />
    <p class="text-muted-foreground">
      Sample data: cycles per day, Monday to Sunday. Marked: lowest, highest and last.
    </p>
  </div>
</template>
