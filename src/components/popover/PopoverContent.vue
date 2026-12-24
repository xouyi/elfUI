<script setup lang="ts">
import type { PopoverContentEmits } from 'reka-ui'
import type { PopoverContentProps } from './index'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { PopoverContent, PopoverPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { popoverPanelClass } from './styles'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<PopoverContentProps & ElfPortalProps>(), {
  glass: false,
  sideOffset: 4,
  align: 'center',
})
const emits = defineEmits<PopoverContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <PopoverPortal :to="props.portalTo">
    <PopoverContent
      data-slot="popover-content"
      data-elf-corner="md"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        popoverPanelClass,
        'max-h-(--reka-popover-content-available-height) w-72 origin-(--reka-popover-content-transform-origin)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
