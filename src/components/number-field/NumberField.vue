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
import { numberFieldClass } from './index'
import NumberFieldDecrement from './NumberFieldDecrement.vue'
import NumberFieldIncrement from './NumberFieldIncrement.vue'
import NumberFieldInput from './NumberFieldInput.vue'

// The naming and state attributes belong on the spinbutton input, not on the surface around it.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<NumberFieldProps>(), {
  glass: false,
  hideButtons: false,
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
const delegatedProps = reactiveOmit(props, 'class', 'glass', 'hideButtons', 'incrementLabel', 'decrementLabel', 'locale', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <NumberFieldRoot
    v-slot="slotProps"
    data-slot="number-field"
    :data-glass="props.glass ? '' : undefined"
    v-bind="{ ...rootAttrs, ...forwarded }"
    :locale="props.locale ?? locale.code"
    :class="cn(numberFieldClass, props.glass && glassClasses, props.class)"
  >
    <slot v-bind="slotProps">
      <NumberFieldDecrement v-if="!props.hideButtons" :label="props.decrementLabel" />
      <NumberFieldInput v-bind="inputAttrs" />
      <NumberFieldIncrement v-if="!props.hideButtons" :label="props.incrementLabel" />
    </slot>
  </NumberFieldRoot>
</template>
