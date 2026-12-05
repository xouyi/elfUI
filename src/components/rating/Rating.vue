<script setup lang="ts">
import type { RatingProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { Star } from '@lucide/vue'
import { RatingItem, RatingItemIndicator, RatingRoot, useForwardPropsEmits } from 'reka-ui'
import { computed, ref, useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { ratingVariants } from './index'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<RatingProps>(), {
  max: 5,
  size: 'default',
  allowHalf: false,
  readonly: false,
  hoverable: false,
  disabled: false,
})
const emits = defineEmits<{ 'update:modelValue': [value: number] }>()

defineSlots<{
  /** Custom icon for one star. `active` is true for the filled layer. Give it no size: the star wrapper sizes it. */
  icon?: (props: { active: boolean }) => unknown
}>()

const { t, locale } = useElfLocale()
const attrs = useAttrs()

const delegatedProps = reactiveOmit(props, 'class', 'size', 'max', 'allowHalf', 'readonly', 'hoverable')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const model = ref<number | undefined>(props.modelValue ?? props.defaultValue)
const hovered = ref(0)
const value = computed(() => (props.modelValue !== undefined ? props.modelValue : (model.value ?? 0)))
const shown = computed(() => (hovered.value > 0 ? hovered.value : value.value))

const formatter = computed(() => new Intl.NumberFormat(locale.value.code, { maximumFractionDigits: 2 }))
const fmt = (n: number) => formatter.value.format(n)
const valueText = (n: number) => t('ratingValue', { value: fmt(n), max: fmt(props.max) })

const groupName = computed(() => (attrs['aria-label'] as string | undefined) ?? (attrs['aria-labelledby'] ? undefined : t('rating')))
const imageName = computed(() => `${(attrs['aria-label'] as string | undefined) ?? t('rating')}: ${valueText(value.value)}`)

const items = computed(() => Array.from({ length: props.max }, (_, i) => i + 1))
/** Share of the star that is filled, 0 to 1. */
const fraction = (item: number, current: number) => Math.min(1, Math.max(0, current - (item - 1)))

// The forwarded emits already tell the parent; this only tracks the value when the component is uncontrolled.
function onUpdate(next: number) {
  model.value = next
}
const iconWrap = 'pointer-events-none flex size-(--rating-size) items-center justify-center p-[12%] [&>svg]:size-full'
</script>

<template>
  <div
    v-if="props.readonly"
    v-bind="$attrs"
    role="img"
    data-slot="rating"
    data-readonly=""
    :data-size="props.size"
    :aria-label="imageName"
    :aria-labelledby="undefined"
    :class="cn(ratingVariants({ size: props.size }), props.class)"
  >
    <span v-for="item in items" :key="item" class="relative block size-(--rating-size)" data-slot="rating-item" aria-hidden="true">
      <span class="absolute inset-0 text-muted-foreground" :class="iconWrap">
        <slot name="icon" :active="false"><Star :stroke-width="1.5" /></slot>
      </span>
      <span class="absolute inset-y-0 left-0 overflow-hidden text-warning-text" :style="{ width: `${fraction(item, value) * 100}%` }">
        <span :class="iconWrap">
          <slot name="icon" :active="true"><Star :stroke-width="1.5" class="fill-current" /></slot>
        </span>
      </span>
    </span>
  </div>
  <RatingRoot
    v-else
    v-bind="{ ...$attrs, ...forwarded }"
    data-slot="rating"
    :data-size="props.size"
    :length="props.max"
    :step="props.allowHalf ? 0.5 : 1"
    :hoverable="props.hoverable"
    :aria-label="groupName"
    :class="cn(ratingVariants({ size: props.size }), props.class)"
    @update:model-value="onUpdate"
    @mouseleave="hovered = 0"
  >
    <RatingItem
      v-for="item in items"
      :key="item"
      v-slot="{ steps }"
      :item="item"
      as="span"
      data-slot="rating-item"
      class="relative block size-(--rating-size)"
    >
      <span class="absolute inset-0 text-muted-foreground" :class="iconWrap" aria-hidden="true">
        <slot name="icon" :active="false"><Star :stroke-width="1.5" /></slot>
      </span>
      <RatingItemIndicator
        v-for="step in steps"
        :key="step"
        :step="step"
        data-slot="rating-star"
        :aria-label="valueText(step)"
        class="absolute inset-y-0 left-0 w-(--reka-rating-item-step-width) cursor-pointer overflow-hidden text-warning-text opacity-(--reka-rating-item-step-opacity) outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-[disabled]:cursor-not-allowed"
        :style="{ zIndex: 'var(--reka-rating-item-step-z-index)' }"
        @mouseenter="props.hoverable ? (hovered = step) : undefined"
      >
        <span
          v-if="step <= shown"
          :class="iconWrap"
          aria-hidden="true"
        >
          <slot name="icon" :active="true"><Star :stroke-width="1.5" class="fill-current" /></slot>
        </span>
        <span v-else class="block size-(--rating-size)" />
      </RatingItemIndicator>
    </RatingItem>
  </RatingRoot>
</template>
