<script setup lang="ts">
import type { DropdownMenuSubContentEmits } from 'reka-ui'
import type { DropdownMenuSubContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { DropdownMenuSubContent, DropdownMenuPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { menuContentClass } from './styles'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DropdownMenuSubContentProps & ElfPortalProps>(), {
  glass: false,
  sideOffset: 2,
  alignOffset: -4,
})
const emits = defineEmits<DropdownMenuSubContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DropdownMenuPortal :to="props.portalTo">
    <DropdownMenuSubContent
      :data-glass="props.glass ? '' : undefined"
      data-slot="dropdown-menu-sub-content"
      data-elf-corner="sm"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        menuContentClass,
        'max-h-(--reka-dropdown-menu-content-available-height) origin-(--reka-dropdown-menu-content-transform-origin)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </DropdownMenuSubContent>
  </DropdownMenuPortal>
</template>
