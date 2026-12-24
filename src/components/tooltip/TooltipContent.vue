<script setup lang="ts">
import type { TooltipContentEmits } from 'reka-ui'
import type { TooltipContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { TooltipContent, TooltipPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TooltipContentProps & ElfPortalProps>(), {
  glass: false,
  sideOffset: 6,
})
const emits = defineEmits<TooltipContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TooltipPortal :to="props.portalTo">
    <TooltipContent
      data-slot="tooltip-content"
      data-elf-corner="flat"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        'z-50 w-fit max-w-[min(20rem,calc(100vw-1rem))] origin-(--reka-tooltip-content-transform-origin) rounded-md border bg-popover px-3 py-1.5 text-xs text-balance wrap-anywhere text-popover-foreground shadow-md',
        'data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards] data-[state=delayed-open]:animate-[elf-zoom-in_var(--elf-duration-fast)_var(--elf-ease-out)] data-[state=instant-open]:animate-none motion-reduce:animate-none!',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </TooltipContent>
  </TooltipPortal>
</template>
