<script setup lang="ts">
import type { DatePickerRange, DateRangePickerProps } from './index'
import { CalendarIcon, X } from '@lucide/vue'
import { useVModel } from '@vueuse/core'
import type { Ref } from 'vue'
import { computed, useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { Button } from '../button'
import { RangeCalendar } from '../calendar'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import { formatDate, formatDateRange } from './format'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DateRangePickerProps>(), {
  modelValue: undefined,
  open: undefined,
  disabled: false,
  clearable: false,
  glass: false,
  closeOnSelect: true,
  side: 'bottom',
  align: 'start',
})
const emits = defineEmits<{
  /** Fires when the range changes. `undefined` after clearing; `end` is `undefined` after the first click. */
  'update:modelValue': [range: DatePickerRange | undefined]
  /** Fires when the popover opens or closes. */
  'update:open': [open: boolean]
}>()

defineSlots<{
  /** Content above the calendar inside the popover. Receives `close()`. */
  header?: (props: { close: () => void }) => unknown
  /** Content below the calendar inside the popover, for example preset buttons. Receives `close()`. */
  footer?: (props: { close: () => void }) => unknown
}>()

const { t, locale } = useElfLocale()
const attrs = useAttrs()

const model = useVModel(props, 'modelValue', emits, { passive: true }) as Ref<DatePickerRange | null | undefined>
const open = useVModel(props, 'open', emits, { passive: true, defaultValue: false }) as Ref<boolean>

const activeLocale = computed(() => props.locale ?? locale.value.code)
const label = computed(() => {
  const range = model.value
  if (!range?.start)
    return props.placeholder ?? t('pickDateRange')
  return formatDateRange(range, props.format ?? (date => formatDate(date, activeLocale.value)))
})

// An aria-label replaces the visible text in the accessible name, so the current value is appended to keep the visible text part of the name.
// aria-required is not allowed on a button and is dropped (a Field passes it to its control).
// Inside an ElfField the trigger also reports the field's invalid state (an explicit `aria-invalid` attribute wins).
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
const triggerAttrs = computed(() => {
  const { 'aria-required': _required, ...rest } = attrs
  if (invalid.value && rest['aria-invalid'] === undefined)
    rest['aria-invalid'] = 'true'
  const name = rest['aria-label'] as string | undefined
  return name ? { ...rest, 'aria-label': `${name}: ${label.value}` } : rest
})

function onSelect(value: DatePickerRange) {
  model.value = value
  if (props.closeOnSelect && value.start && value.end)
    open.value = false
}

function clear() {
  model.value = undefined
}
</script>

<template>
  <div data-slot="date-range-picker" class="relative inline-flex w-fit max-w-full">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          v-bind="triggerAttrs"
          variant="outline"
          :glass="props.glass"
          :disabled="props.disabled"
          data-slot="date-range-picker-trigger"
          :data-empty="model?.start ? undefined : ''"
          :class="cn('min-w-64 justify-start text-start font-normal data-[empty]:text-muted-foreground', props.glass && 'data-[empty]:text-foreground', props.clearable && model?.start && 'pe-9', props.class)"
        >
          <CalendarIcon aria-hidden="true" />
          <span class="truncate">{{ label }}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent :aria-label="t('calendar')" :glass="props.glass" :side="props.side" :align="props.align" :class="cn('w-auto p-0', props.contentClass)">
        <slot name="header" :close="() => (open = false)" />
        <RangeCalendar
          :model-value="model ?? undefined"
          :locale="activeLocale"
          :min-value="props.minValue"
          :max-value="props.maxValue"
          :is-date-unavailable="props.isDateUnavailable"
          :is-date-disabled="props.isDateDisabled"
          :week-starts-on="props.weekStartsOn"
          :number-of-months="props.numberOfMonths"
          initial-focus
          @update:model-value="onSelect"
        />
        <slot name="footer" :close="() => (open = false)" />
      </PopoverContent>
    </Popover>
    <button
      v-if="props.clearable && model?.start && !props.disabled"
      type="button"
      data-slot="date-range-picker-clear"
      :aria-label="props.clearLabel ?? t('clear')"
      class="absolute inset-e-1.5 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      @click="clear"
    >
      <X class="size-4" aria-hidden="true" />
    </button>
  </div>
</template>
