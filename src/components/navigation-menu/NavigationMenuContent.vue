<script setup lang="ts">
import type { NavigationMenuContentEmits } from 'reka-ui'
import type { NavigationMenuContentProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { NavigationMenuContent, useForwardPropsEmits } from 'reka-ui'
import { computed, inject } from 'vue'
import { cn } from '../../lib/utils'
import { navigationMenuContextKey } from './context'

const props = withDefaults(defineProps<NavigationMenuContentProps>(), {
  glass: false,
})

const emits = defineEmits<NavigationMenuContentEmits>()

// Same utilities as `glassClasses`, written with the viewport=false variant so they replace the opaque classes above.
const glassContentClass = 'group-data-[viewport=false]/navigation-menu:border-(color:--elf-glass-border) group-data-[viewport=false]/navigation-menu:bg-(color:--elf-glass-bg) group-data-[viewport=false]/navigation-menu:text-foreground group-data-[viewport=false]/navigation-menu:shadow-(--elf-glass-highlight) group-data-[viewport=false]/navigation-menu:backdrop-blur-(--elf-glass-blur) group-data-[viewport=false]/navigation-menu:backdrop-saturate-150'

const context = inject(navigationMenuContextKey, null)
// Content is the surface only when the root has no shared viewport; with a viewport the viewport carries the glass.
const glassSurface = computed(() => (props.glass || !!context?.glass.value) && context?.viewport.value === false)
const delegatedProps = reactiveOmit(props, 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <NavigationMenuContent
    data-slot="navigation-menu-content"
    data-elf-corner="sm"
    :data-glass="glassSurface ? '' : undefined"
    v-bind="forwarded"
    :class="cn(
      'p-2 data-[motion^=from-]:animate-[elf-fade-in_var(--elf-duration-fast)_var(--elf-ease-out)] data-[motion^=to-]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards] motion-reduce:animate-none!',
      'group-data-[viewport=false]/navigation-menu:absolute group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:left-0 group-data-[viewport=false]/navigation-menu:z-50 group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-md group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-[elf-zoom-in_var(--elf-duration-fast)_var(--elf-ease-out)] group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards]',
      glassSurface && glassContentClass,
      props.class,
    )"
  >
    <slot />
  </NavigationMenuContent>
</template>
