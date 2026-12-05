<script setup lang="ts">
import type { ChartDatum, ChartXYProps } from './index'
import type { ChartLib } from './load'
import { useMediaQuery, useVModel } from '@vueuse/core'
import { computed, h, onMounted, render, shallowRef } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { createChartFormatter, resolveChartSeries } from './chart'
import ChartContainer from './ChartContainer.vue'
import ChartTooltip from './ChartTooltip.vue'
import { loadChartLib } from './load'

/**
 * Internal renderer behind `ElfLineChart`, `ElfAreaChart` and `ElfBarChart`: the shared container, axes, grid and tooltip
 * around the Unovis marks of `kind`. Use the three chart components instead.
 */
const props = withDefaults(defineProps<ChartXYProps & {
  /** Which marks to draw. */
  kind: 'line' | 'area' | 'bar'
  /** Curve of line and area marks. */
  curve?: 'linear' | 'monotone' | 'step'
  /** Draw a marker on every point of a line. */
  showMarkers?: boolean
  /** Stack area series. */
  stacked?: boolean
  /** Bar direction. */
  orientation?: 'vertical' | 'horizontal'
  /** Bar arrangement. */
  barType?: 'grouped' | 'stacked'
}>(), {
  data: () => [],
  categories: () => [],
  showTooltip: true,
  showGrid: true,
  showXAxis: true,
  showYAxis: true,
  curve: 'monotone',
  orientation: 'vertical',
  barType: 'grouped',
  tableVisible: undefined,
})
const emit = defineEmits<{ 'update:tableVisible': [value: boolean] }>()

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

const series = computed(() => resolveChartSeries(props.categories, props.config, props.colors))
const format = computed(() => createChartFormatter(locale.value.code))
const fx = computed(() => props.xFormatter ?? format.value)
const fy = computed(() => props.yFormatter ?? format.value)
const horizontal = computed(() => props.kind === 'bar' && props.orientation === 'horizontal')
const duration = computed(() => (props.animate && !reduced.value ? 400 : 0))

const x = (_: ChartDatum, i: number) => i
const ys = computed(() => props.categories.map(key => (d: ChartDatum) => Number(d[key] ?? 0)))
const colors = computed(() => series.value.map(s => s.color))
const colorAt = (_: unknown, i: number) => colors.value[i] ?? colors.value[0]

const tickValues = computed(() => {
  const count = props.data.length
  const step = Math.max(1, Math.ceil(count / 8))
  return Array.from({ length: count }, (_, i) => i).filter(i => i % step === 0)
})
const indexTick = (tick: number | Date) => {
  const i = Math.round(Number(tick))
  return Number.isInteger(Number(tick)) && props.data[i] ? fx.value(props.data[i]![props.index ?? ''], i) : ''
}
const valueTick = (tick: number | Date) => fy.value(Number(tick))

const margin = computed(() => ({ top: 8, right: 12, bottom: 4, left: 4 }))

function tooltipContent(d: ChartDatum): HTMLElement {
  const i = props.data.indexOf(d)
  const el = document.createElement('div')
  render(h(ChartTooltip, {
    title: fx.value(d[props.index ?? ''], i),
    items: series.value.map(s => ({ label: s.label, value: fy.value(d[s.key]), color: s.color, dash: props.kind === 'bar' ? undefined : s.dash })),
  }), el)
  return (el.firstElementChild as HTMLElement | null) ?? el
}

const dashArray = (dash?: string) => (dash ? dash.split(' ').map(Number) : undefined)
const curveType = computed(() => {
  const ts = lib.value?.ts
  if (!ts) return undefined
  return props.curve === 'linear' ? ts.CurveType.Linear : props.curve === 'step' ? ts.CurveType.StepAfter : ts.CurveType.MonotoneX
})
const shapes = computed(() => {
  const s = lib.value?.ts.SymbolType
  return s ? [s.Circle, s.Square, s.Triangle, s.Diamond, s.Cross] : []
})
const barTriggers = computed(() => {
  const ts = lib.value?.ts
  if (!ts) return {}
  const selector = props.barType === 'stacked' ? ts.StackedBar.selectors.bar : ts.GroupedBar.selectors.bar
  return { [selector]: tooltipContent }
})
</script>

