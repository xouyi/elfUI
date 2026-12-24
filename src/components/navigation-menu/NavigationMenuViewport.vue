<script setup lang="ts">
import type { NavigationMenuViewportProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { NavigationMenuViewport, useForwardProps } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<NavigationMenuViewportProps>(), {
  align: 'start',
  glass: false,
})
const delegatedProps = reactiveOmit(props, 'class', 'glass')
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <NavigationMenuViewport
    data-slot="navigation-menu-viewport"
    data-elf-corner="sm"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwarded"
    :class="cn(
      'absolute top-full left-(--reka-navigation-menu-viewport-left) mt-1.5 h-(--reka-navigation-menu-viewport-height) w-(--reka-navigation-menu-viewport-width) max-w-[calc(100vw-1.25rem)] origin-top overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-zoom-in_var(--elf-duration-fast)_var(--elf-ease-out)] motion-reduce:animate-none!',
      props.glass && [glassClasses, 'text-foreground'],
      props.class,
    )"
  />
</template>
