<script setup lang="ts">
import type { BarChartProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import ChartXY from './ChartXY.vue'

const props = withDefaults(defineProps<BarChartProps>(), {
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
  orientation: 'vertical',
  type: 'grouped',
})
const emit = defineEmits<{
  /** Fires when the data table is shown or hidden. */
  'update:tableVisible': [value: boolean]
}>()
const forwarded = reactiveOmit(props, 'type')
</script>

<template>
  <ChartXY
    kind="bar"
    v-bind="forwarded"
    :bar-type="props.type"
    @update:table-visible="emit('update:tableVisible', $event)"
  />
</template>
