<script setup lang="ts">
import type { RadioGroupProps } from './index'
import type { RadioGroupRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { RadioGroupRoot, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'

const props = withDefaults(defineProps<RadioGroupProps>(), {
  // Reka defaults to true; without this Vue's boolean casting would forward `false`.
  loop: true,
})
const emits = defineEmits<RadioGroupRootEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

// Inside an ElfField the group is named by the field label (a div cannot be the target of `for`) and reports the required state.
const field = useFieldContext()
const required = computed(() => props.required || Boolean(field?.required.value))
const labelledBy = computed(() => field?.labelId)
</script>

<template>
  <RadioGroupRoot
    data-slot="radio-group"
    v-bind="forwarded"
    :required="required"
    :aria-labelledby="labelledBy"
    :aria-invalid="props.invalid ? 'true' : undefined"
    :class="cn(
      'group/radio-group grid gap-3 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5',
      props.class,
    )"
  >
    <slot />
  </RadioGroupRoot>
</template>
