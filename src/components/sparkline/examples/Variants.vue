<script setup lang="ts">
import { ElfSparkline } from '@xouyi/elfui'

// Sample data, oldest first.
const stock = [40, 36, 44, 30, 25, 33, 28]
const results = [1, 1, -1, 1, 0, -1, 1, 1]
</script>

<template>
  <dl class="grid max-w-sm grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-sm">
    <dt>Line</dt>
    <dd><ElfSparkline :data="stock" /></dd>
    <dt>Bar</dt>
    <dd><ElfSparkline :data="stock" variant="bar" /></dd>
    <dt>Win and loss</dt>
    <dd><ElfSparkline :data="results" variant="win-loss" /></dd>
    <dd class="col-span-2 text-muted-foreground">
      Sample data: stock counts over 7 weeks, and the last 8 delivery checks.
    </dd>
  </dl>
</template>
