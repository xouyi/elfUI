<script setup lang="ts">
import type { MenubarContentEmits } from 'reka-ui'
import type { MenubarContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { MenubarContent, MenubarPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { menuContentClass } from '../dropdown-menu'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<MenubarContentProps & ElfPortalProps>(), {
  glass: false,
  align: 'start',
  alignOffset: -4,
  sideOffset: 8,
})
const emits = defineEmits<MenubarContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarPortal :to="props.portalTo">
    <MenubarContent
      :data-glass="props.glass ? '' : undefined"
      data-slot="menubar-content"
      data-elf-corner="sm"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        menuContentClass,
        'min-w-48 max-h-(--reka-menubar-content-available-height) origin-(--reka-menubar-content-transform-origin)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </MenubarContent>
  </MenubarPortal>
</template>