<template>
  <ChartContainer
    v-model:table-visible="tableVisible"
    :data="props.data"
    :index="props.index"
    :categories="props.categories"
    :config="props.config"
    :colors="props.colors"
    :title="props.title"
    :description="props.description"
    :height="props.height"
    :show-legend="props.showLegend"
    :legend-variant="props.kind === 'bar' ? 'box' : 'line'"
    :show-data-toggle="props.showDataToggle"
    :index-label="props.indexLabel"
    :x-formatter="props.xFormatter"
    :y-formatter="props.yFormatter"
    :labels="props.labels"
    :glass="props.glass"
    :class="props.class"
  >
    <component
      :is="lib.VisXYContainer"
      v-if="lib"
      :data="props.data"
      :height="props.height"
      :margin="margin"
      :y-direction="horizontal ? 'south' : undefined"
      :y-domain-min-constraint="props.kind === 'bar' || props.stacked ? [0, undefined] : undefined"
    >
      <template v-if="props.kind === 'line'">
        <component
          :is="lib.VisLine"
          v-for="(s, i) in series"
          :key="s.key"
          :x="x"
          :y="ys[i]"
          :color="s.color"
          :curve-type="curveType"
          :line-width="2.5"
          :line-dash-array="dashArray(s.dash)"
          :duration="duration"
        />
        <component
          :is="lib.VisScatter"
          v-for="(s, i) in props.showMarkers ? series : []"
          :key="`m-${s.key}`"
          :x="x"
          :y="ys[i]"
          :color="s.color"
          :shape="shapes[i % shapes.length]"
          :size="9"
          stroke-color="var(--elf-card)"
          :stroke-width="1"
          :duration="duration"
        />
      </template>
      <template v-else-if="props.kind === 'area'">
        <component
          :is="lib.VisArea"
          v-if="props.stacked"
          :x="x"
          :y="ys"
          :color="colorAt"
          :curve-type="curveType"
          :opacity="0.55"
          :duration="duration"
        />
        <template v-else>
          <component
            :is="lib.VisArea"
            v-for="(s, i) in series"
            :key="s.key"
            :x="x"
            :y="ys[i]"
            :color="s.color"
            :curve-type="curveType"
            :opacity="0.22"
            :duration="duration"
          />
        </template>
        <component
          :is="lib.VisLine"
          v-for="(s, i) in series"
          :key="`l-${s.key}`"
          :x="x"
          :y="props.stacked ? ys.slice(0, i + 1) : ys[i]"
          :color="s.color"
          :curve-type="curveType"
          :line-width="2"
          :line-dash-array="dashArray(s.dash)"
          :duration="duration"
        />
      </template>
      <template v-else>
        <component
          :is="props.barType === 'stacked' ? lib.VisStackedBar : lib.VisGroupedBar"
          :x="x"
          :y="ys"
          :color="colorAt"
          :orientation="props.orientation"
          :rounded-corners="2"
          :bar-padding="0.2"
          :group-padding="0.1"
          :duration="duration"
        />
      </template>

      <component
        :is="lib.VisAxis"
        v-if="props.showXAxis"
        :type="horizontal ? 'y' : 'x'"
        :label="horizontal ? props.yLabel : props.xLabel"
        :tick-values="tickValues"
        :tick-format="indexTick"
        :tick-line="false"
        :domain-line="true"
        :grid-line="false"
        :tick-text-hide-overlapping="true"
      />
      <component
        :is="lib.VisAxis"
        v-if="props.showYAxis"
        :type="horizontal ? 'x' : 'y'"
        :label="horizontal ? props.xLabel : props.yLabel"
        :tick-format="valueTick"
        :tick-line="false"
        :domain-line="false"
        :grid-line="props.showGrid"
        :num-ticks="5"
      />
      <template v-if="props.showTooltip">
        <component
          :is="lib.VisCrosshair"
          v-if="props.kind !== 'bar'"
          :x="x"
          :y="ys"
          :color="colorAt"
          :template="tooltipContent"
        />
        <component
          :is="lib.VisTooltip"
          :triggers="props.kind === 'bar' ? barTriggers : undefined"
          :horizontal-shift="16"
          :vertical-shift="16"
        />
      </template>
    </component>
  </ChartContainer>
</template>
