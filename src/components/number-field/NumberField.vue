<script setup lang="ts">
import type { NumberFieldRootEmits } from 'reka-ui'
import type { NumberFieldProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldRoot, useForwardPropsEmits } from 'reka-ui'
import { computed, useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { numberFieldClass, numberFieldVariantClasses } from './index'
import NumberFieldDecrement from './NumberFieldDecrement.vue'
import NumberFieldIncrement from './NumberFieldIncrement.vue'
import NumberFieldInput from './NumberFieldInput.vue'

// The naming and state attributes belong on the spinbutton input, not on the surface around it.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<NumberFieldProps>(), {
  variant: 'default',
  glass: false,
  showButtons: true,
  disabled: false,
  readonly: false,
  required: false,
  stepSnapping: true,
  disableWheelChange: false,
  invertWheelChange: false,
  focusOnChange: true,
  step: 1,
})
const emits = defineEmits<NumberFieldRootEmits>()

const attrs = useAttrs()
const INPUT_ATTRS = ['aria-label', 'aria-labelledby', 'aria-describedby', 'aria-invalid', 'aria-required', 'aria-errormessage', 'placeholder', 'autofocus']
// Inside an ElfField the field also reports its invalid state (an explicit `aria-invalid` attribute wins).
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
const inputAttrs = computed(() => ({
  ...(invalid.value && { 'aria-invalid': 'true' }),
  ...Object.fromEntries(Object.entries(attrs).filter(([key]) => INPUT_ATTRS.includes(key))),
}))
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => !INPUT_ATTRS.includes(key))))

const { locale } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class', 'variant', 'glass', 'showButtons', 'incrementLabel', 'decrementLabel', 'locale', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')
</script>

<template>
  <NumberFieldRoot
    v-slot="slotProps"
    data-slot="number-field"
    data-elf-corner="flat"
    :data-variant="props.variant !== 'default' ? props.variant : undefined"
    :data-glass="glass ? '' : undefined"
    v-bind="{ ...rootAttrs, ...forwarded }"
    :locale="props.locale ?? locale.code"
    :class="cn(numberFieldClass, numberFieldVariantClasses[props.variant], glass && glassClasses, props.class)"
  >
    <slot v-bind="slotProps">
      <NumberFieldDecrement v-if="props.showButtons" :label="props.decrementLabel" />
      <NumberFieldInput v-bind="inputAttrs" />
      <NumberFieldIncrement v-if="props.showButtons" :label="props.incrementLabel" />
    </slot>
  </NumberFieldRoot>
</template>
