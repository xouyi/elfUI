<script setup lang="ts">
import type { ImageCompareProps } from './index'
import { ChevronsLeftRight, ChevronsUpDown } from '@lucide/vue'
import { SliderRoot, SliderThumb, SliderTrack } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ImageCompareProps>(), {
  defaultValue: 50,
  orientation: 'horizontal',
  ratio: 16 / 9,
  step: 1,
  hideLabels: false,
})
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const { t } = useElfLocale()

const clamp = (n: number) => Math.min(100, Math.max(0, n))
const internal = ref(clamp(props.modelValue ?? props.defaultValue))
watch(() => props.modelValue, (v) => {
  if (v !== undefined)
    internal.value = clamp(v)
})
const position = computed(() => internal.value)

function update(values: number[] | undefined) {
  const next = clamp(values?.[0] ?? internal.value)
  internal.value = next
  emit('update:modelValue', next)
}

const vertical = computed(() => props.orientation === 'vertical')
const beforeText = computed(() => props.beforeLabel ?? t('imageCompareBefore'))
const afterText = computed(() => props.afterLabel ?? t('imageCompareAfter'))
const valueText = computed(() => t('imageCompareValue', {
  before: Math.round(position.value),
  after: Math.round(100 - position.value),
  beforeLabel: beforeText.value,
  afterLabel: afterText.value,
}))

// The before layer sits on top and is clipped at the divider, so it shows from the start edge up to the divider.
const clip = computed(() => vertical.value
  ? `inset(0 0 ${100 - position.value}% 0)`
  : `inset(0 ${100 - position.value}% 0 0)`)
const dividerStyle = computed(() => vertical.value
  ? { top: `${position.value}%` }
  : { left: `${position.value}%` })
</script>

<template>
  <div
    data-slot="image-compare"
    :data-orientation="props.orientation"
    :style="{ aspectRatio: String(props.ratio) }"
    :class="cn('relative isolate w-full overflow-hidden rounded-lg border bg-muted select-none', props.class)"
  >
    <div data-slot="image-compare-after" class="absolute inset-0 [&>img]:size-full [&>img]:object-cover [&>svg]:size-full">
      <slot name="after">
        <img v-if="props.after" :src="props.after" :alt="props.afterAlt ?? ''" draggable="false">
      </slot>
    </div>
    <div
      data-slot="image-compare-before"
      class="absolute inset-0 [&>img]:size-full [&>img]:object-cover [&>svg]:size-full"
      :style="{ clipPath: clip }"
    >
      <slot name="before">
        <img v-if="props.before" :src="props.before" :alt="props.beforeAlt ?? ''" draggable="false">
      </slot>
    </div>

    <template v-if="!props.hideLabels">
      <span
        aria-hidden="true"
        data-slot="image-compare-label"
        class="pointer-events-none absolute start-2 top-2 rounded-md bg-background/85 px-2 py-0.5 text-xs font-medium text-foreground"
      >{{ beforeText }}</span>
      <span
        aria-hidden="true"
        data-slot="image-compare-label"
        :class="cn(
          'pointer-events-none absolute rounded-md bg-background/85 px-2 py-0.5 text-xs font-medium text-foreground',
          vertical ? 'start-2 bottom-2' : 'end-2 top-2',
        )"
      >{{ afterText }}</span>
    </template>

    <div
      aria-hidden="true"
      data-slot="image-compare-divider"
      :style="dividerStyle"
      :class="cn(
        'pointer-events-none absolute z-10 bg-foreground/70 forced-colors:bg-[CanvasText]',
        vertical ? 'inset-x-0 h-px -translate-y-1/2' : 'inset-y-0 w-px -translate-x-1/2',
      )"
    />

    <!-- The whole frame is the slider, so a press anywhere moves the divider there and dragging follows the pointer. -->
    <SliderRoot
      :model-value="[position]"
      :min="0"
      :max="100"
      :step="props.step"
      :orientation="props.orientation"
      :inverted="vertical"
      dir="ltr"
      data-slot="image-compare-slider"
      :class="cn('absolute inset-0 z-20 flex cursor-ew-resize touch-none', vertical && 'cursor-ns-resize flex-col')"
      @update:model-value="update"
    >
      <SliderTrack class="relative grow" />
      <SliderThumb
        data-slot="image-compare-handle"
        :aria-label="props.label ?? t('imageCompare')"
        :aria-valuetext="valueText"
        :class="vertical ? 'left-1/2 h-5 w-8 -translate-x-1/2' : 'top-1/2 h-8 w-5 -translate-y-1/2'"
        class="flex items-center justify-center rounded-(--elf-radius-pill) border border-foreground/15 bg-background/70 text-muted-foreground shadow-sm backdrop-blur-md outline-none after:absolute after:-inset-3 after:content-[''] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:transition-colors forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]"
      >
        <ChevronsUpDown v-if="vertical" class="size-3" aria-hidden="true" />
        <ChevronsLeftRight v-else class="size-3" aria-hidden="true" />
      </SliderThumb>
    </SliderRoot>
  </div>
</template>
