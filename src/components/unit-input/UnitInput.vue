<script setup lang="ts">
import type { UnitInputProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { NumberField, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '../number-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select'
import { unitInputVariants } from './index'

const props = withDefaults(defineProps<UnitInputProps>(), {
  precision: 2,
  step: 1,
  disabled: false,
  size: 'default',
})

/** The value in the base unit. It never changes when only the unit changes. */
const model = defineModel<number>()
/** The unit the value is shown in. */
const unitModel = defineModel<string>('unit')

const { locale, t } = useElfLocale()

const unit = computed(() => props.units.find(u => u.value === (unitModel.value ?? props.defaultUnit)) ?? props.units[0]!)
const show = (base: number) => base * unit.value.factor + (unit.value.offset ?? 0)
const round = (n: number) => Number(n.toFixed(props.precision))

const shown = computed(() => model.value === undefined || Number.isNaN(model.value) ? undefined : round(show(model.value)))
const bounds = computed(() => {
  const [a, b] = [props.min, props.max].map(n => n === undefined ? undefined : show(n))
  return unit.value.factor > 0 ? { min: a, max: b } : { min: b, max: a }
})

function onInput(next: number | undefined) {
  if (next === undefined || Number.isNaN(next)) model.value = undefined
  // Reka re-emits the rounded value on blur; keeping the exact base value avoids drift from repeated unit changes.
  else if (next !== shown.value) model.value = Number(((next - (unit.value.offset ?? 0)) / unit.value.factor).toPrecision(12))
}

const formatOptions = computed(() => ({ maximumFractionDigits: props.precision }))
const name = computed(() => `${props.label}, ${unit.value.label}`)
const valueText = computed(() => shown.value === undefined
  ? undefined
  : `${new Intl.NumberFormat(locale.value.code, formatOptions.value).format(shown.value)} ${unit.value.label}`)
</script>

<template>
  <div data-slot="unit-input" :class="cn('flex w-full items-stretch gap-2', props.class)">
    <NumberField
      :model-value="shown"
      :min="bounds.min"
      :max="bounds.max"
      :step="props.step"
      :step-snapping="false"
      :format-options="formatOptions"
      :disabled="props.disabled"
      :focus-on-change="false"
      :class="unitInputVariants({ size: props.size })"
      @update:model-value="onInput"
    >
      <NumberFieldDecrement />
      <NumberFieldInput :aria-label="name" :aria-valuetext="valueText" />
      <NumberFieldIncrement />
    </NumberField>
    <Select :model-value="unit.value" :disabled="props.disabled" @update:model-value="unitModel = String($event)">
      <SelectTrigger :aria-label="`${props.label}, ${t('unitInputUnit')}`" :size="props.size" class="w-32 shrink-0 pointer-coarse:h-11">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem v-for="u in props.units" :key="u.value" :value="u.value">
          {{ u.label }}
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
</template>
