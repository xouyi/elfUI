<script setup lang="ts">
import type { ComboboxAnchorProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxAnchor, useForwardProps } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxAnchorProps>()
const delegatedProps = reactiveOmit(props, 'class', 'invalid', 'glass')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxAnchor
    data-slot="combobox-anchor"
    data-elf-corner="flat"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwardedProps"
    :aria-invalid="props.invalid ? 'true' : undefined"
    :class="cn(
      'flex min-h-9 w-full min-w-0 items-center gap-1 rounded-md border border-field bg-field-bg px-3 text-base text-foreground transition-[color,box-shadow] md:text-sm',
      'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
      'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
      props.glass && glassClasses,
      props.class,
    )"
  >
    <slot />
  </ComboboxAnchor>
</template>
