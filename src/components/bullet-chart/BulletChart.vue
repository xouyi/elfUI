<script setup lang="ts">
import type { BulletChartProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { bandIndex, createNumberFormatter, describeBullet, normalizeRanges, resolveBands, toPercent } from './bullet-chart'

const props = withDefaults(defineProps<BulletChartProps>(), {
  min: 0,
  direction: 'higher',
  orientation: 'horizontal',
  showValue: true,
  table: false,
})

const { t, locale } = useElfLocale()

const ranges = computed(() => normalizeRanges(props.ranges))
const scaleMax = computed(() => props.max ?? Math.max(props.value, props.target ?? Number.NEGATIVE_INFINITY, ranges.value.at(-1)?.to ?? Number.NEGATIVE_INFINITY, props.min))
const format = computed(() => createNumberFormatter(locale.value.code, props.format))
const bands = computed(() => resolveBands(ranges.value, props.min, scaleMax.value, props.direction))

const horizontal = computed(() => props.orientation === 'horizontal')
// The scale runs 0..100 along the bar and 0..24 across it; the SVG stretches to the box, strokes stay crisp.
const box = computed(() => (horizontal.value ? '0 0 100 24' : '0 0 24 100'))
const pos = (v: number) => toPercent(v, props.min, scaleMax.value)

/** A rectangle from `a` to `b` along the scale and `c` to `d` across it, in SVG units for the orientation. */
function rect(a: number, b: number, c: number, d: number) {
  return horizontal.value
    ? { x: a, y: c, width: b - a, height: d - c }
    : { x: c, y: 100 - b, width: d - c, height: b - a }
}
const targetLine = computed(() => {
  if (props.target === undefined) return null
  const p = pos(props.target)
  return horizontal.value ? { x1: p, x2: p, y1: 3, y2: 21 } : { x1: 3, x2: 21, y1: 100 - p, y2: 100 - p }
})

const summary = computed(() => {
  const index = bandIndex(ranges.value, props.value)
  return describeBullet(t, {
    label: props.label,
    value: format.value(props.value),
    target: props.target === undefined ? undefined : format.value(props.target),
    range: index === -1 ? undefined : { label: ranges.value[index]!.label, index, count: ranges.value.length },
  })
})
</script>

<template>
  <div
    data-slot="bullet-chart"
    :data-orientation="props.orientation"
    :class="cn('flex gap-1', horizontal ? 'w-full flex-col' : 'inline-flex w-fit flex-col items-start', props.class)"
  >
    <p v-if="props.showValue" data-slot="bullet-chart-header" aria-hidden="true" class="flex items-baseline justify-between gap-3 text-sm">
      <span v-if="props.label" class="font-medium text-foreground">{{ props.label }}</span>
      <span data-slot="bullet-chart-value" class="ml-auto text-foreground tabular-nums">{{ format(props.value) }}</span>
    </p>
    <svg
      data-slot="bullet-chart-graphic"
      role="img"
      :aria-label="summary"
      :viewBox="box"
      preserveAspectRatio="none"
      :class="horizontal ? 'h-6 w-full' : 'h-40 w-6'"
    >
      <rect v-bind="rect(0, 100, 0, 24)" data-slot="bullet-chart-track" class="fill-muted" />
      <rect
        v-for="(band, i) in bands"
        :key="i"
        v-bind="rect(pos(band.from), pos(band.to), 0, 24)"
        data-slot="bullet-chart-range"
        class="fill-foreground"
        :fill-opacity="band.opacity"
      />
      <rect v-bind="rect(0, pos(props.value), 8, 16)" data-slot="bullet-chart-bar" class="fill-foreground" />
      <line
        v-if="targetLine"
        v-bind="targetLine"
        data-slot="bullet-chart-target"
        class="stroke-foreground"
        stroke-width="3"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <VisuallyHidden v-if="props.table" as="div">
      <table>
        <caption>{{ props.label ?? t('chartData') }}</caption>
        <thead>
          <tr>
            <th scope="col">{{ t('chartData') }}</th>
            <th scope="col">{{ t('value') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{{ props.label ?? t('value') }}</th>
            <td>{{ format(props.value) }}</td>
          </tr>
          <tr v-if="props.target !== undefined">
            <th scope="row">{{ t('target') }}</th>
            <td>{{ format(props.target) }}</td>
          </tr>
          <tr v-for="(range, i) in ranges" :key="i">
            <th scope="row">{{ range.label ?? `${i + 1} / ${ranges.length}` }}</th>
            <td>{{ t('upTo', { value: format(range.to) }) }}</td>
          </tr>
        </tbody>
      </table>
    </VisuallyHidden>
  </div>
</template>
