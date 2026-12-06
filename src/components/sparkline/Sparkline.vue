<script setup lang="ts">
import type { SparklineProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { computeGeometry, createNumberFormatter, describeSparkline } from './sparkline'

const props = withDefaults(defineProps<SparklineProps>(), {
  variant: 'line',
  height: 24,
  width: 96,
  show: () => [],
  table: false,
})

const { t, locale } = useElfLocale()
const format = computed(() => createNumberFormatter(locale.value.code, props.format))
const geometry = computed(() => computeGeometry(props.data, props.variant, props.width, props.height, props.show))
const summary = computed(() => props.label ?? describeSparkline(t, { data: props.data, labels: props.labels, variant: props.variant, format: format.value }))
const dimmed = computed(() => props.variant === 'bar' && props.show.length > 0)
</script>

<template>
  <span data-slot="sparkline" :data-variant="props.variant" :class="cn('inline-block align-middle leading-none', props.class)">
    <svg
      data-slot="sparkline-graphic"
      role="img"
      :aria-label="summary"
      :viewBox="`0 0 ${props.width} ${props.height}`"
      :width="props.width"
      :height="props.height"
      class="block max-w-full overflow-visible"
    >
      <polyline
        v-if="props.variant === 'line' && geometry.points.length > 1"
        :points="geometry.polyline"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
      <template v-if="props.variant !== 'line'">
        <line
          v-if="props.variant === 'win-loss' || geometry.bars.some(b => b.y < geometry.baseline)"
          :x1="0"
          :x2="props.width"
          :y1="geometry.baseline"
          :y2="geometry.baseline"
          stroke="currentColor"
          stroke-opacity="0.35"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
        <rect
          v-for="bar in geometry.bars"
          :key="bar.index"
          data-slot="sparkline-bar"
          :x="bar.x"
          :y="bar.y"
          :width="bar.width"
          :height="bar.height"
          fill="currentColor"
          :fill-opacity="dimmed && !geometry.marks.has(bar.index) ? 0.45 : 1"
          :data-mark="geometry.marks.get(bar.index)?.join(' ')"
        />
      </template>
      <template v-else>
        <circle
          v-for="point in geometry.points.filter(p => geometry.marks.has(p.index))"
          :key="point.index"
          data-slot="sparkline-mark"
          :data-mark="geometry.marks.get(point.index)!.join(' ')"
          :cx="point.x"
          :cy="point.y"
          r="2.5"
          :class="geometry.marks.get(point.index)!.includes('last') ? 'fill-current' : 'fill-background'"
          stroke="currentColor"
          stroke-width="1.5"
          vector-effect="non-scaling-stroke"
        />
      </template>
    </svg>
    <VisuallyHidden v-if="props.table && props.data.length" as="span">
      <table>
        <caption>{{ t('chartData') }}</caption>
        <thead>
          <tr>
            <th scope="col">{{ t('point') }}</th>
            <th scope="col">{{ t('value') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(value, i) in props.data" :key="i">
            <th scope="row">{{ props.labels?.[i] ?? i + 1 }}</th>
            <td>{{ format(value) }}</td>
          </tr>
        </tbody>
      </table>
    </VisuallyHidden>
  </span>
</template>
