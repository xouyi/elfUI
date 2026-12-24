<script setup lang="ts">
import type { ChartContainerProps } from './index'
import { useVModel } from '@vueuse/core'
import { computed, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import Button from '../button/Button.vue'
import { buildChartTable, createChartFormatter, resolveChartSeries } from './chart'
import ChartDataTable from './ChartDataTable.vue'
import ChartLegend from './ChartLegend.vue'

const props = withDefaults(defineProps<ChartContainerProps>(), {
  data: () => [],
  categories: () => [],
  height: 288,
  showLegend: true,
  legendVariant: 'line',
  tableVisible: undefined,
  showDataToggle: true,
  glass: false,
})
const emit = defineEmits<{
  /** Fires when the data table is shown or hidden. */
  'update:tableVisible': [value: boolean]
}>()

const { t, locale } = useElfLocale()
const tableId = useId()
const visible = useVModel(props, 'tableVisible', emit, { passive: true, defaultValue: false })

const series = computed(() => props.legendItems ?? resolveChartSeries(props.categories, props.config, props.colors))
const format = computed(() => createChartFormatter(locale.value.code))
const columns = computed(() => props.categories.map(key => props.config?.[key]?.label ?? key))
const rows = computed(() => buildChartTable(
  props.data,
  props.index ?? '',
  props.categories,
  (value: unknown) => (props.xFormatter ?? format.value)(value),
  (value: unknown) => (props.yFormatter ?? format.value)(value),
))
const accessibleName = computed(() => [props.title ?? t('chartData'), props.description].filter(Boolean).join('. '))

/** CSS variables: `--chart-<key>` per series, and the Unovis theme variables mapped to the ElfUI tokens. */
const style = computed(() => {
  const vars: Record<string, string> = {
    '--vis-font-family': 'var(--font-sans, ui-sans-serif, system-ui, sans-serif)',
    '--vis-axis-tick-label-color': 'var(--elf-muted-foreground)',
    '--vis-axis-label-color': 'var(--elf-muted-foreground)',
    '--vis-axis-tick-label-font-size': '12px',
    '--vis-axis-label-font-size': '12px',
    '--vis-axis-grid-color': 'var(--elf-border)',
    '--vis-axis-tick-color': 'var(--elf-border)',
    '--vis-axis-domain-color': 'var(--elf-border)',
    '--vis-crosshair-line-stroke-color': 'var(--elf-muted-foreground)',
    '--vis-crosshair-circle-stroke-color': 'var(--elf-card)',
    '--vis-crosshair-circle-stroke-opacity': '1',
    '--vis-tooltip-background-color': 'transparent',
    '--vis-tooltip-border-color': 'transparent',
    '--vis-tooltip-text-color': 'var(--elf-popover-foreground)',
    '--vis-tooltip-padding': '0',
    '--vis-tooltip-border-radius': '0',
    '--vis-tooltip-box-shadow': 'none',
    '--vis-tooltip-transition-duration': '80ms',
    '--vis-donut-central-label-text-color': 'var(--elf-foreground)',
    '--vis-donut-central-sub-label-text-color': 'var(--elf-muted-foreground)',
    '--vis-donut-central-label-font-size': '1.5rem',
    '--vis-donut-central-sub-label-font-size': '0.75rem',
  }
  for (const item of series.value) vars[`--chart-${item.key.replace(/[^\w-]/g, '-')}`] = item.color
  return vars
})
</script>

<template>
  <div
    data-slot="chart-container"
    :data-elf-corner="props.glass ? 'md' : undefined"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('relative flex w-full min-w-0 flex-col gap-3 text-card-foreground', props.glass && ['rounded-xl p-4', glassClasses], props.class)"
    :style="style"
  >
    <div
      data-slot="chart-graphic"
      role="img"
      :aria-label="accessibleName"
      class="relative w-full min-w-0"
      :style="{ height: `${props.height}px` }"
    >
      <slot />
    </div>
    <ChartLegend v-if="props.showLegend && series.length" :items="series" :variant="props.legendVariant" />
    <div v-if="props.showDataToggle" class="flex justify-center">
      <Button
        type="button"
        variant="outline"
        size="sm"
        data-slot="chart-data-toggle"
        :aria-expanded="visible"
        :aria-controls="tableId"
        @click="visible = !visible"
      >
        {{ visible ? (props.labels?.hideData ?? t('hideData')) : (props.labels?.showData ?? t('showData')) }}
      </Button>
    </div>
    <ChartDataTable
      :id="tableId"
      :caption="props.labels?.chartData ?? t('chartData')"
      :index-label="props.indexLabel ?? props.index ?? ''"
      :columns="columns"
      :rows="rows"
      :visible="visible"
    />
  </div>
</template>
