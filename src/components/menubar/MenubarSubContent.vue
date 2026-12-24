<script setup lang="ts">
import type { MenubarSubContentEmits } from 'reka-ui'
import type { MenubarSubContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { MenubarSubContent, MenubarPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { menuContentClass } from '../dropdown-menu'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<MenubarSubContentProps & ElfPortalProps>(), {
  glass: false,
  sideOffset: 2,
  alignOffset: -4,
})
const emits = defineEmits<MenubarSubContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <MenubarPortal :to="props.portalTo">
    <MenubarSubContent
      :data-glass="props.glass ? '' : undefined"
      data-slot="menubar-sub-content"
      data-elf-corner="sm"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        menuContentClass,
        'max-h-(--reka-menubar-content-available-height) origin-(--reka-menubar-content-transform-origin)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </MenubarSubContent>
  </MenubarPortal>
</template>
