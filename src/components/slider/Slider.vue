<script setup lang="ts">
import type { SliderRootEmits } from 'reka-ui'
import type { SliderProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SliderRoot, useForwardPropsEmits, useId } from 'reka-ui'
import { computed, useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { sliderVariants } from './index'
import SliderRange from './SliderRange.vue'
import SliderThumb from './SliderThumb.vue'
import SliderTrack from './SliderTrack.vue'

// The name attributes belong on the thumbs (role="slider"), not on the root span, so they are taken out of the fallthrough attrs.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SliderProps>(), {
  size: 'default',
  variant: 'default',
  glass: false,
})
const emits = defineEmits<SliderRootEmits>()

const { t } = useElfLocale()
const attrs = useAttrs()
const NAME_ATTRS = ['aria-label', 'aria-labelledby', 'aria-describedby']
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => !NAME_ATTRS.includes(key))))

const delegatedProps = reactiveOmit(props, 'class', 'size', 'variant', 'glass', 'thumbLabels', 'trackClass', 'rangeClass', 'thumbClass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

const baseId = useId(undefined, 'elf-slider')

// Several thumbs need distinct names: an explicit `thumbLabels` entry wins, otherwise the shared label is combined with
// "Minimum" / "Maximum" (two thumbs) or "Value i of n" (more), from the locale.
function thumbAttrs(index: number, count: number) {
  const shared = attrs['aria-label'] as string | undefined
  const labelledby = attrs['aria-labelledby'] as string | undefined
  const explicit = props.thumbLabels?.[index]
  const fallback = count === 2 ? [t('minimum'), t('maximum')][index] : count > 2 ? t('thumbValue', { index: index + 1, count }) : undefined
  const result: Record<string, string | undefined> = { 'aria-describedby': attrs['aria-describedby'] as string | undefined }
  if (explicit) {
    result['aria-label'] = explicit
  }
  else if (count === 1) {
    result['aria-label'] = shared
    result['aria-labelledby'] = labelledby
  }
  else {
    result['aria-label'] = shared && !labelledby ? `${shared}: ${fallback}` : fallback
    if (labelledby) {
      result.id = `${baseId}-${index}`
      result['aria-labelledby'] = `${labelledby} ${result.id}`
    }
  }
  return result
}
</script>

<template>
  <SliderRoot
    v-slot="{ modelValue }"
    data-slot="slider"
    :data-size="props.size"
    :data-variant="props.variant"
    :data-glass="props.glass ? '' : undefined"
    v-bind="{ ...rootAttrs, ...forwarded }"
    :class="cn(sliderVariants({ size: props.size, variant: props.variant }), props.class)"
  >
    <slot :model-value="modelValue">
      <SliderTrack :class="props.trackClass">
        <SliderRange :class="props.rangeClass" />
      </SliderTrack>
      <SliderThumb
        v-for="(_, index) in modelValue ?? []"
        :key="index"
        v-bind="thumbAttrs(index, modelValue?.length ?? 0)"
        :class="props.thumbClass"
      />
    </slot>
  </SliderRoot>
</template>
