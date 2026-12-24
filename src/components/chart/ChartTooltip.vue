<script setup lang="ts">
import type { ChartTooltipProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<ChartTooltipProps>()
</script>

<template>
  <div data-slot="chart-tooltip" data-elf-corner="sm" :class="cn('grid min-w-32 gap-1.5 rounded-md border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-md', props.class)">
    <div v-if="props.title" data-slot="chart-tooltip-title" class="font-medium">
      {{ props.title }}
    </div>
    <div v-for="item in props.items" :key="item.label" data-slot="chart-tooltip-item" class="flex items-center gap-2">
      <svg aria-hidden="true" width="14" height="8" viewBox="0 0 14 8" class="shrink-0">
        <line x1="0" y1="4" x2="14" y2="4" :stroke="item.color" stroke-width="3" :stroke-dasharray="item.dash" />
      </svg>
      <span class="flex-1 text-muted-foreground">{{ item.label }}</span>
      <span class="font-mono font-medium tabular-nums">{{ item.value }}</span>
    </div>
  </div>
</template>
