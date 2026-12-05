<script setup lang="ts">
import type { AreaChartProps } from './index'
import ChartXY from './ChartXY.vue'

const props = withDefaults(defineProps<AreaChartProps>(), {
  data: () => [],
  categories: () => [],
  showLegend: true,
  showTooltip: true,
  showGrid: true,
  showXAxis: true,
  showYAxis: true,
  showDataToggle: true,
  tableVisible: undefined,
  height: 288,
  glass: false,
  animate: false,
  curve: 'monotone',
  stacked: false,
})
const emit = defineEmits<{
  /** Fires when the data table is shown or hidden. */
  'update:tableVisible': [value: boolean]
}>()
</script>

<template>
  <ChartXY
    kind="area"
    v-bind="props"
    :curve="props.curve"
    :stacked="props.stacked"
    @update:table-visible="emit('update:tableVisible', $event)"
  />
</template>
