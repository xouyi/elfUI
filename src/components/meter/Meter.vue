<script setup lang="ts">
import type { MeterProps } from './index'
import { computed, useAttrs, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { meterVariants, resolveMeter } from './index'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<MeterProps>(), {
  orientation: 'horizontal',
  size: 'default',
  showValue: false,
})

const { locale, t } = useElfLocale()
const labelId = useId()
const attrs = useAttrs()

const resolved = computed(() => resolveMeter(props))

const zoneName = computed(() => {
  const zone = resolved.value.zone
  return zone === 'good' ? t('meterGood') : zone === 'caution' ? t('meterCaution') : zone === 'critical' ? t('meterCritical') : undefined
})

// The reading is also the visible text and aria-valuetext, so the zone is announced and printed, not only coloured.
const reading = computed(() => {
  const { value, max } = resolved.value
  const number = new Intl.NumberFormat(locale.value.code, { maximumFractionDigits: 2 })
  const base = props.valueText ?? t('meterValue', { value: number.format(value), max: number.format(max) })
  return zoneName.value ? `${base}, ${zoneName.value}` : base
})

// A visible label (showValue) or the consumer's aria-labelledby names the meter; otherwise `label` becomes aria-label.
const labelledby = computed(() => props.showValue ? labelId : attrs['aria-labelledby'] as string | undefined)
const ariaLabel = computed(() => labelledby.value ? undefined : (props.label ?? attrs['aria-label'] as string | undefined))

const vertical = computed(() => props.orientation === 'vertical')
const fillClass = computed(() => {
  switch (resolved.value.zone) {
    case 'good': return 'bg-success'
    case 'caution': return 'bg-warning'
    case 'critical': return 'bg-destructive'
    default: return 'bg-primary'
  }
})
const fillStyle = computed(() => vertical.value ? { height: `${resolved.value.percent}%` } : { width: `${resolved.value.percent}%` })
const ticks = computed(() => [resolved.value.lowPercent, resolved.value.highPercent].filter((n): n is number => n !== undefined))
const tickStyle = (percent: number) => vertical.value ? { bottom: `${percent}%` } : { insetInlineStart: `${percent}%` }
</script>

<template>
  <div
    data-slot="meter"
    :data-orientation="props.orientation"
    :data-size="props.size"
    :data-zone="resolved.zone"
    :class="cn('flex w-full flex-col gap-1.5 data-[orientation=vertical]:h-32 data-[orientation=vertical]:w-fit', props.class)"
  >
    <div v-if="props.showValue" class="flex items-baseline justify-between gap-3 text-sm">
      <span :id="labelId" data-slot="meter-label" class="min-w-0 font-medium wrap-anywhere">{{ props.label }}</span>
      <span data-slot="meter-value" class="min-w-0 text-right text-muted-foreground wrap-anywhere tabular-nums">{{ reading }}</span>
    </div>
    <div
      v-bind="$attrs"
      role="meter"
      data-slot="meter-track"
      :data-orientation="props.orientation"
      :data-size="props.size"
      :data-zone="resolved.zone"
      :aria-label="ariaLabel"
      :aria-labelledby="labelledby"
      :aria-valuenow="resolved.value"
      :aria-valuemin="resolved.min"
      :aria-valuemax="resolved.max"
      :aria-valuetext="reading"
      :class="cn(meterVariants({ size: props.size }), vertical && 'min-h-0 flex-1', props.trackClass)"
    >
      <div
        data-slot="meter-indicator"
        :style="fillStyle"
        :class="cn(
          'absolute transition-[width,height] duration-(--elf-duration-slow) ease-(--elf-ease-in-out) motion-reduce:transition-none',
          vertical ? 'inset-x-0 bottom-0' : 'inset-y-0 start-0',
          fillClass,
        )"
      />
      <span
        v-for="percent in ticks"
        :key="percent"
        data-slot="meter-tick"
        aria-hidden="true"
        :style="tickStyle(percent)"
        :class="cn('absolute bg-background', vertical ? 'inset-x-0 h-px' : 'inset-y-0 w-px')"
      />
    </div>
  </div>
</template>
