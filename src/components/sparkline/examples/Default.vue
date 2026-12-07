<script setup lang="ts">
import { ElfSparkline } from '@xouyi/elfui'

// Sample data: match scores of one team, oldest first.
const scores = [12, 18, 15, 22, 27, 24, 30]
const labels = ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7']
</script>

<template>
  <p class="flex flex-wrap items-center gap-3 text-sm">
    <span class="font-medium">Team score</span>
    <ElfSparkline :data="scores" :labels="labels" :show="['last']" class="text-primary" />
    <span class="tabular-nums">30</span>
    <span class="text-muted-foreground">Sample data, qualification matches 1 to 7.</span>
  </p>
</template>
