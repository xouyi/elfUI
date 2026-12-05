<script setup lang="ts">
import type { LineChartProps } from './index'
import ChartXY from './ChartXY.vue'

const props = withDefaults(defineProps<LineChartProps>(), {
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
  showMarkers: false,
})
const emit = defineEmits<{
  /** Fires when the data table is shown or hidden. */
  'update:tableVisible': [value: boolean]
}>()
</script>

<template>
  <ChartXY
    kind="line"
    v-bind="props"
    :curve="props.curve"
    :show-markers="props.showMarkers"
    @update:table-visible="emit('update:tableVisible', $event)"
  />
</template>
