<script setup lang="ts">
import type { ChartDatum, DonutChartProps } from './index'
import type { ChartLib } from './load'
import { useMediaQuery, useVModel } from '@vueuse/core'
import { computed, h, onMounted, render, shallowRef } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { createChartFormatter, resolveChartSeries } from './chart'
import ChartContainer from './ChartContainer.vue'
import ChartTooltip from './ChartTooltip.vue'
import { loadChartLib } from './load'

const props = withDefaults(defineProps<DonutChartProps>(), {
  data: () => [],
  categories: () => [],
  showLegend: true,
  showTooltip: true,
  showDataToggle: true,
  tableVisible: undefined,
  height: 288,
  arcWidth: 36,
  glass: false,
  animate: false,
})
const emit = defineEmits<{
  /** Fires when the data table is shown or hidden. */
  'update:tableVisible': [value: boolean]
}>()

const { locale } = useElfLocale()
const tableVisible = useVModel(props, 'tableVisible', emit, { passive: true, defaultValue: false })
const lib = shallowRef<ChartLib>()
const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

onMounted(async () => {
  try {
    lib.value = await loadChartLib()
  }
  catch {
    // The data table and legend stay available when the optional chart library is not installed.
  }
})

const valueKey = computed(() => props.category ?? props.categories[0] ?? '')
/** A donut has one series per row, named by the `index` key. */
const names = computed(() => props.data.map(row => String(row[props.index ?? ''] ?? '')))
const series = computed(() => resolveChartSeries(names.value, props.config, props.colors))
const format = computed(() => createChartFormatter(locale.value.code))
const fy = computed(() => props.yFormatter ?? format.value)
const duration = computed(() => (props.animate && !reduced.value ? 400 : 0))

const value = (d: ChartDatum) => Number(d[valueKey.value] ?? 0)
const color = (_: unknown, i: number) => series.value[i]?.color
const radius = computed(() => Math.max(40, props.height / 2 - 8))

function tooltipContent(d: { data: ChartDatum }): HTMLElement {
  const i = props.data.indexOf(d.data)
  const s = series.value[i]
  const el = document.createElement('div')
  render(h(ChartTooltip, {
    items: [{ label: s?.label ?? '', value: fy.value(d.data[valueKey.value]), color: s?.color ?? 'currentColor' }],
  }), el)
  return (el.firstElementChild as HTMLElement | null) ?? el
}
const triggers = computed(() => {
  const ts = lib.value?.ts
  return ts ? { [ts.Donut.selectors.segment]: tooltipContent } : {}
})
</script>

<template>
  <ChartContainer
    v-model:table-visible="tableVisible"
    :data="props.data"
    :index="props.index"
    :categories="[valueKey]"
    :config="props.config"
    :colors="props.colors"
    :title="props.title"
    :description="props.description"
    :height="props.height"
    :show-legend="props.showLegend"
    :legend-items="series"
    legend-variant="box"
    :show-data-toggle="props.showDataToggle"
    :index-label="props.indexLabel"
    :x-formatter="props.xFormatter"
    :y-formatter="props.yFormatter"
    :labels="props.labels"
    :glass="props.glass"
    :class="props.class"
  >
    <component :is="lib.VisSingleContainer" v-if="lib" :data="props.data" :height="props.height">
      <component
        :is="lib.VisDonut"
        :value="value"
        :color="color"
        :arc-width="props.arcWidth"
        :radius="radius"
        :pad-angle="0.02"
        :central-label="props.centerLabel"
        :central-sub-label="props.centerSubLabel"
        :show-background="false"
        :duration="duration"
      />
      <component :is="lib.VisTooltip" v-if="props.showTooltip" :triggers="triggers" />
    </component>
  </ChartContainer>
</template>
