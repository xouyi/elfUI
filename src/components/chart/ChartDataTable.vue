<script setup lang="ts">
import type { ChartDataTableProps } from './index'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ChartDataTableProps>(), {
  visible: false,
})
</script>

<template>
  <div
    data-slot="chart-data-table"
    data-elf-corner="flat"
    :data-visible="props.visible ? 'true' : 'false'"
    :tabindex="props.visible ? 0 : undefined"
    :role="props.visible ? 'region' : undefined"
    :aria-label="props.visible ? props.caption : undefined"
    :class="cn(props.visible ? 'max-h-72 overflow-auto rounded-md border border-border focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none' : 'sr-only', props.class)"
  >
    <table class="w-full border-collapse text-sm">
      <caption class="px-3 py-2 text-left text-sm font-medium text-card-foreground">
        {{ props.caption }}
      </caption>
      <thead>
        <tr class="border-b border-border">
          <th scope="col" class="px-3 py-2 text-left font-medium text-muted-foreground">
            {{ props.indexLabel }}
          </th>
          <th v-for="column in props.columns" :key="column" scope="col" class="px-3 py-2 text-right font-medium text-muted-foreground">
            {{ column }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in props.rows" :key="i" class="border-b border-border last:border-0">
          <th scope="row" class="px-3 py-2 text-left font-normal text-card-foreground">
            {{ row.header }}
          </th>
          <td v-for="(cell, j) in row.cells" :key="j" class="px-3 py-2 text-right text-card-foreground tabular-nums">
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
