<script setup lang="ts">
import type { PinInputSlotProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { PinInputInput, useForwardProps } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { usePinInputContext } from './context'

const props = defineProps<PinInputSlotProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const context = usePinInputContext()
</script>

<template>
  <PinInputInput
    data-slot="pin-input-slot"
    data-elf-corner="flat"
    :data-glass="context?.glass() ? '' : undefined"
    :aria-invalid="context?.invalid() ? 'true' : undefined"
    v-bind="forwarded"
    :class="cn(
      'size-10 min-w-0 rounded-md border border-field bg-field-bg text-center text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      context?.glass() && glassClasses,
      props.class,
    )"
  />
</template>
