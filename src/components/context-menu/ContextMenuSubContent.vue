<script setup lang="ts">
import type { ContextMenuSubContentEmits } from 'reka-ui'
import type { ContextMenuSubContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { ContextMenuSubContent, ContextMenuPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { menuContentClass } from '../dropdown-menu'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ContextMenuSubContentProps & ElfPortalProps>(), {
  glass: false,
  sideOffset: 2,
  alignOffset: -4,
})
const emits = defineEmits<ContextMenuSubContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ContextMenuPortal :to="props.portalTo">
    <ContextMenuSubContent
      :data-glass="props.glass ? '' : undefined"
      data-slot="context-menu-sub-content"
      data-elf-corner="sm"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        menuContentClass,
        'max-h-(--reka-context-menu-content-available-height) origin-(--reka-context-menu-content-transform-origin)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </ContextMenuSubContent>
  </ContextMenuPortal>
</template>
