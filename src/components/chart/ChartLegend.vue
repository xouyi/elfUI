<script setup lang="ts">
import type { ChartLegendProps } from './index'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ChartLegendProps>(), {
  variant: 'line',
})
</script>

<template>
  <ul data-slot="chart-legend" :class="cn('m-0 flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-1 p-0 text-sm text-muted-foreground', props.class)">
    <li v-for="item in props.items" :key="item.key" data-slot="chart-legend-item" class="inline-flex items-center gap-2">
      <svg v-if="props.variant === 'line'" aria-hidden="true" width="20" height="8" viewBox="0 0 20 8" class="shrink-0">
        <line x1="0" y1="4" x2="20" y2="4" :stroke="item.color" stroke-width="2.5" :stroke-dasharray="item.dash" />
      </svg>
      <span v-else aria-hidden="true" class="size-3 shrink-0 rounded-xs" :style="{ backgroundColor: item.color }" />
      <span>{{ item.label }}</span>
    </li>
  </ul>
</template>
